import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import ServiceBrowser from '@/components/shared/ServiceBrowser'
import EnterpriseHero from '@/components/shared/EnterpriseHero'
import WorkplaceBand from '@/components/shared/WorkplaceBand'
import WorkplaceGallery from '@/components/shared/WorkplaceGallery'
import { aiWorkshop, aiPresentation, officeMeeting } from '@/assets/images'
import ServiceBreadcrumb from '@/components/shared/ServiceBreadcrumb'
import TrustReasons from '@/components/shared/TrustReasons'
import Container from '@/components/ui/Container'
import Accordion from '@/components/ui/Accordion'
import LinkArrow from '@/components/ui/LinkArrow'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { cn } from '@/lib/cn'
import { ROUTES } from '@/lib/constants'
import { faqSchema, breadcrumbSchema, serviceSchema } from '@/lib/seo'
import {
  AiAgentEcosystem,
  AiRag,
  AiMcp,
} from '@/assets/illustrations'
import {
  aiProblems,
  aiSolutionCards,
  aiOfferings,
  aiAgentNodes,
  ragPoints,
  mcpTools,
  aiIndustries,
  aiProcess,
  aiStack,
  aiWhy,
  aiFaqs,
} from '@/data/aiService'

import { getRelatedPillars } from '@/data/pillars'

const relatedServices = getRelatedPillars('ai').map((pillar) => ({
  label: pillar.name,
  path: pillar.path,
  why: pillar.description,
}))

const glass =
  'rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_0_0_1px_rgba(30,122,229,0.08)] backdrop-blur-md'

