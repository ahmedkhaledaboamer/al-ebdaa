import { NextResponse } from 'next/server'

import type { ContactPayload } from '@/types'
import { getService } from '@/lib/services'
import { validateContact } from '@/lib/utils'

const LIMITS = { name: 120, phone: 30, email: 200, service: 60, message: 2000 } as const

const clip = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')

export async function POST(req: Request) {
  let body: Partial<ContactPayload>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot filled → pretend success so bots learn nothing.
  if (body.company) return NextResponse.json({ ok: true })

  const data = {
    name: clip(body.name, LIMITS.name),
    phone: clip(body.phone, LIMITS.phone),
    email: clip(body.email, LIMITS.email),
    service: clip(body.service, LIMITS.service),
    message: clip(body.message, LIMITS.message),
    locale: body.locale === 'en' ? 'en' : 'ar',
  } as const

  const errors = validateContact(data)
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 })
  }

  const submission = {
    ...data,
    serviceTitle: getService(data.service)?.title.en ?? (data.service || null),
    receivedAt: new Date().toISOString(),
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      })
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`)
    } catch (err) {
      console.error('[contact] forwarding failed', err)
      return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 })
    }
  } else {
    console.info('[contact] new submission (set CONTACT_WEBHOOK_URL to forward it):', submission)
  }

  return NextResponse.json({ ok: true })
}
