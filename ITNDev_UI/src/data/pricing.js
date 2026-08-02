import { ROUTES } from '@/lib/constants'

/**
 * Enterprise investment guide — starting estimates, not SaaS tiers.
 */
export const pricingServices = [
  {
    id: 'networking',
    name: 'IT Networking Setup & Support',
    priceLabel: 'Starting From',
    price: '₹25,000+ / Month',
    summary:
      'Networking setup, infrastructure deployment, and ongoing IT support for reliable offices — including monitoring, maintenance, and AMC coverage as needed.',
    includes: [
      'Network Setup & Configuration',
      'Switches & Routers',
      'Firewall Management',
      'Wi-Fi Infrastructure',
      'Server Monitoring',
      'Preventive Maintenance',
      'Remote Support',
      'Scheduled On-site Visits (as per agreement)',
      'IT Health Checks',
    ],
    path: ROUTES.networking,
    intent: 'networking',
    idealForText: 'Offices, multi-site businesses & growing IT environments',
  },
  {
    id: 'website',
    name: 'Business Website Development',
    priceLabel: 'Starting From',
    price: '₹49,000+',
    summary:
      'Corporate and business websites engineered for clarity, speed, and conversion — with a maintainable foundation.',
    includes: [
      'Corporate Website',
      'Responsive Design',
      'SEO Ready',
      'Contact Forms',
      'CMS Integration',
    ],
    path: ROUTES.web,
    intent: 'website',
    idealForText: 'SMEs, professional firms & growing brands',
  },
  {
    id: 'software',
    name: 'Custom Software Development',
    priceLabel: 'Starting From',
    price: '₹1,50,000+',
    summary:
      'CRM, ERP modules, internal tools, and industry workflows scoped after discovery — not generic templates.',
    includes: ['CRM', 'ERP', 'HRMS', 'Inventory', 'Business Automation'],
    path: ROUTES.software,
    intent: 'software',
    idealForText: 'Operations-heavy teams needing tailored workflows',
  },
  {
    id: 'ai',
    name: 'AI Integration & Automation',
    priceLabel: 'Starting From',
    price: '₹75,000+',
    summary:
      'Practical AI for support, lead handling, and internal workflows — with human oversight and clear ownership.',
    includes: [
      'AI Chatbots',
      'WhatsApp AI',
      'CRM Integration',
      'AI Automation',
      'RAG Solutions',
    ],
    path: ROUTES.ai,
    intent: 'ai',
    idealForText: 'Support, sales & operations teams ready to automate',
  },
  {
    id: 'seo-digital-growth',
    name: 'SEO & Digital Growth',
    priceLabel: 'Starting From',
    price: '₹19,000+ / Month',
    summary:
      'Complete SEO and digital advertising solution to improve search rankings, generate qualified leads and grow your business online.',
    includesLabel: "What's Included",
    includeGroups: [
      {
        title: 'SEO',
        items: [
          'Technical SEO',
          'Local SEO',
          'On-page SEO',
          'Keyword Research',
          'Content Optimization',
          'Google Business Profile',
        ],
      },
      {
        title: 'Paid Advertising',
        items: [
          'Google Ads',
          'Facebook Ads',
          'Instagram Ads',
          'Campaign Strategy',
          'Audience Targeting',
          'Conversion Tracking',
          'Monthly Performance Reports',
        ],
      },
    ],
    bestFor: [
      'Local Businesses',
      'Healthcare',
      'Education',
      'Manufacturing',
      'Real Estate',
      'Professional Services',
    ],
    idealForText:
      'Local businesses, healthcare, education, manufacturing, real estate & professional services',
    path: ROUTES.digitalMarketing,
    intent: 'seo',
  },
  {
    id: 'cloud',
    name: 'Cloud Infrastructure',
    priceLabel: 'Investment',
    price: 'Custom Quote',
    summary:
      'Migration, hosting architecture, DevOps, and continuity planning — priced after environment assessment.',
    includes: [
      'AWS',
      'Azure',
      'Google Cloud',
      'Docker',
      'Kubernetes',
      'Backup',
      'Monitoring',
    ],
    path: ROUTES.cloud,
    intent: 'cloud',
    idealForText: 'Teams modernizing hosting, scale & continuity',
  },
  {
    id: 'managed-it',
    name: 'Managed IT Services',
    priceLabel: 'Investment',
    price: 'Custom Quote',
    summary:
      'Broader managed IT coverage sized to headcount, sites, and criticality of systems — scoped after assessment.',
    includes: [
      'Dedicated IT Support',
      'Enterprise AMC',
      'Infrastructure Management',
      'Security',
      'Monitoring',
      'Preventive Maintenance',
    ],
    path: ROUTES.managedItSupport,
    intent: 'amc-proposal',
    idealForText: 'Businesses needing ongoing IT partnership & AMC',
  },
]

