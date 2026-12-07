import type { Metadata } from 'next'

import type { Dictionary, Locale } from '@/types'
import { locales, localePath } from './i18n/config'
import { site } from './site'

type Options = {
  locale: Locale
  t: Dictionary
  /** Path after the locale, e.g. '/services/tax'. */
  path?: string
  /** Page title; the home page uses the full meta title. */
  title?: string
  description?: string
}

/** Shared generateMetadata: canonical + hreflang alternates + Open Graph + Twitter. */
export function buildMetadata({ locale, t, path = '/', title, description }: Options): Metadata {
  const fullTitle = title ? `${title} | ${site.name[locale]}` : t.meta.title
  const desc = description ?? t.meta.description
  const url = localePath(locale, path)
  // Served by src/app/opengraph-image.tsx; referenced explicitly so every locale page gets it.
  const image = { url: '/opengraph-image', width: 1200, height: 630, alt: site.name.en }
  const languages = Object.fromEntries(locales.map((l) => [l === 'ar' ? 'ar-AE' : 'en-AE', localePath(l, path)]))

  return {
    title: { absolute: fullTitle },
    description: desc,
    keywords: t.meta.keywords,
    alternates: {
      canonical: url,
      languages: { ...languages, 'x-default': localePath('ar', path) },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: site.name[locale],
      title: fullTitle,
      description: desc,
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
      alternateLocale: locale === 'ar' ? 'en_AE' : 'ar_AE',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: desc, images: [image.url] },
  }
}
