import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { siteFaqs } from '@/data/siteFaqs'
import { company } from '@/data/company'
import { ROUTES } from '@/lib/constants'
import { breadcrumbSchema, faqSchema } from '@/lib/seo'

export default function FaqPage() {
  return (
    <>
      <SEO
        title="FAQ — Networking, Cloud, AI, Software, SEO & AMC"
        description="Answers to common business questions about ITN DevTech services: networking, cloud, AI, software, websites, SEO, AMC, consultation, pricing, support, and security."
        path="/faq"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          faqSchema(siteFaqs),
        ]}
      />

      <section className="bg-navy-900 text-white">
        <Container className="page-hero">
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase tracking-[0.1em] text-brand-200">Resources</p>
            <h1 className="mt-4 text-display">
              Frequently asked questions
            </h1>
            <p className="mt-6 max-w-[600px] text-lead text-slate-300">
              Straight answers about how {company.name} delivers networking, development, cloud, AI,
              SEO, and managed IT as a long-term technology partner.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section" aria-labelledby="faq-page-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">FAQ</p>
            <h2 id="faq-page-heading" className="mt-4 text-heading-2 text-balance">
              Twenty questions businesses ask before engaging a technology partner.
            </h2>
            <p className="mt-6 text-body text-ink-muted">
              Still deciding where to start? Book a free consultation or contact our team.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={ROUTES.contact} variant="outline">
                Contact Us
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={siteFaqs} />
          </Reveal>
        </Container>
      </section>
    </>
  )
}
