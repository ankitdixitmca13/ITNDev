import { Link, useLocation } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import { ROUTES } from '@/lib/constants'
import { company } from '@/data/company'

export default function NotFound() {
  const location = useLocation()

  return (
    <>
      <SEO
        title="Page not found"
        description="The page you requested is unavailable. Return to ITN DevTech to continue."
        path={location.pathname || '/404'}
        noIndex
      />
      <Container className="flex min-h-[60vh] flex-col items-start justify-center py-section">
        <p className="text-overline uppercase text-brand-600">404</p>
        <h1 className="mt-4 text-heading-1">This page is not available.</h1>
        <p className="mt-4 max-w-prose text-lead text-ink-muted">
          The link may be outdated. Head back to {company.name} and continue from the homepage or
          services.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button as={Link} to={ROUTES.home}>
            Back to home
          </Button>
          <Button as={Link} to={ROUTES.services} variant="outline">
            View services
          </Button>
          <Button as={Link} to={ROUTES.contact} variant="outline">
            Contact us
          </Button>
        </div>
      </Container>
    </>
  )
}
