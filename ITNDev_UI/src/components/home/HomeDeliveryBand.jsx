import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { ROUTES } from '@/lib/constants'
import { officeMeeting } from '@/assets/images'

/**
 * Home — consultation-to-deployment band before Portfolio preview.
 */
export default function HomeDeliveryBand() {
  return (
    <section className="bg-white py-section" aria-labelledby="home-delivery-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl border border-black/5 shadow-elevated">
            <img
              src={officeMeeting}
              alt="Business meeting with technology consultants reviewing project plans"
              width={1600}
              height={1000}
              className="aspect-[16/10] max-h-[35vh] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-6" delay={0.06}>
          <p className="text-overline uppercase tracking-[0.16em] text-brand-600">
            From workshop to go-live
          </p>
          <h2 id="home-delivery-heading" className="mt-4 text-heading-2 text-balance">
            Projects move from consultation to deployment with clear ownership.
          </h2>
          <p className="mt-4 max-w-prose text-lead text-ink-muted">
            Discovery workshops define scope. Architecture diagrams guide design. Engineers and
            specialists implement, test, and hand over systems your team can operate.
          </p>
          <div className="mt-8">
            <Button as={Link} to={ROUTES.portfolio} variant="outline">
              View Portfolio
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
