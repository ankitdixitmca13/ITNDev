import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import DeliveryProcess from '@/components/shared/DeliveryProcess'
import SupportCommitment from '@/components/shared/SupportCommitment'
import SecurityFirst from '@/components/shared/SecurityFirst'
import FAQ from '@/components/home/FAQ'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { company } from '@/data/company'
import { pillars } from '@/data/pillars'
import { whyChoose } from '@/data/whyChoose'
import { industries } from '@/data/industries'
import { techStack } from '@/data/techStack'
import { ROUTES } from '@/lib/constants'
import {
  aboutTeam,
  aboutConsultation,
  officeMeeting,
  developmentCollaboration,
  portfolioWorkshop,
  managedItConsulting,
} from '@/assets/images'
import { breadcrumbSchema } from '@/lib/seo'

const partnershipPoints = [
  {
    title: 'Launch is the midpoint',
    detail:
      'Go-live is when accountability begins in earnest — maintenance, monitoring, optimization, and iteration stay with the same team.',
  },
  {
    title: 'One roadmap across pillars',
    detail:
      'Networking, development, cloud, AI, and growth decisions stay aligned so you are not managing conflicting vendors.',
  },
  {
    title: 'Scoped after discovery',
    detail:
      'We consult first, document requirements, then propose. You get clarity on scope and ownership before implementation starts.',
  },
  {
    title: 'Support models that scale',
    detail:
      'From remote-first care to AMC and on-site visits when needed — support is designed for how your business operates day to day.',
  },
]

