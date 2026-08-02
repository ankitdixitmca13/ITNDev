import { Link } from 'react-router-dom'
import { processSteps } from '@/data/process'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

/**
 * Our Process — Discover → Design → Deploy → Support
 * @param {{ tone?: 'light' | 'muted' | 'dark', showCta?: boolean, className?: string }} props
 */
export default function DeliveryProcess({ tone = 'muted', showCta = true, className }) {
  const isDark = tone === 'dark'

  return (
    <section
      id="process"
      className={cn(
        'py-section',
        tone === 'light' && 'bg-white',
        tone === 'muted' && 'bg-surface-muted',
        isDark && 'bg-navy-900 text-white',
        className,
      )}
      aria-labelledby="process-heading"
    >
      <Container>
        <Reveal className="max-w-3xl">
          <p className={cn('text-overline uppercase', isDark ? 'text-brand-200' : 'text-brand-600')}>
            Our process
          </p>
          <h2
            id="process-heading"
            className={cn('mt-4 text-heading-2 text-balance', isDark ? 'text-white' : 'text-ink')}
          >
            Discover → Design → Deploy → Support
          </h2>
          <p className={cn('mt-4 text-body', isDark ? 'text-slate-300' : 'text-ink-muted')}>
            A calm, accountable path from first conversation to long-term partnership — built for
            how businesses actually buy and run technology.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.step}
              delay={0.04 * index}
              as="li"
              className={cn(
                'flex h-full flex-col rounded-2xl border p-6',
                isDark ? 'border-white/10 bg-white/5' : 'border-gray-200 bg-white',
              )}
            >
              <p className={cn('font-mono text-caption', isDark ? 'text-brand-200' : 'text-brand-600')}>
                {step.step}
              </p>
              <h3 className={cn('mt-4 text-heading-3', isDark ? 'text-white' : 'text-ink')}>
                {step.title}
              </h3>
              <p className={cn('mt-4 flex-1 text-body', isDark ? 'text-slate-400' : 'text-ink-muted')}>
                {step.summary}
              </p>
              <ul className={cn('mt-6 space-y-3 border-t pt-6', isDark ? 'border-white/10' : 'border-gray-100')}>
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className={cn(
                      'flex gap-3 text-caption leading-relaxed',
                      isDark ? 'text-slate-300' : 'text-ink',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full',
                        isDark ? 'bg-brand-300' : 'bg-navy-900',
                      )}
                      aria-hidden="true"
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        {showCta ? (
          <Reveal className="mt-8">
            <Link to={ROUTES.consultation} className="inline-flex">
              <LinkArrow className={isDark ? 'text-brand-200 hover:text-white' : undefined}>
                Start with a free consultation
              </LinkArrow>
            </Link>
          </Reveal>
        ) : null}
      </Container>
    </section>
  )
}
