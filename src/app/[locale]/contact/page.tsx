import type { Metadata } from 'next'

import type { Locale, LocaleParams } from '@/types'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { buildMetadata } from '@/lib/seo'
import { site } from '@/lib/site'
import { PageHeader } from '@/components/sections/PageHeader'
import headerImage from '../../../../public/images/pages/contact.jpg'
import { ContactSection } from '@/components/sections/ContactSection'

/** Search-result snippet: who, where, how to reach us and when. */
const contactDescription = (locale: Locale) =>
  locale === 'ar'
    ? 'تواصل مع الإبداع المتميز لخدمات متابعة المعاملات في ' + site.address.street.ar + '، القصيص، دبي. اتصل ' + site.phoneDisplay + ' أو واتساب — من الاثنين إلى السبت، 9 صباحًا حتى 9 مساءً.'
    : 'Contact Al Ebdaa Al Motamayez Documents Clearing at ' + site.address.street.en + ', Al Qusais, Dubai. Call ' + site.phoneDisplay + ' or WhatsApp — Mon–Sat, 9 AM to 9 PM.'

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)
  return buildMetadata({ locale, t, path: '/contact', title: t.nav.contact, description: contactDescription(locale) })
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