export default function About() {
  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ]),
  ]

  return (
    <>
      <SEO
        title="About ITN DevTech — Long-Term Technology Partner"
        description="ITN DevTech is a complete IT & digital solutions company. Learn our mission, vision, five equal pillars, delivery process, and why businesses choose a long-term technology partner."
        path="/about"
        jsonLd={jsonLd}
      />

      {/* Hero */}
      <EnterpriseHero
        headingId="about-hero-heading"
        eyebrow={company.positioningLabel}
        title="A long-term technology partner for how businesses actually operate."
        description={`${company.shortDescription} We consult, design, implement, and support — with clear ownership across every engagement.`}
        highlight={company.tagline}
        image={aboutTeam}
        imageAlt="Professional team collaborating in a modern office workspace"
        secondaryTo={ROUTES.solutions}
      />

      {/* Company Story */}
      <section className="bg-white py-section" aria-labelledby="story-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="stack-heading lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Company story</p>
            <h2 id="story-heading" className="text-heading-2 text-balance">
              Built as one company — not a collection of disconnected specialties.
            </h2>
          </Reveal>
          <Reveal className="space-y-6 lg:col-span-7" delay={0.06}>
            <p className="max-w-prose text-lead text-ink-muted">
              {company.positioning}
            </p>
            <p className="max-w-prose text-body text-ink-muted">
              Many businesses are forced to stitch together a networking vendor, a web agency, a
              cloud provider, an AI experiment, and a marketing partner. Context gets lost. Ownership
              blurs. ITN DevTech exists to keep infrastructure, applications, and growth on one
              accountable roadmap — so technology decisions stay connected to how your teams work.
            </p>
            <p className="max-w-prose text-body text-ink-muted">
              We start with consultation and business requirement analysis. Then we design the right
              solution, share a clear proposal, implement with milestones, and stay for support. That
              is the partnership model — not a one-off project handoff.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-muted py-section" aria-labelledby="mission-heading">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center stack-heading items-center">
            <p className="text-overline uppercase text-brand-600">Purpose</p>
            <h2 id="mission-heading" className="text-heading-2 text-balance">
              Mission and vision that keep delivery accountable.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-overline uppercase text-brand-600">Mission</p>
                <h3 className="mt-4 text-heading-3">What we do every day</h3>
                <p className="mt-4 flex-1 text-body text-ink-muted">{company.mission}</p>
              </article>
            </Reveal>
            <Reveal delay={0.06}>
              <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-overline uppercase text-brand-600">Vision</p>
                <h3 className="mt-4 text-heading-3">Where we are headed</h3>
                <p className="mt-4 flex-1 text-body text-ink-muted">{company.vision}</p>
              </article>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Five Core Solutions */}
      <section className="bg-white py-section" aria-labelledby="pillars-heading">
        <Container>
          <Reveal className="stack-heading max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Our five core solutions</p>
            <h2 id="pillars-heading" className="text-heading-2 text-balance">
              {company.tagline}
            </h2>
            <p className="max-w-prose text-lead text-ink-muted">
              Five equal pillars. Start with the highest-leverage one — expand when it creates clear
              business value, with the same accountable team.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={0.04 * index} as="li">
                <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-soft">
                  <p className="font-mono text-caption font-semibold text-brand-600">
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 text-heading-3 text-balance">{pillar.name}</h3>
                  <p className="mt-4 line-clamp-3 flex-1 text-body text-ink-muted">
                    {pillar.description}
                  </p>
                  <ul className="mt-6 space-y-4">
                    {pillar.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-4 text-caption font-medium text-ink">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={pillar.path} className="mt-6 inline-flex">
                    <LinkArrow>Learn more</LinkArrow>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why businesses choose ITN DevTech */}
      <section className="bg-navy-900 py-section text-white" aria-labelledby="why-heading">
        <Container>
          <Reveal className="stack-heading max-w-3xl">
            <p className="text-overline uppercase text-brand-200">Why businesses choose us</p>
            <h2 id="why-heading" className="text-heading-2 text-balance text-white">
              Clear ownership. Practical recommendations. Long-term accountability.
            </h2>
            <p className="max-w-prose text-lead text-slate-300">
              We are not defined by a single specialty. We are defined by how completely we can own
              outcomes across infrastructure, software, and growth.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {whyChoose.map((item, index) => (
              <Reveal key={item.title} delay={0.03 * index} as="li">
                <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-heading-3 text-white">{item.title}</h3>
                  <p className="mt-4 text-body text-slate-400">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <DeliveryProcess tone="light" />

      {/* Workplace context */}
      <WorkplaceBand
        image={aboutConsultation}
        alt="Consultation session between technology advisors and business stakeholders"
        eyebrow="How we partner"
        title="Consultation sessions that turn constraints into an executable plan."
        body="Discovery is structured: goals, infrastructure, applications, and growth priorities. You leave with clarity on scope, sequence, and ownership — not a generic pitch deck."
        className="bg-surface-muted"
      />

      <WorkplaceBand
        image={officeMeeting}
        alt="Cross-functional team collaborating during project planning"
        eyebrow="How we deliver"
        title="Cross-functional delivery — networking, software, cloud, AI, and growth in one room."
        body="Projects move faster when specialists share context. Teams collaborate across pillars so implementations stay coherent from firewall to funnel."
        reverse
      />

      {/* Workplace Gallery */}
      <WorkplaceGallery
        eyebrow="Workplace gallery"
        title="Consultation rooms, collaborative floors, and delivery workshops."
        images={[
          {
            src: aboutTeam,
            alt: 'Professional team collaborating in a modern office environment',
          },
          {
            src: developmentCollaboration,
            alt: 'Technology discussion around laptops in an open workspace',
          },
          {
            src: portfolioWorkshop,
            alt: 'Client workshop and stakeholder planning session',
          },
          {
            src: managedItConsulting,
            alt: 'Managed IT consultation with business operators',
          },
        ]}
      />

      {/* Industries Served */}
      <section className="bg-white py-section" aria-labelledby="industries-heading">
        <Container>
          <Reveal className="stack-heading max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Industries served</p>
            <h2 id="industries-heading" className="text-heading-2 text-balance">
              Practical technology for the contexts businesses actually run in.
            </h2>
            <p className="max-w-prose text-lead text-ink-muted">
              We adapt architecture and delivery to industry constraints — from clinics and campuses
              to manufacturing floors and growing retail brands.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {industries.map((industry, index) => (
              <Reveal key={industry.id} delay={0.02 * index} as="li">
                <article className="h-full rounded-2xl border border-gray-200 bg-white p-6">
                  <h3 className="text-heading-3">{industry.name}</h3>
                  <p className="mt-4 line-clamp-3 text-caption text-ink-muted">{industry.summary}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Technologies */}
      <section className="bg-surface-muted py-section" aria-labelledby="tech-heading">
        <Container>
          <Reveal className="stack-heading max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Technologies we work with</p>
            <h2 id="tech-heading" className="text-heading-2 text-balance">
              Modern tools chosen for reliability, maintainability, and long-term ownership.
            </h2>
            <p className="max-w-prose text-lead text-ink-muted">
              We do not chase every trend. We select platforms that keep products maintainable and
              infrastructure secure.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-2 xl:grid-cols-3">
            {techStack.map((group, index) => (
              <Reveal key={group.category} delay={0.03 * index} className="bg-white p-8">
                <h3 className="font-mono text-caption font-semibold uppercase tracking-[0.12em] text-brand-600">
                  {group.category}
                </h3>
                <p className="mt-4 text-body text-ink-muted">{group.description}</p>
                <ul className="mt-6 flex flex-wrap gap-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-gray-200 px-3 py-1.5 text-caption font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Why long-term partnership matters */}
      <section className="bg-navy-900 py-section text-white" aria-labelledby="partnership-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="stack-heading lg:col-span-5">
            <p className="text-overline uppercase text-brand-200">Long-term partnership</p>
            <h2 id="partnership-heading" className="text-heading-2 text-balance text-white">
              Why long-term partnership matters.
            </h2>
            <p className="max-w-prose text-lead text-slate-300">
              Technology only creates value when someone owns uptime, iteration, and the next
              decision. ITN DevTech is built to stay accountable after launch — as your outsourced
              technology partner, not a temporary vendor.
            </p>
            <div className="cta-row">
              <Button as={Link} to={ROUTES.consultation} variant="primary" size="lg">
                Start with a free consultation
              </Button>
            </div>
          </Reveal>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {partnershipPoints.map((item, index) => (
              <Reveal key={item.title} delay={0.04 * index} as="li">
                <article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="text-heading-3 text-white">{item.title}</h3>
                  <p className="mt-4 text-body text-slate-400">{item.detail}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <SupportCommitment tone="light" />
      <SecurityFirst tone="muted" />
      <FAQ />

      <ConsultationCTA
        title="Ready to work with a complete IT & digital partner?"
        description="Book a free consultation. We will map the fastest path from your current systems to measurable outcomes — then stay accountable through delivery and support."
      />
    </>
  )
}
