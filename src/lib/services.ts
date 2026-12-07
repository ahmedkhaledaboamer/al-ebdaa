import { Building2, Car, Crown, HardHat, IdCard, Plane, Printer, ReceiptText, type LucideIcon } from 'lucide-react'

import type { Locale } from '@/types'

export type Service = {
  slug: string
  icon: LucideIcon
  title: Record<Locale, string>
  description: Record<Locale, string>
  /** Indices into dictionary.additional.items that relate to this service. */
  related: number[]
}

export const services: Service[] = [
  {
    slug: 'company-formation',
    icon: Building2,
    title: { ar: 'تأسيس الشركات', en: 'Company Formation' },
    description: {
      ar: 'نساعدك في اختيار النشاط ونوع الرخصة (أرض رئيسية أو منطقة حرة) وإنهاء إجراءات التأسيس كاملة.',
      en: 'We help you choose the activity and license type (mainland or free zone) and complete the full setup.',
    },
    related: [0, 7, 6, 12],
  },
  {
    slug: 'residency-visas',
    icon: IdCard,
    title: { ar: 'الإقامات', en: 'Residency Visas' },
    description: {
      ar: 'إصدار وتجديد وتعديل إقامات الأفراد والعائلات والموظفين.',
      en: 'Issuance, renewal and amendment for individuals, families and employees.',
    },
    related: [8, 10, 2, 1],
  },
  {
    slug: 'golden-visa',
    icon: Crown,
    title: { ar: 'الإقامة الذهبية', en: 'Golden Visa' },
    description: {
      ar: 'تقديم طلبات الإقامة الذهبية للمستثمرين وأصحاب المواهب والكفاءات وفق الشروط المعتمدة.',
      en: 'Applications for investors, talents and professionals according to approved criteria.',
    },
    related: [8, 2, 7, 4],
  },
  {
    slug: 'labour',
    icon: HardHat,
    title: { ar: 'العمل والعمال', en: 'Labour & Workers' },
    description: {
      ar: 'تأشيرات وبطاقات عمل وعقود وتجديدات ومتابعة ملفات العمالة.',
      en: 'Work visas, labour cards, contracts, renewals and workforce file follow-up.',
    },
    related: [12, 2, 0],
  },
  {
    slug: 'passports',
    icon: Plane,
    title: { ar: 'الجوازات', en: 'Passports & Immigration' },
    description: {
      ar: 'معاملات الجوازات والتأشيرات وتمديدها وتعديل الحالة.',
      en: 'Passport and visa procedures, extensions and status changes.',
    },
    related: [1, 8, 10, 4],
  },
  {
    slug: 'vehicle-licensing',
    icon: Car,
    title: { ar: 'رخص المركبات', en: 'Vehicle Licensing' },
    description: {
      ar: 'تجديد رخص السيارات، نقل الملكية، الفحص الفني، وتسجيل اللوحات.',
      en: 'Registration renewal, ownership transfer, technical inspection and plate registration.',
    },
    related: [3, 11],
  },
  {
    slug: 'tax',
    icon: ReceiptText,
    title: { ar: 'المعاملات الضريبية', en: 'Tax Services' },
    description: {
      ar: 'التسجيل في ضريبة القيمة المضافة والضريبة على الشركات وتقديم الإقرارات.',
      en: 'VAT and corporate tax registration and return filing.',
    },
    related: [0, 7, 12],
  },
  {
    slug: 'printing',
    icon: Printer,
    title: { ar: 'الطباعة', en: 'Printing' },
    description: {
      ar: 'طباعة وتصوير وتجليد وتجهيز المستندات بجودة عالية.',
      en: 'High-quality printing, copying, binding and document preparation.',
    },
    related: [4, 5, 9],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)

/** Plain options for client components (no icon components cross the boundary). */
export const serviceOptions = (locale: Locale) => services.map((s) => ({ value: s.slug, label: s.title[locale] }))
