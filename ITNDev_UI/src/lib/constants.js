import { company } from '@/data/company'

export const APP_NAME = company.name
export const APP_TAGLINE = company.tagline

export const ROUTES = {
  home: '/',
  about: '/about',
  services: '/services',
  solutions: '/solutions',
  web: '/services/web',
  digitalMarketing: '/services/digital-marketing',
  software: '/services/software',
  ai: '/services/ai',
  networking: '/services/networking',
  managedItSupport: '/services/managed-it-support',
  cloud: '/services/cloud',
  portfolio: '/portfolio',
  caseStudies: '/case-studies',
  blog: '/blog',
  resources: '/resources',
  contact: '/contact',
  consultation: '/consultation',
  pricing: '/pricing',
  faq: '/faq',
  careers: '/careers',
  sitemap: '/sitemap',
  privacy: '/privacy-policy',
  terms: '/terms',
  disclaimer: '/disclaimer',
  cookies: '/cookie-policy',
  refund: '/refund-policy',
}

export const WHATSAPP_MESSAGE = `Hello ITN DevTech,

I would like to discuss my business requirements.

Company:
Employees:
Interested Services:`

export const WHATSAPP_DISCOVERY_MESSAGE = WHATSAPP_MESSAGE

/**
 * Build a WhatsApp click-to-chat URL.
 * @param {string} [message]
 * @returns {string}
 */
export function getWhatsAppUrl(message = WHATSAPP_MESSAGE) {
  const digits = company.whatsapp.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

/**
 * Build a tel: href.
 * @returns {string}
 */
export function getTelHref() {
  return `tel:${company.phone.replace(/\s/g, '')}`
}

/**
 * Build a mailto: href.
 * @param {string} [subject]
 * @returns {string}
 */
export function getMailtoHref(subject = 'Project inquiry — ITN DevTech') {
  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}`
}
