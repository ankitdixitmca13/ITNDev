import { Link } from 'react-router-dom'
import { supportCommitments } from '@/data/trust'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

/**
 * Support & AMC commitment — genuine long-term care positioning.
 * @param {{ tone?: 'light' | 'muted' | 'dark', className?: string }} props
 */
export default function SupportCommitment({ tone = 'light', className }) {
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
      aria-labelledby="support-commitment-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className={cn('text-overline uppercase', isDark ? 'text-brand-200' : 'text-brand-600')}>
              Support &amp; AMC
            </p>
            <h2
              id="support-commitment-heading"
              className={cn('mt-4 text-heading-2 text-balance', isDark ? 'text-white' : 'text-ink')}
            >
              Built for long-term care — not handoff and disappear.
            </h2>
            <p className={cn('mt-4 text-body', isDark ? 'text-slate-300' : 'text-ink-muted')}>
              ITN DevTech remains accountable after deployment through maintenance, managed IT, and
              annual maintenance contracts tailored to your environment.
            </p>
            <Link to={ROUTES.managedItSupport} className="mt-6 inline-flex">
              <LinkArrow className={isDark ? 'text-brand-200 hover:text-white' : undefined}>
                Explore Managed IT &amp; AMC
              </LinkArrow>
            </Link>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {supportCommitments.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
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
        </div>
      </Container>
    </section>
  )
}
