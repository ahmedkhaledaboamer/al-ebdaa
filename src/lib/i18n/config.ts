import type { Locale } from '@/types'

export const locales = ['ar', 'en'] as const satisfies readonly Locale[]
export const defaultLocale: Locale = 'ar'
export const localeCookie = 'NEXT_LOCALE'

export const isLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value)

export const dirFor = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

/** `/ar`, `/ar/services`, `/en/services/tax#faq` … */
export function localePath(locale: Locale, path = '/') {
  const clean = path === '/' ? '' : path.startsWith('/') || path.startsWith('#') ? path : `/${path}`
  return `/${locale}${clean}`
}
