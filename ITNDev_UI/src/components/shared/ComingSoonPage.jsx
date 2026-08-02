import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import Reveal from '@/components/home/Reveal'
import { breadcrumbSchema } from '@/lib/seo'
import { ROUTES } from '@/lib/constants'
import { company } from '@/data/company'

/**
 * Coming soon utility page — Careers / Resources placeholders.
 */
export default function ComingSoonPage({
  title,
  description,
  path,
  eyebrow = 'Company',
  message = 'This section is being prepared. Meanwhile, you can explore our services or speak with a consultant.',
}) {
  return (
    <>
      <SEO
        title={title}
        description={description}
        path={path}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: title, path },
        ])}
      />

      <section className="bg-navy-900 text-white">
        <Container className="page-hero">
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase tracking-[0.1em] text-brand-200">{eyebrow}</p>
            <h1 className="mt-4 text-display">
              {title}
            </h1>
            <p className="mt-6 max-w-[600px] text-lead text-slate-300">
              {description}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section">
        <Container className="max-w-2xl">
          <Reveal>
            <p className="inline-flex rounded-md border border-brand-200 bg-brand-50 px-3 py-1.5 text-caption font-semibold text-brand-700">
              Coming soon
            </p>
            <h2 className="mt-6 text-heading-2 text-balance">We are preparing this page carefully.</h2>
            <p className="mt-4 text-body text-ink-muted">{message}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button as={Link} to={ROUTES.consultation}>
                Book Free Consultation
              </Button>
              <Button as={Link} to={ROUTES.services} variant="outline">
                Explore Solutions
              </Button>
              <Button as={Link} to={ROUTES.contact} variant="outline">
                Contact {company.name}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
