import { BellRing, Landmark, Languages, Lock, Receipt, Zap, type LucideIcon } from 'lucide-react'

import type { Dictionary } from '@/types'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const ICONS: Record<string, LucideIcon> = {
  zap: Zap,
  receipt: Receipt,
  landmark: Landmark,
  lock: Lock,
  bell: BellRing,
  languages: Languages,
}

export function WhyUs({ t }: { t: Dictionary }) {
  return (
    <section id="why-us" aria-labelledby="why-title" className="relative scroll-mt-24 overflow-hidden bg-navy py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(201_162_75/0.16)_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="why-title" title={t.whyUs.title} tone="dark" />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {t.whyUs.items.map((item, i) => {
            const Icon = ICONS[item.icon] ?? Zap
            return (
              <Reveal as="li" key={item.title} delay={i * 0.04} className="bg-navy p-7 sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-white/70">{item.text}</p>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
