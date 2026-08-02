import { Link } from 'react-router-dom'
import { infrastructureGroups, infrastructureServices } from '@/data/infrastructure'
import { ROUTES } from '@/lib/constants'
import { InfraArchitecture } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

export default function CompleteInfrastructure() {
  return (
    <Section
      id="infrastructure"
      tone="dark"
      className="relative overflow-hidden"
      aria-labelledby="infrastructure-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(13,148,136,0.16),transparent_45%)]"
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-overline uppercase text-brand-200">Infrastructure & Networking</p>
            <h2 id="infrastructure-heading" className="mt-4 text-heading-2 text-white text-balance">
              Complete IT Infrastructure & Networking Solutions
            </h2>
            <p className="mt-6 max-w-prose text-lead text-slate-300">
              From office cabling and WiFi to servers, firewalls, CCTV, AMC, and remote support —
              we design, deploy, and maintain the systems your business depends on every day.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <img
              src={InfraArchitecture}
              alt="Layered enterprise infrastructure stack from internet edge to applications"
              width={960}
              height={520}
              className="h-auto w-full rounded-2xl border border-white/10 shadow-elevated"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 xl:grid-cols-4">
          {infrastructureGroups.map((group, index) => (
            <Reveal key={group.title} delay={0.05 * index}>
              <h3 className="border-b border-white/15 pb-3 font-mono text-caption font-semibold uppercase tracking-[0.12em] text-brand-200">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-4">
                {group.items.map((item) => (
                  <li key={item} className="text-body text-slate-300">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 border-t border-white/10 pt-8">
          <p className="text-caption font-semibold uppercase tracking-[0.1em] text-slate-500">
            Full capability list · {infrastructureServices.length} services
          </p>
          <ul className="mt-6 flex flex-wrap gap-4">
            {infrastructureServices.map((service) => (
              <li
                key={service}
                className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-caption font-medium text-slate-200"
              >
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button as={Link} to={ROUTES.consultation} variant="primary">
              Book Free Consultation
            </Button>
            <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="onDark">
              Request Proposal
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
