'use client'

import { useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'

import type { ContactPayload, Dictionary, Locale } from '@/types'
import { validateContact, type ContactErrors } from '@/lib/contact'
import { buttonClass } from '@/components/ui/Button'

type Status = 'idle' | 'sending' | 'success' | 'error'
type FormDict = Dictionary['contact']['form']

/** POSTs to /api/contact. Validation rules are shared with the API route. */
export function ContactForm({
  locale,
  f,
  serviceOptions,
  defaultService,
}: {
  locale: Locale
  f: FormDict
  serviceOptions: { value: string; label: string }[]
  defaultService?: string
}) {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<ContactErrors>({})

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const next = validateContact(data)
    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      const payload: ContactPayload = { ...data, name: data.name, phone: data.phone, locale }
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center gap-4 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold" aria-hidden />
        <p className="max-w-sm text-lg font-semibold text-navy">{f.success}</p>
      </div>
    )
  }

  const msg = (key?: keyof FormDict) => (key ? (f[key] as string) : undefined)
  const fieldClass =
    'mt-2 w-full rounded-xl border border-line bg-paper px-4 text-ink outline-none transition-[border-color,box-shadow] duration-150 focus:border-gold focus:ring-4 focus:ring-gold/15'

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden className="absolute -start-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label={f.name} name="name" error={msg(errors.name)} autoComplete="name" required />
      <Field
        label={f.phone}
        name="phone"
        type="tel"
        inputMode="tel"
        dir="ltr"
        placeholder="05X XXX XXXX"
        error={msg(errors.phone)}
        autoComplete="tel"
        required
      />
      <Field
        label={f.email}
        hint={f.optional}
        name="email"
        type="email"
        dir="ltr"
        error={msg(errors.email)}
        autoComplete="email"
        className="sm:col-span-2"
      />
      <div className="sm:col-span-2">
        <label htmlFor="cf-service" className="text-sm font-semibold text-navy">
          {f.service}
        </label>
        <select id="cf-service" name="service" defaultValue={defaultService ?? ''} className={`${fieldClass} h-12`}>
          <option value="">{f.servicePlaceholder}</option>
          {serviceOptions.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
          <option value="other">{f.serviceOther}</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="text-sm font-semibold text-navy">
          {f.message}
        </label>
        <textarea id="cf-message" name="message" rows={4} maxLength={2000} className={`${fieldClass} resize-y py-3`} />
      </div>
      {status === 'error' && (
        <p role="alert" className="text-center text-sm text-red-700 sm:col-span-2">
          {f.error}
        </p>
      )}
      <div className="flex justify-center sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className={buttonClass('navy', 'lg', 'w-full sm:w-auto sm:min-w-56')}>
          {status === 'sending' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          {status === 'sending' ? f.sending : f.submit}
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  hint,
  name,
  error,
  className,
  ...rest
}: {
  label: string
  hint?: string
  name: string
  error?: string
  className?: string
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = `cf-${name}`
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {hint && <span className="ms-1 font-normal text-muted">({hint})</span>}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`mt-2 h-12 w-full rounded-xl border bg-paper px-4 text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-muted/60 focus:border-gold focus:ring-4 focus:ring-gold/15 ${
          error ? 'border-red-600' : 'border-line'
        }`}
        {...rest}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
