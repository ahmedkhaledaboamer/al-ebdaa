export type NavKey = 'home' | 'about' | 'services' | 'whyUs' | 'howItWorks' | 'testimonials' | 'faq' | 'contact'

/**
 * Paths are relative to the locale root. Hash links point at sections on the home page.
 * `primary` items appear in the desktop header; all items appear in the mobile menu and footer.
 */
export const navItems: { key: NavKey; path: string; primary?: boolean }[] = [
  { key: 'home', path: '/', primary: true },
  { key: 'services', path: '/services', primary: true },
  { key: 'about', path: '/about', primary: true },
  { key: 'whyUs', path: '/#why-us' },
  { key: 'howItWorks', path: '/#how-it-works' },
  { key: 'testimonials', path: '/#testimonials' },
  { key: 'faq', path: '/faq', primary: true },
  { key: 'contact', path: '/contact', primary: true },
]
