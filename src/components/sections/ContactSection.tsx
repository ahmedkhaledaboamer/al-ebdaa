import type { ReactNode } from 'react'
import Image from 'next/image'
import { Clock, Mail, MapPin, Navigation, Phone, ShieldCheck } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { serviceOptions } from '@/lib/services'
import { mailHref, mapsEmbedUrl, site, tel2Href, telHref, whatsappHref } from '@/lib/site'
import { cn } from '@/lib/utils'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { ContactForm } from './ContactForm'
import officeImage from '../../../public/images/audience-business.jpg'

export function ContactSection({
  locale,
  t,
  title,
  intro,
  defaultService,
  hideHeading = false,
}: {
  locale: Locale
  t: Dictionary
  title?: string
  intro?: string
  defaultService?: string
  /** When the page header already carries the heading. */
  hideHeading?: boolean
}) {
  const info = t.contact.info
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={cn('relative scroll-mt-24 overflow-hidden', hideHeading ? 'py-14 sm:py-20' : 'py-20 sm:py-28')}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -end-40 top-10 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.12),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={hideHeading ? 'sr-only' : 'max-w-2xl'}>
          <h2 id="contact-title" className="text-balance text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl">
            {title ?? t.nav.contact}
          </h2>
          <p className="mt-4 text-lg text-muted">{intro ?? t.contact.text}</p>
        </div>

        <div className={cn('grid gap-6 lg:grid-cols-12', !hideHeading && 'mt-12')}>
          {/* Form */}
          <div className="relative rounded-[1.75rem] border border-line bg-white p-6 shadow-soft sm:p-10 lg:col-span-7">
            <div className="mb-8 flex items-start justify-between gap-4 border-b border-line pb-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-navy">{info.formTitle}</h3>
                <p className="mt-2 text-muted">{info.formSubtitle}</p>
              </div>
              <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-50 text-gold-700 ring-1 ring-gold/20 sm:flex">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
            </div>
            <ContactForm
              locale={locale}
              f={t.contact.form}
              serviceOptions={serviceOptions(locale)}
              defaultService={defaultService}
            />
            <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-muted">
              <ShieldCheck className="h-4 w-4 shrink-0 text-gold-700" aria-hidden />
              {info.privacy}
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Contact card with photo */}
          <div className="flex flex-1 flex-col overflow-hidden rounded-[1.75rem] bg-navy text-white shadow-lift">
            <div className="relative h-44 sm:h-52">
              <Image
                src={officeImage}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_35%]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/40 to-transparent" />
              <div className="absolute inset-x-6 bottom-4 sm:inset-x-8">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold rtl:tracking-normal">{info.visitUs}</p>
                <h3 className="mt-1 text-2xl font-bold">{info.title}</h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <InfoRow icon={<Phone className="h-4 w-4" aria-hidden />} label={info.phoneLabel}>
                <a href={telHref} dir="ltr" className="text-2xl font-bold tracking-tight text-white hover:text-gold">
                  {site.phoneDisplay}
                </a>
                <a href={tel2Href} dir="ltr" className="mt-1 text-lg font-semibold tracking-tight text-white/80 hover:text-gold">
                  {site.phone2Display}
                </a>
              </InfoRow>
              <InfoRow icon={<Mail className="h-4 w-4" aria-hidden />} label={info.emailLabel}>
                <a href={mailHref} dir="ltr" className="break-all text-white/90 hover:text-gold">
                  {site.email}
                </a>
              </InfoRow>
              <InfoRow icon={<MapPin className="h-4 w-4" aria-hidden />} label={info.addressLabel}>
                <span className="text-white/90">{info.address}</span>
              </InfoRow>
              <div className="relative h-52 overflow-hidden rounded-2xl ring-1 ring-white/15">
                <iframe
                  title={info.mapTitle}
                  src={mapsEmbedUrl(locale)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
                <a
                  href={site.maps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 end-3 inline-flex h-9 items-center gap-1.5 rounded-full bg-gold px-3.5 text-sm font-semibold text-navy-900 shadow-lift transition-transform duration-150 hover:scale-105"
                >
                  <Navigation className="h-4 w-4" aria-hidden />
                  {info.directions}
                </a>
              </div>
              <InfoRow icon={<Clock className="h-4 w-4" aria-hidden />} label={info.hoursLabel}>
                <span className="text-white/90">{info.hours}</span>
              </InfoRow>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/10 p-6 sm:px-8">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'md', 'w-full')}>
                <WhatsAppIcon className="h-4 w-4" />
                {t.buttons.whatsapp}
              </a>
              <a href={telHref} className={buttonClass('outlineLight', 'md', 'w-full')}>
                <Phone className="h-4 w-4" aria-hidden />
                {t.buttons.call}
              </a>
            </div>
          </div>

          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold ring-1 ring-white/10">
        {icon}
      </span>
      <div className="flex min-w-0 flex-col items-start">
        <p className="text-sm text-white/55">{label}</p>
        <div className="mt-1 flex flex-col items-start">{children}</div>
      </div>
    </div>
  )
}
