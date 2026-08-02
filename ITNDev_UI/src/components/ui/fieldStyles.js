import { cn } from '@/lib/cn'

/** Shared enterprise field chrome — focus, hover, error. */
export const fieldControlClass = ({ error, dark = false } = {}) =>
  cn(
    'w-full rounded-md border text-body transition duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0',
    dark
      ? 'border-white/15 bg-white/5 text-white placeholder:text-slate-500 hover:border-white/25 focus:border-brand-500 focus-visible:ring-brand-500/35'
      : 'border-gray-300 bg-white text-ink placeholder:text-ink-subtle hover:border-gray-400 focus:border-brand-500 focus-visible:ring-brand-500/30',
    error &&
      (dark
        ? 'border-red-400/80 focus:border-red-400 focus-visible:ring-red-400/30'
        : 'border-red-500 focus:border-red-500 focus-visible:ring-red-500/25'),
  )

export const fieldLabelClass = ({ dark = false } = {}) =>
  cn('text-caption font-semibold', dark ? 'text-slate-200' : 'text-ink')

export const fieldHintClass = ({ dark = false } = {}) =>
  cn('text-caption', dark ? 'text-slate-500' : 'text-ink-subtle')

export const fieldErrorClass = ({ dark = false } = {}) =>
  cn('text-caption', dark ? 'text-red-300' : 'text-red-600')
