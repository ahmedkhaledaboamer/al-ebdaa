import type { MetadataRoute } from 'next'

import { site } from '@/lib/site'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name.ar} | ${site.name.en}`,
    short_name: site.name.ar,
    description: 'خدمات متابعة وتخليص المعاملات في دبي — Documents clearing in Dubai',
    start_url: '/ar',
    lang: 'ar',
    dir: 'rtl',
    display: 'standalone',
    background_color: '#f8f7f4',
    theme_color: site.themeColor,
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
