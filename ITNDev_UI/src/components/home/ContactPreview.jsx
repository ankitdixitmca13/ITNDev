import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { company } from '@/data/company'
import { ROUTES, getMailtoHref, getTelHref } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import ContactForm from '@/components/shared/ContactForm'
import GoogleMap from '@/components/shared/GoogleMap'
import Reveal from '@/components/home/Reveal'

export default function ContactPreview() {
  return (
    <Section id="contact" tone="muted" aria-labelledby="contact-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Contact</p>
            <h2 id="contact-heading" className="mt-4 text-heading-2 text-balance">
              Tell us what you need to build next.
            </h2>
            <p className="mt-6 text-lead text-ink-muted">
              Prefer a guided session? Book a free consultation — or send the form and we will
              respond with clear next steps.
            </p>

            <ul className="mt-8 space-y-6">
              <li>
                <a
                  href={getTelHref()}
                  className="inline-flex items-center gap-4 text-body font-semibold text-ink transition hover:text-brand-700"
                >
                  <Phone className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={getMailtoHref()}
                  className="inline-flex items-center gap-4 text-body font-semibold text-ink transition hover:text-brand-700"
                >
                  <Mail className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-4 text-body text-ink-muted">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden="true" />
                {company.address.display}
              </li>
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="outline">
                Request Proposal
              </Button>
            </div>

            <div className="mt-12">
              <GoogleMap />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-soft md:p-8">
              <h3 className="text-heading-3">Send a project inquiry</h3>
              <p className="mt-4 text-body text-ink-muted">
                Share goals, timeline, and current tools. We will follow up with a practical plan.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
