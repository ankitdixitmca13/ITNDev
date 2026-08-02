import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { developmentCollaboration, devWhiteboard, devSprint } from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { getRelatedPillars } from '@/data/pillars'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema } from '@/lib/seo'
import {
  webFaqs,
  webProblems,
  webSolutions,
  webWhy,
  webProcess,
  webStack,
  webIndustries,
  webPrinciples,
} from '@/data/webService'

const relatedServices = getRelatedPillars('development').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

export default function WebSolutions() {
  const [activeId, setActiveId] = useState(webSolutions[0].id)
  const active = webSolutions.find((item) => item.id === activeId) || webSolutions[0]

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Website Development', path: '/services/web' },
    ]),
    serviceSchema({
      name: 'Website Development & Maintenance',
      description:
        'ITN DevTech builds conversion-focused business websites, corporate sites, ecommerce, and custom web applications with ongoing maintenance.',
      path: '/services/web',
    }),
    faqSchema(webFaqs),
  ]

  return (
    <>
      <SEO
        title="Website Development — Corporate Sites, Landing Pages & Web Apps"
        description="ITN DevTech builds conversion-focused websites: corporate sites, landing pages, e-commerce, redesigns, speed optimization, CMS, booking systems, and customer portals."
        path="/services/web"
        jsonLd={jsonLd}
      />

      <EnterpriseHero
        headingId="web-hero-heading"
        tone="light"
        breadcrumb={<ServiceBreadcrumb current="Website Development" />}
        eyebrow="Web Solutions"
        title="Websites that win trust — and turn visitors into conversations."
        description="Business websites, landing pages, ecommerce, and web apps engineered for clarity, speed, and conversion — with maintenance after launch."
        highlight="Clarity. Speed. Conversion."
        image={devSprint}
        imageAlt="Developers collaborating during a sprint planning session at a shared workspace"
        secondaryTo={ROUTES.solutions}
      />

      <ServiceBrowser activeId="development" />

      <WorkplaceBand
        image={developmentCollaboration}
        alt="Development team collaborating around laptops while planning software architecture"
        eyebrow="How we build"
        title="Product teams planning architecture before a single pixel ships."
        body="Websites and web apps are scoped in workshops with stakeholders — information architecture, conversion paths, and maintainability — then engineered by a collaborative delivery team."
        className="bg-surface-muted"
      />

      <section className="bg-surface-muted py-section" aria-labelledby="web-challenges-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Business challenges</p>
            <h2 id="web-challenges-heading" className="mt-4 text-heading-2 text-balance">
              Why websites fail to create business momentum
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {webProblems.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                className="rounded-2xl border border-gray-200 bg-white p-6"
              >
                <p className="font-mono text-caption text-brand-600">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-section" aria-labelledby="web-solutions-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Our solutions</p>
            <h2 id="web-solutions-heading" className="mt-4 text-heading-2 text-balance">
              Website development & maintenance — scoped to outcomes
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-4" role="tablist" aria-label="Web solutions">
              {webSolutions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === item.id}
                  id={`web-tab-${item.id}`}
                  aria-controls={`web-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'rounded-2xl border px-4 py-4 text-left transition',
                    activeId === item.id
                      ? 'border-brand-500 bg-brand-50 shadow-soft'
                      : 'border-gray-200 bg-white hover:border-brand-300',
                  )}
                >
                  <span className="block text-caption font-bold text-ink">{item.name}</span>
                  <span className="mt-1 block text-caption text-ink-muted">{item.summary}</span>
                </button>
              ))}
            </div>
            <Reveal key={active.id} className="rounded-2xl border border-gray-200 bg-surface-muted p-6 lg:col-span-8 md:p-8">
              <div role="tabpanel" id={`web-panel-${active.id}`} aria-labelledby={`web-tab-${active.id}`}>
                <h3 className="text-heading-2">{active.name}</h3>
                <p className="mt-4 text-body text-ink-muted">{active.detail}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {active.items.map((item) => (
                    <li key={item} className="rounded-md bg-white px-3 py-1.5 text-caption font-semibold text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="principles-heading">
        <Container className="py-section">
          <Reveal>
            <p className="text-overline uppercase text-brand-600">Why choose ITN DevTech</p>
            <h2 id="principles-heading" className="mt-4 text-heading-2 text-balance">
              What every ITN DevTech website is built around
            </h2>
          </Reveal>
        </Container>
        {webPrinciples.map((item, index) => (
          <div
            key={item.label}
            className={index % 2 === 0 ? 'bg-navy-900 text-white' : 'bg-brand-50 text-ink'}
          >
            <Container className="grid gap-4 py-section md:grid-cols-12 md:items-center">
              <Reveal className="md:col-span-3">
                <p
                  className={
                    index % 2 === 0
                      ? 'font-mono text-caption uppercase tracking-[0.14em] text-brand-200'
                      : 'font-mono text-caption uppercase tracking-[0.14em] text-brand-600'
                  }
                >
                  {item.label}
                </p>
              </Reveal>
              <Reveal className="md:col-span-4" delay={0.04}>
                <h3 className={`text-heading-3 ${index % 2 === 0 ? 'text-white' : ''}`}>{item.title}</h3>
              </Reveal>
              <Reveal className="md:col-span-5" delay={0.08}>
                <p className={index % 2 === 0 ? 'text-body text-slate-300' : 'text-body text-ink-muted'}>
                  {item.copy}
                </p>
              </Reveal>
            </Container>
          </div>
        ))}
        <Container className="py-section">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {webWhy.map((item, index) => (
              <Reveal key={item.title} delay={0.03 * index} className="rounded-2xl border border-gray-200 p-6">
                <h3 className="text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-section" aria-labelledby="web-process-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Our process</p>
            <h2 id="web-process-heading" className="mt-4 text-heading-2">
              Discover to maintain — a clear delivery path
            </h2>
          </Reveal>
          <ol className="mt-12 flex gap-4 overflow-x-auto pb-2 snap-x">
            {webProcess.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.03 * index}
                as="li"
                className="min-w-[220px] snap-start rounded-2xl border border-gray-200 bg-white p-6"
              >
                <p className="font-mono text-caption text-brand-600">{item.step}</p>
                <h3 className="mt-4 text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-section" aria-labelledby="web-tech-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-600">Technologies</p>
            <h2 id="web-tech-heading" className="mt-4 text-heading-2">
              Tools we use for web delivery
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-4">
            {webStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-gray-200 bg-surface-muted px-3 py-1.5 text-caption font-semibold text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-navy-900 py-section text-white" aria-labelledby="web-industries-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-200">Industries we serve</p>
            <h2 id="web-industries-heading" className="mt-4 text-heading-2 text-white">
              Websites for organizations that need credibility online
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-8 lg:col-span-8">
            {webIndustries.map((item, index) => (
              <Reveal
                key={item}
                delay={0.02 * index}
                as="li"
                className="border-t border-white/10 py-4 text-body font-semibold text-slate-200"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TrustReasons tone="light" />

      <section className="bg-white py-section" aria-labelledby="related-web-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-brand-600">Related services</p>
            <h2 id="related-web-heading" className="mt-4 text-heading-2">
              Pair your website with the other four pillars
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

      <section className="bg-surface-muted py-section" aria-labelledby="web-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="web-faq-heading" className="mt-4 text-heading-2 text-balance">
              Website development questions, answered
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={webFaqs} />
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="Product delivery"
        title="Whiteboard planning, sprint reviews, and collaborative builds."
        images={[
          {
            src: devWhiteboard,
            alt: "Development team planning software architecture on a whiteboard",
          },
          {
            src: devSprint,
            alt: "Software sprint meeting with laptop collaboration in a modern office",
          },
        ]}
      />

      <ConsultationCTA
        title="Need a website that actually converts?"
        description="Book a consultation. We will review your goals, audience, and current site — then recommend a clear build or redesign plan."
      />
    </>
  )
}
