export const site = {
  name: { ar: 'الإبداع المتميز', en: 'Al Ebdaa Al Motamayez' },
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.alebdaa-almotamayez.ae').replace(/\/$/, ''),
  phoneDisplay: '0563638203',
  phoneE164: '+971563638203',
  whatsappNumber: '971563638203',
  /** Second line (calls). */
  phone2Display: '0509927200',
  phone2E164: '+971509927200',
  email: 'mutamayiz22@gmail.com',
  logo: '/images/logo.png',
  /** Fill in real profiles; empty values are left out of JSON-LD. */
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  address: {
    street: { ar: 'برج مي، النهدة 1', en: 'Mai Tower, Al Nahda 1' },
    area: { ar: 'القصيص', en: 'Al Qusais' },
    locality: 'Dubai',
    country: 'AE',
  },
  /** Office on Google Maps (shared link) and an embeddable query for the iframe. */
  maps: {
    url: 'https://maps.app.goo.gl/2SK5sVNRT9La9zS47',
    query: 'Mai Tower - Al Qusais - Dubai',
  },
  openingHours: 'Mo-Sa 09:00-21:00',
  themeColor: '#0b1f3a',
} as const

export const telHref = `tel:${site.phoneE164}`
export const tel2Href = `tel:${site.phone2E164}`
export const mailHref = `mailto:${site.email}`

export function whatsappHref(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export const mapsEmbedUrl = (locale: 'ar' | 'en') =>
  `https://maps.google.com/maps?q=${encodeURIComponent(site.maps.query)}&hl=${locale}&z=16&output=embed`

export const absoluteUrl = (path = '/') => `${site.url}${path.startsWith('/') ? path : `/${path}`}`
