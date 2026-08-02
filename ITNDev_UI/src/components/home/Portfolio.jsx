import { Link } from 'react-router-dom'
import { portfolioProjects } from '@/data/portfolio'
import { ROUTES } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

const featured = portfolioProjects.slice(0, 3)

export default function Portfolio() {
  return (
    <Section id="portfolio" tone="light" aria-labelledby="portfolio-heading">
      <Container>
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-overline uppercase text-brand-600">Selected work</p>
            <h2 id="portfolio-heading" className="mt-4 text-heading-2 text-balance">
              Outcomes across web, software, AI, and infrastructure.
            </h2>
          </div>
          <Link to={ROUTES.portfolio}>
            <LinkArrow>Learn More</LinkArrow>
          </Link>
        </Reveal>

        <ul className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={0.04 * index} as="li">
              <Link
                to={ROUTES.portfolio}
                className="group grid gap-2 py-6 md:grid-cols-12 md:items-center md:gap-6"
              >
                <span className="text-caption font-semibold text-ink-subtle md:col-span-3">
                  {project.industry}
                </span>
                <span className="text-heading-3 md:col-span-6">{project.title}</span>
                <span className="md:col-span-3 md:justify-self-end">
                  <LinkArrow className="group-hover:text-brand-700">Learn More</LinkArrow>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
