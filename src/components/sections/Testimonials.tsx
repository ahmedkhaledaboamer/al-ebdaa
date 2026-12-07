import { Info, Quote } from 'lucide-react'

import type { Dictionary } from '@/types'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Placeholder slots only. Replace with 3–6 real reviews; never publish invented ones. */
export function Testimonials({ t }: { t: Dictionary }) {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="testimonials-title" title={t.testimonials.title} />
        <p className="mt-6 flex max-w-3xl items-start gap-3 rounded-2xl border border-gold/40 bg-gold-50 p-4 text-sm leading-relaxed text-gold-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {t.testimonials.note}
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <li
              key={i}
              aria-label={`${t.testimonials.slotLabel} ${i + 1}`}
              className="flex flex-col rounded-3xl border border-dashed border-navy/20 bg-paper p-7"
            >
              <Quote className="h-6 w-6 text-gold rtl:-scale-x-100" aria-hidden />
              <p className="mt-4 text-lg leading-relaxed text-muted">{t.testimonials.slotQuote}</p>
              <div className="mt-auto flex items-center gap-3 border-t border-line pt-5">
                <span className="h-10 w-10 rounded-full border border-dashed border-navy/25" aria-hidden />
                <div>
                  <p className="font-semibold text-navy">{t.testimonials.slotName}</p>
                  <p className="text-sm text-muted">{t.testimonials.slotMeta}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
