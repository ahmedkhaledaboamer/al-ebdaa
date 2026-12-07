'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, Phone, X } from 'lucide-react'

import type { Dictionary, Locale } from '@/types'
import { navItems } from '@/lib/nav'
import { localePath } from '@/lib/i18n/config'
import { telHref, whatsappHref } from '@/lib/site'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Logo } from './Logo'

export function MobileMenu({
  open,
  onClose,
  locale,
  t,
  activePath,
}: {
  open: boolean
  onClose: () => void
  locale: Locale
  t: Pick<Dictionary, 'nav' | 'buttons' | 'brand'>
  activePath: string
}) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.home}
          className="fixed inset-0 z-50 flex flex-col bg-paper min-[1180px]:hidden"
          initial={reduce ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-line px-4 sm:px-6">
            <Logo brand={t.brand} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.buttons.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-navy"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4 sm:px-6">
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={localePath(locale, item.path)}
                    onClick={onClose}
                    aria-current={item.path === activePath ? 'page' : undefined}
                    className="flex items-center justify-between py-4 text-lg font-semibold text-navy"
                  >
                    {t.nav[item.key]}
                    <ChevronRight className="h-5 w-5 text-gold rtl:-scale-x-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid grid-cols-[1fr_1fr_auto] gap-2 border-t border-line p-4 sm:px-6">
            <a href={telHref} className={buttonClass('outline', 'lg', 'px-4')}>
              <Phone className="h-4 w-4" aria-hidden />
              {t.buttons.call}
            </a>
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'lg', 'px-4')}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.buttons.whatsapp}
            </a>
            <LanguageSwitcher locale={locale} label={t.buttons.switchLocale} ariaLabel={t.buttons.switchLocaleLabel} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
