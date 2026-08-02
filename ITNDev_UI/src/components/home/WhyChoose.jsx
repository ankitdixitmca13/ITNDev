import { Link } from 'react-router-dom'
import { whyChoose } from '@/data/whyChoose'
import { ROUTES } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

export default function WhyChoose() {
  const points = whyChoose.slice(0, 4)

  return (
    <Section id="why-us" tone="muted" aria-labelledby="why-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Why ITN DevTech</p>
            <h2 id="why-heading" className="mt-4 text-heading-2 text-balance">
              A complete IT & digital partner with clear ownership.
            </h2>
            <Link to={ROUTES.about} className="mt-6 inline-flex">
              <LinkArrow>Learn More</LinkArrow>
            </Link>
          </Reveal>

          <ul className="lg:col-span-7 divide-y divide-gray-200 border-y border-gray-200">
            {points.map((item, index) => (
              <Reveal key={item.title} delay={0.04 * index} as="li" className="py-6">
                <h3 className="text-heading-3">{item.title}</h3>
                <p className="mt-4 text-body text-ink-muted">{item.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
