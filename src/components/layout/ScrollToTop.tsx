'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// clsx, not cn(): tailwind-merge is not needed here and would ship ~9 KB to the browser.
import { clsx as cn } from 'clsx'

const R = 27
const CIRC = 2 * Math.PI * R

/** Back-to-top button whose gold ring and label show how far down the page the reader is. */
export function ScrollToTop({ label }: { label: string }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const el = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      const y = window.scrollY
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      setVisible(y > 300)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const percent = Math.round(progress * 100)

  return (
    <button
      type="button"
      aria-label={label}
      tabIndex={visible ? 0 : -1}
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
      }}
      className={cn(
        'group fixed bottom-24 start-4 z-30 h-16 w-16 rounded-full bg-white shadow-[0_14px_34px_-14px_rgb(11_31_58/0.55)] transition-[opacity,transform] duration-300 ease-out-strong lg:bottom-6 lg:start-6',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      )}
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
        <circle cx="32" cy="32" r={R} fill="none" stroke="#c9a24b" strokeOpacity="0.22" strokeWidth="4" />
        <circle
          cx="32"
          cy="32"
          r={R}
          fill="none"
          stroke="#c9a24b"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={CIRC * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-150 ease-out"
        />
      </svg>
      <span className="absolute inset-[7px] flex flex-col items-center justify-center rounded-full bg-navy text-gold transition-colors duration-200 group-hover:bg-navy-700">
        <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden />
        <span dir="ltr" className="mt-0.5 text-[11px] font-bold leading-none tabular-nums">
          {percent}%
        </span>
      </span>
    </button>
  )
}
