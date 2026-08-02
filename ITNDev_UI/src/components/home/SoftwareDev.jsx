import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { serviceCategories } from '@/data/services'
import { ROUTES } from '@/lib/constants'
import { SoftwareModules } from '@/assets/illustrations'
import { company } from '@/data/company'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

const software = serviceCategories.find((item) => item.id === 'software')

const modules = [
  { name: 'CRM Development', focus: 'Pipeline clarity for sales teams' },
  { name: 'ERP & Inventory', focus: 'Operations without spreadsheet chaos' },
  { name: 'HRMS', focus: 'People processes in one place' },
  { name: 'Billing Software', focus: 'Invoices, payments, fewer errors' },
  { name: 'School Management', focus: 'Admissions to academics, connected' },
  { name: 'Hospital Management', focus: 'Reliable workflows for care teams' },
  { name: 'Customer Portals', focus: 'Self-serve status and documents' },
  { name: 'API Integrations', focus: 'Payments, messaging, and third-party systems' },
]

export default function SoftwareDev() {
  const scrollerRef = useRef(null)

  const scrollBy = (direction) => {
    const node = scrollerRef.current
    if (!node) return
    node.scrollBy({ left: direction * Math.min(320, node.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <Section id="software" tone="light" aria-labelledby="software-heading">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-600">Software Development</p>
            <h2 id="software-heading" className="mt-4 text-heading-2 text-balance">
              Software that replaces fragmented tools with one clear operating system for your business.
            </h2>
            <p className="mt-6 text-lead text-ink-muted">{software?.story}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button as={Link} to={ROUTES.software}>
                Explore software services
              </Button>
              <Button as={Link} to={ROUTES.consultation} variant="outline">
                {company.cta.primary}
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <img
              src={SoftwareModules}
              alt="Illustration of modular business software panels"
              width={720}
              height={480}
              className="h-auto w-full rounded-2xl border border-gray-200 shadow-soft"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </Container>

      <div className="mt-16">
        <Container className="mb-6 flex items-end justify-between gap-4">
          <p className="text-caption font-semibold uppercase tracking-[0.1em] text-ink-subtle">
            Solution modules
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-ink hover:bg-surface-muted"
              aria-label="Scroll modules left"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gray-200 text-ink hover:bg-surface-muted"
              aria-label="Scroll modules right"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto px-gutter pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {modules.map((module) => (
            <article
              key={module.name}
              className="min-w-[260px] max-w-[280px] shrink-0 border-l-2 border-brand-600 bg-surface-muted/70 px-6 py-6"
            >
              <h3 className="text-heading-3">{module.name}</h3>
              <p className="mt-6 text-body text-ink-muted">{module.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
