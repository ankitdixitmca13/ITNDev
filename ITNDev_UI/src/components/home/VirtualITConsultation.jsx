import { Link } from 'react-router-dom'
import { virtualConsultationTopics } from '@/data/infrastructure'
import { ROUTES } from '@/lib/constants'
import { VirtualConsult } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

export default function VirtualITConsultation() {
  return (
    <Section
      id="virtual-consultation"
      tone="muted"
      aria-labelledby="virtual-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Online expertise</p>
            <h2 id="virtual-heading" className="mt-4 text-heading-2 text-balance">
              Virtual IT Consultation
            </h2>
            <p className="mt-6 text-lead text-ink-muted">
              Schedule an online consultation with ITN DevTech to plan technology decisions before
              you invest in hardware, software, or cloud — with clear recommendations and a practical
              next-step roadmap.
            </p>

            <img
              src={VirtualConsult}
              alt="Illustration of a virtual IT consultation session"
              width={720}
              height={480}
              className="mt-8 h-auto w-full rounded-2xl border border-gray-200 shadow-soft"
              loading="lazy"
              decoding="async"
            />

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="outline">
                Request Proposal
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="text-caption font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Businesses schedule consultations for
            </p>

            <div className="mt-6 grid gap-0 sm:grid-cols-2">
              {virtualConsultationTopics.map((topic, index) => (
                <article
                  key={topic.name}
                  className="border-t border-gray-200 py-6 pr-0 sm:odd:pr-8 sm:even:pl-8 sm:[&:nth-child(-n+2)]:border-t-0"
                >
                  <p className="font-mono text-caption text-brand-600">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-heading-3">{topic.name}</h3>
                  <p className="mt-4 text-body text-ink-muted">{topic.detail}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
