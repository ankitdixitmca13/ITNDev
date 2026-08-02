import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { officeMeeting, developmentCollaboration, devWhiteboard } from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema } from '@/lib/seo'
import {
  softwareProblems,
  softwareSolutions,
  softwareIndustries,
  softwareOfferings,
  softwareProcess,
  softwareFeatures,
  softwareStack,
  softwareWhy,
  softwareFaqs,
} from '@/data/softwareService'

import { getRelatedPillars } from '@/data/pillars'

const relatedServices = getRelatedPillars('development').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

export default function Software() {
  const [activeId, setActiveId] = useState(softwareSolutions[0].id)
  const active = softwareSolutions.find((item) => item.id === activeId) || softwareSolutions[0]

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Software Development', path: '/services/software' },
    ]),
    serviceSchema({
      name: 'Custom Software Development',
      description:
        'ITN DevTech builds CRM, ERP, HRMS, billing, inventory, and industry business software with APIs, dashboards, and cloud-ready architecture.',
      path: '/services/software',
    }),
    faqSchema(softwareFaqs),
  ]

  return (
    <>
      <SEO
        title="Custom Software Development Company — CRM, ERP & Business Software"
        description="ITN DevTech is a custom software development company building CRM, ERP, HRMS, billing, inventory, school, hospital, and manufacturing systems with APIs, dashboards, and cloud-ready delivery."
        path="/services/software"
        jsonLd={jsonLd}
      />

      {/* Enterprise dark hero — workplace photography */}
      <EnterpriseHero
        headingId="software-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="Software Development"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Enterprise software"
        title="Business software that replaces spreadsheets with control."
        description="Custom CRM, ERP, HRMS, billing, inventory, and industry platforms — engineered for manufacturing, finance, hospitals, schools, and growing SMEs."
        highlight="Process first. Software that operators can run."
        image={devWhiteboard}
        imageAlt="Product team mapping application flows on a planning board"
        secondaryTo={ROUTES.solutions}
      />

      <ServiceBrowser activeId="development" />

      <WorkplaceBand
        image={developmentCollaboration}
        alt="Developers collaborating around laptops while reviewing application architecture"
        eyebrow="Discovery first"
        title="Software shaped with operators — not handed down as a black box."
        body="CRM, ERP, and internal tools start with process workshops. We map workflows with the people who run them, then deliver systems your teams can actually operate."
        reverse
      />

      {/* Problems — 5-cell matrix, not Web principle bands */}
      <section className="bg-white py-section" aria-labelledby="problems-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Why custom software</p>
            <h2 id="problems-heading" className="mt-4 text-heading-2 text-balance">
              Why businesses outgrow manual systems.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-5">
            {softwareProblems.map((problem, index) => (
              <Reveal
                key={problem.title}
                delay={0.04 * index}
                className="bg-white p-6 sm:min-h-[220px] lg:col-span-1"
              >
                <p className="font-mono text-caption text-brand-600">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-heading-3">{problem.title}</h3>
                <p className="mt-6 text-body text-ink-muted">{problem.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Interactive solutions */}
      <section className="bg-surface-muted py-section" aria-labelledby="solutions-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Business solutions</p>
            <h2 id="solutions-heading" className="mt-4 text-heading-2 text-balance">
              Choose a system. See what it unlocks.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div
              className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible"
              role="tablist"
              aria-label="Software solutions"
            >
              {softwareSolutions.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      'shrink-0 rounded-md px-4 py-3 text-left text-caption font-semibold transition lg:w-full',
                      isActive
                        ? 'bg-navy-900 text-white'
                        : 'bg-white text-ink-muted hover:text-ink',
                    )}
                  >
                    {item.name}
                  </button>
                )
              })}
            </div>

            <Reveal key={active.id} className="rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-8 p-6">
              <p className="font-mono text-caption uppercase tracking-[0.12em] text-brand-600">
                Solution module
              </p>
              <h3 className="mt-4 text-heading-2">{active.name}</h3>
              <p className="mt-4 text-lead text-ink-muted">{active.summary}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {active.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="rounded-md bg-brand-50 px-3 py-1.5 text-caption font-semibold text-brand-700"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
              <Button as={Link} to={`${ROUTES.consultation}?module=${active.id}`} className="mt-8">
                Discuss {active.name}
              </Button>
            </Reveal>
          </div>

          <Reveal className="mt-12">
            <p className="text-caption font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Full software catalog
            </p>
            <ul className="mt-4 flex flex-wrap gap-4">
              {softwareOfferings.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-caption font-medium text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* Industries — dense columns, not home chip wall */}
      <section className="bg-navy-900 py-section text-white" aria-labelledby="industries-soft-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-200">Industries we build for</p>
            <h2 id="industries-soft-heading" className="mt-4 text-heading-2 text-white text-balance">
              Software shaped by how your sector operates.
            </h2>
          </Reveal>
          <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2 lg:col-span-8">
            {softwareIndustries.map((industry, index) => (
              <Reveal
                key={industry}
                delay={0.03 * index}
                as="li"
                className="border-t border-white/10 py-4 text-body font-semibold text-slate-200"
              >
                {industry}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process — horizontal pipeline */}
      <section className="bg-white py-section" aria-labelledby="process-soft-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Development process</p>
            <h2 id="process-soft-heading" className="mt-4 text-heading-2">
              From discovery to support — without chaos.
            </h2>
          </Reveal>
          <ol className="mt-12 flex gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {softwareProcess.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.04 * index}
                as="li"
                className="min-w-[180px] max-w-[200px] shrink-0 border-t-2 border-brand-600 pt-6"
              >
                <p className="font-mono text-caption text-brand-600">{item.step}</p>
                <h3 className="mt-4 text-heading-3">{item.title}</h3>
                <p className="mt-4 text-caption text-ink-muted">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Features matrix */}
      <section className="border-y border-gray-200 bg-surface-muted py-section" aria-labelledby="features-heading">
        <Container>
          <Reveal className="text-center">
            <p className="text-overline uppercase text-brand-600">Platform features</p>
            <h2 id="features-heading" className="mt-4 text-heading-2">
              Enterprise-ready by design.
            </h2>
          </Reveal>
          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {softwareFeatures.map((feature, index) => (
              <Reveal
                key={feature}
                delay={0.03 * index}
                as="li"
                className="flex h-24 items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 text-center text-caption font-semibold text-ink"
              >
                {feature}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Technology stack */}
      <section className="bg-white py-section" aria-labelledby="stack-soft-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Technology stack</p>
            <h2 id="stack-soft-heading" className="mt-4 text-heading-2">
              Modern layers for durable business systems.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {softwareStack.map((group, index) => (
              <Reveal key={group.category} delay={0.04 * index}>
                <h3 className="border-b border-gray-200 pb-3 font-mono text-caption font-semibold uppercase tracking-[0.12em] text-brand-600">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="text-body text-ink-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why choose */}
      <section className="bg-navy-950 py-section text-white" aria-labelledby="why-soft-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-200">Why ITN DevTech</p>
            <h2 id="why-soft-heading" className="mt-4 text-heading-2 text-white text-balance">
              A software partner that stays accountable after go-live.
            </h2>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation} variant="primary">
                Book Free Consultation
              </Button>
              <Button
                as={Link}
                to={`${ROUTES.consultation}?intent=software-demo`}
                variant="onDark"
              >
                Request Software Demo
              </Button>
            </div>
          </Reveal>
          <ul className="divide-y divide-white/10 border-y border-white/10 lg:col-span-7">
            {softwareWhy.map((item, index) => (
              <Reveal key={item.title} delay={0.04 * index} as="li" className="py-6">
                <h3 className="text-heading-3 text-white">{item.title}</h3>
                <p className="mt-4 text-body text-slate-400">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TrustReasons tone="muted" />

      {/* Related */}
      <section className="bg-white py-section" aria-labelledby="related-soft-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-brand-600">Related services</p>
            <h2 id="related-soft-heading" className="mt-4 text-heading-2">
              Extend software across our five core pillars.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col rounded-2xl border border-gray-200 p-6 transition hover:border-brand-500"
                >
                  <span className="text-heading-3">{item.label}</span>
                  <span className="mt-4 flex-1 text-body text-ink-muted">{item.why}</span>
                  <LinkArrow className="mt-4">Learn More</LinkArrow>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-surface-muted py-section" aria-labelledby="soft-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="soft-faq-heading" className="mt-4 text-heading-2 text-balance">
              Software development questions, answered.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={softwareFaqs} />
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="Build process"
        title="Requirements workshops, architecture reviews, and UI walkthroughs."
        images={[
          {
            src: officeMeeting,
            alt: "Software consultants reviewing business requirements with stakeholders",
          },
          {
            src: devWhiteboard,
            alt: "Team discussing system architecture at a whiteboard during planning",
          },
        ]}
      />

      <ConsultationCTA
        title="Ready to replace spreadsheet chaos with real software?"
        description="Book a free consultation or request a proposal. We will map modules, integrations, and a phased delivery plan."
      />
    </>
  )
}
