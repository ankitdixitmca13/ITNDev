import { Link } from 'react-router-dom'
import { company } from '@/data/company'
import { footerNav } from '@/data/navigation'
import { ROUTES, getTelHref } from '@/lib/constants'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import NewsletterForm from '@/components/shared/NewsletterForm'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 text-slate-300">
      <Container className="py-section">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to={ROUTES.home} className="inline-flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-600 text-caption font-bold text-white">
                ITN
              </span>
              <span>
                <span className="block font-bold text-white">{company.name}</span>
                <span className="text-caption uppercase tracking-[0.14em] text-slate-500">
                  {company.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-footer text-slate-400">
              Trusted long-term technology partner for networking, development, AI, and digital
              growth.
            </p>
            <div className="mt-6 space-y-2 text-footer">
              <a href={getTelHref()} className="block hover:text-white">
                Call Us — {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="block hover:text-white">
                Email Us — {company.email}
              </a>
              <Link to={ROUTES.contact} className="block hover:text-white">
                Contact Page
              </Link>
              <p>{company.address.display}</p>
            </div>
            <div className="mt-6">
              <Button as={Link} to={ROUTES.consultation} size="sm">
                Book Free Consultation
              </Button>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title="Quick Links" links={footerNav.quickLinks} />
            <FooterColumn title="Core Solutions" links={footerNav.services} />
            <FooterColumn title="Resources" links={footerNav.resources} />
            <FooterColumn title="Legal" links={footerNav.legal} />
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-caption font-semibold uppercase tracking-[0.12em] text-slate-500">
            Newsletter
          </p>
          <p className="mt-2 max-w-xl text-footer text-slate-400">
            Occasional updates on infrastructure, software delivery, and digital growth — no spam.
          </p>
          <NewsletterForm tone="dark" className="mt-6 max-w-xl" />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-footer text-slate-500">
            © {year} {company.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 text-footer">
            <Link to={ROUTES.privacy} className="text-slate-400 transition hover:text-white">
              Privacy
            </Link>
            <Link to={ROUTES.terms} className="text-slate-400 transition hover:text-white">
              Terms
            </Link>
            <Link to={ROUTES.sitemap} className="text-slate-400 transition hover:text-white">
              Sitemap
            </Link>
            {Object.entries(company.social).map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="capitalize text-slate-400 transition hover:text-white"
              >
                {key}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="text-caption font-semibold uppercase tracking-[0.12em] text-slate-500">
        {title}
      </h2>
      <ul className="mt-4 list-readable">
        {links.map((link) => (
          <li key={`${link.path}-${link.label}`}>
            <Link to={link.path} className="text-footer text-slate-300 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
