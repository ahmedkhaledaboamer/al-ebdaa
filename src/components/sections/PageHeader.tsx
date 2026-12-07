import type { ReactNode } from 'react'

import type { Crumb, Dictionary, Locale } from '@/types'
import { localePath } from '@/lib/i18n/config'
import { Breadcrumbs } from '@/components/seo/Breadcrumbs'

/** Inner-page header: breadcrumbs (+ JSON-LD), the page's single H1, an intro and optional actions. */
export function PageHeader({
  locale,
  t,
  title,
  intro,
  crumbs,
  icon,
  children,
}: {
  locale: Locale
  t: Dictionary
  title: string
  intro?: string
  /** Crumbs after Home; `path` is relative to the locale root. */
  crumbs: Crumb[]
  icon?: ReactNode
  children?: ReactNode
}) {
  const items: Crumb[] = [{ name: t.nav.home, path: '/' }, ...crumbs].map((c) => ({
    name: c.name,
    path: localePath(locale, c.path),
  }))
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-28 sm:pb-20 sm:pt-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.2),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={items} label={t.servicePage.breadcrumbLabel} />
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {icon && <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">{icon}</span>}
            <h1 className="text-balance text-4xl font-bold leading-[1.25] tracking-tight text-white sm:text-5xl">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}
