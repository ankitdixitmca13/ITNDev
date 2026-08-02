import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { howWeWorkSteps, customQuoteFactors, optionalStartingFrom } from '@/data/engagement'
import { ROUTES } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

export default function HowWeWork() {
  return (
    <>
      <Section id="how-we-work" tone="brand" aria-labelledby="how-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">How we work</p>
            <h2 id="how-heading" className="mt-4 text-heading-2 text-balance">
              Custom proposals after we understand your business
            </h2>
            <p className="mt-4 text-body text-ink-muted">
              ITN DevTech is a B2B technology partner. Most engagements need discovery before
              estimation — because every business has different requirements.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {howWeWorkSteps.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.04 * index}
                as="li"
                className="relative rounded-2xl bg-white p-6 shadow-soft"
              >
                <p className="font-mono text-caption text-brand-600">{item.step}</p>
                <h3 className="mt-4 text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.detail}</p>
                {index < howWeWorkSteps.length - 1 ? (
                  <span
                    className="absolute -bottom-3 left-1/2 hidden -translate-x-1/2 text-brand-400 sm:block lg:hidden"
                    aria-hidden="true"
                  >
                    ↓
                  </span>
                ) : null}
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button as={Link} to={ROUTES.consultation}>
              Book Free Consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="outline">
              Request Proposal
            </Button>
          </Reveal>
        </Container>
      </Section>

      <Section id="custom-quote" tone="dark" aria-labelledby="quote-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-overline uppercase text-brand-200">Custom solutions</p>
            <h2 id="quote-heading" className="mt-4 text-heading-2 text-white text-balance">
              Need a Custom Solution?
            </h2>
            <p className="mt-4 text-lead text-slate-300">
              Every business is unique. We provide customized proposals based on your environment —
              not fixed public price lists for enterprise work.
            </p>
            <ul className="mt-8 flex flex-wrap gap-4">
              {customQuoteFactors.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/15 bg-white/5 px-3 py-2 text-caption font-semibold text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="primary" size="lg">
                Request Proposal
              </Button>
              <Button as={Link} to={ROUTES.consultation} variant="onDark" size="lg">
                Book Free Consultation
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-overline uppercase text-brand-200">Optional references</p>
              <p className="mt-6 text-body text-slate-300">
                Networking, cloud, AI, AMC, and enterprise software are always{' '}
                <span className="font-semibold text-white">Custom Quote</span> after discovery.
                Website and SEO engagements may start from:
              </p>
              <ul className="mt-6 space-y-4">
                {optionalStartingFrom.map((item) => (
                  <li
                    key={item.label}
                    className="border-t border-white/10 pt-4 first:border-t-0 first:pt-0"
                  >
                    <p className="text-caption font-semibold text-white">{item.label}</p>
                    <p className="mt-1 text-heading-3 text-brand-200">{item.from}</p>
                    <p className="mt-1 text-caption text-slate-400">{item.note}</p>
                  </li>
                ))}
              </ul>
              <Button
                as={Link}
                to={`${ROUTES.consultation}?intent=quote`}
                variant="primary"
                className="mt-8"
              >
                Get Custom Quote
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
