import { Check, Phone } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { telHref, whatsappHref } from '@/lib/site'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { HeroVisual } from './HeroVisual'

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-navy pb-36 pt-32 sm:pt-38 lg:pb-44 lg:pt-42">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="glow-drift absolute -top-40 end-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.28),transparent)]" />
        <div className="glow-drift absolute -bottom-48 start-[-15%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_70_111/0.7),transparent)] [animation-delay:-7s]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-7">
          <h1
            id="hero-title"
            className={`text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.6rem] ${
              locale === 'ar' ? 'leading-[1.35]' : 'leading-[1.1]'
            }`}
          >
            {t.hero.headlineLead}{' '}
            <span className="bg-linear-to-r from-gold via-[#e9cf8c] to-gold bg-clip-text text-transparent">
              {t.hero.headlineAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{t.hero.text}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'lg')}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.hero.ctaWhatsapp}
            </a>
            <a href={telHref} className={buttonClass('outlineLight', 'lg')}>
              <Phone className="h-4 w-4" aria-hidden />
              {t.hero.ctaCall}
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {t.hero.points.map((p) => (
              <li
                key={p}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm text-white/85"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold/15">
                  <Check className="h-3 w-3 text-gold" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <HeroVisual status={t.hero.status} imageAlt={t.hero.imageAlt} />
        </div>
      </div>
    </section>
  )
}
