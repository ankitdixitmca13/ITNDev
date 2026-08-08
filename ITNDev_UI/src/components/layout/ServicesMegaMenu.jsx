import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown, Cloud, Code2, Headset, Network, Sparkles, TrendingUp } from 'lucide-react'
import { servicesMegaNav } from '@/data/navigation'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'

const ICONS = {
  support: Headset,
  network: Network,
  code: Code2,
  cloud: Cloud,
  sparkles: Sparkles,
  growth: TrendingUp,
}

/**
 * Desktop Services mega menu — five equal pillar cards.
 * Hover / focus opens; Escape closes; Tab moves through links.
 * Layout: mobile accordion (via MobileMenu), tablet 2+3, desktop 5 columns.
 */
export default function ServicesMegaMenu() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const panelId = useId()
  const rootRef = useRef(null)
  const closeTimer = useRef(null)

  const isServicesActive =
    location.pathname === ROUTES.services || location.pathname.startsWith('/services/')

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  const openMenu = () => {
    clearCloseTimer()
    setOpen(true)
  }

  const scheduleClose = () => {
    clearCloseTimer()
    closeTimer.current = window.setTimeout(() => setOpen(false), 140)
  }

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        rootRef.current?.querySelector('[data-services-trigger]')?.focus()
      }
    }

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  useEffect(() => () => clearCloseTimer(), [])

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <NavLink
        to={ROUTES.services}
        data-services-trigger
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        className={cn(
          'inline-flex items-center gap-1 rounded-md px-3 py-2 text-caption font-semibold transition-colors',
          isServicesActive
            ? 'bg-brand-50 text-brand-700'
            : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
        )}
        onFocus={openMenu}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            openMenu()
            window.requestAnimationFrame(() => {
              document.getElementById(panelId)?.querySelector('a')?.focus()
            })
          }
        }}
      >
        Services
        <ChevronDown
          className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')}
          aria-hidden="true"
        />
      </NavLink>

      <div
        className={cn(
          'fixed inset-x-0 top-[var(--header-height)] z-50 transition-all duration-200',
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-1 opacity-0',
        )}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      >
        <Container className="pt-3 pb-4">
          <div
            id={panelId}
            role="menu"
            aria-label="Five core services"
            className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white/95 p-4 shadow-elevated backdrop-blur-md"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-6 xl:grid-cols-5">
              {servicesMegaNav.map((item, index) => {
                const Icon = ICONS[item.icon] || Network
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    role="menuitem"
                    className={cn(
                      'group flex h-full flex-col rounded-2xl border border-gray-100 bg-surface-muted/50 p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-white hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
                      index < 2 ? 'sm:col-span-3' : 'sm:col-span-2',
                      'xl:col-span-1',
                    )}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white transition group-hover:bg-brand-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-4 text-caption font-bold text-ink">{item.label}</span>
                    <span className="mt-4 flex-1 text-caption leading-relaxed text-ink-muted">
                      {item.description}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1 text-caption font-semibold text-brand-700">
                      Learn More
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                )
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 px-1 pt-3">
              <p className="text-caption text-ink-subtle">One company. Five core solutions.</p>
              <Link
                to={ROUTES.services}
                className="text-caption font-semibold text-brand-700 hover:text-brand-800"
              >
                View all services →
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
