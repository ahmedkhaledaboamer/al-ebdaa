import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { PageHeader } from '@/components/sections/PageHeader'
import { StatsBar } from '@/components/sections/StatsBar'
import { About } from '@/components/sections/About'
import { WhyUs } from '@/components/sections/WhyUs'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { GlobalReach } from '@/components/sections/GlobalReach'
import headerImage from '../../../../public/images/pages/about.jpg'
import { ContactCTA } from '@/components/sections/ContactCTA'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return buildMetadata({ locale, t, path: '/about', title: t.nav.about, description: t.footer.bio })
}

export default async function AboutPage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return (
    <>
      <div className="pb-24">
        <PageHeader locale={locale} t={t} title={t.about.title} crumbs={[{ name: t.nav.about, path: '/about' }]} image={headerImage} />
      </div>
      <StatsBar t={t} />
      <About locale={locale} t={t} showLink={false} hideTitle />
      <WhyUs t={t} />
      <HowItWorks locale={locale} t={t} />
      <GlobalReach locale={locale} t={t} />
      <div className="py-20 sm:py-28">
        <ContactCTA t={t} />
      </div>
    </>
  )
}
