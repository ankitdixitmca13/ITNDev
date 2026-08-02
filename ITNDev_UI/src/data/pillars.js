import { ROUTES } from '@/lib/constants'
import PillarNetworking from '@/assets/illustrations/pillars/networking.svg'
import PillarDevelopment from '@/assets/illustrations/pillars/development.svg'
import PillarCloud from '@/assets/illustrations/pillars/cloud.svg'
import PillarAi from '@/assets/illustrations/pillars/ai.svg'
import PillarSeo from '@/assets/illustrations/pillars/seo.svg'

/**
 * Five equal business pillars — source of truth for Home, Services, Solutions, and related links.
 */
export const pillars = [
  {
    id: 'networking',
    name: 'IT Networking & Infrastructure',
    shortName: 'Networking',
    path: ROUTES.networking,
    description:
      'Enterprise IT partner — design, deploy, secure, and maintain complete business environments.',
    headline: 'Enterprise infrastructure that keeps operations online.',
    highlights: [
      'Enterprise Network Infrastructure',
      'Server & Infrastructure',
      'Managed IT & AMC',
      'Security & Protection',
      'Business Productivity',
      'IT Roadmap Consulting',
    ],
    services: [
      { name: 'Office Network Design', path: ROUTES.networking },
      { name: 'LAN / WAN', path: ROUTES.networking },
      { name: 'Enterprise Wi-Fi', path: ROUTES.networking },
      { name: 'Structured Cabling', path: ROUTES.networking },
      { name: 'Managed Switches', path: ROUTES.networking },
      { name: 'VPN', path: ROUTES.networking },
      { name: 'Windows Server', path: ROUTES.networking },
      { name: 'Linux Server', path: ROUTES.networking },
      { name: 'Active Directory', path: ROUTES.networking },
      { name: 'NAS Storage', path: ROUTES.networking },
      { name: 'Virtualization', path: ROUTES.networking },
      { name: 'Annual Maintenance Contracts', path: ROUTES.managedItSupport },
      { name: 'Remote IT Support', path: ROUTES.managedItSupport },
      { name: 'IT Health Checks', path: ROUTES.networking },
      { name: 'Microsoft 365', path: ROUTES.networking },
      { name: 'Google Workspace', path: ROUTES.networking },
      { name: 'Firewall', path: ROUTES.networking },
      { name: 'Endpoint Protection', path: ROUTES.networking },
      { name: 'Backup & Disaster Recovery', path: ROUTES.networking },
      { name: 'Business IT Consulting', path: ROUTES.networking },
      { name: 'Managed IT Support', path: ROUTES.managedItSupport },
    ],
    illustration: PillarNetworking,
    illustrationAlt: 'Internet, firewall, switch, server, and WiFi icons in a simple network flow',
  },
  {
    id: 'development',
    name: 'Development & Maintenance',
    shortName: 'Development',
    path: ROUTES.web,
    description:
      'Websites, custom software, CRM/ERP, and ongoing maintenance — built for growth and reliability.',
    headline: 'Digital products and systems your business can run on.',
    highlights: [
      'Business & Corporate Websites',
      'Ecommerce & Landing Pages',
      'CRM & ERP Development',
      'Custom Web Applications',
      'API Integration',
      'Website Maintenance',
    ],
    services: [
      { name: 'Business Websites', path: ROUTES.web },
      { name: 'Corporate Websites', path: ROUTES.web },
      { name: 'Ecommerce', path: ROUTES.web },
      { name: 'Landing Pages', path: ROUTES.web },
      { name: 'Custom Web Applications', path: ROUTES.web },
      { name: 'CRM Development', path: ROUTES.software },
      { name: 'ERP Development', path: ROUTES.software },
      { name: 'HRMS', path: ROUTES.software },
      { name: 'Inventory Software', path: ROUTES.software },
      { name: 'Billing Software', path: ROUTES.software },
      { name: 'API Integration', path: ROUTES.software },
      { name: 'Website Maintenance', path: ROUTES.web },
      { name: 'Performance Optimization', path: ROUTES.web },
    ],
    illustration: PillarDevelopment,
    illustrationAlt: 'Laptop, browser, API, and database icons in a simple application flow',
  },
  {
    id: 'cloud',
    name: 'Cloud Infrastructure',
    shortName: 'Cloud',
    path: ROUTES.cloud,
    description:
      'Cloud design, migration, DevOps, security, and continuity across AWS, Azure, GCP, and VPS platforms.',
    headline: 'Enterprise cloud infrastructure for business continuity.',
    highlights: [
      'Cloud Migration',
      'AWS / Azure / GCP',
      'Docker & DevOps',
      'Cloud Security',
      'Backup & Disaster Recovery',
      'CI/CD & Automation',
    ],
    services: [
      { name: 'Cloud Infrastructure Design', path: ROUTES.cloud },
      { name: 'Cloud Migration', path: ROUTES.cloud },
      { name: 'AWS', path: ROUTES.cloud },
      { name: 'Microsoft Azure', path: ROUTES.cloud },
      { name: 'Google Cloud Platform', path: ROUTES.cloud },
      { name: 'DigitalOcean', path: ROUTES.cloud },
      { name: 'Hostinger VPS', path: ROUTES.cloud },
      { name: 'Cloud Server Deployment', path: ROUTES.cloud },
      { name: 'Docker Deployment', path: ROUTES.cloud },
      { name: 'Nginx', path: ROUTES.cloud },
      { name: 'SSL Configuration', path: ROUTES.cloud },
      { name: 'Domain Management', path: ROUTES.cloud },
      { name: 'Cloud Backup', path: ROUTES.cloud },
      { name: 'Disaster Recovery', path: ROUTES.cloud },
      { name: 'DevOps Support', path: ROUTES.cloud },
      { name: 'CI/CD', path: ROUTES.cloud },
      { name: 'Infrastructure Automation', path: ROUTES.cloud },
    ],
    illustration: PillarCloud,
    illustrationAlt: 'Cloud, servers, storage, and database icons in a simple infrastructure flow',
  },
  {
    id: 'ai',
    name: 'AI Integration & Automation',
    shortName: 'AI',
    path: ROUTES.ai,
    description:
      'Enterprise AI for support, sales, and ops — chatbots, agents, RAG, MCP, and automation.',
    headline: 'AI that delivers measurable business results.',
    highlights: [
      'OpenAI / ChatGPT / Gemini / Claude',
      'WhatsApp AI & Voice AI',
      'AI Agents & RAG',
      'MCP Integration',
      'AI Workflow Automation',
      'AI Customer Support',
    ],
    services: [
      { name: 'OpenAI Integration', path: ROUTES.ai },
      { name: 'ChatGPT Integration', path: ROUTES.ai },
      { name: 'Gemini Integration', path: ROUTES.ai },
      { name: 'Claude Integration', path: ROUTES.ai },
      { name: 'AI Chatbots', path: ROUTES.ai },
      { name: 'WhatsApp AI', path: ROUTES.ai },
      { name: 'Voice AI', path: ROUTES.ai },
      { name: 'AI Agents', path: ROUTES.ai },
      { name: 'RAG', path: ROUTES.ai },
      { name: 'MCP Integration', path: ROUTES.ai },
      { name: 'AI Workflow Automation', path: ROUTES.ai },
      { name: 'AI Customer Support', path: ROUTES.ai },
      { name: 'AI CRM', path: ROUTES.ai },
      { name: 'Document AI', path: ROUTES.ai },
      { name: 'Email AI', path: ROUTES.ai },
      { name: 'Business Automation', path: ROUTES.ai },
    ],
    illustration: PillarAi,
    illustrationAlt: 'AI chip, chatbot, workflow, and CRM icons in a simple automation flow',
  },
  {
    id: 'seo',
    name: 'SEO & Digital Growth',
    shortName: 'SEO & Growth',
    path: ROUTES.digitalMarketing,
    description:
      'SEO, paid media, social, reputation, and lead generation systems that bring qualified demand.',
    headline: 'Growth systems that attract the right buyers.',
    highlights: [
      'SEO & Local SEO',
      'Technical SEO',
      'Google Business Profile',
      'Google Ads',
      'Social Media Marketing',
      'Lead Generation',
    ],
    services: [
      { name: 'SEO', path: ROUTES.digitalMarketing },
      { name: 'Local SEO', path: ROUTES.digitalMarketing },
      { name: 'Technical SEO', path: ROUTES.digitalMarketing },
      { name: 'Google Business Profile', path: ROUTES.digitalMarketing },
      { name: 'Google Ads', path: ROUTES.digitalMarketing },
      { name: 'Facebook Ads', path: ROUTES.digitalMarketing },
      { name: 'Instagram Ads', path: ROUTES.digitalMarketing },
      { name: 'Social Media Management', path: ROUTES.digitalMarketing },
      { name: 'Lead Generation', path: ROUTES.digitalMarketing },
      { name: 'Online Reputation Management', path: ROUTES.digitalMarketing },
      { name: 'Content Marketing', path: ROUTES.digitalMarketing },
    ],
    illustration: PillarSeo,
    illustrationAlt: 'Search, analytics, and growth chart icons in a simple SEO flow',
  },
]

/**
 * Related pillars excluding the current one (equal cross-links).
 * @param {string} currentId
 */
export function getRelatedPillars(currentId) {
  return pillars.filter((pillar) => pillar.id !== currentId)
}

/**
 * Resolve which pillar a service route belongs to (for related links on detail pages).
 * @param {string} path
 */
export function getPillarIdByPath(path) {
  if (path === ROUTES.networking || path === ROUTES.managedItSupport) return 'networking'
  if (path === ROUTES.web || path === ROUTES.software) return 'development'
  if (path === ROUTES.cloud) return 'cloud'
  if (path === ROUTES.ai) return 'ai'
  if (path === ROUTES.digitalMarketing) return 'seo'
  return null
}
