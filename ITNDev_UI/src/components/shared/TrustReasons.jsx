import { Link } from 'react-router-dom'
import { trustReasons } from '@/data/engagement'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

/**
 * Reusable enterprise trust band.
 * @param {{ tone?: 'light' | 'muted' | 'dark', showCta?: boolean, className?: string }} props
 */
export default function TrustReasons({ tone = 'muted', showCta = true, className }) {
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
      aria-labelledby="trust-heading"
    >
      <Container>
        <Reveal className="max-w-3xl">
          <p className={cn('text-overline uppercase', isDark ? 'text-brand-200' : 'text-brand-600')}>
            Why choose ITN DevTech
          </p>
          <h2
            id="trust-heading"
            className={cn('mt-4 text-heading-2 text-balance', isDark ? 'text-white' : 'text-ink')}
          >
            A long-term technology partner — not a one-off vendor.
          </h2>
          <p className={cn('mt-4 text-body', isDark ? 'text-slate-300' : 'text-ink-muted')}>
            We consult, plan, design, implement, and support complete IT & digital solutions under
            one accountable team.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {trustReasons.map((item, index) => (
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

        {showCta ? (
          <Reveal className="mt-8">
            <Link to={ROUTES.consultation} className="inline-flex">
              <LinkArrow className={isDark ? 'text-brand-200 hover:text-white' : undefined}>
                Book Free Consultation
              </LinkArrow>
            </Link>
          </Reveal>
        ) : null}
      </Container>
    </section>
  )
}
