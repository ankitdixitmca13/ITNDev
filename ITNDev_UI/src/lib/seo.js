import { company } from '@/data/company'

export const SITE_URL = company.domain.startsWith('http')
  ? company.domain
  : `https://${company.domain}`

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.svg`

/**
 * Build a full page title with brand suffix.
 * @param {string} [title]
 * @returns {string}
 */
export function buildPageTitle(title) {
  if (!title) return `${company.name} | ${company.tagline}`
  return `${title} | ${company.name}`
}

/**
 * Build absolute URL for a path.
 * @param {string} [path]
 * @returns {string}
 */
export function absoluteUrl(path = '/') {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * Create Organization JSON-LD schema.
 * @returns {object}
 */
export function organizationSchema() {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: company.address.street || undefined,
    addressLocality: company.address.city || undefined,
    addressRegion: company.address.state || undefined,
    postalCode: company.address.postalCode || undefined,
    addressCountry: company.address.country || undefined,
  }

  Object.keys(address).forEach((key) => {
    if (address[key] === undefined) delete address[key]
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.svg`,
    description: company.mission,
    email: company.email,
    telephone: company.phone,
    sameAs: Object.values(company.social).filter(Boolean),
    address: Object.keys(address).length > 1 ? address : undefined,
  }
}

/**
 * Create WebSite JSON-LD schema.
 * @returns {object}
 */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: company.name,
    url: SITE_URL,
    description: company.shortDescription,
    publisher: {
      '@type': 'Organization',
      name: company.name,
    },
  }
}

/**
 * Create FAQPage JSON-LD from FAQ items.
 * @param {Array<{ question: string, answer: string }>} items
 * @returns {object}
 */
export function faqSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * Create BreadcrumbList JSON-LD.
 * @param {Array<{ name: string, path: string }>} crumbs
 * @returns {object}
 */
export function breadcrumbSchema(crumbs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

/**
 * Create Service JSON-LD.
 * @param {{ name: string, description: string, path: string }} service
 * @returns {object}
 */
export function serviceSchema(service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: absoluteUrl(service.path),
    provider: {
      '@type': 'Organization',
      name: company.name,
      url: SITE_URL,
    },
  }
}

/**
 * Create LocalBusiness JSON-LD for infrastructure / IT services pages.
 * @returns {object}
 */
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: company.name,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.svg`,
    description: company.shortDescription,
    email: company.email,
    telephone: company.phone,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
    areaServed: 'IN',
    sameAs: Object.values(company.social).filter(Boolean),
  }
}
