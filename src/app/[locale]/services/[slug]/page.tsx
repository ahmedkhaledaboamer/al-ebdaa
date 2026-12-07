import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check, Phone } from 'lucide-react'

import type { Locale } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { serviceSchema } from '@/lib/schema'
import { getService, services } from '@/lib/services'
import { telHref, whatsappHref } from '@/lib/site'
import { PageHeader } from '@/components/sections/PageHeader'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { ContactSection } from '@/components/sections/ContactSection'
import { ServiceCard } from '@/components/sections/CoreServices'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { JsonLd } from '@/components/seo/JsonLd'
import type { StaticImageData } from 'next/image'
import formationImage from '../../../../../public/images/service-formation.jpg'
import residencyImage from '../../../../../public/images/audience-residents.jpg'
import goldenImage from '../../../../../public/images/audience-investors.jpg'
import labourImage from '../../../../../public/images/pages/labour.jpg'
import passportsImage from '../../../../../public/images/pages/passports.jpg'
import vehicleImage from '../../../../../public/images/pages/vehicle-licensing.jpg'
import taxImage from '../../../../../public/images/pages/tax.jpg'
import printingImage from '../../../../../public/images/pages/printing.jpg'

/** Header photo per service slug. */
const HEADER_IMAGES: Record<string, StaticImageData> = {
  'company-formation': formationImage,
  'residency-visas': residencyImage,
  'golden-visa': goldenImage,
  labour: labourImage,
  passports: passportsImage,
  'vehicle-licensing': vehicleImage,
  tax: taxImage,
  printing: printingImage,
}

type Props = { params: Promise<{ locale: string; slug: string }> }

/** One static page per service (the locale param comes from the parent layout). */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: l, slug } = await params
  const locale = l as Locale
  const service = getService(slug)
  if (!service) return {}
  return buildMetadata({
    locale,
    t: await getDictionary(locale),
    path: `/services/${slug}`,
    title: service.title[locale],
    description: service.description[locale],
  })
}

export default async function ServicePage({ params }: Props) {
  const { locale: l, slug } = await params
  const locale = l as Locale
  const service = getService(slug)
  if (!service) notFound()

  const t = await getDictionary(locale)
  const Icon = service.icon
  const index = services.indexOf(service)
  const others = [1, 2, 3].map((n) => services[(index + n) % services.length])

  return (
    <>
      <PageHeader
        locale={locale}
        t={t}
        title={service.title[locale]}
        intro={service.description[locale]}
        icon={<Icon className="h-6 w-6" aria-hidden />}
        image={HEADER_IMAGES[service.slug]}
        crumbs={[
          { name: t.nav.services, path: '/services' },
          { name: service.title[locale], path: `/services/${service.slug}` },
        ]}
      >
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref(`${t.servicePage.whatsappMessage}${service.title[locale]}`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('whatsapp', 'lg')}
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t.servicePage.askWhatsapp}
          </a>
          <a href={telHref} className={buttonClass('outlineLight', 'lg')}>
            <Phone className="h-4 w-4" aria-hidden />
            {t.hero.ctaCall}
          </a>
        </div>
      </PageHeader>

      <section aria-labelledby="related-title" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <h2 id="related-title" className="text-2xl font-bold tracking-tight text-navy sm:text-3xl lg:col-span-4">
            {t.servicePage.related}
          </h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {service.related.map((i) => (
              <li key={i} className="flex items-start gap-3 border-b border-line py-4">
                <Check className="mt-1 h-4 w-4 shrink-0 text-gold-600" strokeWidth={2.5} aria-hidden />
                <span className="leading-relaxed text-ink">{t.additional.items[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="border-y border-line bg-white">
        <HowItWorks locale={locale} t={t} ringClass="ring-white" />
      </div>

      <ContactSection locale={locale} t={t} title={t.services.cta} defaultService={service.slug} />

      <section aria-labelledby="others-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="others-title" className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {t.servicePage.otherServices}
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug} className="flex">
                <ServiceCard locale={locale} t={t} service={s} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JsonLd data={serviceSchema(locale, service)} />
    </>
  )
}
