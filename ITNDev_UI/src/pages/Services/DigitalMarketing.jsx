import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ConsultationCTA from '@/components/shared/ConsultationCTA'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { seoStrategy, seoAnalyticsReview, portfolioPresentation } from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { getRelatedPillars } from '@/data/pillars'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema, localBusinessSchema } from '@/lib/seo'
import { GrowthDashboard, GbpLocal, AdsPerformance } from '@/assets/illustrations'
import {
  digitalGrowthServices,
  digitalProblems,
  digitalGrowthCards,
  seoProcess,
  gbpBenefits,
  googleAdsTypes,
  reportingMetrics,
  digitalStack,
  digitalIndustries,
  digitalWhy,
  digitalFaqs,
} from '@/data/digitalMarketingService'

const relatedServices = getRelatedPillars('seo').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const consultHref = `${ROUTES.consultation}?intent=marketing`

export default function DigitalMarketing() {
  const [activeId, setActiveId] = useState(digitalGrowthCards[0].id)
  const active = digitalGrowthCards.find((item) => item.id === activeId) || digitalGrowthCards[0]

  const jsonLd = [

    localBusinessSchema(),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'SEO & Digital Growth', path: '/services/digital-marketing' },
    ]),
    serviceSchema({
      name: 'SEO & Digital Growth',
      description:
        'ITN DevTech is a digital marketing company offering SEO services, local SEO, Google Business Profile optimization, Google Ads management, and lead generation services for businesses.',
      path: '/services/digital-marketing',
    }),
    faqSchema(digitalFaqs),
  ]

  return (
    <>
      <SEO
        title="SEO & Digital Growth — SEO Services, Local SEO & Google Ads"
        description="SEO company and digital growth partner: SEO services, local SEO, Google Business Profile, Google Ads management, social media, and lead generation services from ITN DevTech."
        path="/services/digital-marketing"
        keywords="SEO Company, SEO Services, Local SEO, Google Business Profile, Digital Advertising (Google Ads, Facebook Ads & Instagram Ads), Digital Marketing Company, Lead Generation Services"
        jsonLd={jsonLd}
      />

      {/* 1. Hero */}
      <EnterpriseHero
        headingId="seo-hero-heading"
        tone="light"
        breadcrumb={
          <ServiceBreadcrumb
            current="SEO & Digital Growth"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-700"
          />
        }
        eyebrow="Digital Growth Partner"
        eyebrowClassName="text-teal-700"
        title="Grow Your Business with SEO & Digital Marketing"
        description="Get found on Google, generate qualified leads, strengthen your online brand, improve local visibility, and increase sales — focused on business outcomes."
        highlight="Search. Local. Leads. Revenue."
        image={seoAnalyticsReview}
        imageAlt="Marketing team reviewing SEO analytics and growth dashboards"
        primaryTo={consultHref}
        secondaryTo={ROUTES.solutions}
      />

      <ServiceBrowser activeId="seo" />

      <WorkplaceBand
        image={seoStrategy}
        alt="Marketing team reviewing SEO and analytics dashboards during a strategy meeting"
        eyebrow="Growth workshops"
        title="Strategy meetings grounded in search, analytics, and pipeline reality."
        body="SEO and paid programs are planned with your commercial goals on the table — rankings, local visibility, and lead quality — reviewed in collaborative sessions, not vanity reports."
        reverse
        className="bg-sky-50/60"
      />

      {/* 2. Why businesses need digital marketing */}
      <section className="bg-white py-section" aria-labelledby="dm-problems-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-teal-700">Business challenges</p>
            <h2 id="dm-problems-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Why businesses need digital marketing
            </h2>
            <p className="mt-4 text-body text-slate-600">
              If customers cannot find you, trust you, or contact you online, growth stalls — even
              when the product is strong.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {digitalProblems.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                className="rounded-2xl border border-rose-100 bg-rose-50/60 p-6"
              >
                <p className="font-mono text-caption text-rose-600">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-4 text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Interactive growth services */}
      <section className="bg-sky-50 py-section" aria-labelledby="dm-services-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-sky-700">Capabilities</p>
            <h2 id="dm-services-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Our Digital Growth Services
            </h2>
            <p className="mt-4 text-body text-slate-600">
              Select a channel to see how it supports discovery, trust, and qualified demand.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            <div
              className="flex flex-col gap-2 lg:col-span-4"
              role="tablist"
              aria-label="Digital growth services"
            >
              {digitalGrowthCards.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === item.id}
                  aria-controls={`dm-panel-${item.id}`}
                  id={`dm-tab-${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'rounded-2xl border px-4 py-4 text-left transition',
                    activeId === item.id
                      ? 'border-teal-500 bg-white shadow-soft'
                      : 'border-transparent bg-white/60 hover:border-sky-200 hover:bg-white',
                  )}
                >
                  <span className="block text-caption font-bold text-slate-900">{item.name}</span>
                  <span className="mt-1 block text-caption text-slate-600">{item.summary}</span>
                </button>
              ))}
            </div>

            <Reveal
              key={active.id}
              className="rounded-3xl border border-sky-100 bg-white p-8 shadow-soft lg:col-span-8 md:p-8"
            >
              <div
                role="tabpanel"
                id={`dm-panel-${active.id}`}
                aria-labelledby={`dm-tab-${active.id}`}
              >
                <p className="text-overline uppercase text-teal-700">Focus</p>
                <h3 className="mt-4 text-heading-2 text-slate-900">{active.name}</h3>
                <p className="mt-4 text-body text-slate-600">{active.detail}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {active.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md bg-teal-50 px-3 py-1.5 text-caption font-semibold text-teal-900"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {digitalGrowthServices.map((item) => (
              <li
                key={item}
                className="rounded-md border border-sky-100 bg-white px-3 py-1.5 text-caption font-semibold text-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. SEO Process */}
      <section className="bg-white py-section" aria-labelledby="dm-process-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-teal-700">SEO process</p>
            <h2 id="dm-process-heading" className="mt-4 text-heading-2 text-slate-900">
              From audit to continuous improvement
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {seoProcess.map((item, index) => (
              <Reveal
                key={item.step}
                delay={0.03 * index}
                as="li"
                className="rounded-2xl border border-teal-100 bg-gradient-to-b from-teal-50/80 to-white p-6"
              >
                <p className="font-mono text-caption text-teal-700">{item.step}</p>
                <h3 className="mt-4 text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 5. Google Business Profile */}
      <section className="bg-sky-950 py-section text-white" aria-labelledby="dm-gbp-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <img
              src={GbpLocal}
              alt="Google Business Profile and local map visibility illustration"
              width={800}
              height={520}
              className="h-auto w-full rounded-3xl border border-sky-800"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-overline uppercase text-sky-300">Local discovery</p>
              <h2 id="dm-gbp-heading" className="mt-4 text-heading-2 text-white text-balance">
                Google Business Profile that turns nearby searches into customers
              </h2>
              <p className="mt-4 text-body text-sky-100/80">
                Local buyers decide from Maps and Search. We optimize your profile so visibility,
                trust, and contact actions work together.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {gbpBenefits.map((item, index) => (
                <Reveal key={item.title} delay={0.04 * index} as="li" className="border-t border-sky-800 pt-4">
                  <h3 className="text-heading-3 text-white">{item.title}</h3>
                  <p className="mt-4 text-body text-sky-200">{item.detail}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 6. Google Ads */}
      <section className="bg-indigo-50 py-section" aria-labelledby="dm-ads-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-overline uppercase text-indigo-700">Paid demand</p>
              <h2 id="dm-ads-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
                Google Ads managed for leads — not vanity clicks
              </h2>
              <p className="mt-4 text-body text-slate-600">
                Capture high-intent search demand, stay visible across the web, and re-engage warm
                visitors with tracking tied to real business actions.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {googleAdsTypes.map((item, index) => (
                <Reveal
                  key={item.title}
                  delay={0.04 * index}
                  className="rounded-2xl border border-indigo-100 bg-white p-6 shadow-soft"
                >
                  <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                  <p className="mt-4 text-body text-slate-600">{item.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <img
              src={AdsPerformance}
              alt="Google Ads performance chart illustration"
              width={720}
              height={420}
              className="h-auto w-full rounded-3xl border border-indigo-100 shadow-elevated"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </Container>
      </section>

      {/* 7. Reporting dashboard */}
      <section className="bg-white py-section" aria-labelledby="dm-report-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <img
              src={GrowthDashboard}
              alt="Analytics dashboard showing traffic, leads, and ROI"
              width={900}
              height={560}
              className="h-auto w-full rounded-3xl border border-teal-100 shadow-elevated"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-overline uppercase text-teal-700">Reporting dashboard</p>
              <h2 id="dm-report-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
                Clear metrics leadership can act on
              </h2>
              <p className="mt-4 text-body text-slate-600">
                We report the numbers that matter for growth decisions — so marketing stays
                accountable to the business.
              </p>
            </Reveal>
            <ul className="mt-8 space-y-0 divide-y divide-teal-100 border-y border-teal-100">
              {reportingMetrics.map((item, index) => (
                <Reveal
                  key={item.label}
                  delay={0.03 * index}
                  as="li"
                  className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6"
                >
                  <span className="text-caption font-bold text-teal-800">{item.label}</span>
                  <span className="text-body text-slate-600">{item.detail}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Technologies */}
      <section className="border-y border-teal-100 bg-teal-50/60 py-section" aria-labelledby="dm-tech-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-teal-700">Technologies / tools</p>
            <h2 id="dm-tech-heading" className="mt-4 text-heading-2 text-slate-900">
              Growth stack we use for SEO, ads, and reporting
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-4">
            {digitalStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-teal-100 bg-white px-3 py-1.5 text-caption font-semibold text-teal-950"
              >
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8. Industries */}
      <section className="bg-teal-900 py-section text-white" aria-labelledby="dm-industries-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-teal-200">Industries</p>
            <h2 id="dm-industries-heading" className="mt-4 text-heading-2 text-white">
              Digital growth for businesses that need qualified demand
            </h2>
          </Reveal>
          <ul className="grid grid-cols-2 gap-x-8 lg:col-span-8">
            {digitalIndustries.map((item, index) => (
              <Reveal
                key={item}
                delay={0.02 * index}
                as="li"
                className="border-t border-teal-700 py-4 text-body font-semibold text-teal-50"
              >
                {item}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 9. Why ITN DevTech */}
      <section className="bg-white py-section" aria-labelledby="dm-why-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-teal-700">Why choose ITN DevTech</p>
            <h2 id="dm-why-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              A digital growth partner built for business results
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {digitalWhy.map((item, index) => (
              <Reveal
                key={item.title}
                delay={0.04 * index}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="text-heading-3 text-slate-900">{item.title}</h3>
                <p className="mt-4 text-body text-slate-600">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <TrustReasons tone="light" />

      {/* Related */}
      <section className="bg-sky-50 py-section" aria-labelledby="dm-related-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-sky-700">Related services</p>
            <h2 id="dm-related-heading" className="mt-4 text-heading-2 text-slate-900">
              Growth works best with strong foundations.
            </h2>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className="group flex h-full flex-col rounded-2xl border border-sky-100 bg-white px-6 py-6 transition hover:border-teal-400"
                >
                  <span className="block text-heading-3 text-slate-900">{item.label}</span>
                  <span className="mt-1 flex-1 text-body text-slate-600">{item.why}</span>
                  <LinkArrow className="mt-4 shrink-0 text-teal-700">Learn More</LinkArrow>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 10. FAQs */}
      <section className="bg-white py-section" aria-labelledby="dm-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-teal-700">FAQ</p>
            <h2 id="dm-faq-heading" className="mt-4 text-heading-2 text-slate-900 text-balance">
              Practical answers on SEO, ads, and growth.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.06}>
            <Accordion items={digitalFaqs} />
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="Growth delivery"
        title="Analytics reviews, SEO planning, and stakeholder presentations."
        images={[
          {
            src: seoAnalyticsReview,
            alt: "Marketing professional reviewing analytics dashboards during an SEO planning session",
          },
          {
            src: portfolioPresentation,
            alt: "Business presentation covering digital growth strategy with stakeholders",
          },
        ]}
      />

      <ConsultationCTA
        className="bg-gradient-to-br from-teal-800 via-teal-700 to-sky-800"
        title="Ready to grow visibility, leads, and sales?"
        description="Book a consultation. We will map the fastest path to measurable digital growth."
        primaryTo={consultHref}
      />
    </>
  )
}
