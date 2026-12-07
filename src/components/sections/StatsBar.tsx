import { Award, FileCheck2, SmilePlus, Users, type LucideIcon } from 'lucide-react'

import type { Dictionary } from '@/types'
import { cn } from '@/lib/utils'
import { CountUp } from '@/components/ui/CountUp'

/** One icon per stat, in dictionary order. */
const ICONS: LucideIcon[] = [Award, FileCheck2, Users, SmilePlus]

export function StatsBar({ t }: { t: Dictionary }) {
  return (
    <section aria-label="Stats" className="relative z-10 -mt-24 px-4 sm:px-6 lg:-mt-28 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[1.75rem] bg-linear-to-b from-white to-white/70 p-px shadow-[0_30px_60px_-30px_rgb(11_31_58/0.45)]">
        <dl className="grid grid-cols-2 overflow-hidden rounded-[calc(1.75rem-1px)] bg-white lg:grid-cols-4">
          {t.stats.map((s, i) => {
            const Icon = ICONS[i] ?? Award
            return (
              <div
                key={s.label}
                className={cn(
                  'group relative flex items-center gap-4 px-5 py-6 sm:px-7 sm:py-8',
                  i % 2 === 1 && 'border-s border-line',
                  i >= 2 && 'border-t border-line lg:border-t-0',
                  i === 2 && 'lg:border-s'
                )}
              >
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold-50 text-gold-700 ring-1 ring-gold/20 transition-colors duration-200 group-hover:bg-gold group-hover:text-navy-900 sm:flex">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-col">
                  <dt className="order-2 mt-1 text-sm leading-snug text-muted">{s.label}</dt>
                  <dd className="order-1 text-3xl font-extrabold leading-none tracking-tight text-navy tabular-nums sm:text-[2.5rem]">
                    <span dir="ltr" className="inline-flex items-baseline">
                      <CountUp value={s.value} />
                      <span className="ms-0.5 text-gold">{s.suffix}</span>
                    </span>
                  </dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>
    </section>
  )
}
