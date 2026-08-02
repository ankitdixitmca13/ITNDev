import { Helmet } from 'react-helmet-async'
import {
  absoluteUrl,
  buildPageTitle,
  DEFAULT_OG_IMAGE,
  organizationSchema,
  websiteSchema,
} from '@/lib/seo'
import { company } from '@/data/company'

/**
 * @param {object} props
 * @param {string} [props.title]
 * @param {string} [props.description]
 * @param {string} [props.path]
 * @param {string} [props.image]
 * @param {'website'|'article'} [props.type]
 * @param {boolean} [props.noIndex]
 * @param {string} [props.keywords]
 * @param {object|object[]} [props.jsonLd]
 */
export default function SEO({
  title,
  description = company.shortDescription,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noIndex = false,
  keywords,
  jsonLd,
}) {
  const pageTitle = buildPageTitle(title)
  const url = absoluteUrl(path)
  const schemas = [
    organizationSchema(),
    websiteSchema(),
    ...(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []),
  ]

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      <link rel="canonical" href={url} />
      {noIndex ? <meta name="robots" content="noindex,nofollow" /> : (
        <meta name="robots" content="index,follow" />
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={company.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
