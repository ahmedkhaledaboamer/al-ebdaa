import type { HTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

type Tone = 'white' | 'paper' | 'navy' | 'dashed'

const tones: Record<Tone, string> = {
  white: 'border border-line bg-white shadow-soft',
  paper: 'border border-line bg-paper',
  navy: 'bg-navy text-white',
  dashed: 'border border-dashed border-navy/20 bg-paper',
}

export function Card({ tone = 'white', className, ...rest }: { tone?: Tone } & HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-3xl p-6 sm:p-8', tones[tone], className)} {...rest} />
}
