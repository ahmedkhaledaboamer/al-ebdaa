'use client'

import type { ReactNode } from 'react'
import { LazyMotion } from 'framer-motion'

const loadFeatures = () => import('./features').then((mod) => mod.default)

/**
 * Animation features are fetched after hydration instead of shipping in the first bundle.
 * `strict` makes any stray `motion.*` (full bundle) throw in development — use `m.*`.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  )
}
