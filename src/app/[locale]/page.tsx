import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { Hero } from '@/components/sections/Hero'
import { StatsBar } from '@/components/sections/StatsBar'
import { About } from '@/components/sections/About'
import { CoreServices } from '@/components/sections/CoreServices'
import { AdditionalServices } from '@/components/sections/AdditionalServices'
import { AudienceTabs } from '@/components/sections/AudienceTabs'
import { WhyUs } from '@/components/sections/WhyUs'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { GlobalReach } from '@/components/sections/GlobalReach'
import { Testimonials } from '@/components/sections/Testimonials'
import { FAQ } from '@/components/sections/FAQ'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { ContactSection } from '@/components/sections/ContactSection'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  return buildMetadata({ locale, t: await getDictionary(locale) })
}

export default async function HomePage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return (
    <>
      <Hero locale={locale} t={t} />
      <StatsBar t={t} />
      <About locale={locale} t={t} />
      <CoreServices locale={locale} t={t} />
      <AdditionalServices t={t} />
      <AudienceTabs locale={locale} audience={t.audience} />
      <WhyUs t={t} />
      <HowItWorks locale={locale} t={t} />
      <GlobalReach locale={locale} t={t} />
      <Testimonials t={t} />
      <FAQ locale={locale} t={t} />
      <ContactCTA t={t} />
      <ContactSection locale={locale} t={t} />
    </>
  )
}
