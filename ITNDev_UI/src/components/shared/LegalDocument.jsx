import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'
import Button from '@/components/ui/Button'
import { breadcrumbSchema } from '@/lib/seo'
import { ROUTES } from '@/lib/constants'
import { company } from '@/data/company'

/**
 * Shared chrome for legal / policy documents.
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {string} props.path
 * @param {string} props.eyebrow
 * @param {string} [props.updated]
 * @param {React.ReactNode} props.children
 */
export default function LegalDocument({
  title,
  description,
  path,
  eyebrow = 'Legal',
  updated = '1 August 2026',
  children,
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
            <p className="mt-6 text-caption text-slate-400">Last updated: {updated}</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section">
        <Container size="narrow">
          <Reveal>
            <article className="legal-prose space-y-8 text-body leading-[1.7] text-ink-muted">
              {children}
            </article>
          </Reveal>

          <Reveal className="mt-12 border-t border-gray-200 pt-8">
            <p className="text-body text-ink-muted">
              Questions about this policy? Contact {company.name} at{' '}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand-700 hover:text-brand-800">
                {company.email}
              </a>{' '}
              or{' '}
              <Link to={ROUTES.contact} className="font-semibold text-brand-700 hover:text-brand-800">
                Talk to a Technology Consultant
              </Link>
              .
            </p>
            <Button as={Link} to={ROUTES.consultation} className="mt-6">
              Book Free Consultation
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  )
}

export function LegalSection({ title, children }) {
  return (
    <section className="space-y-4">
      <h2 className="text-heading-3 text-ink">{title}</h2>
      <div className="space-y-4">{children}</div>
    </section>
  )
}
