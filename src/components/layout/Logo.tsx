import Image from 'next/image'

import type { Dictionary } from '@/types'
import logoMark from '../../../public/images/logo-mark.png'

/** Brand mark + name. On dark backgrounds the mark sits on a white tile so the navy lettering stays legible. */
export function Logo({ brand, tone = 'light' }: { brand: Dictionary['brand']; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  return (
    <span className="flex items-center gap-3">
      <span className={dark ? 'flex shrink-0 rounded-2xl bg-white px-2.5 py-1.5 shadow-[0_6px_18px_-8px_rgb(0_0_0/0.5)]' : 'flex shrink-0'}>
        <Image src={logoMark} alt={brand.logoAlt} priority sizes="96px" className={dark ? 'h-11 w-auto' : 'h-12 w-auto'} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`text-[0.95rem] font-bold tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>{brand.name}</span>
        <span
          className={`mt-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] rtl:normal-case rtl:tracking-normal ${
            dark ? 'text-gold/80' : 'text-gold-700'
          }`}
        >
          {brand.tagline}
        </span>
      </span>
    </span>
  )
}
