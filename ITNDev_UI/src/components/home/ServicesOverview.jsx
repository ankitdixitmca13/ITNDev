import { Link } from 'react-router-dom'
import { serviceCategories } from '@/data/services'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

const intros = {
  web: 'Corporate sites, apps, and conversion-focused redesigns.',
  'digital-marketing': 'SEO, Google Ads, social, and brand systems that generate demand.',
  software: 'CRM, ERP, portals, and custom platforms for operations.',
  ai: 'Chatbots, WhatsApp automation, and AI workflows that ship.',
  networking: 'Networks, servers, CCTV, AMC, and IT infrastructure.',
  cloud: 'AWS, Azure, hosting, SSL, and always-on deployments.',
}

export default function ServicesOverview() {
  return (
    <Section id="services" tone="light" aria-labelledby="services-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <p className="text-overline uppercase text-brand-600">Services</p>
          <h2 id="services-heading" className="mt-4 text-heading-2 text-balance">
            Everything your business needs to run digitally.
          </h2>
        </Reveal>

        <ul className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
          {serviceCategories.map((category, index) => (
            <Reveal key={category.id} delay={0.04 * index} as="li">
              <Link
                to={category.path}
                className="group grid gap-4 py-8 transition md:grid-cols-12 md:items-center md:gap-8"
              >
                <span className="font-mono text-caption text-ink-subtle md:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-heading-3 md:col-span-4">{category.name}</span>
                <span className="text-body text-ink-muted md:col-span-5">
                  {intros[category.id] || category.description}
                </span>
                <span className="md:col-span-2 md:justify-self-end">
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
