'use client'

import type { ReactNode } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { BadgeCheck, Building2, Crown } from 'lucide-react'

import type { Dictionary } from '@/types'
import { Badge } from '@/components/ui/Badge'
import heroImage from '../../../public/images/hero-dubai.jpg'

export function HeroVisual({ status: s, imageAlt }: { status: Dictionary['hero']['status']; imageAlt: string }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
      <div className="absolute inset-0 overflow-hidden rounded-[2rem] ring-1 ring-white/10">
        <Image
          src={heroImage}
          alt={imageAlt}
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/10 to-transparent" />
      </div>

      <Float delay={0} className="absolute start-[-4%] top-[10%] sm:start-[-8%]">
        <GlassCard
          icon={<BadgeCheck className="h-5 w-5 text-[#7fe0a6]" aria-hidden />}
          title={s.residency}
          meta={s.today}
          badge={s.done}
        />
      </Float>

      <Float delay={0.8} className="absolute end-[-4%] top-[42%] sm:end-[-8%]">
        <GlassCard icon={<Building2 className="h-5 w-5 text-gold" aria-hidden />} title={s.license} badge={s.done} />
      </Float>

      <Float delay={1.6} className="absolute inset-x-5 bottom-6 sm:inset-x-8">
        <div className="rounded-2xl border border-white/20 bg-white/10 p-4 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold/20">
              <Crown className="h-5 w-5 text-gold" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{s.golden}</p>
              <p className="text-xs text-white/70">{s.goldenState}</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
            <Progress />
          </div>
        </div>
      </Float>
    </div>
  )
}

function GlassCard({ icon, title, meta, badge }: { icon: ReactNode; title: string; meta?: string; badge: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-3 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">{icon}</span>
      <div className="min-w-0">
        <p className="whitespace-nowrap text-sm font-semibold">{title}</p>
        {meta && <p className="text-xs text-white/65">{meta}</p>}
      </div>
      <Badge tone="success" className="ms-2">
        {badge}
      </Badge>
    </div>
  )
}

function Float({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={reduce ? undefined : { opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.3, delay: 0.15 + delay * 0.1, ease: [0.23, 1, 0.32, 1] },
        y: { duration: 6, delay, repeat: Infinity, ease: 'easeInOut' },
      }}
    >
      {children}
    </motion.div>
  )
}

function Progress() {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="h-full rounded-full bg-gold ltr:origin-left rtl:origin-right"
      initial={reduce ? false : { scaleX: 0.2 }}
      animate={{ scaleX: 0.68 }}
      transition={{ duration: 0.3, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
    />
  )
}
