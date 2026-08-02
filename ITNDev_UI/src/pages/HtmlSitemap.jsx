import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Container from '@/components/ui/Container'
import Reveal from '@/components/home/Reveal'
import { ROUTES } from '@/lib/constants'
import { company } from '@/data/company'
import { breadcrumbSchema } from '@/lib/seo'

const sections = [
  {
    title: 'Company',
    links: [
      { label: 'Home', path: ROUTES.home },
      { label: 'About', path: ROUTES.about },
      { label: 'Solutions', path: ROUTES.solutions },
      { label: 'Portfolio', path: ROUTES.portfolio },
      { label: 'Contact', path: ROUTES.contact },
      { label: 'Consultation', path: ROUTES.consultation },
      { label: 'Careers', path: ROUTES.careers },
      { label: 'FAQ', path: ROUTES.faq },
    ],
  },
  {
    title: 'Core Solutions',
    links: [
      { label: 'All Services', path: ROUTES.services },
      { label: 'IT Networking & Infrastructure', path: ROUTES.networking },
      { label: 'Website Development', path: ROUTES.web },
      { label: 'Software Development', path: ROUTES.software },
      { label: 'Cloud Infrastructure', path: ROUTES.cloud },
      { label: 'AI Integration & Automation', path: ROUTES.ai },
      { label: 'SEO & Digital Growth', path: ROUTES.digitalMarketing },
      { label: 'Managed IT Support & AMC', path: ROUTES.managedItSupport },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', path: ROUTES.blog },
      { label: 'Resources hub', path: ROUTES.resources },
      { label: 'FAQ', path: ROUTES.faq },
      { label: 'Pricing', path: ROUTES.pricing },
      { label: 'HTML Sitemap', path: ROUTES.sitemap },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', path: ROUTES.privacy },
      { label: 'Terms & Conditions', path: ROUTES.terms },
      { label: 'Disclaimer', path: ROUTES.disclaimer },
      { label: 'Cookie Policy', path: ROUTES.cookies },
      { label: 'Refund & Cancellation', path: ROUTES.refund },
    ],
  },
]

export default function HtmlSitemap() {
  return (
    <>
      <SEO
        title="HTML Sitemap"
        description={`Browse all public pages on the ${company.name} website — company, solutions, resources, and legal.`}
        path="/sitemap"
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Sitemap', path: '/sitemap' },
        ])}
      />

      <section className="bg-navy-900 text-white">
        <Container className="page-hero">
          <Reveal className="max-w-3xl">
            <p className="text-overline uppercase tracking-[0.1em] text-brand-200">Resources</p>
            <h1 className="mt-4 text-display">
              HTML Sitemap
            </h1>
            <p className="mt-6 max-w-[600px] text-lead text-slate-300">
              A clear index of public pages on itndevtech.com for visitors and search engines.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-section">
        <Container>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={0.04 * index}>
                <h2 className="text-heading-3">{section.title}</h2>
                <ul className="mt-6 space-y-3">
                  {section.links.map((link) => (
                    <li key={`${section.title}-${link.path}`}>
                      <Link
                        to={link.path}
                        className="text-body text-ink-muted transition hover:text-brand-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
