import type { ReactNode } from 'react'
import Image, { type StaticImageData } from 'next/image'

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
  image,
  children,
}: {
  locale: Locale
  t: Dictionary
  title: string
  intro?: string
  /** Crumbs after Home; `path` is relative to the locale root. */
  crumbs: Crumb[]
  icon?: ReactNode
  /** Background photo that sets the scene for the page. */
  image?: StaticImageData
  children?: ReactNode
}) {
  const items: Crumb[] = [{ name: t.nav.home, path: '/' }, ...crumbs].map((c) => ({
    name: c.name,
    path: localePath(locale, c.path),
  }))
  return (
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-32 sm:pb-24 sm:pt-40 lg:pb-28">
      {image && (
        <>
          <Image
            src={image}
            alt=""
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-center saturate-[1.1]"
          />
          {/* Dark on the text side, letting the photo breathe on the other. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-r from-navy-900/90 via-navy-900/60 via-45% to-navy-900/10 rtl:bg-linear-to-l"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-900/70 via-transparent via-50% to-navy-900/35" />
        </>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute -end-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(201_162_75/0.2),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={items} label={t.servicePage.breadcrumbLabel} />
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {icon && <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">{icon}</span>}
            <h1 className="text-balance text-4xl font-bold leading-[1.25] tracking-tight text-white drop-shadow-[0_2px_14px_rgb(0_0_0/0.35)] sm:text-5xl">{title}</h1>
            {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>}
          </div>
          {children}
        </div>
      </div>
    </section>
  )
}
