import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import TrustReasons from '@/components/shared/TrustReasons'
import SupportCommitment from '@/components/shared/SupportCommitment'
import SecurityFirst from '@/components/shared/SecurityFirst'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import {
  networkingInfrastructure,
  networkingCabling,
  networkingOps,
  networkingTechnician,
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
import { NetworkArchitecture } from '@/assets/illustrations'
import {
  networkingProblems,
  serviceGroups,
  managedItBenefits,
  networkingProcess,
  networkingIndustries,
  techStack,
  networkingWhy,
  networkingFaqs,
} from '@/data/networkingService'
import { getRelatedPillars } from '@/data/pillars'

const relatedServices = getRelatedPillars('networking').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const consultNetworking = `${ROUTES.consultation}?intent=networking`

export default function Networking() {
  const [activeId, setActiveId] = useState(serviceGroups[0].id)
  const active = serviceGroups.find((item) => item.id === activeId) || serviceGroups[0]

  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'IT Networking & Infrastructure', path: '/services/networking' },
    ]),
    serviceSchema({
      name: 'IT Networking & Infrastructure',
      description:
        'ITN DevTech is an enterprise IT infrastructure partner helping businesses design, deploy, secure, and maintain complete IT environments — networking, servers, managed IT, security, productivity platforms, and consulting.',
      path: '/services/networking',
    }),
    faqSchema(networkingFaqs),
  ]

  return (
    <>
      <SEO
        title="IT Networking & Infrastructure — Enterprise Network, Servers & Managed IT"
        description="Enterprise IT infrastructure partner for SMEs and mid-market organizations: network design, servers, managed IT, security, Microsoft 365, AMC, and business IT consulting from ITN DevTech."
        path="/services/networking"
        keywords="Enterprise IT Infrastructure, Office Network Design, Managed IT Services, Windows Server, Firewall, AMC, Business IT Consulting"
        jsonLd={jsonLd}
      />

      {/* 1. Hero */}
      <EnterpriseHero
        headingId="networking-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="IT Networking & Infrastructure"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Enterprise IT Infrastructure Partner"
        eyebrowClassName="text-sky-300"
        title="Complete IT Environments — Designed, Secured & Maintained"
        description="ITN DevTech helps SMEs and mid-market organizations build reliable infrastructure — from enterprise networking and servers to managed IT, security, and productivity platforms — under one accountable partner."
        highlight="Networks. Servers. Security. Continuity."
        image={networkingInfrastructure}
        imageAlt="Enterprise networking and infrastructure environment with active equipment"
        primaryTo={consultNetworking}
        secondaryTo={ROUTES.solutions}
      />

      {/* 2. Business Challenges */}
      <section className="bg-slate-100 py-section" aria-labelledby="net-challenges-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Business challenges</p>
            <h2 id="net-challenges-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Infrastructure gaps that quietly erode productivity and risk posture.
            </h2>
            <p className="mt-4 text-lead text-slate-600">
              Most organizations feel these problems as “IT issues.” They are usually architecture,
              ownership, and continuity gaps.
            </p>
          </Reveal>
          <ol className="mt-12 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {networkingProblems.map((item, index) => (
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
      <ServiceBrowser activeId="networking" />

      <WorkplaceBand
        image={networkingOps}
        alt="IT engineer working among enterprise server racks in a production infrastructure environment"
        eyebrow="Field execution"
        title="Engineers who design, install, and harden real office infrastructure."
        body="From core switching and firewalls to Wi-Fi coverage and rack builds — our networking work happens on-site and in production environments, not only on diagrams."
      />

      {/* 4. Seven Service Groups */}
      <section className="bg-white py-section" aria-labelledby="service-groups-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Service catalog</p>
            <h2 id="service-groups-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Seven practices. One infrastructure partnership.
            </h2>
            <p className="mt-4 text-lead text-slate-600">
              Explore how we cover networking, servers, managed IT, productivity, security, operating
              systems, and consulting — designed as complementary capabilities, not disconnected add-ons.
            </p>
          </Reveal>

          <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
            <div
              className="flex gap-0 overflow-x-auto border-b border-slate-200 bg-slate-50"
              role="tablist"
              aria-label="Infrastructure service groups"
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
                {active.id === 'network' ? (
                  <img
                    src={NetworkArchitecture}
                    alt="Enterprise LAN, WAN, Wi-Fi, and VPN architecture overview"
                    width={860}
                    height={420}
                    className="mt-6 hidden h-auto w-full rounded-2xl border border-slate-200 md:block"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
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

      {/* 5. Managed IT Benefits */}
      <section className="bg-sky-50 py-section" aria-labelledby="managed-benefits-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="text-overline uppercase text-sky-700">Managed IT benefits</p>
              <h2 id="managed-benefits-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
                Infrastructure that stays an operating advantage.
              </h2>
              <p className="mt-4 text-body text-slate-600">
                Deployment is only the starting point. Managed coverage keeps networks, servers, and
                endpoints healthy as headcount and locations grow.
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

      {/* 6. Business IT Process */}
      <section className="bg-white py-section" aria-labelledby="process-net-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-sky-700">Business IT process</p>
            <h2 id="process-net-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              From discovery to managed operations — with documentation you can own.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {networkingProcess.map((item, index) => (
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
      <section className="bg-slate-900 py-section text-white" aria-labelledby="industries-net-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-300">Industries</p>
            <h2 id="industries-net-heading" className="mt-4 text-heading-2 text-white text-balance">
              Built for workplaces where downtime is not theoretical.
            </h2>
            <p className="mt-4 text-lead text-slate-300">
              Environments with roughly 10–500 employees — where infrastructure must support real
              shifts, guests, patients, students, and store operations.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {networkingIndustries.map((industry, index) => (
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

      {/* 8. Technology Stack */}
      <section className="border-y border-slate-200 bg-slate-50 py-section" aria-labelledby="tech-stack-heading">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-overline uppercase text-sky-700">Technology stack</p>
            <h2 id="tech-stack-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Platforms we design and operate around.
            </h2>
            <p className="mt-4 text-body text-slate-600">
              Selected for operational fit across networking, security, identity, virtualization, and
              storage — not for brand theater.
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
      <section className="bg-white py-section" aria-labelledby="why-net-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">Why ITN DevTech</p>
            <h2 id="why-net-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              An infrastructure partner built for long-term operations.
            </h2>
          </Reveal>
          <ul className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {networkingWhy.map((item, index) => (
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
      <section className="bg-slate-50 py-section" aria-labelledby="net-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-sky-700">FAQs</p>
            <h2 id="net-faq-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Practical answers on scope, AMC, and how engagements start.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={networkingFaqs} />
          </Reveal>
        </Container>
      </section>

      {/* 11. Related Services */}
      <section className="bg-white py-section" aria-labelledby="related-net-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-sky-700">Related services</p>
            <h2 id="related-net-heading" className="mt-4 text-heading-2 text-slate-900">
              Infrastructure pairs with development, cloud, AI, and growth.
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
        eyebrow="On-site delivery"
        title="Server rooms, structured cabling, and live infrastructure — not stock poses."
        images={[
          {
            src: networkingInfrastructure,
            alt: "Enterprise server room with network racks and structured cabling",
          },
          {
            src: networkingCabling,
            alt: "Technician working with networking cabling and enterprise equipment",
          },
          {
            src: networkingTechnician,
            alt: "Engineer inspecting enterprise infrastructure equipment in a professional facility",
          },
        ]}
      />

      {/* 12. Final CTA */}
      <section className="bg-slate-900 py-section text-white">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-300">Next step</p>
            <h2 className="mt-4 text-heading-2 text-white text-balance">
              Ready to strengthen your business infrastructure?
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Start with a free IT consultation, request an infrastructure assessment, or ask for an
              AMC proposal tailored to your sites and systems.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button as={Link} to={consultNetworking} variant="primary" size="lg">
              Book Free Consultation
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
