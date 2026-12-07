import { notFound } from 'next/navigation'

/** Any unknown path under /ar or /en renders [locale]/not-found.tsx inside the site layout. */
export const dynamicParams = true

export default function CatchAll() {
  notFound()
}
