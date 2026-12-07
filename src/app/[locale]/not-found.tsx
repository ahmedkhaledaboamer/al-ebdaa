import { getDictionary } from '@/lib/i18n/getDictionary'
import { NotFoundContent } from '@/components/sections/NotFoundContent'

/**
 * not-found.tsx receives no params, so both locales' strings are passed down and the
 * client picks one from the URL. Reading headers() here would make every page dynamic.
 */
export default async function NotFound() {
  const [ar, en] = await Promise.all([getDictionary('ar'), getDictionary('en')])
  return <NotFoundContent strings={{ ar: ar.notFound, en: en.notFound }} />
}
