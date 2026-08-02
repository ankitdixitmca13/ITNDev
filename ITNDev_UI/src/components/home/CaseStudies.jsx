import { Link } from 'react-router-dom'
import { caseStudies } from '@/data/caseStudies'
import { ROUTES } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

export default function CaseStudies() {
  return (
    <Section id="success-stories" tone="light" aria-labelledby="stories-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="text-overline uppercase text-brand-600">Client success stories</p>
          <h2 id="stories-heading" className="mt-4 text-heading-2 text-balance">
            How we turn business constraints into clearer systems and stronger conversion paths.
          </h2>
          <p className="mt-6 text-lead text-ink-muted">
            These narratives describe engagement patterns we deliver — challenge, approach, and
            outcomes — without invented client logos or fabricated metrics.
          </p>
        </Reveal>

        <div className="mt-16 space-y-12">
          {caseStudies.map((study, index) => (
            <Reveal key={study.slug} delay={0.05 * index}>
              <article className="grid gap-8 border-l-2 border-brand-600 pl-6 md:grid-cols-12 md:gap-12 md:border-l-0 md:pl-0">
                <div className="md:col-span-4 md:border-l-2 md:border-brand-600 md:pl-6">
                  <p className="text-caption font-semibold uppercase tracking-[0.1em] text-ink-subtle">
                    {study.clientType}
                  </p>
                  <h3 className="mt-4 text-heading-3">{study.title}</h3>
                  <p className="mt-4 text-caption text-ink-muted">
                    {study.industry} · {study.timeframe}
                  </p>
                  <Link to={`${ROUTES.caseStudies}/${study.slug}`} className="mt-6 inline-flex">
                    <LinkArrow>Read the story</LinkArrow>
                  </Link>
                </div>

                <div className="md:col-span-8 grid gap-6 sm:grid-cols-3">
                  <StoryBlock label="Challenge" text={study.challenge} />
                  <StoryBlock
                    label="Approach"
                    text={study.approach.join(' ')}
                  />
                  <div>
                    <p className="text-caption font-semibold uppercase tracking-[0.08em] text-brand-600">
                      Results
                    </p>
                    <ul className="mt-4 space-y-4">
                      {study.results.map((result) => (
                        <li key={result} className="text-body text-ink-muted">
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

function StoryBlock({ label, text }) {
  return (
    <div>
      <p className="text-caption font-semibold uppercase tracking-[0.08em] text-brand-600">
        {label}
      </p>
      <p className="mt-6 text-body text-ink-muted">{text}</p>
    </div>
  )
}
