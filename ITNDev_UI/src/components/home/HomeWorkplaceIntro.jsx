import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { ROUTES } from '@/lib/constants'
import { developmentCollaboration } from '@/assets/images'

/**
 * Home — workplace intro after Hero. Does not alter Hero or diagrams.
 */
export default function HomeWorkplaceIntro() {
  return (
    <section className="bg-white py-section" aria-labelledby="home-workplace-heading">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-7">
          <figure className="overflow-hidden rounded-2xl border border-black/5 shadow-elevated">
            <img
              src={developmentCollaboration}
              alt="Engineers and consultants collaborating in a modern technology workspace"
              width={1600}
              height={1000}
              className="aspect-[16/10] max-h-[35vh] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.06}>
          <p className="text-overline uppercase tracking-[0.16em] text-brand-600">
            Real delivery
          </p>
          <h2 id="home-workplace-heading" className="mt-4 text-heading-2 text-balance">
            Technology that works in the real world
          </h2>
          <p className="mt-4 max-w-prose text-lead text-ink-muted">
            ITN DevTech delivers networking, software, cloud, AI, and growth projects for businesses
            that need accountable engineers and consultants — not slide decks alone.
          </p>
          <div className="mt-8">
            <Button as={Link} to={ROUTES.about}>
              Learn About Us
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
