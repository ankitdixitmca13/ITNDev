import { Link } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'

/**
 * Standard breadcrumb. Defaults to Home → Services → Current.
 * @param {{ current: string, parentLabel?: string, parentPath?: string, className?: string, mutedClassName?: string, currentClassName?: string }} props
 */
export default function ServiceBreadcrumb({
  current,
  parentLabel = 'Services',
  parentPath = ROUTES.services,
  className,
  mutedClassName = 'text-ink-subtle',
  currentClassName = 'text-ink',
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-caption', mutedClassName, className)}>
      <Link to={ROUTES.home} className="hover:text-brand-700">
        Home
      </Link>
      <span aria-hidden="true"> / </span>
      <Link to={parentPath} className="hover:text-brand-700">
        {parentLabel}
      </Link>
      <span aria-hidden="true"> / </span>
      <span className={currentClassName}>{current}</span>
    </nav>
  )
}
