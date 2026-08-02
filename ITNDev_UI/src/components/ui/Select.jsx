import { cn } from '@/lib/cn'
import {
  fieldControlClass,
  fieldErrorClass,
  fieldLabelClass,
} from '@/components/ui/fieldStyles'

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.label
 * @param {Array<{ value: string, label: string }>} props.options
 * @param {string} [props.placeholder]
 * @param {string} [props.error]
 * @param {boolean} [props.required]
 * @param {string} [props.className]
 */
export default function Select({
  id,
  label,
  options = [],
  placeholder = 'Select an option',
  error,
  required = false,
  className,
  ...props
}) {
  const errorId = error ? `${id}-error` : undefined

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
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            fieldControlClass({ error: Boolean(error) }),
            'h-12 min-h-12 appearance-none bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat pr-10 pl-4',
            !props.value && 'text-ink-subtle',
          )}
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
          }}
          {...props}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p id={errorId} className={fieldErrorClass()} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
