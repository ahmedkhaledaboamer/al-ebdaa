'use client'

import { useEffect, useRef, useState } from 'react'

const format = (n: number) => n.toLocaleString('en')
/** Same curve as the rest of the site: cubic-bezier(0.23, 1, 0.32, 1) ≈ easeOutQuint. */
const ease = (t: number) => 1 - Math.pow(1 - t, 5)

/**
 * Counts up when scrolled into view. The final value is always in the HTML (visually hidden)
 * so search engines, screen readers and no-JS visitors get the real number.
 * Non-numeric values (e.g. an unfilled "[__]") are shown as-is.
 */
export function CountUp({ value }: { value: string }) {
  const target = Number(value)
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (Number.isNaN(target) || !el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver === 'undefined') {
      setN(target)
      return
    }
    let frame = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1600)
        setN(Math.round(ease(t) * target))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          run()
        }
      },
      { rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  if (Number.isNaN(target)) return <span className="text-gold-700">{value}</span>

  return (
    <span ref={ref} className="relative">
      <span className="sr-only">{format(target)}</span>
      <span aria-hidden>{format(n)}</span>
    </span>
  )
}
