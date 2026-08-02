import { cn } from '@/lib/cn'
import { LoaderCircle } from 'lucide-react'

/**
 * Consistent enterprise button system.
 * Text is always visible without hover. WCAG AA contrast.
 */
const variants = {
  primary:
    'border border-transparent bg-brand-600 text-white shadow-cta hover:bg-brand-700 hover:-translate-y-0.5 hover:shadow-elevated focus-visible:ring-brand-500',
  secondary:
    'border-2 border-navy-900 bg-transparent text-navy-900 shadow-none hover:border-brand-600 hover:bg-brand-600 hover:text-white hover:-translate-y-0.5 hover:shadow-cta focus-visible:ring-brand-500',
  onDark:
    'border-2 border-white bg-transparent text-white shadow-none hover:border-brand-600 hover:bg-brand-600 hover:text-white hover:-translate-y-0.5 hover:shadow-cta focus-visible:ring-white focus-visible:ring-offset-navy-900',
  soft: 'border border-transparent bg-brand-50 text-brand-700 hover:bg-brand-100 hover:-translate-y-0.5 focus-visible:ring-brand-500',
  ghost:
    'border border-transparent bg-transparent text-ink hover:bg-brand-50 hover:text-brand-700 focus-visible:ring-brand-500',
  link: 'border-0 bg-transparent px-0 py-0 text-brand-600 shadow-none underline-offset-4 hover:text-brand-700 hover:underline focus-visible:ring-brand-500 focus-visible:ring-offset-0',
  inverse:
    'border border-transparent bg-brand-600 text-white shadow-cta hover:bg-brand-700 hover:-translate-y-0.5 hover:shadow-elevated focus-visible:ring-brand-500',
  outline:
    'border-2 border-navy-900 bg-transparent text-navy-900 shadow-none hover:border-brand-600 hover:bg-brand-600 hover:text-white hover:-translate-y-0.5 hover:shadow-cta focus-visible:ring-brand-500',
}

const sizes = {
  sm: 'h-9 min-h-9 px-4 text-button',
  md: 'h-11 min-h-11 px-5 text-button',
  lg: 'h-12 min-h-12 px-6 text-button',
}

/**
 * @param {object} props
 * @param {'primary'|'secondary'|'onDark'|'soft'|'ghost'|'link'|'inverse'|'outline'} [props.variant]
 * @param {'sm'|'md'|'lg'} [props.size]
 * @param {boolean} [props.fullWidth]
 * @param {boolean} [props.loading]
 * @param {React.ElementType} [props.as]
 * @param {string} [props.className]
 * @param {React.ReactNode} [props.children]
 */
export default function Button({
  as,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  className,
  children,
  type,
  disabled,
  ...props
}) {
  const Component = as || 'button'
  const resolvedType = Component === 'button' ? type || 'button' : undefined
  const resolvedVariant = variants[variant] ? variant : 'primary'
  const isDisabled = Boolean(disabled || loading)

  const classes = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-semibold tracking-tight',
    'transition-all duration-300 ease-premium',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:pointer-events-none disabled:opacity-60 disabled:hover:translate-y-0',
    variants[resolvedVariant],
    resolvedVariant !== 'link' && sizes[size],
    fullWidth && 'w-full',
    className,
  )

  return (
    <Component
      type={resolvedType}
      className={classes}
      disabled={Component === 'button' ? isDisabled : undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <LoaderCircle className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
      ) : null}
      {children}
    </Component>
  )
}
