import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceCategories } from '@/data/services'
import { ROUTES } from '@/lib/constants'
import { AiOrchestration } from '@/assets/illustrations'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'

const ai = serviceCategories.find((item) => item.id === 'ai')

const highlights = [
  {
    title: 'AI chatbots that know when to escalate',
    copy: 'Answer common questions instantly while routing exceptions to your team with full context.',
  },
  {
    title: 'WhatsApp automation that feels human',
    copy: 'Qualify leads, share updates, and support customers on the channel they already use.',
  },
  {
    title: 'Document & workflow intelligence',
    copy: 'Classify files, extract fields, and trigger the next step — without rebuilding your entire stack.',
  },
]

export default function AISolutions() {
  return (
    <Section id="ai" tone="dark" className="relative overflow-hidden" aria-labelledby="ai-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,122,229,0.22),transparent_50%)]" aria-hidden="true" />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="text-overline uppercase text-brand-200">AI Solutions</p>
            <h2 id="ai-heading" className="mt-4 text-heading-2 text-white text-balance">
              Practical AI that answers customers, qualifies leads, and runs work.
            </h2>
            <p className="mt-4 max-w-prose text-lead text-slate-300">
              {ai?.description} We integrate OpenAI, Gemini, and Claude into systems your team can
              trust in production — not demos that die after the pilot.
            </p>

            <div className="mt-6 space-y-8">
              {highlights.map((item, index) => (
                <div key={item.title} className="grid grid-cols-[auto_1fr] gap-6">
                  <span className="font-mono text-caption text-brand-200">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-heading-3 text-white">{item.title}</h3>
                    <p className="mt-4 text-body text-slate-400">{item.copy}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation} variant="primary">
                Book Free Consultation
              </Button>
              <Button as={Link} to={ROUTES.ai} variant="onDark">
                View Services
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="relative">
              <img
                src={AiOrchestration}
                alt="Illustration of an AI orchestration hub connected to multiple business channels"
                width={720}
                height={480}
                className="h-auto w-full rounded-2xl border border-white/10 shadow-elevated"
                loading="lazy"
                decoding="async"
              />
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {(ai?.offerings || []).slice(0, 6).map((item) => (
                  <p
                    key={item}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-caption font-medium text-slate-200"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
