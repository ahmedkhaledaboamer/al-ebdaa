import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { localePath } from '@/lib/i18n/config'
import { Reveal } from '@/components/ui/Reveal'
import aboutImage from '../../../public/images/about-team.jpg'

export function About({
  locale,
  t,
  showLink = true,
  hideTitle = false,
}: {
  locale: Locale
  t: Dictionary
  showLink?: boolean
  /** When the page header already carries this title as its H1. */
  hideTitle?: boolean
}) {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="lg:col-span-5">
          <Image
            src={aboutImage}
            alt={t.about.imageAlt}
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft lg:aspect-[4/5]"
          />
        </Reveal>

        <Reveal className="lg:col-span-7" delay={0.05}>
          {hideTitle ? (
            <span id="about-title" className="sr-only">
              {t.about.title}
            </span>
          ) : (
            <h2
              id="about-title"
              className="text-balance text-3xl font-bold leading-[1.25] tracking-tight text-navy sm:text-4xl lg:text-[2.75rem]"
            >
              {t.about.title}
            </h2>
          )}
          <p className={`text-lg leading-[1.9] ${hideTitle ? 'text-xl text-ink' : 'mt-6 text-muted'}`}>{t.about.body}</p>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-gold-700">{t.about.visionLabel}</h3>
              <p className="mt-2 text-lg font-semibold leading-relaxed text-navy">{t.about.vision}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gold-700">{t.about.missionLabel}</h3>
              <p className="mt-2 leading-relaxed text-ink">{t.about.mission}</p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gold-700">{t.about.valuesLabel}</h3>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {t.about.values.map((v) => (
                <li key={v} className="flex items-center gap-2 font-semibold text-navy">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
                  {v}
                </li>
              ))}
            </ul>
          </div>

          {showLink && (
            <Link
              href={localePath(locale, '/about')}
              className="group mt-10 inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8"
            >
              {t.about.readMore}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                aria-hidden
              />
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  )
}