export default function AI() {
  const [activeCard, setActiveCard] = useState(aiSolutionCards[0].id)
  const active = aiSolutionCards.find((item) => item.id === activeCard) || aiSolutionCards[0]

  const jsonLd = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: 'AI Solutions', path: '/services/ai' },
    ]),
    serviceSchema({
      name: 'Enterprise AI Solutions',
      description:
        'ITN DevTech builds ChatGPT, OpenAI, Gemini, and Claude integrations, WhatsApp AI, RAG, MCP, AI agents, and custom AI applications for business automation.',
      path: '/services/ai',
    }),
    faqSchema(aiFaqs),
  ]

  return (
    <>
      <SEO
        title="AI Development Company — ChatGPT, RAG, MCP & AI Agents"
        description="ITN DevTech is an AI development company delivering ChatGPT integration, OpenAI/Gemini/Claude systems, WhatsApp AI, RAG, MCP, AI agents, voice AI, and enterprise business automation."
        path="/services/ai"
        jsonLd={jsonLd}
      />

      <EnterpriseHero
        headingId="ai-hero-heading"
        breadcrumb={
          <ServiceBreadcrumb
            current="AI Solutions"
            mutedClassName="text-slate-500"
            currentClassName="text-slate-300"
          />
        }
        eyebrow="Flagship · Enterprise AI"
        title="Enterprise AI That Delivers Business Results"
        description="Automate customer support, sales, internal operations and decision making using modern AI — ChatGPT, OpenAI, Gemini, Claude, RAG, MCP, and multi-agent systems."
        highlight="Practical AI. Accountable delivery."
        image={aiWorkshop}
        imageAlt="Team workshop reviewing AI automation workflows on laptops and shared screens"
        primaryTo={`${ROUTES.consultation}?intent=ai`}
        secondaryTo={ROUTES.solutions}
      />

      <ServiceBrowser activeId="ai" />

      <WorkplaceBand
        image={aiPresentation}
        alt="Consultant explaining AI solutions and automation strategy to business stakeholders"
        eyebrow="Business workshops"
        title="AI programs presented to stakeholders — with clear ownership and escalation."
        body="We facilitate working sessions that translate chatbot, RAG, and automation ideas into accountable workflows your teams understand before go-live."
        tone="dark"
      />

      {/* 2. Why businesses need AI — problem/solution pairs */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="ai-need-heading">
        <Container>
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase text-brand-200">Why businesses need AI</p>
            <h2 id="ai-need-heading" className="mt-4 text-heading-2 text-white text-balance">
              Replace friction with intelligent systems that work while your team focuses on judgment.
            </h2>
          </Reveal>
          <ul className="mt-12 space-y-0">
            {aiProblems.map((item, index) => (
              <Reveal
                key={item.problem}
                delay={0.04 * index}
                as="li"
                className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-12 md:items-start"
              >
                <p className="font-mono text-caption text-brand-200 md:col-span-1">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-heading-3 text-white md:col-span-3">{item.problem}</h3>
                <p className="text-body text-slate-300 md:col-span-8">{item.solution}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. AI Solutions interactive grid */}
      <section className="bg-[#040914] py-section text-white" aria-labelledby="ai-grid-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-200">AI solutions</p>
            <h2 id="ai-grid-heading" className="mt-4 text-heading-2 text-white">
              Real AI systems for support, sales, and operations.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {aiSolutionCards.map((card, index) => {
              const isActive = card.id === activeCard
              return (
                <Reveal key={card.id} delay={0.02 * index}>
                  <button
                    type="button"
                    onClick={() => setActiveCard(card.id)}
                    className={cn(
                      'h-full w-full rounded-2xl border p-6 text-left transition',
                      isActive
                        ? 'border-brand-500/60 bg-brand-600/15 shadow-[0_0_32px_rgba(30,122,229,0.18)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]',
                    )}
                  >
                    <span className="font-mono text-overline text-brand-200">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-4 block text-heading-3 text-white">{card.name}</span>
                  </button>
                </Reveal>
              )
            })}
          </div>

          <Reveal key={active.id} className={cn(glass, 'mt-8 p-6')}>
            <p className="text-overline uppercase text-brand-200">Selected capability</p>
            <h3 className="mt-4 text-heading-2 text-white">{active.name}</h3>
            <p className="mt-4 max-w-3xl text-lead text-slate-300">{active.detail}</p>
            <Button as={Link} to={`${ROUTES.consultation}?ai=${active.id}`} variant="primary" className="mt-8">
              Explore {active.name}
            </Button>
          </Reveal>

          <Reveal className="mt-12">
            <p className="text-caption font-semibold uppercase tracking-[0.12em] text-slate-500">
              Full AI catalog
            </p>
            <ul className="mt-4 flex flex-wrap gap-4">
              {aiOfferings.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 text-caption text-slate-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 4. AI Agent Ecosystem */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="agent-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <img
              src={AiAgentEcosystem}
              alt="AI agent connected to CRM, WhatsApp, email, databases, and human handoff"
              width={880}
              height={520}
              className="h-auto w-full rounded-2xl border border-white/10"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={0.08}>
            <p className="text-overline uppercase text-brand-200">AI agent ecosystem</p>
            <h2 id="agent-heading" className="mt-4 text-heading-2 text-white text-balance">
              Agents that use tools — not chatbots stuck in a text box.
            </h2>
            <p className="mt-4 text-body text-slate-300">
              An ITN DevTech AI agent can reason over goals, retrieve knowledge, call business systems,
              and hand off to humans when judgment is required.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {aiAgentNodes.map((node) => (
                <li
                  key={node}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-caption font-semibold text-slate-200"
                >
                  {node}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 5. RAG */}
      <section className="bg-[#040914] py-section text-white" aria-labelledby="rag-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <p className="text-overline uppercase text-brand-200">RAG solutions</p>
            <h2 id="rag-heading" className="mt-4 text-heading-2 text-white text-balance">
              Private knowledge. Accurate answers. Secure AI.
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Retrieval-Augmented Generation keeps responses grounded in your documents, policies,
              and approved knowledge — ideal for internal GPT and customer support accuracy.
            </p>
            <div className="mt-8 space-y-6">
              {ragPoints.map((point) => (
                <div key={point.title} className="border-l border-brand-500/60 pl-4">
                  <h3 className="text-heading-3 text-white">{point.title}</h3>
                  <p className="mt-1 text-body text-slate-400">{point.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <div className={cn(glass, 'p-3')}>
              <img
                src={AiRag}
                alt="RAG flow from private documents to grounded AI answers"
                width={800}
                height={420}
                className="h-auto w-full rounded-2xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. MCP */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="mcp-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="order-2 lg:order-1 lg:col-span-7">
            <div className={cn(glass, 'p-3')}>
              <img
                src={AiMcp}
                alt="Model Context Protocol connecting AI to business tools"
                width={800}
                height={420}
                className="h-auto w-full rounded-2xl"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
          <Reveal className="order-1 lg:order-2 lg:col-span-5" delay={0.08}>
            <p className="text-overline uppercase text-brand-200">MCP integration</p>
            <h2 id="mcp-heading" className="mt-4 text-heading-2 text-white text-balance">
              Connect AI to the tools your business already runs.
            </h2>
            <p className="mt-4 text-body text-slate-300">
              Model Context Protocol enables business tool connectivity so agents can work with ERP,
              CRM, databases, and collaboration platforms — with controlled actions.
            </p>
            <ul className="mt-8 flex flex-wrap gap-4">
              {mcpTools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md border border-brand-500/30 bg-brand-600/10 px-3 py-1.5 text-caption font-semibold text-brand-100"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* 7. Industries */}
      <section className="bg-[#040914] py-section text-white" aria-labelledby="ai-industries-heading">
        <Container>
          <Reveal className="text-center">
            <p className="text-overline uppercase text-brand-200">Industries using AI</p>
            <h2 id="ai-industries-heading" className="mt-4 text-heading-2 text-white">
              Built for sectors where speed and accuracy compound.
            </h2>
          </Reveal>
          <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-5">
            {aiIndustries.map((industry, index) => (
              <Reveal
                key={industry}
                delay={0.03 * index}
                as="li"
                className={cn(
                  glass,
                  'flex min-h-[88px] items-center justify-center px-3 text-center text-caption font-semibold text-slate-200',
                )}
              >
                {industry}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 8. Process — vertical glow timeline (unique) */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="ai-process-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <p className="text-overline uppercase text-brand-200">AI development process</p>
            <h2 id="ai-process-heading" className="mt-4 text-heading-2 text-white text-balance">
              From use-case clarity to continuous improvement.
            </h2>
          </Reveal>
          <ol className="relative space-y-0 border-l border-brand-500/40 lg:col-span-8 lg:ml-4">
            {aiProcess.map((item, index) => (
              <Reveal key={item.step} delay={0.03 * index} as="li" className="relative py-6 pl-8">
                <span className="absolute -left-[5px] top-7 h-2.5 w-2.5 rounded-full bg-brand-500 shadow-[0_0_12px_rgba(30,122,229,0.8)]" />
                <p className="font-mono text-caption text-brand-200">{item.step}</p>
                <h3 className="mt-1 text-heading-3 text-white">{item.title}</h3>
                <p className="mt-1 text-body text-slate-400">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 9. Tech stack */}
      <section className="bg-[#040914] py-section text-white" aria-labelledby="ai-stack-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-200">AI technology stack</p>
            <h2 id="ai-stack-heading" className="mt-4 text-heading-2 text-white">
              Models, orchestration, data, and cloud — production ready.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {aiStack.map((group, index) => (
              <Reveal key={group.category} delay={0.04 * index} className={cn(glass, 'p-6')}>
                <h3 className="font-mono text-caption font-semibold uppercase tracking-[0.12em] text-brand-200">
                  {group.category}
                </h3>
                <ul className="mt-6 space-y-4">
                  {group.items.map((item) => (
                    <li key={item} className="text-body text-slate-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 10. Why ITN */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="ai-why-heading">
        <Container>
          <Reveal className="max-w-2xl">
            <p className="text-overline uppercase text-brand-200">Why ITN DevTech</p>
            <h2 id="ai-why-heading" className="mt-4 text-heading-2 text-white">
              An AI-first partner focused on outcomes you can measure.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {aiWhy.map((item, index) => (
              <Reveal key={item.title} delay={0.04 * index} className={cn(glass, 'p-6')}>
                <h3 className="text-heading-3 text-white">{item.title}</h3>
                <p className="mt-6 text-body text-slate-400">{item.detail}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <TrustReasons tone="dark" />

      {/* Related */}
      <section className="bg-[#040914] py-section text-white" aria-labelledby="ai-related-heading">
        <Container>
          <Reveal>
            <p className="text-overline uppercase text-brand-200">Related services</p>
            <h2 id="ai-related-heading" className="mt-4 text-heading-2 text-white">
              AI works best beside networking, development, cloud, and growth.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item, index) => (
              <Reveal key={item.path} delay={0.04 * index} as="li">
                <Link
                  to={item.path}
                  className={cn(
                    glass,
                    'group flex h-full flex-col px-6 py-6 transition hover:border-brand-500/40',
                  )}
                >
                  <span className="text-heading-3 text-white">{item.label}</span>
                  <span className="mt-4 flex-1 text-body text-slate-400">{item.why}</span>
                  <LinkArrow className="mt-4 text-brand-200">Learn More</LinkArrow>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 11. FAQ */}
      <section className="border-y border-white/5 bg-[#070d1c] py-section text-white" aria-labelledby="ai-faq-heading">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-overline uppercase text-brand-200">AI FAQs</p>
            <h2 id="ai-faq-heading" className="mt-4 text-heading-2 text-white text-balance">
              Clear answers on RAG, MCP, security, and cost.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8 ai-faq-dark" delay={0.06}>
            <div className="[&_button]:text-white [&_button:hover]:text-brand-200 [&_.text-ink-muted]:text-slate-400 [&_.divide-gray-200]:divide-white/10 [&_.border-gray-200]:border-white/10 [&_.text-ink-subtle]:text-slate-500">
              <Accordion items={aiFaqs} />
            </div>
          </Reveal>
        </Container>
      </section>

      <WorkplaceGallery
        eyebrow="AI strategy rooms"
        title="Workshops and reviews where automation decisions get made."
        tone="dark"
        images={[
          {
            src: aiWorkshop,
            alt: "Business workshop reviewing AI workflow and automation plans",
          },
          {
            src: officeMeeting,
            alt: "AI strategy meeting with consultants and stakeholders around a conference table",
          },
        ]}
      />

      {/* 12. Final CTA */}
      <section className="relative overflow-hidden bg-[#040914] py-section text-white">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(30,122,229,0.22), transparent 60%)',
          }}
          aria-hidden="true"
        />
        <Container className="relative max-w-3xl text-center">
          <Reveal>
            <p className="text-overline uppercase text-brand-200">Next step</p>
            <h2 className="mt-4 text-heading-2 text-white text-balance">
              Ready to bring AI into your business?
            </h2>
            <p className="mx-auto mt-6 max-w-prose text-lead text-slate-300">
              Book a free AI consultation. We will identify high-ROI use cases across support, sales,
              documents, and operations — then propose a practical build path.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button as={Link} to={`${ROUTES.consultation}?intent=ai`} variant="primary" size="lg">
                Book Free Consultation
              </Button>
              <Button
                as={Link}
                to={`${ROUTES.consultation}?intent=proposal`}
                variant="onDark"
                size="lg"
              >
                Request Proposal
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
