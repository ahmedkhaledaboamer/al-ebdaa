import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

import type { ContactPayload } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatNumber = (n: number, locale: string) => n.toLocaleString(locale === 'ar' ? 'ar-AE' : 'en')

export type ContactErrors = Partial<Record<'name' | 'phone' | 'email', 'required' | 'invalidPhone' | 'invalidEmail'>>

/** Shared by the contact form (client) and /api/contact (server). Returns message keys. */
export function validateContact(data: Partial<ContactPayload>): ContactErrors {
  const errors: ContactErrors = {}
  if (!data.name?.trim()) errors.name = 'required'
  const phone = (data.phone ?? '').replace(/[\s-]/g, '')
  if (!phone) errors.phone = 'required'
  else if (!/^(?:\+?971|0)?5\d{8}$/.test(phone)) errors.phone = 'invalidPhone'
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'invalidEmail'
  return errors
}
