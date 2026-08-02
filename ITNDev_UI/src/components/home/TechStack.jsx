import { techStack, trustedTechnologies } from '@/data/techStack'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Reveal from '@/components/home/Reveal'

export default function TechStack() {
  return (
    <Section id="technology" tone="light" aria-labelledby="tech-heading">
      <Container>
        <Reveal className="max-w-3xl">
          <p className="text-overline uppercase text-brand-600">Technologies we work with</p>
          <h2 id="tech-heading" className="mt-4 text-heading-2 text-balance">
            Practical platforms chosen for reliability and long-term ownership.
          </h2>
          <p className="mt-6 text-lead text-ink-muted">
            We select technologies your team can operate and maintain — not a showcase of every
            trend. No vendor logo wall; just the stacks we actually deliver with.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-2 xl:grid-cols-3">
          {techStack.map((group, index) => (
            <Reveal
              key={group.category}
              delay={0.04 * index}
              className="bg-white p-6"
            >
              <h3 className="font-mono text-caption font-semibold uppercase tracking-[0.12em] text-brand-600">
                {group.category}
              </h3>
              <p className="mt-6 text-body text-ink-muted">{group.description}</p>
              <ul className="mt-6 flex flex-wrap gap-4">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-gray-200 px-2.5 py-1.5 text-caption font-medium text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 overflow-hidden border-y border-gray-200 py-6">
          <p className="mb-4 text-center text-caption font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Platforms we work with
          </p>
          <div className="relative flex overflow-hidden">
            <div className="flex min-w-full animate-marquee gap-12 whitespace-nowrap pr-10">
              {[...trustedTechnologies, ...trustedTechnologies].map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="text-body font-semibold tracking-tight text-ink-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}
