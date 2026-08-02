import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/constants'

/**
 * Premium enterprise page hero — balanced 50/50 content + workplace photography.
 *
 * @param {object} props
 * @param {string} props.eyebrow
 * @param {React.ReactNode} props.title
 * @param {string} props.description
 * @param {string} [props.highlight]
 * @param {string} props.image
 * @param {string} props.imageAlt
 * @param {string} [props.headingId]
 * @param {React.ReactNode} [props.breadcrumb]
 * @param {'dark'|'light'} [props.tone]
 * @param {string} [props.primaryTo]
 * @param {string} [props.primaryLabel]
 * @param {string} [props.secondaryTo]
 * @param {string} [props.secondaryHref]
 * @param {string} [props.secondaryLabel]
 * @param {string} [props.className]
 * @param {string} [props.eyebrowClassName]
 */
export default function EnterpriseHero({
  eyebrow,
  title,
  description,
  highlight,
  image,
  imageAlt,
  headingId = 'page-hero-heading',
  breadcrumb,
  tone = 'dark',
  primaryTo = ROUTES.consultation,
  primaryLabel = 'Book Free Consultation',
  secondaryTo = ROUTES.solutions,
  secondaryHref,
  secondaryLabel = 'Explore Solutions',
  className,
  eyebrowClassName,
}) {
  const isDark = tone === 'dark'
  const Secondary = secondaryHref ? 'a' : Link
  const secondaryProps = secondaryHref
    ? { href: secondaryHref }
    : { to: secondaryTo }

  return (
    <section
      className={cn(
        'relative overflow-hidden',
        isDark ? 'bg-navy-900 text-white' : 'bg-surface-muted text-ink',
        className,
      )}
      aria-labelledby={headingId}
    >
      {isDark ? (
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-0 w-full bg-gradient-to-r from-black/40 via-navy-900/45 to-transparent lg:w-1/2"
          aria-hidden="true"
        />
      ) : null}

      <Container className="page-hero relative z-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <Reveal className="min-w-0">
          {breadcrumb}

          <p
            className={cn(
              'text-overline uppercase tracking-[0.1em]',
              breadcrumb ? 'mt-3' : null,
              eyebrowClassName || (isDark ? 'text-brand-200' : 'text-brand-600'),
            )}
          >
            {eyebrow}
          </p>

          <h1
            id={headingId}
            className={cn(
              'mt-4 max-w-xl text-balance text-display',
              isDark ? 'text-white' : 'text-ink',
            )}
          >
            {title}
          </h1>

          <p
            className={cn(
              'mt-5 max-w-md text-lead',
              isDark ? 'text-slate-300' : 'text-ink-muted',
            )}
          >
            {description}
          </p>

          {highlight ? (
            <p
              className={cn(
                'mt-4 text-caption font-semibold',
                isDark ? 'text-brand-200' : 'text-brand-700',
              )}
            >
              {highlight}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button as={Link} to={primaryTo} variant="primary">
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button
              as={Secondary}
              {...secondaryProps}
              variant={isDark ? 'onDark' : 'secondary'}
            >
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <figure className="aspect-[4/3] w-full max-h-[380px] overflow-hidden rounded-xl shadow-elevated lg:max-h-[400px]">
            <img
              src={image}
              alt={imageAlt}
              width={1280}
              height={960}
              className="h-full w-full object-cover"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}
