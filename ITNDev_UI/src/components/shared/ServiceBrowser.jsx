import { Link } from 'react-router-dom'
import { Cloud, Code2, Headset, Network, Sparkles, TrendingUp } from 'lucide-react'
import { pillars } from '@/data/pillars'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'

const ICONS = {
  networking: Headset,
  development: Code2,
  cloud: Cloud,
  ai: Sparkles,
  seo: TrendingUp,
}

/**
 * Horizontal five-pillar browser shown below service heroes.
 * @param {object} props
 * @param {string | null} [props.activeId]
 * @param {string} [props.activeLabel] Optional page-specific label for the active pillar card
 *   (e.g. the IT Support page reuses the "networking" pillar route but displays "IT Support").
 * @param {string} [props.activeDescription] Optional page-specific description for the active card.
 * @param {React.ComponentType} [props.activeIcon] Optional page-specific icon for the active card.
 * @param {string} [props.className]
 */
export default function ServiceBrowser({
  activeId = null,
  activeLabel = null,
  activeDescription = null,
  activeIcon = null,
  className,
}) {
  return (
    <section
      className={cn('border-b border-gray-200 bg-white', className)}
      aria-label="Browse core services"
    >
      <Container className="py-4 md:py-6">
        <div className="mb-3">
          <p className="text-overline uppercase text-ink-subtle">Five core solutions</p>
        </div>

        <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-1 scroll-smooth snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          {pillars.map((pillar) => {
            const isActive = activeId === pillar.id
            const Icon = (isActive && activeIcon) || ICONS[pillar.id] || Network
            const classNameCard = cn(
              'group flex min-w-[72%] snap-start flex-col rounded-2xl border p-4 transition duration-200 sm:min-w-[42%] md:min-w-0',
              isActive
                ? 'border-brand-500 bg-brand-50 shadow-soft'
                : 'border-gray-200 bg-surface-muted/40 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-white hover:shadow-soft',
            )

            if (isActive) {
              return (
                <div key={pillar.id} aria-current="page" className={classNameCard}>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-4 text-caption font-bold text-ink">
                    {activeLabel || pillar.name}
                  </span>
                  <span className="mt-1 text-overline font-semibold uppercase tracking-[0.08em] text-brand-700">
                    Active service
                  </span>
                  <span className="mt-1 text-caption leading-relaxed text-ink-muted">
                    {activeDescription || 'You are viewing this pillar'}
                  </span>
                </div>
              )
            }

            return (
              <Link key={pillar.id} to={pillar.path} className={classNameCard}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white transition group-hover:bg-brand-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="mt-4 text-caption font-bold text-ink">{pillar.name}</span>
                <span className="mt-1 text-caption leading-relaxed text-ink-muted line-clamp-2">
                  {pillar.description}
                </span>
              </Link>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
