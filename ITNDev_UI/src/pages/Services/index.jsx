import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { pillars } from '@/data/pillars'
import { servicesOverviewFaqs } from '@/data/servicesFaq'
import { company } from '@/data/company'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema, absoluteUrl } from '@/lib/seo'
import { cn } from '@/lib/cn'

export default function ServicesIndex() {
  const [activeId, setActiveId] = useState(pillars[0].id)
  const active = pillars.find((item) => item.id === activeId) || pillars[0]

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'ITN DevTech Five Core Solutions',
      itemListElement: pillars.map((pillar, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: pillar.name,
        url: absoluteUrl(pillar.path),
      })),
    },
    ...pillars.map((pillar) =>
      serviceSchema({
        name: pillar.name,
        description: pillar.description,
        path: pillar.path,
      }),
    ),
    faqSchema(servicesOverviewFaqs),
  ]

  return (
    <>
      <SEO
        title="Services — Complete IT & Digital Solutions Hub"
        description="Browse ITN DevTech’s five equal pillars: IT Networking & Infrastructure, Development & Maintenance, Cloud Infrastructure, AI Integration & Automation, and SEO & Digital Growth."
        path="/services"
        jsonLd={jsonLd}
      />

      <section className="border-b border-gray-200 bg-surface-muted">
        <Container className="py-section">
          <Reveal className="max-w-3xl">
            <ServiceBreadcrumb current="All Services" />
            <p className="mt-4 text-overline uppercase text-brand-600">Services hub</p>
            <h1 className="mt-4 text-display text-balance">{company.headline}</h1>
            <p className="mt-6 text-lead text-ink-muted">{company.subheadline}</p>
            <p className="mt-6 text-body font-semibold text-ink">{company.tagline}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="outline">
                Request Proposal
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <ServiceBrowser />

      {/* Equal pillar selector */}
      <section className="bg-white py-section" aria-labelledby="browse-heading">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-overline uppercase text-brand-600">Browse by pillar</p>
            <h2 id="browse-heading" className="mt-4 text-heading-2 text-balance">
              Five equal solutions. Select a pillar to explore services.
            </h2>
          </Reveal>

          <div
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-6 xl:grid-cols-5"
            role="tablist"
            aria-label="Service pillars"
          >
            {pillars.map((pillar, index) => {
              const isActive = pillar.id === activeId
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(pillar.id)}
                  className={cn(
                    'rounded-2xl border p-6 text-left transition',
                    index < 2 ? 'sm:col-span-3' : 'sm:col-span-2',
                    'xl:col-span-1',
                    isActive
                      ? 'border-navy-900 bg-navy-900 text-white shadow-elevated'
                      : 'border-gray-200 bg-white text-ink hover:border-brand-500/40',
                  )}
                >
                  <span className="block text-heading-3">{pillar.shortName}</span>
                  <span
                    className={cn(
                      'mt-2 block text-caption',
                      isActive ? 'text-slate-300' : 'text-ink-muted',
                    )}
                  >
                    {pillar.name}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active pillar detail — solution browsing panel */}
          <div
            key={active.id}
            role="tabpanel"
            className="mt-8 grid gap-8 rounded-2xl border border-gray-200 bg-surface-muted/50 p-6 md:grid-cols-12"
          >
            <div className="md:col-span-5">
              <img
                src={active.illustration}
                alt={active.illustrationAlt}
                width={720}
                height={480}
                className="h-auto w-full rounded-2xl border border-gray-200 bg-white"
                loading="lazy"
                decoding="async"
              />
              <h3 className="mt-4 text-heading-2">{active.name}</h3>
              <p className="mt-3 text-body text-ink-muted">{active.description}</p>
              <Link to={active.path} className="mt-4 inline-flex">
                <LinkArrow>Learn More</LinkArrow>
              </Link>
            </div>

            <div className="md:col-span-7">
              <p className="text-caption font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                Services in this pillar
              </p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {active.services.map((service) => (
                  <li key={service.name}>
                    <Link
                      to={service.path}
                      className="flex items-center justify-between gap-4 rounded-md border border-transparent bg-white px-3 py-3 text-caption font-semibold text-ink transition hover:border-brand-500 hover:text-brand-700"
                    >
                      <span>{service.name}</span>
                      <span className="text-ink-subtle" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <TrustReasons tone="light" />

      <section className="bg-surface-muted py-section" aria-labelledby="services-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="services-faq-heading" className="mt-4 text-heading-2 text-balance">
              How complete IT & digital partnerships work.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={servicesOverviewFaqs} />
          </Reveal>
        </Container>
      </section>

      <ConsultationCTA
        title="Need a complete technology partner — not another single-service vendor?"
        description="Book a free consultation. We will map priorities across networking, development, AI, and digital growth."
      />
    </>
  )
}
