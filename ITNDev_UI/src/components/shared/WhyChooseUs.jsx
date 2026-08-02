import { whyChoose } from '@/data/whyChoose'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'

/**
 * Why Choose ITN DevTech — partnership reasons without fake metrics.
 * @param {{ tone?: 'light' | 'muted' | 'dark', className?: string }} props
 */
export default function WhyChooseUs({ tone = 'light', className }) {
  const isDark = tone === 'dark'

  return (
    <section
      id="why-us"
      className={cn(
        'py-section',
        tone === 'light' && 'bg-white',
        tone === 'muted' && 'bg-surface-muted',
        isDark && 'bg-navy-900 text-white',
        className,
      )}
      aria-labelledby="why-choose-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <p className={cn('text-overline uppercase', isDark ? 'text-brand-200' : 'text-brand-600')}>
              Why choose ITN DevTech
            </p>
            <h2
              id="why-choose-heading"
              className={cn('mt-4 text-heading-2 text-balance', isDark ? 'text-white' : 'text-ink')}
            >
              One partner across IT and digital — accountable for the long term.
            </h2>
            <p className={cn('mt-4 text-body', isDark ? 'text-slate-300' : 'text-ink-muted')}>
              We combine five equal pillars under one roof so networking, development, cloud, AI, and
              growth stay aligned as your business evolves.
            </p>
            <Link to={ROUTES.about} className="mt-6 inline-flex">
              <LinkArrow className={isDark ? 'text-brand-200 hover:text-white' : undefined}>
                About our partnership model
              </LinkArrow>
            </Link>
          </Reveal>

          <ul
            className={cn(
              'lg:col-span-8 divide-y',
              isDark ? 'divide-white/10 border-y border-white/10' : 'divide-gray-200 border-y border-gray-200',
            )}
          >
            {whyChoose.map((item, index) => (
              <Reveal key={item.title} delay={0.03 * index} as="li" className="py-6">
                <h3 className={cn('text-heading-3', isDark ? 'text-white' : 'text-ink')}>
                  {item.title}
                </h3>
                <p className={cn('mt-4 text-body', isDark ? 'text-slate-400' : 'text-ink-muted')}>
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
