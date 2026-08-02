import { Link } from 'react-router-dom'
import { faqs } from '@/data/faq'
import { ROUTES } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

export default function FAQ() {
  return (
    <Section id="faq" tone="light" aria-labelledby="faq-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="faq-heading" className="mt-4 text-heading-2 text-balance">
              Straight answers before you invest time or budget.
            </h2>
            <p className="mt-6 text-lead text-ink-muted">
              Still deciding? Book a free consultation — we will help you choose the right starting
              point.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={ROUTES.contact} variant="outline">
                Contact Us
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.08}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
