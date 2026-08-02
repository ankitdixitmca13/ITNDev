import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'

/**
 * Authentic workplace photography band — pairs with architecture diagrams.
 */
export default function WorkplaceBand({
  image,
  alt,
  eyebrow = 'In the field',
  title,
  body,
  reverse = false,
  tone = 'light',
  className,
}) {
  const dark = tone === 'dark'

  return (
    <section
      className={cn(
        'py-section',
        dark ? 'bg-navy-900 text-white' : 'bg-white',
        className,
      )}
      aria-label={title}
    >
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className={cn('lg:col-span-7', reverse && 'lg:order-2')}>
          <figure className="media-frame border border-black/5 shadow-elevated">
            <img
              src={image}
              alt={alt}
              width={1600}
              height={1000}
              className="aspect-[16/10] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
        <Reveal className={cn('stack-heading lg:col-span-5', reverse && 'lg:order-1')} delay={0.06}>
          <p
            className={cn(
              'text-overline uppercase tracking-[0.16em]',
              dark ? 'text-brand-200' : 'text-brand-600',
            )}
          >
            {eyebrow}
          </p>
          <h2
            className={cn(
              'text-heading-2 text-balance',
              dark ? 'text-white' : 'text-slate-900',
            )}
          >
            {title}
          </h2>
          <p
            className={cn(
              'max-w-prose text-lead',
              dark ? 'text-slate-300' : 'text-ink-muted',
            )}
          >
            {body}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
