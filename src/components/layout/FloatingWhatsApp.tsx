import { whatsappHref } from '@/lib/site'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

/** Floating WhatsApp bubble on large screens (mobile uses MobileBottomBar). */
export function FloatingWhatsApp({ label }: { label: string }) {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="wa-pulse fixed bottom-6 end-6 z-30 hidden h-15 w-15 items-center justify-center rounded-full bg-whatsapp text-navy-900 shadow-[0_14px_30px_-10px_rgb(37_211_102/0.8)] transition-transform duration-150 ease-out-strong hover:scale-105 active:scale-95 lg:flex"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
