import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'
import {
  networkingInfrastructure,
  developmentCollaboration,
  aboutConsultation,
} from '@/assets/images'

const TILES = [
  {
    src: networkingInfrastructure,
    alt: 'Enterprise server room with network racks and structured cabling',
    caption: 'Server room',
  },
  {
    src: developmentCollaboration,
    alt: 'Development team collaborating around laptops in a modern office',
    caption: 'Development team',
  },
  {
    src: aboutConsultation,
    alt: 'Business consultation session with technology advisors and clients',
    caption: 'Business consultation',
  },
]

/**
 * Home — three-image workplace gallery between Solutions and Why Choose Us.
 */
export default function HomeWorkplaceGallery() {
  return (
    <section className="bg-surface-muted py-section" aria-label="Workplace environments">
      <Container>
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {TILES.map((tile, index) => (
            <Reveal key={tile.caption} delay={0.05 * index} as="li">
              <figure className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-elevated">
                <img
                  src={tile.src}
                  alt={tile.alt}
                  width={1200}
                  height={750}
                  className="aspect-[16/10] max-h-[35vh] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="px-4 py-3 text-caption font-semibold text-ink-muted">
                  {tile.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}
