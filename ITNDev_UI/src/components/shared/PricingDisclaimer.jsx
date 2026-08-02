import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { pricingDisclaimerFactors } from '@/data/pricing'

/**
 * Professional pricing disclaimer / factors box.
 * @param {{ className?: string, tone?: 'muted' | 'light' }} props
 */
export default function PricingDisclaimer({ className, tone = 'light' }) {
  const boxClass =
    tone === 'muted'
      ? 'border-brand-100 bg-brand-50/60'
      : 'border-brand-100 bg-white shadow-soft'

  return (
    <Reveal className={cn('rounded-2xl border p-6', boxClass, className)}>
      <p className="text-body font-semibold text-ink">
        All prices shown are starting estimates only.
      </p>
      <p className="mt-4 text-body text-ink-muted">Final pricing depends on:</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {pricingDisclaimerFactors.map((factor) => (
          <li key={factor} className="flex gap-3 text-caption text-ink-muted">
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
              aria-hidden="true"
            />
            {factor}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-body text-ink-muted">
        A detailed proposal will be shared after the free consultation.
      </p>
    </Reveal>
  )
}
