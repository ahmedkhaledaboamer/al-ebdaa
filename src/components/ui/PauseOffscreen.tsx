'use client'

import { useEffect, useRef } from 'react'

/**
 * Drop inside a section with looping animations: while the section is off-screen its CSS
 * animations (`.is-offscreen` in globals.css) and SVG/SMIL animations are paused, so they
 * cost nothing until the visitor scrolls to them.
 */
export function PauseOffscreen() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const section = ref.current?.parentElement
    if (!section || typeof IntersectionObserver === 'undefined') return
    const svgs = Array.from(section.querySelectorAll('svg'))
    const set = (visible: boolean) => {
      section.classList.toggle('is-offscreen', !visible)
      svgs.forEach((svg) => (visible ? svg.unpauseAnimations() : svg.pauseAnimations()))
    }
    const io = new IntersectionObserver((entries) => set(entries[entries.length - 1].isIntersecting))
    io.observe(section)
    return () => io.disconnect()
  }, [])

  return <span ref={ref} hidden />
}
