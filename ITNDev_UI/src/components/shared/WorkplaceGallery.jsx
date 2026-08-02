import { cn } from '@/lib/cn'
import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'

/**
 * Two or three large landscape workplace photos — enterprise consulting feel.
 * @param {{ images: Array<{ src: string, alt: string }>, eyebrow?: string, title?: string, tone?: 'light'|'muted'|'dark', className?: string }} props
 */
export default function WorkplaceGallery({
  images = [],
  eyebrow = 'Project delivery',
  title,
  tone = 'muted',
  className,
}) {
  if (!images.length) return null

  const toneClass =
    tone === 'dark'
      ? 'bg-navy-900 text-white'
      : tone === 'light'
        ? 'bg-white'
        : 'bg-surface-muted'

  return (
    <section className={cn('py-section', toneClass, className)} aria-label={title || eyebrow}>
      <Container>
        {(eyebrow || title) && (
          <Reveal className="mx-auto max-w-3xl text-center">
            {eyebrow ? (
              <p
                className={cn(
                  'text-overline uppercase tracking-[0.16em]',
                  tone === 'dark' ? 'text-brand-200' : 'text-brand-600',
                )}
              >
                {eyebrow}
              </p>
            ) : null}
            {title ? (
              <h2
                className={cn(
                  'mt-4 text-heading-2 text-balance',
                  tone === 'dark' ? 'text-white' : 'text-slate-900',
                )}
              >
                {title}
              </h2>
            ) : null}
          </Reveal>
        )}
        <ul
          className={cn(
            'mt-12 grid gap-6',
            images.length === 1 && 'md:grid-cols-1',
            images.length === 2 && 'md:grid-cols-2',
            images.length >= 3 && 'md:grid-cols-2 xl:grid-cols-3',
          )}
        >
          {images.map((item, index) => (
            <Reveal key={item.alt + index} delay={0.05 * index} as="li">
              <figure className="overflow-hidden rounded-2xl border border-black/5 shadow-elevated">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1200}
                  height={800}
                  className="aspect-[16/10] h-auto w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
