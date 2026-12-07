import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale, localeCookie } from '@/lib/i18n/config'
import type { Locale } from '@/types'

/** Cookie (set by the language switcher) → Accept-Language → default (ar). */
function detectLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(localeCookie)?.value
  if (isLocale(cookie)) return cookie

  const header = req.headers.get('accept-language') ?? ''
  const preferred = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { lang: tag.toLowerCase().split('-')[0], q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
    .find((p) => isLocale(p.lang))
  return (preferred?.lang as Locale) ?? defaultLocale
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split('/')[1]

  if (isLocale(first)) return NextResponse.next()

  const url = req.nextUrl.clone()
  url.pathname = `/${detectLocale(req)}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  // Skip API routes, Next internals, metadata routes and any file with an extension.
  matcher: ['/((?!api|_next|opengraph-image|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)'],
}
