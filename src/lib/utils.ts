import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatNumber = (n: number, locale: string) => n.toLocaleString(locale === 'ar' ? 'ar-AE' : 'en')

// Contact validation lives in its own module so the client form does not pull in tailwind-merge.
export { validateContact, type ContactErrors } from './contact'
