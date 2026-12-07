'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

import type { FaqItem } from '@/types'
// clsx, not cn(): tailwind-merge is not needed here and would ship ~9 KB to the browser.
import { clsx as cn } from 'clsx'

export function Accordion({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i
        const btn = `${base}-b${i}`
        const panel = `${base}-p${i}`
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-start text-lg font-semibold text-navy transition-colors duration-150 hover:text-navy-600"
              >
                {item.q}
                <span
                  aria-hidden
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-200 ease-out-strong',
                    isOpen ? 'rotate-45 border-gold bg-gold text-navy-900' : 'border-navy/15 text-navy'
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            {/* Always in the HTML (good for search engines); collapsed with a grid-rows transition. */}
            <div
              id={panel}
              role="region"
              aria-labelledby={btn}
              inert={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity] duration-200 ease-out-strong motion-reduce:transition-none',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-6 pe-14 leading-[1.9] text-muted">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
