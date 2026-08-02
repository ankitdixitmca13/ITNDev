import { Link } from 'react-router-dom'
import { processSteps } from '@/data/process'
import { ProcessFlow } from '@/assets/illustrations'
import { ROUTES } from '@/lib/constants'
import { company } from '@/data/company'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

export default function Process() {
  return (
    <Section id="process" tone="muted" aria-labelledby="process-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-overline uppercase text-brand-600">Development process</p>
            <h2 id="process-heading" className="mt-4 text-heading-2 text-balance">
              A calm, accountable path from discovery to continuous growth.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <img
              src={ProcessFlow}
              alt="Five-stage delivery process flow illustration"
              width={720}
              height={200}
              className="h-auto w-full rounded-2xl"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>

        <ol className="mt-16 space-y-0">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.step}
              delay={0.04 * index}
              as="li"
              className="grid gap-6 border-t border-gray-200 py-section md:grid-cols-12"
            >
              <div className="md:col-span-2">
                <span className="font-mono text-heading-3 text-brand-600">{step.step}</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-heading-3">{step.title}</h3>
                <p className="mt-6 text-body text-ink-muted">{step.summary}</p>
              </div>
              <ul className="space-y-4 md:col-span-6">
                {step.details.map((detail) => (
                  <li key={detail} className="flex gap-4 text-body text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy-900" aria-hidden="true" />
                    {detail}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-4 flex justify-start">
          <Button as={Link} to={ROUTES.consultation}>
            {company.cta.primary}
          </Button>
        </Reveal>
      </Container>
    </Section>
  )
}
