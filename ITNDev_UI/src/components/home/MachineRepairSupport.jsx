import { Link } from 'react-router-dom'
import { managedItSupportServices } from '@/data/infrastructure'
import { ROUTES } from '@/lib/constants'
import { MachineRepair as ManagedItArt } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

/** Legacy home section — kept enterprise-aligned if reused. */
export default function MachineRepairSupport() {
  return (
    <Section id="managed-it-support" tone="light" aria-labelledby="managed-it-heading">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img
              src={ManagedItArt}
              alt="Illustration representing managed business IT support"
              width={720}
              height={480}
              className="h-auto w-full rounded-2xl border border-gray-200 shadow-soft"
              loading="lazy"
              decoding="async"
            />
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <p className="text-overline uppercase text-brand-600">B2B IT operations</p>
            <h2 id="managed-it-heading" className="mt-4 text-heading-2 text-balance">
              Managed IT Support & AMC
            </h2>
            <p className="mt-6 text-lead text-ink-muted">
              Outsourced IT support for businesses — fleet management, server care, patch hygiene,
              and emergency business response. Not a consumer repair service.
            </p>

            <ol className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
              {managedItSupportServices.map((service, index) => (
                <li
                  key={service.name}
                  className="grid gap-2 py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-6"
                >
                  <span className="font-mono text-caption text-brand-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-heading-3">{service.name}</h3>
                    <p className="mt-1 text-body text-ink-muted">{service.detail}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={ROUTES.managedItSupport} variant="outline">
                View Services
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
