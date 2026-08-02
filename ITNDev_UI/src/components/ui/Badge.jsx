import { cn } from '@/lib/cn'

/**
 * Normalized chip / badge — equal padding, radius, and type.
 * @param {object} props
 * @param {'brand'|'navy'|'muted'|'success'|'outline'|'dark'} [props.variant]
 * @param {'sm'|'md'} [props.size]
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function Badge({
  variant = 'brand',
  size = 'md',
  className,
  children,
  ...props
}) {
  const variants = {
    brand: 'bg-brand-50 text-brand-700',
    navy: 'bg-navy-900 text-white',
    muted: 'bg-surface-muted text-ink-muted',
    success: 'bg-teal-50 text-accent-teal',
    outline: 'border border-gray-200 bg-white text-ink-muted',
    dark: 'border border-white/15 bg-white/5 text-slate-200',
  }

  const sizes = {
    sm: 'px-2.5 py-1 text-overline',
    md: 'px-3 py-1.5 text-caption',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md font-semibold tracking-tight',
        variants[variant] || variants.brand,
        sizes[size] || sizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
