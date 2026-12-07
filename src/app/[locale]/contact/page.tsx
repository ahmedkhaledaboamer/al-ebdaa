import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { PageHeader } from '@/components/sections/PageHeader'
import headerImage from '../../../../public/images/pages/contact.jpg'
import { ContactSection } from '@/components/sections/ContactSection'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return buildMetadata({ locale, t, path: '/contact', title: t.nav.contact, description: t.contact.text })
}

export default async function ContactPage({ params }: LocaleParams) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return (
    <>
      <PageHeader
        locale={locale}
        t={t}
        title={t.contact.title}
        intro={t.contact.text}
        crumbs={[{ name: t.nav.contact, path: '/contact' }]}
        image={headerImage}
      />
      <ContactSection locale={locale} t={t} title={t.nav.contact} hideHeading />
    </>
  )
}
