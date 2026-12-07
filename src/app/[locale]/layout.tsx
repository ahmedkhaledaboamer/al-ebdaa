import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { IBM_Plex_Sans_Arabic, Inter } from 'next/font/google'

import '../globals.css'

import { dirFor, isLocale, locales } from '@/lib/i18n/config'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { businessSchema, websiteSchema } from '@/lib/schema'
import { site } from '@/lib/site'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp'
import { MobileBottomBar } from '@/components/layout/MobileBottomBar'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { Preloader } from '@/components/layout/Preloader'
import { JsonLd } from '@/components/seo/JsonLd'
import { MotionProvider } from '@/components/motion/MotionProvider'

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
})

const latin = Inter({
  subsets: ['latin'],
  variable: '--font-latin',
  display: 'swap',
})

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const dynamicParams = false

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name.en,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48' },
      { url: '/icons/favicon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/icons/favicon-96.png?v=2', sizes: '96x96', type: 'image/png' },
      { url: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: '/icons/apple-touch-icon.png?v=2',
  },
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: 'device-width',
  initialScale: 1,
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = await getDictionary(locale)

  return (
    <html lang={locale} dir={dirFor(locale)} className={`${arabic.variable} ${latin.variable}`}>
      <body className="min-h-screen bg-paper text-ink">
        <Preloader label={t.buttons.loading} />
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t.buttons.skipToContent}
        </a>
        <div aria-hidden className="scroll-progress" />
        <MotionProvider>
          <Header locale={locale} t={{ nav: t.nav, buttons: t.buttons, brand: t.brand }} />
          <main id="main" className="pb-20 lg:pb-0">
            {children}
          </main>
          <Footer locale={locale} t={t} />
        </MotionProvider>
        <FloatingWhatsApp label={t.buttons.whatsappFloating} />
        <ScrollToTop label={t.buttons.backToTop} />
        <MobileBottomBar callLabel={t.buttons.call} whatsappLabel={t.buttons.whatsapp} />
        <JsonLd data={businessSchema(locale, t)} />
        <JsonLd data={websiteSchema(locale)} />
      </body>
    </html>
  )
}
