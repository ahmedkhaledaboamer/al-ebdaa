import type { Crumb, Dictionary, FaqItem, Locale } from '@/types'
import { services, type Service } from './services'
import { absoluteUrl, site } from './site'

export const businessSchema = (locale: Locale, t: Dictionary) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#business`,
  name: site.name[locale],
  alternateName: site.name[locale === 'ar' ? 'en' : 'ar'],
  description: t.meta.description,
  url: absoluteUrl(`/${locale}`),
  logo: absoluteUrl(site.logo),
  image: absoluteUrl(site.logo),
  telephone: site.phoneE164,
  email: site.email || undefined,
  contactPoint: [site.phoneE164, site.phone2E164].map((telephone) => ({
    '@type': 'ContactPoint',
    telephone,
    contactType: 'customer service',
    areaServed: 'AE',
    availableLanguage: ['Arabic', 'English'],
  })),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street[locale],
    addressRegion: site.address.area[locale],
    addressLocality: site.address.locality,
    addressCountry: site.address.country,
  },
  hasMap: site.maps.url,
  areaServed: { '@type': 'City', name: 'Dubai' },
  openingHours: site.openingHours,
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '21:00',
  },
  knowsLanguage: ['ar', 'en'],
  currenciesAccepted: 'AED',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: t.nav.services,
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: s.title[locale],
        url: absoluteUrl(`/${locale}/services/${s.slug}`),
      },
    })),
  },
  sameAs: Object.values(site.social).filter(Boolean),
})

export const faqSchema = (items: FaqItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
})

export const serviceSchema = (locale: Locale, s: Service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: s.title[locale],
  description: s.description[locale],
  serviceType: s.title.en,
  provider: { '@id': `${site.url}/#business` },
  areaServed: { '@type': 'City', name: 'Dubai' },
  url: absoluteUrl(`/${locale}/services/${s.slug}`),
})

export const breadcrumbSchema = (items: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
})

/** Gives Google the preferred site name and the language of each edition. */
export const websiteSchema = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website-${locale}`,
  name: site.name[locale],
  alternateName: site.name[locale === 'ar' ? 'en' : 'ar'],
  url: absoluteUrl(`/${locale}`),
  inLanguage: locale === 'ar' ? 'ar-AE' : 'en-AE',
  publisher: { '@id': `${site.url}/#business` },
})
