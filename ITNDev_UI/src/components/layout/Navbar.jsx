import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { company } from '@/data/company'
import { mainNav } from '@/data/navigation'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import MobileMenu from '@/components/layout/MobileMenu'
import ServicesMegaMenu from '@/components/layout/ServicesMegaMenu'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b transition-all duration-300',
          scrolled
            ? 'border-gray-200/80 bg-white/95 shadow-soft backdrop-blur-md'
            : 'border-gray-200/60 bg-white',
        )}
      >
        <Container className="flex h-[var(--header-height)] items-center justify-between gap-4">
          <Link to={ROUTES.home} className="group flex items-center gap-3" aria-label={`${company.name} home`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy-900 text-[0.8125rem] font-bold tracking-tight text-white transition group-hover:bg-brand-600">
              ITN
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[0.9375rem] font-bold tracking-tight text-ink sm:text-caption">
                {company.name}
              </span>
              <span className="hidden text-overline font-medium uppercase tracking-[0.12em] text-brand-600 sm:block">
                {company.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {mainNav.map((item) =>
              item.mega ? (
                <ServicesMegaMenu key={item.path} />
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-md px-3 py-1.5 text-caption font-semibold transition-colors',
                      isActive
                        ? 'text-brand-700 underline decoration-brand-600 decoration-2 underline-offset-8'
                        : 'text-ink-muted hover:text-ink',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden items-center lg:flex">
            <Button as={Link} to={ROUTES.consultation} size="sm">
              Book Free Consultation
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-ink lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </Container>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
