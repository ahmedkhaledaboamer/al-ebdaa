'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, Phone } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { navItems } from '@/lib/nav'
import { localePath } from '@/lib/i18n/config'
import { site, telHref, whatsappHref } from '@/lib/site'
import { cn } from '@/lib/utils'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MobileMenu } from './MobileMenu'
import logoMark from '../../../public/images/logo-mark.png'

type HeaderDict = Pick<Dictionary, 'nav' | 'buttons' | 'brand'>

/** Path after the locale, with /services/x collapsed to /services so the parent stays active. */
function sectionOf(pathname: string) {
  const rest = '/' + pathname.split('/').slice(2).join('/')
  if (rest === '/') return '/'
  return '/' + rest.split('/')[1]
}

/** Floating white pill header that sits over each page's navy opening section. */
export function Header({ locale, t }: { locale: Locale; t: HeaderDict }) {
  const pathname = usePathname() || `/${locale}`
  const activePath = sectionOf(pathname)
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={cn(
            'pointer-events-auto mx-auto flex h-16 max-w-7xl items-center gap-3 rounded-full border bg-white/95 ps-2.5 pe-2.5 backdrop-blur-xl transition-[box-shadow,border-color,background-color] duration-300 sm:ps-3',
            scrolled
              ? 'border-line bg-white shadow-[0_18px_50px_-22px_rgb(11_31_58/0.45)]'
              : 'border-white/60 shadow-[0_10px_40px_-18px_rgb(0_0_0/0.45)]'
          )}
        >
          <Link href={localePath(locale)} className="flex shrink-0 items-center rounded-full pe-2 ps-1.5" aria-label={t.brand.name}>
            <Image src={logoMark} alt={t.brand.logoAlt} priority className="h-14 w-auto" sizes="96px" />
          </Link>

          <nav aria-label="Main" className="hidden flex-1 justify-center min-[1180px]:flex">
            <ul className="flex items-center gap-0.5 rounded-full bg-paper p-1 ring-1 ring-line/70">
              {navItems.map((item) => {
                const active = item.path === activePath
                return (
                  <li key={item.key} className="relative">
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden
                        className="absolute inset-0 rounded-full bg-navy shadow-[0_6px_16px_-8px_rgb(11_31_58/0.7)]"
                        transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Link
                      href={localePath(locale, item.path)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'relative block whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors duration-150 xl:px-3.5 xl:text-sm',
                        active ? 'text-white' : 'text-navy/70 hover:bg-white hover:text-navy'
                      )}
                    >
                      {t.nav[item.key]}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-2 min-[1180px]:ms-0">
            <a
              href={telHref}
              aria-label={`${t.buttons.call} ${site.phoneDisplay}`}
              className="group hidden rounded-full sm:flex"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold-50 text-gold-700 ring-1 ring-gold/25 transition-colors duration-150 group-hover:bg-gold group-hover:text-navy-900">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
            </a>
            <LanguageSwitcher
              locale={locale}
              label={t.buttons.switchLocale}
              ariaLabel={t.buttons.switchLocaleLabel}
              tone="light"
            />
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass('whatsapp', 'md', 'hidden h-11 px-5 sm:inline-flex')}
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t.buttons.whatsapp}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.buttons.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition-colors duration-150 hover:bg-navy-700 min-[1180px]:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>
      {/* Outside the header: its backdrop-filter would trap a fixed child. */}
      <MobileMenu open={open} onClose={close} locale={locale} t={t} activePath={activePath} />
    </>
  )
}
