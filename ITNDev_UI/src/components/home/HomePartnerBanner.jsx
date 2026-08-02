import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'
import { portfolioWorkshop } from '@/assets/images'

/**
 * Home — panoramic workplace banner before final CTA.
 * Soft text over a large landscape photo — no heavy overlays.
 */
export default function HomePartnerBanner() {
  return (
    <section className="bg-surface-muted py-section" aria-labelledby="home-partner-heading">
      <Container>
        <Reveal>
          <figure className="relative overflow-hidden rounded-2xl border border-black/5 shadow-elevated">
            <img
              src={portfolioWorkshop}
              alt="Technology team facilitating a client workshop in a modern office"
              width={1920}
              height={800}
              className="aspect-[21/9] max-h-[35vh] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-950/70 via-navy-950/20 to-transparent">
              <div className="max-w-2xl p-6 p-6">
                <h2
                  id="home-partner-heading"
                  className="text-heading-2 text-balance text-white"
                >
                  Your technology partner for growth
                </h2>
                <p className="mt-6 max-w-prose text-body text-slate-200">
                  One accountable team across networking, development, cloud, AI, and digital growth.
                </p>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  )
}
