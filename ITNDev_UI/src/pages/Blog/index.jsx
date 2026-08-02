import { Link } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Button from '@/components/ui/Button'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { blogPosts } from '@/data/blog'
import { ROUTES } from '@/lib/constants'
import { breadcrumbSchema } from '@/lib/seo'

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export default function BlogIndex() {
  return (
    <>
      <SEO
        title="Blog — Practical IT & Digital Insights"
        description="Practical insights on websites, AI, infrastructure, and digital growth from ITN DevTech."
        path={ROUTES.blog}
        jsonLd={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />

      <Reveal className="stack-heading">
        <p className="text-overline uppercase text-brand-600">Insights</p>
        <h1 className="text-heading-1 text-balance">Practical guidance for building, growing, and automating.</h1>
        <p className="max-w-prose text-lead text-ink-muted">
          Short, operator-focused notes from our work across networking, development, cloud, AI, and
          digital growth.
        </p>
      </Reveal>

      <ul className="mt-12 divide-y divide-gray-200 border-y border-gray-200">
        {blogPosts.map((post, index) => (
          <Reveal key={post.slug} delay={0.03 * index} as="li" className="py-8">
            <p className="text-caption font-semibold uppercase tracking-wide text-brand-600">
              {post.category} · {formatDate(post.date)} · {post.readTime}
            </p>
            <h2 className="mt-4 text-heading-3 text-balance">
              <Link to={`${ROUTES.blog}/${post.slug}`} className="hover:text-brand-700">
                {post.title}
              </Link>
            </h2>
            <p className="mt-4 text-body text-ink-muted">{post.excerpt}</p>
            <Link to={`${ROUTES.blog}/${post.slug}`} className="mt-6 inline-flex">
              <LinkArrow>Read article</LinkArrow>
            </Link>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12 rounded-2xl border border-gray-200 bg-surface-muted p-6">
        <h2 className="text-heading-3">Need this applied to your business?</h2>
        <p className="mt-4 text-body text-ink-muted">
          Book a free consultation — we will map the fastest path across your stack and goals.
        </p>
        <Button as={Link} to={ROUTES.consultation} className="mt-6">
          Book Free Consultation
        </Button>
      </div>
    </>
  )
}
