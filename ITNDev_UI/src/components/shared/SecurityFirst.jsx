import { securityPrinciples } from '@/data/trust'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'

/**
 * Security-first approach — principles, not fear marketing or fake certifications.
 * @param {{ tone?: 'light' | 'muted' | 'dark', className?: string }} props
 */
export default function SecurityFirst({ tone = 'muted', className }) {
  const isDark = tone === 'dark'

  return (
    <section
      className={cn(
        'py-section',
        tone === 'light' && 'bg-white',
        tone === 'muted' && 'bg-surface-muted',
        isDark && 'bg-navy-900 text-white',
        className,
      )}
      aria-labelledby="security-heading"
    >
      <Container>
        <Reveal className="max-w-3xl">
          <p className={cn('text-overline uppercase', isDark ? 'text-brand-200' : 'text-brand-600')}>
            Security-first approach
          </p>
          <h2
            id="security-heading"
            className={cn('mt-4 text-heading-2 text-balance', isDark ? 'text-white' : 'text-ink')}
          >
            Security is part of delivery — not an afterthought.
          </h2>
          <p className={cn('mt-4 text-body', isDark ? 'text-slate-300' : 'text-ink-muted')}>
            From office networks to cloud workloads and business applications, we design and support
            systems with access control, updates, and continuity in mind.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {securityPrinciples.map((item, index) => (
            <Reveal
              key={item.title}
              delay={0.03 * index}
              as="li"
              className={cn(
                'rounded-2xl border p-6',
                isDark ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-white',
              )}
            >
              <h3 className={cn('text-heading-3', isDark ? 'text-white' : 'text-ink')}>
                {item.title}
              </h3>
              <p className={cn('mt-4 text-body', isDark ? 'text-slate-400' : 'text-ink-muted')}>
                {item.detail}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
