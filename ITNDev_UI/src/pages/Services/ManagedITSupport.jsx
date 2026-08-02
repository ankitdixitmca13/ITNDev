import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { managedItConsulting, networkingOps, officeMeeting } from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { getRelatedPillars } from '@/data/pillars'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema, localBusinessSchema } from '@/lib/seo'
import {
  managedItProblems,
  managedItSolutionCards,
  managedItWhyChoose,
  managedItAmcPlans,
  managedItProcess,
  managedItMonitor,
  managedItCommitments,
  managedItStack,
  managedItIndustries,
  managedItFaqs,
} from '@/data/managedItService'

const relatedServices = getRelatedPillars('networking').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const consultAmc = `${ROUTES.consultation}?intent=amc-proposal`
const consultBusiness = `${ROUTES.consultation}?intent=managed-it`

export default function ManagedITSupport() {
  const [activeId, setActiveId] = useState(managedItSolutionCards[0].id)
  const active = managedItSolutionCards.find((item) => item.id === activeId) || managedItSolutionCards[0]

  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Managed IT Support & AMC', path: '/services/managed-it-support' },
    ]),
    serviceSchema({
      name: 'Managed IT Services & Annual Maintenance Contract (AMC)',
      description:
        'ITN DevTech is a managed IT provider and business technology partner offering enterprise IT support, annual maintenance contracts, business IT support, and IT infrastructure maintenance for organizations.',
      path: '/services/managed-it-support',
    }),
    faqSchema(managedItFaqs),
  ]

  return (
    <>
      <SEO
        title="Managed IT Services & AMC — Business IT Support Partner"
        description="Enterprise managed IT services and annual maintenance contracts from ITN DevTech. Business IT support, IT AMC, infrastructure maintenance, and outsourced IT operations for SMEs and growing organizations."
        path="/services/managed-it-support"
        keywords="Managed IT Services, Annual Maintenance Contract, Business IT Support, IT AMC Company, Managed IT Provider, Enterprise IT Support, Business Technology Partner, IT Infrastructure Maintenance"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <EnterpriseHero
        headingId="managed-it-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="Managed IT Support & AMC"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Enterprise Managed IT Services"
        eyebrowClassName="text-sky-300"
        title="Your Outsourced IT Department — Built for Business"
        description="Managed IT Services and Annual Maintenance Contracts for organizations — maintain, monitor, and support business infrastructure with predictable operations."
        highlight="Monitor. Maintain. Respond. Improve."
        image={managedItConsulting}
        imageAlt="IT consultant reviewing systems with business stakeholders in a modern office"
        primaryTo={consultBusiness}
        secondaryTo={ROUTES.solutions}
      />

      <ServiceBrowser activeId="networking" />

      <WorkplaceBand
        image={managedItConsulting}
        alt="IT consultant reviewing systems with business stakeholders in a modern office"
        eyebrow="Managed partnership"
        title="Consultants who sit with your team — and keep operations stable."
        body="AMC support is delivered through clear ownership: health checks, remote response, and business-facing reviews so leadership always knows what is healthy, at risk, and next."
        tone="light"
        className="bg-slate-50"
      />

      {/* Business challenges — stacked severity list (unique vs numbered grids) */}
      <section className="bg-slate-100 py-section" aria-labelledby="mit-challenges-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">Business challenges</p>
            <h2 id="mit-challenges-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              What happens when IT support stays reactive
            </h2>
          </Reveal>
          <ol className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-8">
            {managedItProblems.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.03 * index}
                as="li"
                className="grid gap-2 px-6 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-mono text-caption text-sky-700">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-body text-slate-600">{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Our solutions — interactive categories */}
      <section className="bg-white py-section" aria-labelledby="mit-solutions-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Our solutions</p>
            <h2 id="mit-solutions-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Managed IT categories built for recurring AMC partnerships
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Managed IT solutions">
              {managedItSolutionCards.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === item.id}
                  id={`mit-tab-${item.id}`}
                  aria-controls={`mit-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'rounded-2xl border px-4 py-4 text-left transition',
                    activeId === item.id
                      ? 'border-sky-500 bg-slate-900 text-white shadow-soft'
                      : 'border-slate-200 bg-slate-50 hover:border-sky-300',
                  )}
                >
                  <span
                    className={cn(
                      'block text-caption font-bold',
                      activeId === item.id ? 'text-white' : 'text-slate-900',
                    )}
                  >
                    {item.name}
                  </span>
                  <span
                    className={cn(
                      'mt-1 block text-caption',
                      activeId === item.id ? 'text-slate-300' : 'text-slate-600',
                    )}
                  >
                    {item.summary}
                  </span>
                </button>
              ))}
            </div>
            <Reveal key={active.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-8 md:p-8">
              <div role="tabpanel" id={`mit-panel-${active.id}`} aria-labelledby={`mit-tab-${active.id}`}>
                <h3 className="text-heading-2 text-slate-900">{active.name}</h3>
                <p className="mt-4 text-body text-slate-600">{active.detail}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {active.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-caption font-semibold text-slate-800"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why choose ITN DevTech */}
      <section className="bg-slate-50 py-section" aria-labelledby="mit-why-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Why choose ITN DevTech</p>
            <h2 id="mit-why-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Business advantages of outsourcing IT operations
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {managedItWhyChoose.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.03 * index}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* AMC Plans */}
      <section className="bg-slate-900 py-section text-white" aria-labelledby="mit-plans-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-300">Recurring partnerships</p>
            <h2 id="mit-plans-heading" className="mt-4 text-heading-2 text-white text-balance">
              Our AMC Plans
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Choose the Annual Maintenance Contract that matches your organization. Proposals are
              scoped to your environment — no public pricing, no consumer packages.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {managedItAmcPlans.map((plan, index) => (
              <Reveal
                key={plan.name}
                delay={0.05 * index}
                className={cn(
                  'flex flex-col rounded-2xl border p-6',
                  plan.featured
                    ? 'border-sky-400 bg-slate-800'
                    : 'border-slate-700 bg-slate-900/60',
                )}
              >
                {plan.featured ? (
                  <p className="text-overline uppercase tracking-[0.14em] text-sky-300">
                    Most requested
                  </p>
                ) : (
                  <p className="text-overline uppercase tracking-[0.14em] text-slate-500">AMC</p>
                )}
                <h3 className="mt-4 text-heading-2 text-white">{plan.name}</h3>
                <p className="mt-4 text-body text-slate-300">{plan.ideal}</p>
                <p className="mt-6 text-caption font-semibold uppercase tracking-wide text-sky-300">
                  {plan.includesLabel}
                </p>
                <ul className="mt-4 flex-1 space-y-4 border-t border-slate-700 pt-4">
                  {plan.features.map((feature) => (
                    <li key={feature} className="text-body text-slate-200">
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  as={Link}
                  to={consultAmc}
                  variant={plan.featured ? 'primary' : 'onDark'}
                  className="mt-8 w-full justify-center"
                >
                  Request AMC Proposal
                </Button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-white py-section" aria-labelledby="mit-process-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-sky-700">Engagement model</p>
            <h2 id="mit-process-heading" className="mt-4 text-heading-2 text-slate-900">
              Our Managed IT Process
            </h2>
            <p className="mt-4 text-body text-slate-600">
              A structured path from audit to continuous improvement — designed for long-term
              business partnerships.
            </p>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {managedItProcess.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.03 * index}
                as="li"
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <p className="font-mono text-caption text-sky-700">{item.step}</p>
                <h3 className="mt-4 text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* What we monitor */}
      <section className="bg-slate-50 py-section" aria-labelledby="mit-monitor-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">Visibility</p>
            <h2 id="mit-monitor-heading" className="mt-4 text-heading-2 text-slate-900">
              What we monitor
            </h2>
            <p className="mt-4 text-body text-slate-600">
              Continuous oversight of the systems that keep your business online — so issues are
              caught early and escalated with context.
            </p>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {managedItMonitor.map((item) => (
              <li
                key={item}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-caption font-semibold text-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Service level commitments */}
      <section className="bg-white py-section" aria-labelledby="mit-slc-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-sky-700">Accountability</p>
            <h2 id="mit-slc-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Service Level Commitments
            </h2>
            <p className="mt-4 text-body text-slate-600">
              AMC engagements define how we respond, maintain, and escalate — so business leaders
              know what to expect from their technology partner.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {managedItCommitments.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-6 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Technologies */}
      <section className="bg-white py-section" aria-labelledby="mit-tech-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-sky-700">Technologies / tools</p>
            <h2 id="mit-tech-heading" className="mt-4 text-heading-2 text-slate-900">
              Platforms we manage in business environments
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-4">
            {managedItStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-caption font-semibold text-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-slate-900 py-section text-white" aria-labelledby="mit-industries-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-300">Who we serve</p>
            <h2 id="mit-industries-heading" className="mt-4 text-heading-2 text-white">
              Built for organizations that need reliable IT operations.
            </h2>
            <p className="mt-4 text-body text-slate-300">
              B2B only — businesses with growing headcount, branches, and infrastructure complexity.
            </p>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-8 lg:col-span-8">
            {managedItIndustries.map((item, index) => (
              <Reveal
                key={item}
                delay={0.02 * index}
                as="li"
                className="border-t border-slate-700 py-4 text-body font-semibold text-slate-200"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TrustReasons tone="muted" />

      {/* Related */}
      <section className="bg-white py-section" aria-labelledby="mit-related-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-sky-700">Related services</p>
            <h2 id="mit-related-heading" className="mt-4 text-heading-2 text-slate-900">
              Managed support pairs with our five core pillars.
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 px-6 py-6 transition hover:border-sky-500"
                >
                  <span className="block text-heading-3 text-slate-900">{item.label}</span>
                  <span className="mt-1 flex-1 text-body text-slate-600">{item.why}</span>
                  <LinkArrow className="mt-4 shrink-0">Learn More</LinkArrow>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-section" aria-labelledby="mit-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">FAQ</p>
            <h2 id="mit-faq-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Clear answers for business IT leaders.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={managedItFaqs} />
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="Support in practice"
        title="Monitoring workstations, client reviews, and infrastructure health checks."
        images={[
          {
            src: networkingOps,
            alt: "IT professional reviewing infrastructure and monitoring systems",
          },
          {
            src: officeMeeting,
            alt: "Managed IT consultant discussing support plans with a business client",
          },
        ]}
      />

      <ConsultationCTA
        title="Ready for a dedicated business technology partner?"
        description="Book a consultation to scope AMC or managed IT coverage for your offices, branches, and critical systems."
        primaryTo={consultBusiness}
      />
    </>
  )
}
