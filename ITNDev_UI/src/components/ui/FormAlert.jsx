import { CheckCircle2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/cn'

/**
 * Form-level success / error banner.
 * @param {{ tone?: 'success'|'error', title: string, children?: React.ReactNode, className?: string }} props
 */
export default function FormAlert({ tone = 'success', title, children, className }) {
  const isSuccess = tone === 'success'
  const Icon = isSuccess ? CheckCircle2 : AlertCircle

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      className={cn(
        'flex gap-4 rounded-md border px-4 py-4',
        isSuccess
          ? 'border-teal-200 bg-teal-50 text-teal-950'
          : 'border-red-200 bg-red-50 text-red-950',
        className,
      )}
    >
      <Icon
        className={cn('mt-0.5 h-5 w-5 shrink-0', isSuccess ? 'text-accent-teal' : 'text-red-600')}
        aria-hidden="true"
      />
      <div className="min-w-0 space-y-1">
        <p className="text-caption font-semibold">{title}</p>
        {children ? <div className="text-caption opacity-90">{children}</div> : null}
      </div>
    </div>
  )
}
