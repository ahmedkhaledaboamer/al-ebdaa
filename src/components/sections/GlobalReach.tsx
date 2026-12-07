import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import type { LabelPlacement } from '@/lib/locations'
import { localePath } from '@/lib/i18n/config'
import { whatsappHref } from '@/lib/site'
import { getReachMap } from '@/lib/worldMap'
import { buttonClass } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { PauseOffscreen } from '@/components/ui/PauseOffscreen'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

const GOLD = '#c9a24b'
const SKY = '#7cc4ff'

/** Label offset (in map units) and text-anchor for each placement. */
const LABEL: Record<LabelPlacement, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  top: { dx: 0, dy: -1.6, anchor: 'middle' },
  bottom: { dx: 0, dy: 2.9, anchor: 'middle' },
  left: { dx: -1.3, dy: 0.6, anchor: 'end' },
  right: { dx: 1.3, dy: 0.6, anchor: 'start' },
}

export function GlobalReach({ locale, t }: { locale: Locale; t: Dictionary }) {
  const r = t.reach
  const map = getReachMap()
  const { hub } = map

  return (
    <section aria-labelledby="reach-title" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <PauseOffscreen />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 start-[-10%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(36_70_111/0.55),transparent)]" />
        <div className="glow-drift absolute -bottom-40 end-[5%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.16),transparent)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <Reveal className="lg:col-span-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold rtl:tracking-normal">{r.eyebrow}</p>
          <h2
            id="reach-title"
            className="mt-4 text-balance text-3xl font-bold leading-[1.25] tracking-tight sm:text-4xl lg:text-[2.75rem]"
          >
            {r.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/70">{r.text}</p>

          <ul className="mt-8 space-y-3">
            {r.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={3} aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'lg')}>
              <WhatsAppIcon className="h-5 w-5" />
              {r.ctaWhatsapp}
            </a>
            <Link href={localePath(locale, '/contact')} className={buttonClass('outlineLight', 'lg', 'group')}>
              {r.ctaContact}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                aria-hidden
              />
            </Link>
          </div>
        </Reveal>

        <div className="relative lg:col-span-7">
          {/* Land dots: a cached file, lazy-loaded so it never competes with the top of the page. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
          <img
            src="/reach-dots.svg"
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
            width={map.width}
            height={map.height}
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
          <svg
            viewBox={`0 0 ${map.width} ${map.height}`}
            role="img"
            aria-label={r.mapLabel}
            direction="ltr"
            className="relative h-auto w-full overflow-visible"
          >
            <defs>
              {map.cities.map((c) => (
                <linearGradient
                  key={c.id}
                  id={`arc-${c.id}`}
                  gradientUnits="userSpaceOnUse"
                  x1={c.x}
                  y1={c.y}
                  x2={hub.x}
                  y2={hub.y}
                >
                  <stop offset="0" stopColor={c.gcc ? GOLD : SKY} stopOpacity="0.15" />
                  <stop offset="1" stopColor={c.gcc ? GOLD : SKY} stopOpacity="0.9" />
                </linearGradient>
              ))}
              <radialGradient id="hub-glow">
                <stop offset="0" stopColor={GOLD} stopOpacity="0.55" />
                <stop offset="1" stopColor={GOLD} stopOpacity="0" />
              </radialGradient>
            </defs>


            {/* Arcs */}
            <g fill="none" strokeLinecap="round">
              {map.cities.map((c) => (
                <path key={c.id} d={c.arc} stroke={`url(#arc-${c.id})`} strokeWidth={c.gcc ? 0.2 : 0.14} />
              ))}
            </g>

            {/* Travelling sparks (hidden for reduced motion) */}
            <g className="motion-reduce:hidden">
              {map.cities.map((c, i) => (
                <circle key={c.id} r={c.gcc ? 0.38 : 0.3} fill={c.gcc ? GOLD : SKY} opacity="0">
                  <animateMotion dur={`${3.2 + (i % 4) * 0.5}s`} begin={`${(i * 0.37) % 3}s`} repeatCount="indefinite" path={c.arc} />
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={`${3.2 + (i % 4) * 0.5}s`} begin={`${(i * 0.37) % 3}s`} repeatCount="indefinite" />
                </circle>
              ))}
            </g>

            {/* Cities */}
            {map.cities.map((c) => {
              const l = LABEL[c.label]
              return (
                <g key={c.id}>
                  <circle cx={c.x} cy={c.y} r="0.6" fill="#071427" stroke={c.gcc ? GOLD : 'white'} strokeWidth="0.2" />
                  <text
                    x={c.x + l.dx}
                    y={c.y + l.dy}
                    textAnchor={l.anchor}
                    fontSize="1.75"
                    fontWeight={c.gcc ? 700 : 500}
                    fill={c.gcc ? GOLD : 'white'}
                    fillOpacity={c.gcc ? 1 : 0.75}
                    paintOrder="stroke"
                    stroke="#071427"
                    strokeWidth="0.55"
                    strokeLinejoin="round"
                  >
                    {c.name[locale]}
                  </text>
                </g>
              )
            })}

            {/* Hub */}
            <circle cx={hub.x} cy={hub.y} r="3.2" fill="url(#hub-glow)" />
            <circle cx={hub.x} cy={hub.y} r="1.1" fill="none" stroke={GOLD} strokeWidth="0.12" className="reach-pulse" />
            <circle cx={hub.x} cy={hub.y} r="0.85" fill={GOLD} />
            <circle cx={hub.x} cy={hub.y} r="0.35" fill="#071427" />
            <text
              x={hub.x - 1.6}
              y={hub.y + 3.6}
              textAnchor="middle"
              fontSize="2.3"
              fontWeight={800}
              fill="white"
              paintOrder="stroke"
              stroke="#071427"
              strokeWidth="0.6"
              strokeLinejoin="round"
            >
              {hub.name[locale]}
            </text>
          </svg>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70 lg:justify-end">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-gold bg-navy-900" aria-hidden />
              {r.legendGcc}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-white/80 bg-navy-900" aria-hidden />
              {r.legendOther}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
