import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { navItems } from '@/lib/nav'
import { services } from '@/lib/services'
import { localePath } from '@/lib/i18n/config'
import { mailHref, site, tel2Href, telHref, whatsappHref } from '@/lib/site'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const heading = 'text-sm font-semibold text-gold'
  const link = 'text-sm text-white/70 transition-colors duration-150 hover:text-white'
  return (
    <footer className="bg-navy-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo brand={t.brand} tone="dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{t.footer.bio}</p>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-white/60">{t.footer.language}</span>
            <LanguageSwitcher
              locale={locale}
              label={t.buttons.switchLocale}
              ariaLabel={t.buttons.switchLocaleLabel}
              tone="dark"
            />
          </div>
        </div>

        <nav aria-label={t.footer.quickLinks} className="lg:col-span-2">
          <h2 className={heading}>{t.footer.quickLinks}</h2>
          <ul className="mt-4 space-y-2.5">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link href={localePath(locale, item.path)} className={link}>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.servicesLabel} className="lg:col-span-3">
          <h2 className={heading}>{t.footer.servicesLabel}</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={localePath(locale, `/services/${s.slug}`)} className={link}>
                  {s.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={heading}>{t.footer.contactLabel}</h2>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a href={telHref} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span dir="ltr">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={tel2Href} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span dir="ltr">{site.phone2Display}</span>
              </a>
            </li>
            <li>
              <a href={mailHref} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span dir="ltr" className="break-all">{site.email}</span>
              </a>
            </li>
            <li>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/80 hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-whatsapp" />
                {t.buttons.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {t.contact.info.address}
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              {t.contact.info.hours}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-white/60 sm:px-6 lg:px-8">{t.footer.copyright}</p>
      </div>
    </footer>
  )
}
