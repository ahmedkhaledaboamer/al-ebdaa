import type { HTMLAttributes } from 'react'

// clsx, not cn(): no conflicting classes here, and it keeps tailwind-merge out of the browser.
import { clsx as cn } from 'clsx'

type Tone = 'success' | 'gold' | 'navy'

const tones: Record<Tone, string> = {
  success: 'bg-whatsapp/20 text-[#9ff0c0]',
  gold: 'bg-gold-100 text-gold-700',
  navy: 'bg-navy text-white',
}

export function Badge({ tone = 'gold', className, ...rest }: { tone?: Tone } & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold', tones[tone], className)}
      {...rest}
    />
  )
}
