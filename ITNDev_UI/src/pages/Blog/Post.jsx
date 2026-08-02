import { Link, Navigate, useParams } from 'react-router-dom'
import SEO from '@/components/shared/SEO'
import Button from '@/components/ui/Button'
import LinkArrow from '@/components/ui/LinkArrow'
import Reveal from '@/components/home/Reveal'
import { blogPosts } from '@/data/blog'
import { ROUTES } from '@/lib/constants'
import { absoluteUrl, breadcrumbSchema } from '@/lib/seo'

function formatDate(value) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(value))
  } catch {
    return value
  }
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return <Navigate to="/blog" replace />
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3)

  return (
    <>
      <SEO
        title={post.title}
        description={post.excerpt}
        path={`${ROUTES.blog}/${post.slug}`}
        type="article"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            author: { '@type': 'Organization', name: 'ITN DevTech' },
            mainEntityOfPage: absoluteUrl(`${ROUTES.blog}/${post.slug}`),
          },
        ]}
      />

      <Reveal>
        <Link to={ROUTES.blog} className="inline-flex text-caption font-semibold text-brand-600 hover:text-brand-700">
          ← Back to blog
        </Link>
        <p className="mt-6 text-caption font-semibold uppercase tracking-wide text-brand-600">
          {post.category} · {formatDate(post.date)} · {post.readTime}
        </p>
        <h1 className="mt-4 text-heading-1 text-balance">{post.title}</h1>
        <p className="mt-6 text-lead text-ink-muted">{post.excerpt}</p>
        <ul className="mt-6 flex flex-wrap gap-4">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-gray-200 bg-surface-muted px-3 py-1.5 text-caption font-medium text-ink"
            >
              {tag}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12 space-y-6 border-t border-gray-200 pt-12" delay={0.06}>
        <p className="text-body text-ink-muted">
          This article summarizes a pattern we see repeatedly in discovery conversations: businesses
          need accountable technology decisions, not another disconnected tool or vendor.
        </p>
        <p className="text-body text-ink-muted">
          If this topic matches a current priority — websites, AI assistants, office networks, cloud,
          or growth systems — we can map a practical next step in a free consultation.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button as={Link} to={ROUTES.consultation}>
            Book Free Consultation
          </Button>
          <Button as={Link} to={ROUTES.services} variant="outline">
            Explore services
          </Button>
        </div>
      </Reveal>

      {related.length ? (
        <section className="mt-16 border-t border-gray-200 pt-12" aria-labelledby="related-posts">
          <h2 id="related-posts" className="text-heading-3">
            Related reading
          </h2>
          <ul className="mt-8 space-y-6">
            {related.map((item) => (
              <li key={item.slug}>
                <Link to={`${ROUTES.blog}/${item.slug}`} className="inline-flex">
                  <LinkArrow>{item.title}</LinkArrow>
                </Link>
                <p className="mt-2 text-caption text-ink-muted">{item.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}
