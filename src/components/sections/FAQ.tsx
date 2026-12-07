import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { localePath } from '@/lib/i18n/config'
import { faqSchema } from '@/lib/schema'
import { Accordion } from '@/components/ui/Accordion'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { JsonLd } from '@/components/seo/JsonLd'

/** Server section; only the <Accordion> inside it is a client component. */
export function FAQ({ locale, t, showViewAll = true }: { locale: Locale; t: Dictionary; showViewAll?: boolean }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" title={t.faq.title} />
          {showViewAll && (
            <Link
              href={localePath(locale, '/faq')}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8"
            >
              {t.faq.viewAll}
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          )}
        </div>
        <div className="lg:col-span-8">
          <Accordion items={t.faq.items} />
        </div>
      </div>
      <JsonLd data={faqSchema(t.faq.items)} />
    </section>
  )
}
