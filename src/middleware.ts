import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, isLocale, localeCookie } from '@/lib/i18n/config'
import type { Locale } from '@/types'

/** Arabic is the default; English only when the visitor chose it via the language switcher. */
function detectLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(localeCookie)?.value
  return isLocale(cookie) ? cookie : defaultLocale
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
