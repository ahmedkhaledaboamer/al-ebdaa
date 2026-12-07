'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

const format = (n: number) => n.toLocaleString('en')

/**
 * Counts up when scrolled into view. The final value is always in the HTML (visually hidden)
 * so search engines, screen readers and no-JS visitors get the real number.
 * Non-numeric values (e.g. an unfilled "[__]") are shown as-is.
 */
export function CountUp({ value }: { value: string }) {
  const target = Number(value)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -40px 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(0)

  useEffect(() => {
    if (Number.isNaN(target)) return
    if (reduce) return setN(target)
    if (!inView) return
    const c = animate(0, target, { duration: 1.6, ease: [0.23, 1, 0.32, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, reduce, target])

  if (Number.isNaN(target)) return <span className="text-gold-700">{value}</span>

  return (
    <span ref={ref} className="relative">
      <span className="sr-only">{format(target)}</span>
      <span aria-hidden>{format(n)}</span>
    </span>
  )
}
