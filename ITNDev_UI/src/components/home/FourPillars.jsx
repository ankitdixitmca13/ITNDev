import { Link } from 'react-router-dom'
import { pillars } from '@/data/pillars'
import { company } from '@/data/company'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'

/** Home overview shows only three scan-friendly capabilities per card. */
const CARD_HIGHLIGHT_COUNT = 3

export default function FourPillars() {
  return (
    <Section id="solutions" tone="light" aria-labelledby="pillars-heading">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-overline uppercase text-brand-600">Our five core solutions</p>
          <h2 id="pillars-heading" className="mt-4 text-heading-2 text-balance">
            {company.headline}
          </h2>
          <p className="mt-4 text-lead text-ink-muted">
            {company.tagline} Equal pillars. One trusted technology partner.
          </p>
        </Reveal>

        {/*
          Mobile: 1 col
          Tablet: 2 col (2 + 2 + centered 1)
          Desktop xl: 6-col track → 3 + centered 2 (each card spans 2)
        */}
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-6 xl:grid-cols-6 xl:gap-6">
          {pillars.map((pillar, index) => {
            const highlights = pillar.highlights.slice(0, CARD_HIGHLIGHT_COUNT)

            return (
              <Reveal
                key={pillar.id}
                delay={0.05 * index}
                as="li"
                className={cn(
                  'h-full',
                  /* Tablet: center the 5th card under the 2×2 grid */
                  index === 4 &&
                    'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc((100%-1.5rem)/2)]',
                  /* Desktop: equal thirds via 2-of-6; center row-2 pair */
                  'xl:col-span-2 xl:mx-0 xl:max-w-none',
                  index === 3 && 'xl:col-start-2',
                )}
              >
                <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-soft transition hover:border-brand-500/40 hover:shadow-elevated">
                  <div className="overflow-hidden rounded-lg border border-gray-100 bg-surface-muted">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      width={720}
                      height={480}
                      className="aspect-[16/10] h-auto w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <h3 className="mt-4 text-heading-3 text-balance">{pillar.name}</h3>
                  <p className="mt-2 line-clamp-2 text-body text-ink-muted">{pillar.description}</p>
                  <ul className="mt-3 space-y-2">
                    {highlights.map((item) => (
                      <li key={item} className="flex gap-2 text-caption font-medium text-ink">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={pillar.path} className="mt-4 inline-flex">
                    <LinkArrow>Learn More</LinkArrow>
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
