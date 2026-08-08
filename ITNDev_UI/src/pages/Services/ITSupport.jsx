import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Headset } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import TrustReasons from '@/components/shared/TrustReasons'
import SupportCommitment from '@/components/shared/SupportCommitment'
import SecurityFirst from '@/components/shared/SecurityFirst'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import {
  itSupportHero,
  cloudMultiMonitor,
  aboutTeam,
  officeMeeting,
  aboutConsultation,
} from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema, localBusinessSchema } from '@/lib/seo'
import {
  itSupportProblems,
  serviceGroups,
  managedItBenefits,
  itSupportProcess,
  itSupportIndustries,
  techStack,
  itSupportWhy,
  itSupportFaqs,
} from '@/data/itSupportService'
import { getRelatedPillars } from '@/data/pillars'

const relatedServices = getRelatedPillars('networking').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const consultItSupport = `${ROUTES.consultation}?intent=it-support`

export default function ITSupport() {
  const [activeId, setActiveId] = useState(serviceGroups[0].id)
  const active = serviceGroups.find((item) => item.id === activeId) || serviceGroups[0]

  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'IT Support Services', path: '/services/it-support' },
    ]),
    serviceSchema({
      name: 'IT Support Services',
      description:
        'ITN DevTech provides fast, reliable and secure remote IT support — technical support, system maintenance, email troubleshooting, software and OS installation, virus protection, cloud backup, and everyday device support for businesses and individuals.',
      path: '/services/it-support',
    }),
    faqSchema(itSupportFaqs),
  ]

  return (
    <>
      <SEO
        title="IT Support Services | Remote IT Support"
        description="Get reliable remote IT support from ITN DevTech. Computer, Windows, software, email, Microsoft 365, network, security and technical support for businesses and individuals."
        path="/services/it-support"
        keywords="IT Support, IT Support Services, Technical Support, Computer Support, IT Helpdesk, Remote IT Support, Microsoft 365 Support, Windows Support, Email Support"
        jsonLd={jsonLd}
      />

      {/* 1. Hero */}
      <EnterpriseHero
        headingId="it-support-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="IT Support Services"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Remote IT Support Services"
        eyebrowClassName="text-sky-300"
        title="Fast, Reliable & Secure IT Support"
        description="Get expert IT support for your technical problems through secure online assistance."
        highlight="Online technical assistance — no onsite technician visit required."
        image={itSupportHero}
        imageAlt="Female IT support technician at a workstation with dual monitors showing a helpdesk dashboard and system diagnostics"
        primaryTo={consultItSupport}
        primaryLabel="Get Free Consultation"
        secondaryTo={ROUTES.contact}
        secondaryLabel="Connect With Us"
      />

      {/* 2. Business Challenges */}
      <section className="bg-slate-100 py-section" aria-labelledby="it-challenges-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Common problems we solve</p>
            <h2 id="it-challenges-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Common IT problems we solve — remotely.
            </h2>
            <p className="mt-4 text-lead text-slate-600">
              Slow computers, Windows and software errors, email trouble, viruses, and network or
              printer issues — our online IT support gets you back to work fast.
            </p>
          </Reveal>
          <ol className="mt-12 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {itSupportProblems.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.03 * index}
                as="li"
                className="grid gap-4 px-6 py-6 md:grid-cols-12 md:items-center"
              >
                <span className="font-mono text-caption text-sky-700 md:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="md:col-span-4">
                  <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                </div>
                <p className="text-body text-slate-600 md:col-span-7">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 3. Service Browser */}
      <ServiceBrowser
        activeId="networking"
        activeLabel="IT Support"
        activeDescription="Remote technical support, troubleshooting, software, email, security and business IT assistance."
        activeIcon={Headset}
      />

      <WorkplaceBand
        image={cloudMultiMonitor}
        alt="IT support specialist resolving a technical issue through a secure remote session"
        eyebrow="Remote-first delivery"
        title="Real specialists resolving real IT problems — online, in real time."
        body="From system errors and email issues to virus removal and software setup, our IT support is delivered through secure remote assistance — so most problems are fixed quickly without waiting for a site visit."
      />

      {/* 4. IT Support Service Catalog */}
      <section className="bg-white py-section" aria-labelledby="service-groups-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">IT support services</p>
            <h2 id="service-groups-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Everything you need from one IT support partner.
            </h2>
            <p className="mt-4 text-lead text-slate-600">
              Explore our IT support services — technical support, system maintenance, email
              troubleshooting, software and OS installation, security and virus protection, cloud
              backup, and everyday device support — all delivered remotely.
            </p>
          </Reveal>

          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
            <div
              className="flex gap-0 overflow-x-auto border-b border-slate-200 bg-slate-50"
              role="tablist"
              aria-label="IT support service groups"
            >
              {serviceGroups.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      'shrink-0 border-b-2 px-4 py-4 text-caption font-semibold transition sm:px-6',
                      isActive
                        ? 'border-sky-600 bg-white text-slate-900'
                        : 'border-transparent text-slate-500 hover:text-slate-800',
                    )}
                  >
                    {item.shortName}
                  </button>
                )
              })}
            </div>

            <Reveal key={active.id} className="grid gap-8 bg-white p-6 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="font-mono text-caption text-sky-700">
                  {String(serviceGroups.findIndex((g) => g.id === active.id) + 1).padStart(2, '0')} /{' '}
                  {String(serviceGroups.length).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-heading-2 text-slate-900">{active.name}</h3>
                <p className="mt-4 text-lead text-slate-600">{active.summary}</p>
              </div>
              <ul className="list-readable md:col-span-7">
                {active.services.map((service) => (
                  <li
                    key={service.name}
                    className="border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                  >
                    <h4 className="text-heading-3 text-slate-900">{service.name}</h4>
                    <p className="mt-1 text-body text-slate-600">{service.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4b. Guided help */}
      <section className="bg-slate-900 py-section text-white" aria-labelledby="not-sure-heading">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-overline uppercase text-sky-300">Guided help</p>
            <h2 id="not-sure-heading" className="mt-4 text-heading-2 text-white text-balance">
              Not Sure What Service You Need?
            </h2>
            <p className="mt-4 text-lead text-slate-300">
              Let our experts guide you to the right IT support solution.
            </p>
            <div className="mt-8 flex justify-center">
              <Button as={Link} to={consultItSupport} variant="primary" size="lg">
                Connect With Us Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. Managed IT Benefits */}
      <section className="bg-sky-50 py-section" aria-labelledby="managed-benefits-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="text-overline uppercase text-sky-700">Why remote IT support</p>
              <h2 id="managed-benefits-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
                Support that keeps your business running.
              </h2>
              <p className="mt-4 text-body text-slate-600">
                Remote IT support means faster fixes, less downtime, and one dependable team for
                system, email, software, and security issues.
              </p>
              <Link to={ROUTES.managedItSupport} className="mt-6 inline-flex">
                <LinkArrow>Explore Managed IT Support</LinkArrow>
              </Link>
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {managedItBenefits.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={0.03 * index}
                  as="li"
                  className="rounded-2xl border border-sky-100 bg-white p-6"
                >
                  <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                  <p className="mt-4 text-body text-slate-600">{item.detail}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 6. How Remote Support Works */}
      <section className="bg-white py-section" aria-labelledby="it-process-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-sky-700">How remote IT support works</p>
            <h2 id="it-process-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              From your first message to a confirmed fix — simple and secure.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {itSupportProcess.map((item, index) => (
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

      {/* 7. Industries */}
      <section className="bg-slate-900 py-section text-white" aria-labelledby="it-industries-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-300">Who we help</p>
            <h2 id="it-industries-heading" className="mt-4 text-heading-2 text-white text-balance">
              Remote IT support for teams and individuals alike.
            </h2>
            <p className="mt-4 text-lead text-slate-300">
              From small and growing businesses to remote teams and home offices — dependable IT
              support wherever you work.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {itSupportIndustries.map((industry, index) => (
              <Reveal
                key={industry.name}
                delay={0.03 * index}
                as="li"
                className="border-t border-slate-700 pt-6"
              >
                <h3 className="text-heading-3 text-white">{industry.name}</h3>
                <p className="mt-4 text-body text-slate-400">{industry.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8. Platforms We Support */}
      <section className="border-y border-slate-200 bg-slate-50 py-section" aria-labelledby="tech-stack-heading">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-overline uppercase text-sky-700">Platforms we support</p>
            <h2 id="tech-stack-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              The systems and tools we support every day.
            </h2>
            <p className="mt-4 text-body text-slate-600">
              From operating systems and email platforms to antivirus, cloud backup, and secure
              remote-access tools — we support what your team actually uses.
            </p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap justify-center gap-4">
            {techStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-caption font-semibold tracking-tight text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 9. Why ITN DevTech */}
      <section className="bg-white py-section" aria-labelledby="it-why-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">Why choose us</p>
            <h2 id="it-why-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Why choose ITN DevTech for IT support?
            </h2>
          </Reveal>
          <ul className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {itSupportWhy.map((item, index) => (
              <Reveal key={item.title} delay={0.03 * index} as="li" className="py-6">
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <SecurityFirst tone="muted" />
      <SupportCommitment tone="light" />
      <TrustReasons tone="muted" />

      {/* 10. FAQs */}
      <section className="bg-slate-50 py-section" aria-labelledby="it-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">FAQs</p>
            <h2 id="it-faq-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Practical answers on IT support scope and how it works.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={itSupportFaqs} />
          </Reveal>
        </Container>
      </section>

      {/* 11. Related Services */}
      <section className="bg-white py-section" aria-labelledby="it-related-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-sky-700">Related services</p>
            <h2 id="it-related-heading" className="mt-4 text-heading-2 text-slate-900">
              IT support pairs with development, cloud, AI, and growth.
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white px-6 py-6 transition hover:border-sky-500"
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

      <WorkplaceGallery
        eyebrow="Behind the support"
        title="Real specialists helping real users — through secure online sessions."
        images={[
          {
            src: officeMeeting,
            alt: "IT support professional troubleshooting a computer issue on a laptop",
          },
          {
            src: aboutConsultation,
            alt: "IT helpdesk consultant assisting a business user with a software problem",
          },
          {
            src: aboutTeam,
            alt: "Remote IT support team providing online technical assistance",
          },
        ]}
      />

      {/* 12. Final CTA */}
      <section className="bg-slate-900 py-section text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-300">Next step</p>
            <h2 className="mt-4 text-heading-2 text-white text-balance">
              Ready for fast, reliable IT support?
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Start with a free consultation. Tell us the issue — system errors, email, software,
              security, or devices — and we'll resolve it through secure remote support.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button as={Link} to={consultItSupport} variant="primary" size="lg">
              Get Free Consultation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              as={Link}
              to={`${ROUTES.consultation}?intent=proposal`}
              variant="onDark"
              size="lg"
            >
              Request Proposal
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
