import type { Locale } from '@/types'

/** Where the label sits relative to the city dot. */
export type LabelPlacement = 'top' | 'bottom' | 'left' | 'right'

export type City = {
  id: string
  name: Record<Locale, string>
  lat: number
  lng: number
  /** Gulf Cooperation Council member: drawn in gold. */
  gcc?: boolean
  label: LabelPlacement
}

export const hub: City = {
  id: 'dubai',
  name: { ar: 'دبي', en: 'Dubai' },
  lat: 25.2048,
  lng: 55.2708,
  gcc: true,
  label: 'bottom',
}

export const cities: City[] = [
  // GCC
  { id: 'riyadh', name: { ar: 'الرياض', en: 'Riyadh' }, lat: 24.7136, lng: 46.6753, gcc: true, label: 'left' },
  { id: 'doha', name: { ar: 'الدوحة', en: 'Doha' }, lat: 25.2854, lng: 51.531, gcc: true, label: 'top' },
  { id: 'kuwait', name: { ar: 'الكويت', en: 'Kuwait' }, lat: 29.3759, lng: 47.9774, gcc: true, label: 'top' },
  { id: 'muscat', name: { ar: 'مسقط', en: 'Muscat' }, lat: 23.588, lng: 58.3829, gcc: true, label: 'right' },
  // Wider region
  { id: 'cairo', name: { ar: 'القاهرة', en: 'Cairo' }, lat: 30.0444, lng: 31.2357, label: 'bottom' },
  { id: 'istanbul', name: { ar: 'إسطنبول', en: 'Istanbul' }, lat: 41.0082, lng: 28.9784, label: 'left' },
  { id: 'london', name: { ar: 'لندن', en: 'London' }, lat: 51.5074, lng: -0.1278, label: 'bottom' },
  { id: 'berlin', name: { ar: 'برلين', en: 'Berlin' }, lat: 52.52, lng: 13.405, label: 'top' },
  { id: 'moscow', name: { ar: 'موسكو', en: 'Moscow' }, lat: 55.7558, lng: 37.6173, label: 'top' },
  { id: 'karachi', name: { ar: 'كراتشي', en: 'Karachi' }, lat: 24.8607, lng: 67.0011, label: 'right' },
  { id: 'delhi', name: { ar: 'نيودلهي', en: 'New Delhi' }, lat: 28.6139, lng: 77.209, label: 'top' },
  { id: 'mumbai', name: { ar: 'مومباي', en: 'Mumbai' }, lat: 19.076, lng: 72.8777, label: 'bottom' },
]
