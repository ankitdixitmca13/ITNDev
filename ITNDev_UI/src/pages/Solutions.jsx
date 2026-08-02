import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import DeliveryProcess from '@/components/shared/DeliveryProcess'
import WhyChooseUs from '@/components/shared/WhyChooseUs'
import SupportCommitment from '@/components/shared/SupportCommitment'
import SecurityFirst from '@/components/shared/SecurityFirst'
import TechStack from '@/components/home/TechStack'
import FAQ from '@/components/home/FAQ'
import Container from '@/components/ui/Container'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { aboutConsultation } from '@/assets/images'
import { pillars } from '@/data/pillars'
import { company } from '@/data/company'
import { faqs } from '@/data/faq'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'

export default function Solutions() {
  return (
    <>
      <SEO
        title="Solutions — Five Equal IT & Digital Pillars"
        description="ITN DevTech solutions across five equal pillars: IT Networking & Infrastructure, Development & Maintenance, Cloud Infrastructure, AI Integration & Automation, and SEO & Digital Growth."
        path="/solutions"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Solutions', path: '/solutions' },
          ]),
          faqSchema(faqs),
        ]}
      />

      <EnterpriseHero
        headingId="solutions-hero-heading"
        eyebrow={company.positioningLabel}
        title={
          <>
            Complete IT &amp; Digital Solutions
            <br />
            Under One Roof
          </>
        }
        description={company.subheadline}
        highlight={company.tagline}
        image={aboutConsultation}
        imageAlt="Technology consultants collaborating on architecture at a modern workstation"
        secondaryHref="#solutions-pillars-heading"
      />

      <section className="bg-white py-section" aria-labelledby="solutions-pillars-heading">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id="solutions-pillars-heading" className="text-heading-2 text-balance">
              Five pillars. Equal importance. One partner.
            </h2>
          </Reveal>

          <ol className="mt-12 space-y-8">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={0.04 * index} as="li">
                <article className="grid items-center gap-8 rounded-2xl border border-gray-200 p-6 md:grid-cols-12 md:p-8">
                  <div className="md:col-span-5">
                    <img
                      src={pillar.illustration}
                      alt={pillar.illustrationAlt}
                      width={720}
                      height={480}
                      className="h-auto w-full rounded-2xl border border-gray-100"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-caption text-brand-600">
                      {String(index + 1).padStart(2, '0')} / {String(pillars.length).padStart(2, '0')}
                    </p>
                    <h3 className="mt-4 text-heading-3">{pillar.name}</h3>
                    <p className="mt-6 max-w-prose text-body text-ink-muted">{pillar.description}</p>
                    <ul className="mt-6 list-readable grid gap-4 sm:grid-cols-2 sm:gap-x-6 sm:space-y-0">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="text-caption font-medium leading-relaxed text-ink">
                          · {item}
                        </li>
                      ))}
                    </ul>
                    <Link to={pillar.path} className="mt-6 inline-flex">
                      <LinkArrow>Learn More</LinkArrow>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <DeliveryProcess tone="muted" />
      <WhyChooseUs tone="light" />
      <TechStack />
      <SupportCommitment tone="muted" />
      <SecurityFirst tone="light" />
      <FAQ />

      <ConsultationCTA
        title="Ready to build across all five pillars?"
        description="Start with one priority — networking, development, cloud, AI, or growth — then expand with the same accountable team."
      />
    </>
  )
}
