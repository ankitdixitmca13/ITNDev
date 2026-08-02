import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, X } from 'lucide-react'
import { company } from '@/data/company'
import { mainNav, servicesMegaNav } from '@/data/navigation'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import useScrollLock from '@/hooks/useScrollLock'
import Button from '@/components/ui/Button'

/**
 * @param {{ open: boolean, onClose: () => void }} props
 */
export default function MobileMenu({ open, onClose }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesPanelId = useId()
  const closeRef = useRef(null)
  useScrollLock(open)

  useEffect(() => {
    if (!open) {
      setServicesOpen(false)
      return undefined
    }

    closeRef.current?.focus?.()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy-950/50"
        aria-label="Close menu overlay"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-elevated">
        <div className="flex h-[var(--header-height)] items-center justify-between border-b border-gray-200 px-6">
          <p className="font-bold text-ink">{company.name}</p>
          <button
            ref={closeRef}
            type="button"
            className="rounded-md p-2 text-ink-muted hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
          <ul className="space-y-1">
            {mainNav.map((item) => {
              if (item.mega) {
                return (
                  <li key={item.path}>
                    <div className="flex items-center gap-1">
                      <Link
                        to={item.path}
                        onClick={onClose}
                        className="flex-1 rounded-md px-3 py-3 text-body font-semibold text-ink hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-muted hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                        aria-expanded={servicesOpen}
                        aria-controls={servicesPanelId}
                        aria-label={
                          servicesOpen ? 'Collapse Services submenu' : 'Expand Services submenu'
                        }
                        onClick={() => setServicesOpen((value) => !value)}
                      >
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 transition-transform duration-200',
                            servicesOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <ul
                      id={servicesPanelId}
                      className={cn(
                        'overflow-hidden transition-[max-height,opacity] duration-200',
                        servicesOpen ? 'mb-2 max-h-[32rem] opacity-100' : 'max-h-0 opacity-0',
                      )}
                    >
                      {servicesMegaNav.map((child) => (
                        <li key={child.id}>
                          <Link
                            to={child.path}
                            onClick={onClose}
                            className="block rounded-md px-3 py-2.5 pl-5 text-caption font-medium text-ink-muted hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                )
              }

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className="block rounded-md px-3 py-3 text-body font-semibold text-ink hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-gray-200 p-6">
          <Button as={Link} to={ROUTES.consultation} fullWidth onClick={onClose}>
            Book Free Consultation
          </Button>
        </div>
      </div>
    </div>
  )
}
