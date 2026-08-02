import { ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Text / learn-more control — label always visible; arrow motion on hover only.
 * @param {object} props
 * @param {string} [props.className]
 * @param {React.ReactNode} props.children
 */
export default function LinkArrow({ className, children, ...props }) {
  return (
    <span
      className={cn(
        'group inline-flex cursor-pointer items-center gap-1.5 font-semibold text-brand-600',
        'transition-colors duration-300 ease-premium hover:text-brand-700',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 rounded-sm',
        className,
      )}
      {...props}
    >
      <span className="underline-offset-4 group-hover:underline">{children}</span>
      <ArrowUpRight
        className="h-4 w-4 shrink-0 transition-transform duration-300 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </span>
  )
}
