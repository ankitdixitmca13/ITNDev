import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { cloudMultiMonitor, cloudOpsCenter, cloudDevops } from '@/assets/images'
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
import { CloudArchitecture } from '@/assets/illustrations'
import {
  cloudServices,
  cloudBenefits,
  cloudMigrationServices,
  cloudPlatforms,
  cloudSecurity,
  cloudContinuity,
  cloudDisasterRecovery,
  cloudStack,
  cloudProcess,
  cloudIndustries,
  cloudFaqs,
} from '@/data/cloudService'

const relatedServices = getRelatedPillars('cloud').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const consultCloud = `${ROUTES.consultation}?intent=cloud`

export default function Cloud() {
  const [activeId, setActiveId] = useState(cloudMigrationServices[0].id)
  const active =
    cloudMigrationServices.find((item) => item.id === activeId) || cloudMigrationServices[0]

  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'Cloud Infrastructure', path: '/services/cloud' },
    ]),
    serviceSchema({
      name: 'Cloud Infrastructure Services',
      description:
        'ITN DevTech provides enterprise cloud infrastructure design, cloud migration, AWS and Azure consulting, DevOps services, server deployment, backup, and disaster recovery for businesses.',
      path: '/services/cloud',
    }),
    faqSchema(cloudFaqs),
  ]

  return (
    <>
      <SEO
        title="Cloud Infrastructure Services — Migration, AWS, Azure & DevOps"
        description="Enterprise cloud consulting from ITN DevTech: cloud infrastructure design, cloud migration, AWS/Azure/GCP, VPS deployment, Docker, DevOps, CI/CD, backup, and disaster recovery for businesses."
        path="/services/cloud"
        keywords="Cloud Infrastructure Services, Cloud Migration Company, AWS Consulting, Azure Consulting, Business Cloud Solutions, DevOps Services, Server Deployment"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <EnterpriseHero
        headingId="cloud-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="Cloud Infrastructure"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Core Solution · Cloud Infrastructure"
        eyebrowClassName="text-cyan-300"
        title="Enterprise Cloud Infrastructure for Growing Businesses"
        description="ITN DevTech designs, migrates, and operates business cloud environments — focused on infrastructure, DevOps, security, scalability, and business continuity."
        highlight="Migrate with confidence. Operate with clarity."
        image={cloudMultiMonitor}
        imageAlt="Engineers collaborating at workstations with multiple monitors during cloud operations"
        primaryTo={consultCloud}
        secondaryTo={ROUTES.solutions}
      />

      <div className="border-y border-white/10 bg-slate-950">
        <Container className="py-6">
          <p className="text-center text-caption font-semibold uppercase tracking-[0.14em] text-slate-400">
            Trusted cloud technologies
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Nginx', 'Linux'].map((item) => (
              <li key={item} className="text-body font-semibold text-slate-300">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <ServiceBrowser activeId="cloud" />

      <WorkplaceBand
        image={cloudMultiMonitor}
        alt="Engineers collaborating at workstations with multiple monitors during cloud operations work"
        eyebrow="Migration & operations"
        title="Cloud work executed by engineers who own cutover and continuity."
        body="Architecture diagrams guide the design. Delivery happens through migration rehearsals, secure configuration, backups, and monitoring your operations team can run with us."
        className="bg-slate-50"
      />

      {/* Cloud benefits */}
      <section className="bg-white py-section" aria-labelledby="cloud-benefits-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-cyan-700">Cloud benefits</p>
            <h2 id="cloud-benefits-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Why businesses move critical systems to the cloud
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cloudBenefits.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                className="rounded-2xl border border-sky-100 bg-sky-50/50 p-6"
              >
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-6 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Migration services — interactive */}
      <section className="bg-slate-50 py-section" aria-labelledby="cloud-migration-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-cyan-700">Migration services</p>
            <h2 id="cloud-migration-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              From assessment to operate — without reckless cutovers
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div
              className="flex flex-col gap-2 lg:col-span-4"
              role="tablist"
              aria-label="Cloud migration services"
            >
              {cloudMigrationServices.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === item.id}
                  id={`cloud-tab-${item.id}`}
                  aria-controls={`cloud-panel-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'rounded-2xl border px-4 py-4 text-left transition',
                    activeId === item.id
                      ? 'border-cyan-500 bg-sky-950 text-white shadow-soft'
                      : 'border-slate-200 bg-white hover:border-cyan-300',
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
            <Reveal
              key={active.id}
              className="rounded-2xl border border-sky-100 bg-white p-6 shadow-soft lg:col-span-8 md:p-8"
            >
              <div
                role="tabpanel"
                id={`cloud-panel-${active.id}`}
                aria-labelledby={`cloud-tab-${active.id}`}
              >
                <h3 className="text-heading-2 text-slate-900">{active.name}</h3>
                <p className="mt-4 text-body text-slate-600">{active.detail}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {active.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-cyan-50 px-3 py-1.5 text-caption font-semibold text-cyan-950"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cloudServices.map((item) => (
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

      {/* Cloud platforms */}
      <section className="bg-sky-950 py-section text-white" aria-labelledby="cloud-platforms-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <img
              src={CloudArchitecture}
              alt="Enterprise cloud architecture across compute, storage, and security"
              width={920}
              height={540}
              className="h-auto w-full rounded-2xl border border-cyan-800"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-overline uppercase text-cyan-300">Cloud platforms</p>
              <h2 id="cloud-platforms-heading" className="mt-4 text-heading-2 text-white text-balance">
                Multi-cloud and VPS options matched to business needs
              </h2>
              <p className="mt-4 text-body text-slate-300">
                We recommend platforms based on workload, budget, compliance, and operations — not a
                one-size hosting plan.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {cloudPlatforms.map((item, index) => (
                <Reveal
                  key={item.name}
                  delay={0.03 * index}
                  as="li"
                  className="border-t border-cyan-800 pt-4"
                >
                  <h3 className="text-heading-3 text-white">{item.name}</h3>
                  <p className="mt-4 text-body text-slate-300">{item.detail}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Cloud security */}
      <section className="bg-white py-section" aria-labelledby="cloud-security-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-cyan-700">Cloud security</p>
            <h2 id="cloud-security-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Secure foundations for every deployment
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cloudSecurity.map((item, index) => (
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

      {/* Business continuity */}
      <section className="bg-cyan-50 py-section" aria-labelledby="cloud-continuity-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-cyan-800">Business continuity</p>
            <h2 id="cloud-continuity-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Backup discipline that protects operations
            </h2>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {cloudContinuity.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.03 * index}
                as="li"
                className="rounded-2xl border border-cyan-100 bg-white p-6"
              >
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Disaster recovery */}
      <section className="bg-slate-900 py-section text-white" aria-labelledby="cloud-dr-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-cyan-300">Disaster recovery</p>
            <h2 id="cloud-dr-heading" className="mt-4 text-heading-2 text-white text-balance">
              Recovery plans you can execute under pressure
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cloudDisasterRecovery.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                as="li"
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <p className="font-mono text-caption text-cyan-300">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-heading-3 text-white">{item.title}</h3>
                <p className="mt-4 text-body text-slate-300">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Technology stack */}
      <section className="bg-white py-section" aria-labelledby="cloud-stack-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-cyan-700">Technology stack</p>
            <h2 id="cloud-stack-heading" className="mt-4 text-heading-2 text-slate-900">
              Platforms and tools we deploy with
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-4">
            {cloudStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-sky-100 bg-sky-50 px-3 py-1.5 text-caption font-semibold text-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Deployment process */}
      <section className="bg-slate-50 py-section" aria-labelledby="cloud-process-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-cyan-700">Deployment process</p>
            <h2 id="cloud-process-heading" className="mt-4 text-heading-2 text-slate-900">
              Discover to operate — with documentation you can own
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cloudProcess.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.03 * index}
                as="li"
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-caption text-cyan-700">{item.step}</p>
                <h3 className="mt-4 text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-cyan-950 py-section text-white" aria-labelledby="cloud-industries-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-cyan-300">Industries</p>
            <h2 id="cloud-industries-heading" className="mt-4 text-heading-2 text-white">
              Cloud infrastructure for organizations that need reliability
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-8 lg:col-span-8">
            {cloudIndustries.map((item, index) => (
              <Reveal
                key={item}
                delay={0.02 * index}
                as="li"
                className="border-t border-cyan-800 py-4 text-body font-semibold text-cyan-50"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <TrustReasons tone="muted" />

      {/* Related */}
      <section className="bg-white py-section" aria-labelledby="cloud-related-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-cyan-700">Related services</p>
            <h2 id="cloud-related-heading" className="mt-4 text-heading-2 text-slate-900">
              Cloud pairs with the other four pillars
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col rounded-2xl border border-sky-100 px-6 py-6 transition hover:border-cyan-500"
                >
                  <span className="block text-heading-3 text-slate-900">{item.label}</span>
                  <span className="mt-1 flex-1 text-body text-slate-600">{item.why}</span>
                  <LinkArrow className="mt-4 shrink-0 text-cyan-700">Learn More</LinkArrow>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-section" aria-labelledby="cloud-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-cyan-700">FAQ</p>
            <h2 id="cloud-faq-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Practical answers on cloud migration and DevOps
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={cloudFaqs} />
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="Cloud operations"
        title="Architects, DevOps engineers, and ops reviews in real working environments."
        images={[
          {
            src: cloudOpsCenter,
            alt: "DevOps engineer reviewing deployment and monitoring dashboards on screen",
          },
          {
            src: cloudDevops,
            alt: "Cloud architect discussing infrastructure design with a laptop and notes",
          },
        ]}
      />

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-sky-950 via-cyan-900 to-slate-900 py-section text-white">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-cyan-200">Next step</p>
            <h2 className="mt-4 text-heading-2 text-white text-balance">
              Ready to design or migrate business cloud infrastructure?
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Book a cloud consultation or request an infrastructure assessment. We will map
              platforms, migration risk, security, and continuity for your workloads.
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button as={Link} to={consultCloud} variant="primary" size="lg">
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
