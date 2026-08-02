import { Link } from 'react-router-dom'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import PricingCards from '@/components/shared/PricingCards'
import PricingDisclaimer from '@/components/shared/PricingDisclaimer'
import { ROUTES } from '@/lib/constants'

/**
 * Home — Transparent Pricing investment guide section.
 */
export default function TransparentPricing() {
  return (
    <section
      id="pricing"
      className="bg-white py-section"
      aria-labelledby="home-pricing-heading"
    >
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-600">
            Pricing Plans
          </p>
          <h2
            id="home-pricing-heading"
            className="mt-4 text-[32px] font-bold leading-tight tracking-[-0.02em] text-ink text-balance md:text-[36px]"
          >
            Transparent Pricing. Real Value.
          </h2>
          <p className="mt-4 text-[18px] leading-relaxed text-ink-muted">
            Flexible plans designed to fit businesses of all sizes.
          </p>
        </Reveal>

        <div className="mt-10">
          <PricingCards featured showTrust />
        </div>

        <PricingDisclaimer className="mt-10" tone="muted" />

        <Reveal className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button as={Link} to={ROUTES.pricing}>
            View Pricing
          </Button>
          <Link to={`${ROUTES.consultation}?intent=proposal`} className="inline-flex">
            <LinkArrow>Request Proposal</LinkArrow>
          </Link>
        </Reveal>
      </Container>
    </section>
  )
}
