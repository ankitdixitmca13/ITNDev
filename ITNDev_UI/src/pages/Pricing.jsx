import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import PricingCards from '@/components/shared/PricingCards'
import PricingDisclaimer from '@/components/shared/PricingDisclaimer'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Accordion from '@/components/ui/Accordion'
import Reveal from '@/components/home/Reveal'
import {
  pricingFaqs,
  pricingIncluded,
  pricingVariesReasons,
  pricingServices,
} from '@/data/pricing'
import { ROUTES } from '@/lib/constants'
import { breadcrumbSchema, faqSchema, serviceSchema } from '@/lib/seo'

export default function Pricing() {
  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Pricing', path: '/pricing' },
    ]),
    faqSchema(pricingFaqs),
    ...pricingServices.map((item) =>
      serviceSchema({
        name: item.name,
        description: `${item.summary} ${item.priceLabel}: ${item.price}.`,
        path: item.path,
      }),
    ),
  ]

  return (
    <>
      <SEO
        title="Pricing — Technology Investment Guide for Businesses"
        description="Starting investments for networking AMC, websites, custom software, AI, SEO & Digital Growth, cloud, and Managed IT Services. Custom proposals after discovery — not SaaS package tiers."
        path="/pricing"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <section className="bg-navy-900 text-white" aria-labelledby="pricing-hero-heading">
        <Container className="page-hero grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <ServiceBreadcrumb
              current="Pricing"
              parentLabel="Resources"
              parentPath={ROUTES.resources}
              mutedClassName="text-slate-500"
              currentClassName="text-slate-300"
            />
            <p className="mt-4 text-overline uppercase tracking-[0.1em] text-brand-200">
              Investment guide
            </p>
            <h1
              id="pricing-hero-heading"
              className="mt-4 max-w-xl text-balance text-display"
            >
              Clear starting investments for business technology work
            </h1>
            <p className="mt-5 max-w-md text-lead text-slate-300">
              This page is an investment guide — not an e-commerce price list. Use it to understand
              typical starting ranges, then request a proposal shaped to your environment.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="primary">
                Request Proposal
              </Button>
              <Button as={Link} to={ROUTES.consultation} variant="onDark">
                Book Free Consultation
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-overline uppercase text-brand-200">How we price</p>
              <ul className="mt-6 space-y-4 text-body text-slate-300">
                <li>Discovery first — then a written proposal</li>
                <li>Starting estimates for common engagements</li>
                <li>Custom quotes for cloud and Managed IT / AMC</li>
                <li>No Basic / Pro / Premium SaaS tiers</li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Investment Guide */}
      <section className="bg-white py-section" aria-labelledby="guide-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Investment guide</p>
            <h2 id="guide-heading" className="mt-4 text-heading-2 text-balance">
              Pricing that reflects scope — not a menu of packages
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.06}>
            <p className="text-body text-ink-muted">
              Networking, software, AI, and infrastructure work vary by site size, integrations,
              security needs, and support model. We publish starting investments so you can plan
              conversations — then confirm ROI, timeline, and ownership in a proposal.
            </p>
            <p className="mt-6 text-body text-ink-muted">
              Networking AMC and SEO & Digital Growth are listed as monthly engagements because
              those programs run on an ongoing cycle. Cloud and Managed IT Services remain custom
              because every environment is different.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Service Pricing */}
      <section className="bg-surface-muted py-section" aria-labelledby="service-pricing-heading">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-600">
              Pricing Plans
            </p>
            <h2
              id="service-pricing-heading"
              className="mt-4 text-[32px] font-bold leading-tight tracking-[-0.02em] text-balance md:text-[36px]"
            >
              Transparent Pricing. Real Value.
            </h2>
            <p className="mt-4 text-[18px] leading-relaxed text-ink-muted">
              Flexible plans designed to fit businesses of all sizes. Final pricing depends on your
              business requirements, project scope, integrations, infrastructure, and support needs.
            </p>
          </Reveal>

          <div className="mt-10">
            <PricingCards showTrust />
          </div>

          <PricingDisclaimer className="mt-10" tone="light" />
        </Container>
      </section>

      {/* What's Included */}
      <section className="bg-white py-section" aria-labelledby="included-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">What&apos;s included</p>
            <h2 id="included-heading" className="mt-4 text-heading-2 text-balance">
              What you can expect when you engage ITN DevTech
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {pricingIncluded.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                as="li"
                className="rounded-2xl border border-gray-200 bg-surface-muted/50 p-6"
              >
                <h3 className="text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why Pricing Varies */}
      <section className="bg-navy-900 py-section text-white" aria-labelledby="varies-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-200">Why pricing varies</p>
            <h2 id="varies-heading" className="mt-4 text-heading-2 text-balance text-white">
              The factors that shape a responsible proposal
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Publishing one fixed price for every business would understate risk or overcharge simple
              work. These are the variables we review before confirming investment.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {pricingVariesReasons.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                as="li"
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <h3 className="text-heading-3 text-white">{item.title}</h3>
                <p className="mt-4 text-body text-slate-400">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-section" aria-labelledby="pricing-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="pricing-faq-heading" className="mt-4 text-heading-2 text-balance">
              Common questions about investment and proposals
            </h2>
            <div className="mt-8 flex flex-col gap-4">
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`}>
                Request Proposal
              </Button>
              <Button as={Link} to={ROUTES.consultation} variant="outline">
                Book Free Consultation
              </Button>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={pricingFaqs} />
          </Reveal>
        </Container>
      </section>

      {/* Custom solution CTA */}
      <section className="bg-navy-glow py-section text-white" aria-labelledby="pricing-cta-heading">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center md:gap-12">
          <Reveal className="stack-heading max-w-prose">
            <p className="text-overline uppercase text-brand-200">Next step</p>
            <h2 id="pricing-cta-heading" className="text-heading-2 text-balance text-white">
              Need a custom solution?
            </h2>
            <p className="text-lead text-slate-300">
              Share your goals and current systems. We will outline scope, assumptions, and
              investment — without SaaS-style package pressure.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-end">
            <Button
              as={Link}
              to={`${ROUTES.consultation}?intent=proposal`}
              variant="primary"
              size="lg"
            >
              Request Proposal
            </Button>
            <Button as={Link} to={ROUTES.consultation} variant="onDark" size="lg">
              Book Free Consultation
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
