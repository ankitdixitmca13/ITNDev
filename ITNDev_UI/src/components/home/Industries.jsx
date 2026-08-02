import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { industries } from '@/data/industries'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

const groups = [
  { id: 'all', label: 'All' },
  { id: 'growth', label: 'Growth-led', ids: ['startups', 'small-business', 'ecommerce', 'retail'] },
  {
    id: 'professional',
    label: 'Professional',
    ids: ['finance', 'law', 'doctors', 'ca'],
  },
  {
    id: 'operations',
    label: 'Operations-heavy',
    ids: ['manufacturing', 'schools', 'hospitals', 'hotels', 'restaurants', 'real-estate'],
  },
]

export default function Industries() {
  const [groupId, setGroupId] = useState('all')
  const [activeId, setActiveId] = useState(industries[0].id)

  const visible = useMemo(() => {
    const group = groups.find((item) => item.id === groupId)
    if (!group || group.id === 'all') return industries
    return industries.filter((item) => group.ids.includes(item.id))
  }, [groupId])

  const active = industries.find((item) => item.id === activeId) || visible[0]

  return (
    <Section id="industries" tone="brand" aria-labelledby="industries-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="text-overline uppercase text-brand-600">Industries we serve</p>
          <h2 id="industries-heading" className="mt-4 text-heading-2 text-balance">
            Built for the way your industry buys, operates, and scales.
          </h2>
          <p className="mt-6 text-lead text-ink-muted">
            From clinics and CA firms to manufacturers and hotels — we tailor the stack to your
            buyers and your back office.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-wrap gap-4" role="tablist" aria-label="Industry groups">
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={groupId === group.id}
              onClick={() => {
                setGroupId(group.id)
                const next = group.id === 'all'
                  ? industries[0]
                  : industries.find((item) => group.ids.includes(item.id))
                if (next) setActiveId(next.id)
              }}
              className={cn(
                'rounded-md px-4 py-2 text-caption font-semibold transition',
                groupId === group.id
                  ? 'bg-navy-900 text-white'
                  : 'bg-white text-ink-muted hover:text-ink',
              )}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex flex-wrap gap-4">
              {visible.map((industry) => (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveId(industry.id)}
                  className={cn(
                    'rounded-md border px-3 py-1.5 text-caption font-semibold transition',
                    active.id === industry.id
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-transparent bg-white/80 text-ink-muted hover:border-gray-300',
                  )}
                >
                  {industry.name}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08} key={active.id}>
            <article className="rounded-2xl bg-white p-8 shadow-soft p-6">
              <h3 className="text-heading-3">{active.name}</h3>
              <p className="mt-4 text-body text-ink-muted">{active.summary}</p>
              <p className="mt-6 text-caption font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                Typical starting points
              </p>
              <ul className="mt-4 flex flex-wrap gap-4">
                {active.needs.map((need) => (
                  <li
                    key={need}
                    className="rounded-md bg-brand-50 px-3 py-1.5 text-caption font-medium text-brand-700"
                  >
                    {need}
                  </li>
                ))}
              </ul>
              <Button as={Link} to={ROUTES.consultation} className="mt-8">
                Plan for my industry
              </Button>
            </article>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
