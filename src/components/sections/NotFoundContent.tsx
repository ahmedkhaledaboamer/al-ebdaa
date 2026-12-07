'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { Dictionary, Locale } from '@/types'
import { defaultLocale, isLocale, localePath } from '@/lib/i18n/config'
import { buttonClass } from '@/components/ui/Button'

export function NotFoundContent({ strings }: { strings: Record<Locale, Dictionary['notFound']> }) {
  const first = usePathname()?.split('/')[1]
  const locale = isLocale(first) ? first : defaultLocale
  const t = strings[locale]

  return (
    <section className="relative overflow-hidden bg-navy pb-28 pt-46 sm:pb-36 sm:pt-54">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.2),transparent)]"
      />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="text-7xl font-bold tracking-tight text-gold" dir="ltr">
          404
        </p>
        <h1 className="mt-6 text-3xl font-bold text-white sm:text-4xl">{t.title}</h1>
        <p className="mt-4 text-lg text-white/75">{t.text}</p>
        <Link href={localePath(locale)} className={buttonClass('gold', 'lg', 'mt-10')}>
          {t.back}
        </Link>
      </div>
    </section>
  )
}
