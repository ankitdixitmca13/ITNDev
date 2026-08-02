import { Link } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

/**
 * Standard service-page final CTA band.
 * Primary: Book Free Consultation · Secondary: Request Proposal
 */
export default function ConsultationCTA({
  title = 'Ready to build, grow, and automate?',
  description = 'Book a consultation. We will map the fastest path from your current stack to measurable outcomes.',
  primaryLabel = 'Book Free Consultation',
  primaryTo = ROUTES.consultation,
  secondaryLabel = 'Request Proposal',
  secondaryTo = `${ROUTES.consultation}?intent=proposal`,
  className,
}) {
  return (
    <div className={cn('bg-navy-glow py-section text-white', className)}>
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
        <div className="stack-heading max-w-prose">
          <p className="text-overline uppercase text-brand-200">Next step</p>
          <h2 className="text-heading-2 text-balance text-white">{title}</h2>
          <p className="text-lead text-slate-300">{description}</p>
        </div>
        <div className="cta-row flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
          <Button as={Link} to={primaryTo} variant="primary" size="lg">
            {primaryLabel}
          </Button>
          <Button as={Link} to={secondaryTo} variant="onDark" size="lg">
            {secondaryLabel}
          </Button>
        </div>
      </Container>
    </div>
  )
}
