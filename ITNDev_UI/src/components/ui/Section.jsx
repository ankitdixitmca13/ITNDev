import { cn } from '@/lib/cn'

/**
 * @param {object} props
 * @param {string} [props.id]
 * @param {'light'|'muted'|'dark'|'brand'} [props.tone]
 * @param {boolean} [props.bleed]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Section({
  id,
  tone = 'light',
  bleed = false,
  className,
  children,
  ...props
}) {
  const tones = {
    light: 'bg-surface text-ink',
    muted: 'bg-surface-muted text-ink',
    dark: 'bg-navy-900 text-ink-inverse',
    brand: 'bg-brand-50 text-ink',
  }

  return (
    <section
      id={id}
      className={cn(
        /* Section rhythm — 80px */
        'relative w-full py-section',
        tones[tone],
        bleed && 'px-0',
        className,
      )}
      {...props}
    >
      {children}
    </section>
  )
}
