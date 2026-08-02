import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { caseStudies } from '@/data/caseStudies'
import { ROUTES } from '@/lib/constants'
import { breadcrumbSchema } from '@/lib/seo'

export default function CaseStudyDetail() {
  const { slug } = useParams()
  const study = caseStudies.find((item) => item.slug === slug)

  if (!study) {
    return <Navigate to={ROUTES.portfolio} replace />
  }

  return (
    <>
      <SEO
        title={`${study.title} — Case Study`}
        description={study.summary}
        path={`${ROUTES.caseStudies}/${study.slug}`}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />

      <section className="bg-navy-900 text-white">
        <Container className="py-section">
          <Reveal className="stack-heading max-w-3xl">
            <p className="text-overline uppercase tracking-[0.16em] text-brand-200">Case study</p>
            <h1 className="text-display text-balance text-white">{study.title}</h1>
            <p className="max-w-prose text-lead text-slate-300">{study.summary}</p>
            <dl className="mt-8 grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-caption text-slate-400">Client type</dt>
                <dd className="mt-2 text-body font-semibold text-white">{study.clientType}</dd>
              </div>
              <div>
                <dt className="text-caption text-slate-400">Industry</dt>
                <dd className="mt-2 text-body font-semibold text-white">{study.industry}</dd>
              </div>
              <div>
                <dt className="text-caption text-slate-400">Timeframe</dt>
                <dd className="mt-2 text-body font-semibold text-white">{study.timeframe}</dd>
              </div>
            </dl>
            <div className="cta-row flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation} variant="primary" size="lg">
                Discuss a similar project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button as={Link} to={ROUTES.portfolio} variant="onDark" size="lg">
                Back to portfolio
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="text-heading-2">Challenge</h2>
              <p className="mt-4 max-w-prose text-body text-ink-muted">{study.challenge}</p>
            </div>
            <div>
              <h2 className="text-heading-2">Approach</h2>
              <ul className="mt-6 list-readable">
                {study.approach.map((item) => (
                  <li key={item} className="flex gap-4 text-body text-ink">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-heading-2">Results</h2>
              <ul className="mt-6 list-readable">
                {study.results.map((item) => (
                  <li key={item} className="flex gap-4 text-body text-ink">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.06}>
            <aside className="rounded-2xl border border-gray-200 bg-surface-muted p-6">
              <h2 className="text-heading-3">Services used</h2>
              <ul className="mt-6 flex flex-wrap gap-4">
                {study.servicesUsed.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 bg-white px-3 py-1.5 text-caption font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-body text-ink-muted">
                Every engagement starts with discovery. Outcomes are scoped to your environment —
                not promised as generic packages.
              </p>
              <Button as={Link} to={ROUTES.consultation} className="mt-8" fullWidth>
                Request a similar proposal
              </Button>
            </aside>
          </Reveal>
        </Container>
      </section>

      <ConsultationCTA
        title="Want results like this for your business?"
        description="Book a free consultation. We will review your current systems and propose a clear next step."
      />
    </>
  )
}
