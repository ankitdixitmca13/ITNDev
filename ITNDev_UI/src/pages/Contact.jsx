import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ContactForm from '@/components/shared/ContactForm'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import TrustReasons from '@/components/shared/TrustReasons'
import DeliveryProcess from '@/components/shared/DeliveryProcess'
import FAQ from '@/components/home/FAQ'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import GoogleMap from '@/components/shared/GoogleMap'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { company } from '@/data/company'
import { ROUTES, getTelHref } from '@/lib/constants'
import { officeMeeting } from '@/assets/images'
import { breadcrumbSchema, localBusinessSchema } from '@/lib/seo'

export default function Contact() {
  const jsonLd = [
    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Talk to a Technology Consultant', path: '/contact' },
    ]),
  ]

  return (
    <>
      <SEO
        title="Talk to a Technology Consultant"
        description="Talk to an ITN DevTech technology consultant about networking, websites, software, AI, SEO, and managed IT. Book a free consultation or request a proposal."
        path="/contact"
        jsonLd={jsonLd}
      />

      <EnterpriseHero
        headingId="contact-hero-heading"
        tone="light"
        breadcrumb={
          <ServiceBreadcrumb
            current="Talk to a Technology Consultant"
            parentLabel="Company"
            parentPath={ROUTES.about}
          />
        }
        eyebrow="Consulting desk"
        title="Talk to a Technology Consultant"
        description="Discuss business requirements with ITN DevTech — plan, design, and implement the right mix of networking, development, AI, and digital growth."
        highlight="One conversation. Clear next steps."
        image={officeMeeting}
        imageAlt="Technology consultants meeting with business stakeholders in a modern office"
        secondaryTo={ROUTES.solutions}
      />

      <section className="bg-white py-section" aria-labelledby="contact-channels-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Direct channels</p>
            <h2 id="contact-channels-heading" className="mt-4 text-heading-2 text-balance">
              Reach the consulting desk
            </h2>
            <p className="mt-4 max-w-prose text-body text-ink-muted">
              Prefer a quick call? Use the channels below — or send a structured request through the
              form.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="secondary">
                Request Proposal
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <div className="rounded-2xl border border-gray-200 bg-surface-muted p-6">
              <ul className="space-y-4 text-body text-ink-muted">
                <li>
                  <span className="block text-caption font-semibold uppercase tracking-wide text-ink-subtle">
                    Phone
                  </span>
                  <a
                    href={getTelHref()}
                    className="mt-1 inline-flex items-center gap-2 font-semibold text-ink hover:text-brand-700"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {company.phone}
                  </a>
                </li>
                <li>
                  <span className="block text-caption font-semibold uppercase tracking-wide text-ink-subtle">
                    Email
                  </span>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1 font-semibold text-ink hover:text-brand-700"
                  >
                    {company.email}
                  </a>
                </li>
                <li>
                  <span className="block text-caption font-semibold uppercase tracking-wide text-ink-subtle">
                    Business hours
                  </span>
                  <p className="mt-1 text-ink">{company.hours.weekdays}</p>
                  <p className="mt-1 text-caption text-ink-muted">{company.hours.support}</p>
                </li>
                <li>
                  <span className="block text-caption font-semibold uppercase tracking-wide text-ink-subtle">
                    Location
                  </span>
                  <p className="mt-1 text-ink">{company.address.display}</p>
                </li>
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface-muted py-section" aria-labelledby="contact-form-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">Start a conversation</p>
            <h2 id="contact-form-heading" className="mt-4 text-heading-2 text-balance">
              Tell us what you want to plan next
            </h2>
            <p className="mt-4 text-body text-ink-muted">
              Prefer a structured proposal request? Use our consultation form for fuller discovery
              details.
            </p>
            <Link
              to={ROUTES.consultation}
              className="mt-6 inline-flex text-caption font-semibold text-brand-700 hover:text-brand-800"
            >
              Go to Request Proposal →
            </Link>
          </Reveal>
          <Reveal
            className="rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-8"
            delay={0.06}
          >
            <ContactForm />
          </Reveal>
        </Container>
      </section>

      <DeliveryProcess tone="light" />
      <TrustReasons tone="muted" />
      <FAQ />

      <section className="bg-white py-section" aria-labelledby="map-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Find us</p>
            <h2 id="map-heading" className="mt-4 text-heading-2">
              Serving businesses across India — and remote teams worldwide
            </h2>
          </Reveal>
          <Reveal className="mt-8" delay={0.06}>
            <GoogleMap />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
