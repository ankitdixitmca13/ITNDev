import { cn } from '@/lib/cn'
import {
  fieldControlClass,
  fieldErrorClass,
  fieldHintClass,
  fieldLabelClass,
} from '@/components/ui/fieldStyles'

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.label
 * @param {string} [props.hint]
 * @param {string} [props.error]
 * @param {boolean} [props.required]
 * @param {string} [props.className]
 */
export default function Input({
  id,
  label,
  hint,
  error,
  required = false,
  className,
  ...props
}) {
  const hintId = hint && !error ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex w-full flex-col gap-2', className)}>
      <label htmlFor={id} className={fieldLabelClass()}>
        {label}
        {required ? (
          <span className="ml-1 text-brand-600" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldControlClass({ error: Boolean(error) }),
          'h-12 min-h-12 px-4',
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} className={fieldErrorClass()} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className={fieldHintClass()}>
          {hint}
        </p>
      ) : null}
    </div>
  )
}
