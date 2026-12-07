import Image from 'next/image'
import {
  ArrowUpRight,
  Baby,
  BriefcaseBusiness,
  Car,
  CarFront,
  Fingerprint,
  HeartPulse,
  IdCard,
  KeyRound,
  Landmark,
  Languages,
  PlaneTakeoff,
  RefreshCcw,
  Stamp,
  Tag,
  TrafficCone,
  type LucideIcon,
} from 'lucide-react'

import type { Dictionary } from '@/types'
import { whatsappHref } from '@/lib/site'
import { buttonClass } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import ctaImage from '../../../public/images/services-cta.jpg'

/** One icon per entry in dictionary.additional.items, in the same order. */
const ICONS: LucideIcon[] = [
  RefreshCcw, // trade license renewal
  PlaneTakeoff, // visit visas
  HeartPulse, // health insurance
  CarFront, // vehicle insurance
  Stamp, // attestation
  Languages, // legal translation
  Tag, // trademark
  Landmark, // bank accounts
  IdCard, // Emirates ID
  Fingerprint, // Emirates ID for GCC nationals
  KeyRound, // tenancy / Ejari
  Baby, // newborn registration
  TrafficCone, // traffic fines
  Car, // vehicle ownership renewal & traffic certificates
  BriefcaseBusiness, // PRO services
]

export function AdditionalServices({ t }: { t: Dictionary }) {
  const a = t.additional
  return (
    <section aria-labelledby="additional-title" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -start-40 top-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.12),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-50 px-3.5 py-1.5 text-sm font-semibold text-gold-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            {a.eyebrow}
          </span>
          <h2
            id="additional-title"
            className="mt-5 text-balance text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]"
          >
            {a.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{a.intro}</p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Photo + CTA panel */}
          <Reveal className="flex lg:col-span-4">
            <div className="relative flex min-h-[24rem] w-full flex-col justify-end overflow-hidden rounded-3xl bg-navy p-7 text-white shadow-lift sm:p-8">
              <Image
                src={ctaImage}
                alt=""
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover object-[center_40%] brightness-[1.45] contrast-[1.05] saturate-[1.25]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy-900/95 via-navy-900/50 via-40% to-transparent to-70%" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
                  <WhatsAppIcon className="h-6 w-6 text-whatsapp" />
                </span>
                <h3 className="mt-5 text-2xl font-bold leading-snug">{a.ctaTitle}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{a.ctaText}</p>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass('whatsapp', 'lg', 'mt-7 w-full')}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {a.ctaButton}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Service cards */}
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-8">
            {a.items.map((item, i) => {
              const Icon = ICONS[i] ?? BriefcaseBusiness
              return (
                <Reveal as="li" key={item} delay={Math.min(i, 8) * 0.03} className="flex sm:last:odd:col-span-2">
                  <a
                    href={whatsappHref(`${t.servicePage.whatsappMessage}${item}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item} — ${a.ask}`}
                    className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-[transform,box-shadow,border-color] duration-200 ease-out-strong hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-soft sm:p-5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-700 ring-1 ring-gold/15 transition-colors duration-200 group-hover:bg-navy group-hover:text-gold group-hover:ring-navy">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1 font-semibold leading-snug text-navy">{item}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted/50 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-700 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
