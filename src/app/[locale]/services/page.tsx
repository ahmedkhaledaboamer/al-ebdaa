import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { PageHeader } from '@/components/sections/PageHeader'
import { CoreServices } from '@/components/sections/CoreServices'
import { AdditionalServices } from '@/components/sections/AdditionalServices'
import { AudienceTabs } from '@/components/sections/AudienceTabs'
import headerImage from '../../../../public/images/pages/services.jpg'
import { ContactCTA } from '@/components/sections/ContactCTA'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return buildMetadata({ locale, t, path: '/services', title: t.services.title, description: t.meta.description })
}

export default async function ServicesPage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return (
    <>
      <PageHeader
        locale={locale}
        t={t}
        title={t.services.title}
        intro={t.services.intro}
        crumbs={[{ name: t.nav.services, path: '/services' }]}
        image={headerImage}
      />
      <CoreServices locale={locale} t={t} showViewAll={false} hideHeading />
      <AdditionalServices t={t} />
      <AudienceTabs locale={locale} audience={t.audience} />
      <div className="py-20 sm:py-28">
        <ContactCTA t={t} />
      </div>
    </>
  )
}
