import { Phone } from 'lucide-react'

import { telHref, whatsappHref } from '@/lib/site'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** Sticky Call / WhatsApp bar on small screens. */
export function MobileBottomBar({ callLabel, whatsappLabel }: { callLabel: string; whatsappLabel: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-line bg-paper/90 p-3 backdrop-blur-xl lg:hidden">
      <a href={telHref} className="flex h-12 items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-white">
        <Phone className="h-4 w-4" aria-hidden />
        {callLabel}
      </a>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-whatsapp text-sm font-semibold text-navy-900"
      >
        <WhatsAppIcon className="h-5 w-5" />
        {whatsappLabel}
      </a>
    </div>
  )
}
