import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import TrustReasons from '@/components/shared/TrustReasons'
import DeliveryProcess from '@/components/shared/DeliveryProcess'
import SupportCommitment from '@/components/shared/SupportCommitment'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { portfolioProjects } from '@/data/portfolio'
import { caseStudies } from '@/data/caseStudies'
import { ROUTES } from '@/lib/constants'
import {
  portfolioWorkshop,
  portfolioPresentation,
  portfolioDemo,
  networkingOps,
} from '@/assets/images'
import { breadcrumbSchema } from '@/lib/seo'

export default function Portfolio() {
  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Portfolio', path: '/portfolio' },
    ]),
  ]

  return (
    <>
      <SEO
        title="Portfolio — Enterprise Projects & Case Studies"
        description="Explore ITN DevTech projects across websites, software, cloud, networking, AI, and digital growth — delivered for growing businesses."
        path="/portfolio"
        jsonLd={jsonLd}
      />

      <EnterpriseHero
        headingId="portfolio-hero-heading"
        eyebrow="Enterprise case studies"
        title="Enterprise projects that deliver business results"
        description="Explore websites, software, cloud, networking, AI, and digital transformation work delivered through workshops, architecture, and accountable implementation."
        highlight="Real delivery. Measurable outcomes."
        image={portfolioWorkshop}
        imageAlt="Client workshop with project presentation and collaborative planning in a modern office"
        secondaryHref="#projects"
      />

      <WorkplaceBand
        image={portfolioPresentation}
        alt="Engineers presenting a technology solution to business stakeholders in a meeting room"
        eyebrow="Client workshops"
        title="Projects start in the room — with operators, not only slides."
        body="Every engagement begins with structured discovery: constraints, systems, and success criteria. Architecture diagrams explain the design; workshops ensure the business can run what we build."
        className="bg-surface-muted"
      />

      <section id="projects" className="bg-white py-section" aria-labelledby="projects-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Featured work</p>
            <h2 id="projects-heading" className="mt-4 text-heading-2 text-balance">
              Selected engagements across our five pillars
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {portfolioProjects.map((project, index) => (
              <Reveal key={project.id} delay={0.04 * index} as="li">
                <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-soft">
                  <p className="text-caption font-semibold uppercase tracking-wide text-brand-600">
                    {project.industry}
                  </p>
                  <h3 className="mt-4 text-heading-3 text-balance">{project.title}</h3>
                  <p className="mt-4 flex-1 text-body text-ink-muted line-clamp-3">{project.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-4">
                    {project.stack.slice(0, 4).map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-gray-200 bg-surface-muted px-2.5 py-1 text-caption font-medium text-ink"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-caption font-semibold text-ink">{project.outcome}</p>
                  <Link to={ROUTES.consultation} className="mt-6 inline-flex">
                    <LinkArrow>Discuss a similar project</LinkArrow>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface-muted py-section" aria-labelledby="case-studies-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-600">Case studies</p>
            <h2 id="case-studies-heading" className="mt-4 text-heading-2 text-balance">
              Deeper looks at challenge, approach, and outcomes
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {caseStudies.map((study, index) => (
              <Reveal key={study.slug} delay={0.04 * index} as="li">
                <article className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6">
                  <p className="text-caption font-semibold uppercase tracking-wide text-brand-600">
                    {study.industry} · {study.timeframe}
                  </p>
                  <h3 className="mt-4 text-heading-3 text-balance">{study.title}</h3>
                  <p className="mt-4 flex-1 text-body text-ink-muted line-clamp-3">{study.summary}</p>
                  <Link to={`${ROUTES.caseStudies}/${study.slug}`} className="mt-6 inline-flex">
                    <LinkArrow>Read case study</LinkArrow>
                  </Link>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="How delivery looks"
        title="Workshops, demos, presentations, and infrastructure execution."
        images={[
          {
            src: portfolioDemo,
            alt: "Team collaborating during a software demo and project review session",
          },
          {
            src: networkingOps,
            alt: "Infrastructure deployment work in an enterprise server environment",
          },
          {
            src: portfolioWorkshop,
            alt: "Business workshop with stakeholders reviewing project outcomes",
          },
        ]}
      />

      <DeliveryProcess tone="muted" showCta={false} />
      <SupportCommitment tone="light" />
      <TrustReasons tone="muted" />

      <ConsultationCTA
        title="Want results like these for your operation?"
        description="Book a consultation. We will map scope, sequence, and the measurable outcomes that matter to your business."
      />
    </>
  )
}
