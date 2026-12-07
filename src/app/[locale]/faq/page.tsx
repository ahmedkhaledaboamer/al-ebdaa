import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { faqSchema } from '@/lib/schema'
import { PageHeader } from '@/components/sections/PageHeader'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { Accordion } from '@/components/ui/Accordion'
import headerImage from '../../../../public/images/pages/faq.jpg'
import { JsonLd } from '@/components/seo/JsonLd'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return buildMetadata({ locale, t, path: '/faq', title: t.faq.title, description: t.faq.items.map((i) => i.q).join(' ') })
}

export default async function FaqPage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return (
    <>
      <PageHeader locale={locale} t={t} title={t.faq.title} intro={t.contact.text} crumbs={[{ name: t.nav.faq, path: '/faq' }]} image={headerImage} />
      <section aria-label={t.faq.title} className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Accordion items={t.faq.items} />
        </div>
      </section>
      <div className="pb-20 sm:pb-28">
        <ContactCTA t={t} />
      </div>
      <JsonLd data={faqSchema(t.faq.items)} />
    </>
  )
}
