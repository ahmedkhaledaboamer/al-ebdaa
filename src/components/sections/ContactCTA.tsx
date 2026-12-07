import Image from 'next/image'
import { Phone } from 'lucide-react'

import type { Dictionary } from '@/types'
import { telHref, whatsappHref } from '@/lib/site'
import { buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
// Downtown Dubai skyline with Burj Khalifa — Unsplash License (free, no attribution required).
// https://unsplash.com/photos/burj-khalifa-skyline-in-dubai-aKj9uDanF18
import uaeImage from '../../../public/images/cta-uae.jpg'

export function ContactCTA({ t }: { t: Dictionary }) {
  return (
    <section aria-labelledby="cta-title" className="px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-20 shadow-lift sm:px-12 sm:py-28 lg:px-16 lg:py-32">
        <Image
          src={uaeImage}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1280px) 1280px, 100vw"
          className="object-cover object-[center_58%] brightness-[1.15] saturate-[1.15]"
        />
        {/* Darker behind the text, letting the landmark show through on the other side. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-navy-900/90 via-navy-900/45 via-45% to-transparent to-75% rtl:bg-linear-to-l"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy-900/55 via-transparent via-45% to-transparent" />

        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="cta-title"
              className="text-balance text-3xl font-bold leading-[1.25] tracking-tight text-white drop-shadow-[0_2px_12px_rgb(0_0_0/0.35)] sm:text-5xl"
            >
              {t.contact.title}
            </h2>
            <p className="mt-5 text-lg text-white/85">{t.contact.text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass('whatsapp', 'lg')}>
              <WhatsAppIcon className="h-5 w-5" />
              {t.hero.ctaWhatsapp}
            </a>
            <a href={telHref} className={buttonClass('outlineLight', 'lg', 'bg-navy-900/40 backdrop-blur-md')}>
              <Phone className="h-4 w-4" aria-hidden />
              {t.hero.ctaCall}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
