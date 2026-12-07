import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import type { Crumb } from '@/types'
import { breadcrumbSchema } from '@/lib/schema'
import { JsonLd } from './JsonLd'

/** Visible breadcrumb trail plus BreadcrumbList JSON-LD. `path` values are full paths (with locale). */
export function Breadcrumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-white">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-white">
                  {c.name}
                </Link>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden />}
            </li>
          )
        })}
      </ol>
      <JsonLd data={breadcrumbSchema(items)} />
    </nav>
  )
}
