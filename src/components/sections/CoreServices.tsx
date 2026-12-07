import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { services, type Service } from '@/lib/services'
import { localePath } from '@/lib/i18n/config'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
// Business handshake — Unsplash License (free). https://unsplash.com/photos/NODOn-Mrams
import featuredImage from '../../../public/images/service-formation.jpg'

/** Bento spans for the 8 cards: 2+1+1 / 1+1+2 / 2+2 on large screens. */
const SPANS = [
  'lg:col-span-2',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
]

export function CoreServices({
  locale,
  t,
  showViewAll = true,
  hideHeading = false,
}: {
  locale: Locale
  t: Dictionary
  showViewAll?: boolean
  /** When the page header already carries this title as its H1. */
  hideHeading?: boolean
}) {
  return (
    <section
      id="services"
      aria-labelledby={hideHeading ? undefined : 'services-title'}
      aria-label={hideHeading ? t.services.title : undefined}
      className={cn('scroll-mt-24 bg-white/70', hideHeading ? 'py-14 sm:py-20' : 'py-20 sm:py-28')}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!hideHeading && (
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="services-title" title={t.services.title} intro={t.services.intro} />
            {showViewAll && (
              <Link
                href={localePath(locale, '/services')}
                className="inline-flex shrink-0 items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8"
              >
                {t.services.viewAll}
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
              </Link>
            )}
          </div>
        )}

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={Math.min(i, 6) * 0.04} className={`flex ${SPANS[i]}`}>
              <ServiceCard locale={locale} t={t} service={s} wide={SPANS[i] === 'lg:col-span-2'} featured={i === 0} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ServiceCard({
  locale,
  t,
  service,
  wide,
  featured,
}: {
  locale: Locale
  t: Dictionary
  service: Service
  wide?: boolean
  featured?: boolean
}) {
  const Icon = service.icon
  return (
    <Link
      href={localePath(locale, `/services/${service.slug}`)}
      className={cn(
        'group relative flex w-full flex-col overflow-hidden rounded-3xl border p-6 transition-[transform,box-shadow,border-color] duration-200 ease-out-strong hover:-translate-y-1 hover:shadow-lift sm:p-7',
        featured ? 'min-h-[19rem] border-navy bg-navy-900 text-white hover:border-gold' : 'border-line bg-paper hover:border-gold/70'
      )}
    >
      {featured && (
        <>
          <Image
            src={featuredImage}
            alt=''
            fill
            placeholder='blur'
            sizes='(min-width: 1024px) 640px, 100vw'
            className='object-cover object-[center_45%] transition-transform duration-700 ease-out-strong group-hover:scale-105'
          />
          <span aria-hidden className='absolute inset-0 bg-linear-to-r from-navy-900/95 via-navy-900/70 via-50% to-navy-900/20 rtl:bg-linear-to-l' />
          <span aria-hidden className='absolute inset-0 bg-linear-to-t from-navy-900/70 via-transparent to-transparent' />
        </>
      )}
      <span
        className={cn(
          'relative flex h-12 w-12 items-center justify-center rounded-full',
          featured ? 'bg-gold text-navy-900 shadow-lift' : 'bg-gold-100 text-gold-700'
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className={cn('relative mt-6 font-bold tracking-tight', wide ? 'text-2xl' : 'text-xl', featured ? 'text-white' : 'text-navy')}>
        {service.title[locale]}
      </h3>
      <p className={cn('relative mt-3 leading-relaxed', wide && 'max-w-md', featured ? 'text-white/85' : 'text-muted')}>
        {service.description[locale]}
      </p>
      <span className={cn('relative mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold', featured ? 'text-gold' : 'text-navy')}>
        {t.services.cta}
        <ArrowRight
          className="h-4 w-4 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  )
}
