import type en from '@/lib/i18n/dictionaries/en.json'

export type Locale = 'ar' | 'en'

/** Every dictionary has the same shape as en.json. */
export type Dictionary = typeof en

export type LocaleParams = { params: Promise<{ locale: string }> }

export type FaqItem = { q: string; a: string }

export type Crumb = { name: string; path: string }

export type ContactPayload = {
  name: string
  phone: string
  email?: string
  service?: string
  message?: string
  locale?: Locale
  /** Honeypot: real users leave this empty. */
  company?: string
}
