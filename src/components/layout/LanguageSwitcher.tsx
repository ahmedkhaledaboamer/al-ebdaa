'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Globe } from 'lucide-react'

import type { Locale } from '@/types'
import { localeCookie, otherLocale } from '@/lib/i18n/config'
// clsx, not cn(): tailwind-merge is not needed here and would ship ~9 KB to the browser.
import { clsx as cn } from 'clsx'

/** Links to the same page in the other locale by swapping the first path segment. */
export function LanguageSwitcher({
  locale,
  label,
  ariaLabel,
  tone = 'light',
}: {
  locale: Locale
  label: string
  ariaLabel: string
  tone?: 'light' | 'dark'
}) {
  const pathname = usePathname() || `/${locale}`
  const other = otherLocale(locale)
  const segments = pathname.split('/')
  segments[1] = other
  const href = segments.join('/') || `/${other}`

  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      title={ariaLabel}
      onClick={() => {
        document.cookie = `${localeCookie}=${other}; path=/; max-age=31536000; samesite=lax`
      }}
      className={cn(
        'inline-flex h-10 items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-semibold transition-colors duration-150',
        tone === 'dark'
          ? 'border-white/20 text-white hover:border-gold hover:text-gold'
          : 'border-line bg-white text-navy hover:border-gold hover:text-gold-700'
      )}
    >
      <Globe className="h-4 w-4 opacity-70" aria-hidden />
      {label}
      {/* Accessible name starts with the visible text (WCAG 2.5.3 label-in-name). */}
      <span className="sr-only"> – {ariaLabel}</span>
    </Link>
  )
}
