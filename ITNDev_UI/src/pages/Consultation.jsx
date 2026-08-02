import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '@/components/shared/SEO'
import ProposalForm from '@/components/shared/ProposalForm'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import { consultationFlow } from '@/data/engagement'
import { ROUTES } from '@/lib/constants'
import { breadcrumbSchema, localBusinessSchema } from '@/lib/seo'

export default function Consultation() {
  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Request Proposal', path: '/consultation' },
    ]),
  ]

  return (
    <>
      <SEO
        title="Request Proposal — Book Free Consultation"
        description="Request a custom proposal from ITN DevTech. Book a free consultation for networking, development, cloud, AI, SEO, and managed IT — scoped after business requirement analysis."
        path="/consultation"
        jsonLd={jsonLd}
      />

      <section className="bg-navy-900 text-white">
        <Container className="page-hero grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <ServiceBreadcrumb
              current="Request Proposal"
              parentLabel="Contact"
              parentPath={ROUTES.contact}
              mutedClassName="text-slate-500"
              currentClassName="text-slate-300"
            />
            <p className="mt-4 text-overline uppercase tracking-[0.16em] text-brand-200">
              Enterprise consulting
            </p>
            <h1 className="mt-4 text-display text-balance text-white">
              Request a Proposal — or Book a Free Consultation
            </h1>
            <p className="mt-6 max-w-prose text-lead text-slate-300">
              ITN DevTech is a long-term technology partner. We consult, analyze requirements,
              design the right solution, then share a clear proposal — before implementation and
              support begin.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                as="a"
                href="#proposal-form"
                variant="primary"
                size="lg"
              >
                Request Proposal
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button as={Link} to={ROUTES.contact} variant="onDark" size="lg">
                Contact Us
              </Button>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <ol className="rounded-2xl border border-white/10 bg-white/5 p-6">
              {consultationFlow.map((item) => (
                <li
                  key={item.step}
                  className="border-t border-white/10 py-3 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <p className="font-mono text-caption text-brand-200">{item.step}</p>
                  <p className="mt-1 text-caption font-bold text-white">{item.title}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section" id="proposal-form" aria-labelledby="form-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-600">Request proposal</p>
            <h2 id="form-heading" className="mt-4 text-heading-2 text-balance">
              Tell us about your business
            </h2>
            <p className="mt-4 text-body text-ink-muted">
              Share enough context for a useful discovery conversation. We will follow up to
              schedule a consultation and prepare the right next step.
            </p>
            <div className="mt-8 space-y-4">
              <Button as={Link} to={`${ROUTES.consultation}?intent=discovery`} variant="outline" fullWidth>
                Schedule Discovery Call
              </Button>
              <Button as={Link} to={`${ROUTES.consultation}?intent=quote`} variant="outline" fullWidth>
                Get Custom Quote
              </Button>
            </div>
          </Reveal>
          <Reveal className="rounded-2xl border border-gray-200 bg-surface-muted p-6 lg:col-span-8" delay={0.06}>
            <ProposalForm />
          </Reveal>
        </Container>
      </section>

      <TrustReasons tone="muted" showCta={false} />

      <section className="bg-navy-glow py-section text-white">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-overline uppercase text-brand-200">Prefer to talk first?</p>
            <h2 className="mt-4 text-heading-2 text-white">Book Free Consultation</h2>
            <p className="mt-4 text-body text-slate-300">
              Start with a conversation. We will map priorities across networking, development, AI,
              and digital growth — then propose only what fits.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button as="a" href="#proposal-form" variant="primary" size="lg">
              Book Free Consultation
            </Button>
            <Button as={Link} to={`${ROUTES.consultation}?intent=proposal`} variant="onDark" size="lg">
              Request Proposal
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}