export const pricingDisclaimer =
  'All prices shown are starting estimates only. Final pricing depends on project scope, infrastructure, business size, integrations, implementation complexity, and ongoing support requirements.'

/** Home pricing grid — featured plans matching the investment guide layout. */
export const homePricingServiceIds = [
  'networking',
  'seo-digital-growth',
  'website',
  'software',
  'ai',
]

export const pricingTrustSignals = [
  { id: 'contracts', label: 'No Long Term Contracts', icon: 'ban' },
  { id: 'flexible', label: 'Flexible Engagement Models', icon: 'cloud' },
  { id: 'transparent', label: 'Transparent & Affordable Pricing', icon: 'shield' },
  { id: 'experts', label: 'Expert Team & Proven Process', icon: 'users' },
]

export const pricingDisclaimerFactors = [
  'Business Size',
  'Number of Users',
  'Infrastructure Requirements',
  'Project Complexity',
  'Third-party Integrations',
  'Support & Maintenance Scope',
]

export const pricingIncluded = [
  {
    title: 'Discovery before commitment',
    detail:
      'Requirements, constraints, and success criteria are clarified before a formal proposal is issued.',
  },
  {
    title: 'Written scope and ownership',
    detail:
      'Proposals outline deliverables, assumptions, milestones, and who remains accountable after go-live.',
  },
  {
    title: 'Security and reliability mindset',
    detail:
      'Access control, updates, backups, and operational discipline are considered as part of delivery planning.',
  },
  {
    title: 'Long-term partnership options',
    detail:
      'Maintenance, AMC, optimization, and iteration can continue with the same team after launch.',
  },
]

export const pricingVariesReasons = [
  {
    title: 'Environment and scale',
    detail:
      'Branch count, user volume, legacy systems, and uptime requirements change the effort needed.',
  },
  {
    title: 'Integrations and complexity',
    detail:
      'APIs, payments, identity, ERP connectors, and third-party platforms add design and testing work.',
  },
  {
    title: 'Security and compliance needs',
    detail:
      'Hardening, access policies, backup depth, and audit readiness affect architecture and timeline.',
  },
  {
    title: 'Support model after launch',
    detail:
      'Reactive support, scheduled maintenance, and AMC coverage are priced for the operating model you need.',
  },
]

export const pricingFaqs = [
  {
    question: 'Are these fixed package prices?',
    answer:
      'No. Figures on this page are starting estimates for typical engagements. Final investment is confirmed in a written proposal after discovery.',
  },
  {
    question: 'Why are Cloud and Managed IT Services listed as Custom Quote?',
    answer:
      'These services depend heavily on current infrastructure, sites, criticality, and support coverage. A one-size public price would be misleading.',
  },
  {
    question: 'Does SEO & Digital Growth pricing include media spend?',
    answer:
      'No. The monthly starting estimate covers SEO and advertising management. Media spend for Google Ads, Facebook Ads, and Instagram Ads is paid separately to the platforms based on your budget.',
  },
  {
    question: 'What does the Networking AMC starting price include?',
    answer:
      'The monthly starting estimate typically covers network monitoring, preventive maintenance, remote support, on-site support as agreed, server and firewall health checks, and IT infrastructure management. Exact coverage is confirmed in your proposal.',
  },
  {
    question: 'Can we start with one service and expand later?',
    answer:
      'Yes. Many clients begin with networking AMC, a website, or SEO & Digital Growth, then expand into cloud, software, AI, or broader Managed IT Services with the same accountable team.',
  },
  {
    question: 'How do we get an accurate proposal?',
    answer:
      'Book a free consultation or request a proposal. We review goals, environment, and constraints, then share scope, timeline assumptions, and investment.',
  },
  {
    question: 'Do you offer Basic / Pro / Premium plans?',
    answer:
      'No. ITN DevTech prices technology work as consulting and delivery — not SaaS subscription tiers. Scope is tailored to your business.',
  },
]
