import { ROUTES } from '@/lib/constants'

/** Five-pillar mega menu entries for Services (desktop + mobile). */
export const servicesMegaNav = [
  {
    id: 'networking',
    label: 'IT Networking & Infrastructure',
    path: ROUTES.networking,
    description:
      'Enterprise networking, servers, managed IT, security, AMC and business IT consulting.',
    icon: 'network',
  },
  {
    id: 'development',
    label: 'Development & Maintenance',
    path: ROUTES.web,
    description:
      'Business websites, custom software, CRM, ERP and ongoing maintenance.',
    icon: 'code',
  },
  {
    id: 'cloud',
    label: 'Cloud Infrastructure',
    path: ROUTES.cloud,
    description:
      'Cloud migration, AWS, Azure, GCP, DevOps, security and business continuity.',
    icon: 'cloud',
  },
  {
    id: 'ai',
    label: 'AI Integration & Automation',
    path: ROUTES.ai,
    description:
      'AI chatbots, OpenAI, Gemini, Claude, WhatsApp AI, AI Agents and automation.',
    icon: 'sparkles',
  },
  {
    id: 'seo',
    label: 'SEO & Digital Growth',
    path: ROUTES.digitalMarketing,
    description:
      'SEO, Google Business Profile, Google Ads, Social Media Marketing and leads.',
    icon: 'growth',
  },
]

export const mainNav = [
  { label: 'Home', path: ROUTES.home },
  { label: 'Services', path: ROUTES.services, mega: true },
  { label: 'Solutions', path: ROUTES.solutions },
  { label: 'Portfolio', path: ROUTES.portfolio },
  { label: 'About', path: ROUTES.about },
  { label: 'Contact', path: ROUTES.contact },
]

export const footerNav = {
  quickLinks: [
    { label: 'Home', path: ROUTES.home },
    { label: 'Services', path: ROUTES.services },
    { label: 'Solutions', path: ROUTES.solutions },
    { label: 'Portfolio', path: ROUTES.portfolio },
    { label: 'About', path: ROUTES.about },
    { label: 'Contact', path: ROUTES.contact },
    { label: 'Consultation', path: ROUTES.consultation },
  ],
  services: [
    { label: 'IT Networking & Infrastructure', path: ROUTES.networking },
    { label: 'Development & Maintenance', path: ROUTES.web },
    { label: 'Cloud Infrastructure', path: ROUTES.cloud },
    { label: 'AI Integration & Automation', path: ROUTES.ai },
    { label: 'SEO & Digital Growth', path: ROUTES.digitalMarketing },
    { label: 'Managed IT Support & AMC', path: ROUTES.managedItSupport },
  ],
  resources: [
    { label: 'FAQ', path: ROUTES.faq },
    { label: 'Pricing', path: ROUTES.pricing },
    { label: 'Blog', path: ROUTES.blog },
    { label: 'Careers', path: ROUTES.careers },
    { label: 'Sitemap', path: ROUTES.sitemap },
  ],
  legal: [
    { label: 'Privacy Policy', path: ROUTES.privacy },
    { label: 'Terms & Conditions', path: ROUTES.terms },
    { label: 'Disclaimer', path: ROUTES.disclaimer },
    { label: 'Cookie Policy', path: ROUTES.cookies },
    { label: 'Refund & Cancellation', path: ROUTES.refund },
  ],
}
