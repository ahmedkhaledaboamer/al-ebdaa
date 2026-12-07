import type { AnchorHTMLAttributes } from 'react'

import { cn } from '@/lib/utils'

type Variant = 'whatsapp' | 'gold' | 'navy' | 'outline' | 'outlineLight'
type Size = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out-strong active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  whatsapp: 'bg-whatsapp text-navy-900 shadow-[0_10px_24px_-12px_rgb(37_211_102/0.7)] hover:bg-[#2fe072]',
  gold: 'bg-gold text-navy-900 hover:bg-[#d4b061]',
  navy: 'bg-navy text-white hover:bg-navy-700',
  outline: 'border border-navy/20 bg-white/60 text-navy hover:border-gold hover:bg-white',
  outlineLight: 'border border-white/25 text-white hover:border-gold hover:bg-white/5',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

export function buttonClass(variant: Variant = 'navy', size: Size = 'md', className?: string) {
  return cn(base, variants[variant], sizes[size], className)
}

/** An external, tel: or wa.me action styled as a button. */
export function ButtonLink({
  variant,
  size,
  className,
  ...rest
}: { variant?: Variant; size?: Size } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={buttonClass(variant, size, className)} {...rest} />
}
