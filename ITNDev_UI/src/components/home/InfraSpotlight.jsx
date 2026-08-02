import { Link } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { InfrastructureRack } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

const pillars = [
  {
    title: 'Networking & Infrastructure',
    copy: 'Office networks, servers, firewalls, WiFi, CCTV, and AMC.',
    path: ROUTES.networking,
  },
  {
    title: 'Managed IT Support & AMC',
    copy: 'Outsourced IT support for business fleets, servers, and continuity.',
    path: ROUTES.managedItSupport,
  },
  {
    title: 'Virtual IT Consultation',
    copy: 'Online planning for network design, cloud, security, and transformation.',
    path: ROUTES.consultation,
  },
]

export default function InfraSpotlight() {
  return (
    <Section
      id="infrastructure"
      tone="dark"
      className="relative  overflow-hidden"
      aria-labelledby="infra-heading"
    >
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img
              src={InfrastructureRack}
              alt="Server and network infrastructure illustration"
              width={800}
              height={560}
              className="h-auto w-full rounded-2xl border border-white/10"
              loading="lazy"
              decoding="async"
            />
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-overline uppercase text-brand-200">IT Operations</p>
              <h2 id="infra-heading" className="mt-4 text-heading-2 text-white text-balance">
                Infrastructure that keeps your business online.
              </h2>
              <p className="mt-4 max-w-prose text-body text-slate-300">
                Networking, servers, security systems, and managed IT support — introduced here,
                detailed on dedicated pages.
              </p>
            </Reveal>

            <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {pillars.map((item, index) => (
                <Reveal key={item.title} delay={0.05 * index} as="li">
                  <Link
                    to={item.path}
                    className="group flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div>
                      <h3 className="text-heading-3 text-white">{item.title}</h3>
                      <p className="mt-1 text-body text-slate-400">{item.copy}</p>
                    </div>
                    <LinkArrow className="shrink-0 text-brand-200 group-hover:text-white">
                      Learn More
                    </LinkArrow>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  )
}
