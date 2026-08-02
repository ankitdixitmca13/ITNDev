import { company } from '@/data/company'
import { cn } from '@/lib/cn'

function isPlaceholderMap(url = '') {
  return !url || url.includes('0x0') || url.includes('!2zMjjCsDM2')
}

/**
 * Lazy-friendly Google Maps embed shell.
 * Falls back to a text location card when the embed URL is not configured.
 */
export default function GoogleMap({
  className,
  title = `${company.name} location map`,
}) {
  if (isPlaceholderMap(company.mapEmbedUrl)) {
    return (
      <div
        className={cn(
          'rounded-2xl border border-gray-200 bg-surface-muted p-6 shadow-soft',
          className,
        )}
      >
        <p className="text-overline uppercase text-brand-600">Service area</p>
        <h3 className="mt-4 text-heading-3 text-ink">{company.address.display}</h3>
        <p className="mt-4 max-w-prose text-body text-ink-muted">
          We support businesses across India and remote teams worldwide. Book a consultation or call{' '}
          <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="font-semibold text-brand-700">
            {company.phone}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-gray-200 bg-surface-muted shadow-soft',
        className,
      )}
    >
      <iframe
        title={title}
        src={company.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-72 w-full border-0 md:h-96"
      />
    </div>
  )
}
