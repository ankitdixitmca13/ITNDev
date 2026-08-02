import { Link } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'

export default function FreeConsultCTA() {
  return (
    <section className="bg-navy-glow py-section text-white" aria-labelledby="cta-heading">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
        <div className="stack-heading max-w-prose">
          <p className="text-overline uppercase text-brand-200">Next step</p>
          <h2 id="cta-heading" className="text-heading-2 text-balance text-white">
            Ready to build with a complete IT & digital partner?
          </h2>
          <p className="text-lead text-slate-300">
            Book a free consultation — we will map the fastest path across networking, websites, AI, and digital growth.
          </p>
        </div>
        <div className="cta-row flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-end">
          <Button as={Link} to={ROUTES.consultation} variant="primary" size="lg">
            Book Free Consultation
          </Button>
          <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="onDark" size="lg">
            Request Proposal
          </Button>
        </div>
      </Container>
    </section>
  )
}
