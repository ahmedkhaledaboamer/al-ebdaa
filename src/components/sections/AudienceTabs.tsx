'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Check, House, TrendingUp, type LucideIcon } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { localePath } from '@/lib/i18n/config'
import { whatsappHref } from '@/lib/site'
import { cn } from '@/lib/utils'
import { buttonClass } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
// Photos: Unsplash License (free for commercial use, no attribution required).
// residents: unsplash.com/photos/1hIysloHFZY · investors: U3CntDq16yY · business: 9JegD29HRPY
import residentsImg from '../../../public/images/audience-residents.jpg'
import investorsImg from '../../../public/images/audience-investors.jpg'
import businessImg from '../../../public/images/audience-business.jpg'

const VISUALS: Record<string, { icon: LucideIcon; image: StaticImageData; position: string }> = {
  residents: { icon: House, image: residentsImg, position: 'object-[center_30%]' },
  investors: { icon: TrendingUp, image: investorsImg, position: 'object-center' },
  business: { icon: BriefcaseBusiness, image: businessImg, position: 'object-center' },
}

const EASE = [0.23, 1, 0.32, 1] as const

export function AudienceTabs({ locale, audience }: { locale: Locale; audience: Dictionary['audience'] }) {
  const tabs = audience.tabs
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const tab = tabs[active]
  const visual = VISUALS[tab.id] ?? VISUALS.residents
  const count = tab.items.length.toLocaleString(locale === 'ar' ? 'ar-AE' : 'en')

  const onKey = (e: KeyboardEvent) => {
    const forward = locale === 'ar' ? 'ArrowLeft' : 'ArrowRight'
    const back = locale === 'ar' ? 'ArrowRight' : 'ArrowLeft'
    let next = active
    if (e.key === forward) next = (active + 1) % tabs.length
    else if (e.key === back) next = (active - 1 + tabs.length) % tabs.length
    else return
    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  const fade = (y = 8) => ({
    initial: reduce ? false : ({ opacity: 0, y } as const),
    animate: { opacity: 1, y: 0 },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -y },
    transition: { duration: 0.28, ease: EASE },
  })

  return (
    <section aria-labelledby="audience-title" className="relative overflow-hidden bg-gold-50 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(201_162_75/0.18)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white px-3.5 py-1.5 text-sm font-semibold text-gold-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            {audience.eyebrow}
          </span>
          <SectionHeading id="audience-title" title={audience.title} intro={audience.intro} align="center" className="mt-5" />
        </div>

        {/* Segmented control */}
        <div
          role="tablist"
          aria-labelledby="audience-title"
          onKeyDown={onKey}
          className="mx-auto mt-10 grid w-full max-w-2xl grid-cols-3 gap-1 rounded-2xl border border-gold/25 bg-white/80 p-1.5 shadow-soft backdrop-blur"
        >
          {tabs.map((tb, i) => {
            const Icon = VISUALS[tb.id]?.icon ?? House
            const selected = i === active
            return (
              <button
                key={tb.id}
                ref={(el) => {
                  refs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`tab-${tb.id}`}
                aria-selected={selected}
                aria-controls="audience-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  'relative flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-semibold transition-colors duration-150 sm:text-base',
                  selected ? 'text-white' : 'text-navy hover:bg-gold-50'
                )}
              >
                {selected && (
                  <motion.span
                    layoutId="audience-pill"
                    className="absolute inset-0 rounded-xl bg-navy shadow-[0_8px_20px_-10px_rgb(11_31_58/0.7)]"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
                <Icon className={cn('relative hidden h-4 w-4 sm:block', selected ? 'text-gold' : 'text-gold-700')} aria-hidden />
                <span className="relative whitespace-nowrap">{tb.label}</span>
              </button>
            )
          })}
        </div>

        {/* Panel */}
        <div
          id="audience-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          className="mt-10 grid overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-line lg:grid-cols-12"
        >
          <div className="relative min-h-72 overflow-hidden sm:min-h-96 lg:col-span-5 lg:min-h-[32rem]">
            <AnimatePresence initial={false}>
              <motion.div
                key={tab.id}
                className="absolute inset-0"
                initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Image
                  src={visual.image}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className={cn('object-cover', visual.position)}
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-linear-to-t from-navy-900/80 via-navy-900/10 to-transparent" />

            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={tab.id} {...fade(10)} className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-2.5 pe-4 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-navy-900">
                    <visual.icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-sm font-bold">{tab.label}</span>
                    <span className="text-xs text-white/75">
                      {count} {audience.servicesCount}
                    </span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col p-7 sm:p-10 lg:col-span-7 lg:p-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={tab.id} {...fade()} className="flex flex-1 flex-col">
                <h3 className="text-balance text-2xl font-bold leading-snug tracking-tight text-navy sm:text-3xl">
                  {tab.headline}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{tab.desc}</p>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {tab.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-xl border border-line bg-paper px-4 py-3.5 font-medium text-navy"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                        <Check className="h-3.5 w-3.5 text-gold-700" strokeWidth={3} aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-4 pt-10 sm:flex-row sm:items-center">
                  <a
                    href={whatsappHref(`${audience.cta} ${tab.label}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass('whatsapp', 'lg')}
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {audience.cta} {tab.label}
                  </a>
                  <Link
                    href={localePath(locale, '/services')}
                    className="group inline-flex items-center justify-center gap-2 px-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8"
                  >
                    {audience.allServices}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
