import { ArrowRight, BadgeCheck, FileUp, MessageCircleMore, SearchCheck, type LucideIcon } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { whatsappHref } from '@/lib/site'
import { cn } from '@/lib/utils'
import { buttonClass } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** One icon per step, in dictionary order. */
const ICONS: LucideIcon[] = [MessageCircleMore, FileUp, SearchCheck, BadgeCheck]

export function HowItWorks({ t }: { locale?: Locale; t: Dictionary; ringClass?: string }) {
  const steps = t.how.steps
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgb(201_162_75/0.12),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold-50 px-3.5 py-1.5 text-sm font-semibold text-gold-700">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
            {t.how.eyebrow}
          </span>
          <SectionHeading id="how-title" title={t.how.title} intro={t.how.intro} align="center" className="mt-5" />
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((step, i) => {
            const Icon = ICONS[i] ?? BadgeCheck
            const last = i === steps.length - 1
            const num = String(i + 1).padStart(2, '0')
            return (
              <Reveal as="li" key={step.title} delay={i * 0.07} className="relative flex">
                <article
                  className={cn(
                    'group relative flex w-full flex-col overflow-hidden rounded-3xl border p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out-strong hover:-translate-y-1 hover:shadow-lift',
                    last ? 'border-navy bg-navy text-white' : 'border-line bg-white hover:border-gold/60'
                  )}
                >
                  {/* Big outlined step number */}
                  <span
                    aria-hidden
                    className={cn(
                      'pointer-events-none absolute end-6 top-7 select-none text-5xl font-extrabold leading-none tracking-tight',
                      last ? 'text-white/20' : 'text-navy/10 transition-colors duration-300 group-hover:text-gold/40'
                    )}
                  >
                    {num}
                  </span>

                  <span
                    className={cn(
                      'relative flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300',
                      last
                        ? 'bg-gold text-navy-900'
                        : 'bg-gold-50 text-gold-700 ring-1 ring-gold/20 group-hover:bg-navy group-hover:text-gold group-hover:ring-navy'
                    )}
                  >
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>

                  <p className={cn('relative mt-8 text-sm font-semibold', last ? 'text-gold' : 'text-gold-700')}>
                    {t.how.stepLabel} <span dir="ltr">{num}</span>
                  </p>
                  <h3 className={cn('relative mt-1.5 text-xl font-bold', last ? 'text-white' : 'text-navy')}>{step.title}</h3>
                  <p className={cn('relative mt-3 leading-relaxed', last ? 'text-white/75' : 'text-muted')}>{step.text}</p>

                  {/* Progress bar along the bottom */}
                  <span aria-hidden className="relative mt-8 flex gap-1.5">
                    {steps.map((_, j) => (
                      <span
                        key={j}
                        className={cn(
                          'h-1 flex-1 rounded-full',
                          j <= i ? 'bg-gold' : last ? 'bg-white/15' : 'bg-line'
                        )}
                      />
                    ))}
                  </span>
                </article>

                {/* Connector arrow between cards (desktop) */}
                {!last && (
                  <span
                    aria-hidden
                    className="absolute -end-[1.4rem] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-gold-700 shadow-soft lg:flex"
                  >
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                )}
              </Reveal>
            )
          })}
        </ol>

        <Reveal className="mt-12">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-3xl sm:rounded-full border border-line bg-white p-2 ps-6 shadow-soft sm:flex-row">
            <p className="py-2 text-center font-semibold text-navy sm:text-start">{t.how.ctaText}</p>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('whatsapp', 'md', 'w-full sm:w-auto')}
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t.how.ctaButton}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
