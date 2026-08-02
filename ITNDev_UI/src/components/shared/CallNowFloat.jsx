import { Phone } from 'lucide-react'
import { company } from '@/data/company'
import { getTelHref } from '@/lib/constants'

/**
 * Desktop-only call float — sits left of WhatsApp (24px inset, 12px gap).
 * Hidden on mobile so only WhatsApp remains.
 */
export default function CallNowFloat() {
  return (
    <a
      href={getTelHref()}
      aria-label={`Call ${company.name} now`}
      className="fixed bottom-6 right-[5.75rem] z-40 hidden h-14 items-center gap-2 rounded-full bg-navy-900 px-5 text-caption font-semibold text-white shadow-elevated transition hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 md:inline-flex"
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      {company.cta.call}
    </a>
  )
}
