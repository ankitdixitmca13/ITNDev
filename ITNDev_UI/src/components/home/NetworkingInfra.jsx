import { Link } from 'react-router-dom'
import { serviceCategories } from '@/data/services'
import { ROUTES } from '@/lib/constants'
import { NetworkTopology } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

const networking = serviceCategories.find((item) => item.id === 'networking')

const pillars = [
  {
    title: 'Connectivity that holds under pressure',
    items: ['Office Network Setup', 'LAN/WAN', 'WiFi Deployment', 'Structured Cabling'],
  },
  {
    title: 'Security without slowing teams down',
    items: ['Firewall Setup', 'VPN Setup', 'Network Security', 'Access Control'],
  },
  {
    title: 'Servers, storage, and continuity',
    items: ['Windows / Linux Server', 'Active Directory', 'Backup Solutions', 'Disaster Recovery'],
  },
  {
    title: 'Support that stays accountable',
    items: ['Remote IT Support', 'AMC Services', 'CCTV Integration', 'Biometric Systems'],
  },
]

export default function NetworkingInfra() {
  return (
    <Section id="networking" tone="muted" aria-labelledby="networking-heading">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <p className="text-overline uppercase text-brand-600">Networking & Infrastructure</p>
            <h2 id="networking-heading" className="mt-4 text-heading-2 text-balance">
              {networking?.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-lead text-ink-muted">{networking?.story}</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img
              src={NetworkTopology}
              alt="Illustration of a secure multi-node office network topology"
              width={720}
              height={480}
              className="h-auto w-full rounded-2xl border border-gray-200 bg-white shadow-soft"
              loading="lazy"
              decoding="async"
            />
            <Link to={ROUTES.networking} className="mt-6 inline-flex">
              <LinkArrow>Discuss infrastructure needs</LinkArrow>
            </Link>
          </Reveal>

          <div className="grid gap-0 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar, index) => (
              <Reveal
                key={pillar.title}
                delay={0.05 * index}
                className="border-t border-gray-200 p-6 first:border-t-0 sm:odd:border-r sm:[&:nth-child(-n+2)]:border-t-0"
              >
                <h3 className="text-heading-3">{pillar.title}</h3>
                <ul className="mt-6 space-y-4">
                  {pillar.items.map((item) => (
                    <li key={item} className="text-caption font-medium text-ink-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
