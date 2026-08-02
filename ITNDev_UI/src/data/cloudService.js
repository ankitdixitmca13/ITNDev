export const cloudServices = [
  'Cloud Infrastructure Design',
  'Cloud Migration',
  'AWS',
  'Microsoft Azure',
  'Google Cloud Platform',
  'Hostinger VPS',
  'DigitalOcean',
  'Cloud Server Deployment',
  'Virtual Private Servers',
  'Dedicated Servers',
  'Linux Server',
  'Windows Server',
  'Docker Deployment',
  'Nginx',
  'SSL Configuration',
  'Domain Management',
  'Business Email',
  'Google Workspace',
  'Microsoft 365',
  'Cloud Backup',
  'Disaster Recovery',
  'Server Monitoring',
  'Performance Optimization',
  'Cloud Security',
  'DevOps Support',
  'CI/CD',
  'Infrastructure Automation',
]

export const cloudBenefits = [
  {
    title: 'Elastic capacity',
    detail: 'Scale compute and storage with demand instead of overbuying hardware.',
  },
  {
    title: 'Faster deployment',
    detail: 'Stand up environments quickly for apps, websites, and internal systems.',
  },
  {
    title: 'Lower operational burden',
    detail: 'Reduce rack, power, and refresh cycles while keeping control of architecture.',
  },
  {
    title: 'Business continuity',
    detail: 'Design backups and recovery paths so outages do not become permanent loss.',
  },
  {
    title: 'Secure by design',
    detail: 'Identity, network controls, SSL, and hardening built into the deployment plan.',
  },
  {
    title: 'Clear ownership',
    detail: 'Documentation, monitoring, and support so cloud stays an asset — not a black box.',
  },
]

export const cloudMigrationServices = [
  {
    id: 'assess',
    name: 'Cloud readiness assessment',
    summary: 'Understand what should move, stay, or be redesigned.',
    detail:
      'We review workloads, dependencies, security posture, and cost drivers before recommending a migration path.',
    items: ['Workload inventory', 'Dependency mapping', 'Risk & cost review', 'Migration priorities'],
  },
  {
    id: 'migrate',
    name: 'Application & server migration',
    summary: 'Move websites, apps, and servers with controlled cutover.',
    detail:
      'From lift-and-shift to re-platformed deployments — sequenced so business operations stay online.',
    items: ['VPS / dedicated migration', 'Database moves', 'DNS cutover planning', 'Rollback paths'],
  },
  {
    id: 'modernize',
    name: 'Container & DevOps modernization',
    summary: 'Docker, Nginx, CI/CD, and repeatable infrastructure.',
    detail:
      'Standardize how you build and release — so environments are consistent from staging to production.',
    items: ['Docker deployment', 'CI/CD pipelines', 'Nginx & reverse proxy', 'Infrastructure automation'],
  },
  {
    id: 'operate',
    name: 'Operate & optimize',
    summary: 'Monitoring, performance, and ongoing cloud care.',
    detail:
      'After go-live we tune performance, watch health, and keep security and backups disciplined.',
    items: ['Server monitoring', 'Performance optimization', 'Patch hygiene', 'Cost-aware sizing'],
  },
]

export const cloudPlatforms = [
  {
    name: 'AWS',
    detail: 'Enterprise workloads, networking, storage, and managed services on Amazon Web Services.',
  },
  {
    name: 'Microsoft Azure',
    detail: 'Cloud for Microsoft-centric environments, identity, and hybrid office infrastructure.',
  },
  {
    name: 'Google Cloud Platform',
    detail: 'Scalable compute and data platforms for growth-oriented application stacks.',
  },
  {
    name: 'DigitalOcean',
    detail: 'Clean VPS and app platforms for focused business deployments.',
  },
  {
    name: 'Hostinger VPS',
    detail: 'Practical VPS hosting for websites and business applications with clear cost control.',
  },
  {
    name: 'Dedicated servers',
    detail: 'Isolated capacity when compliance, performance, or control requires dedicated hardware.',
  },
]

export const cloudSecurity = [
  {
    title: 'Access & identity',
    detail: 'Harden admin access, SSH keys, MFA patterns, and least-privilege roles.',
  },
  {
    title: 'Network controls',
    detail: 'Firewalls, private networking, and careful exposure of public services.',
  },
  {
    title: 'SSL & encryption',
    detail: 'Certificates, HTTPS defaults, and secure transport for business traffic.',
  },
  {
    title: 'Hardening & updates',
    detail: 'OS baselines, patch discipline, and configuration standards that reduce risk.',
  },
  {
    title: 'Backup integrity',
    detail: 'Verify backups exist, restore paths are known, and retention matches business needs.',
  },
  {
    title: 'Observability',
    detail: 'Monitoring and alerts so incidents surface before customers feel them.',
  },
]

export const cloudContinuity = [
  {
    title: 'Cloud backup',
    detail: 'Scheduled backups for servers, databases, and critical application data.',
  },
  {
    title: 'Retention strategy',
    detail: 'Retention windows aligned to recovery objectives — not guesswork.',
  },
  {
    title: 'Restore testing',
    detail: 'Confirm recovery works before you need it in a real incident.',
  },
  {
    title: 'Operational runbooks',
    detail: 'Clear steps for failover, restore, and escalation when systems fail.',
  },
]

export const cloudDisasterRecovery = [
  {
    title: 'Recovery objectives',
    detail: 'Define RTO/RPO targets that match business criticality.',
  },
  {
    title: 'Secondary capacity',
    detail: 'Standby or warm environments when downtime is unacceptable.',
  },
  {
    title: 'Failover sequencing',
    detail: 'DNS, data, and application order planned for controlled recovery.',
  },
  {
    title: 'Post-incident review',
    detail: 'Document what failed and harden the architecture afterward.',
  },
]

export const cloudStack = [
  'AWS',
  'Microsoft Azure',
  'Google Cloud',
  'DigitalOcean',
  'Hostinger VPS',
  'Linux Server',
  'Windows Server',
  'Docker',
  'Nginx',
  'SSL / TLS',
  'CI/CD',
  'Infrastructure automation',
  'Google Workspace',
  'Microsoft 365',
  'Cloud backup tools',
  'Server monitoring',
]

export const cloudProcess = [
  { step: '01', title: 'Discover', detail: 'Goals, workloads, constraints, and success criteria.' },
  { step: '02', title: 'Assess', detail: 'Inventory systems, dependencies, security, and cost drivers.' },
  { step: '03', title: 'Design', detail: 'Architecture for platforms, networking, backup, and access.' },
  { step: '04', title: 'Build', detail: 'Provision servers, containers, SSL, domains, and tooling.' },
  { step: '05', title: 'Migrate', detail: 'Move data and applications with sequenced cutover.' },
  { step: '06', title: 'Harden', detail: 'Security baselines, monitoring, and performance tuning.' },
  { step: '07', title: 'Validate', detail: 'Test failover, restores, and production readiness.' },
  { step: '08', title: 'Operate', detail: 'Support, optimization, and continuous improvement.' },
]

export const cloudIndustries = [
  'SMEs & growing businesses',
  'Corporate offices',
  'Software & SaaS teams',
  'Manufacturing',
  'Healthcare',
  'Education',
  'Finance',
  'Retail & ecommerce',
  'Agencies & professional firms',
]

export const cloudFaqs = [
  {
    question: 'Is ITN DevTech a hosting reseller or a cloud consulting partner?',
    answer:
      'We are a cloud infrastructure and migration partner. We design, deploy, migrate, secure, and support business cloud environments across AWS, Azure, GCP, DigitalOcean, Hostinger VPS, and dedicated servers — not a consumer hosting storefront.',
  },
  {
    question: 'Can you migrate our existing website or servers to the cloud?',
    answer:
      'Yes. Engagements typically start with an infrastructure assessment, then a migration plan covering DNS, data, SSL, cutover windows, and rollback options.',
  },
  {
    question: 'Do you support both Linux and Windows servers?',
    answer:
      'Yes. We deploy and manage Linux and Windows server environments, including Nginx, Docker, SSL, monitoring, and hardening suited to each stack.',
  },
  {
    question: 'Can you help with Google Workspace or Microsoft 365?',
    answer:
      'Yes. Business email and productivity platforms can be included as part of a broader cloud and identity plan for your organization.',
  },
  {
    question: 'Do you provide DevOps and CI/CD support?',
    answer:
      'Yes. Where teams need repeatable releases, we help with Docker deployments, CI/CD pipelines, and infrastructure automation aligned to your applications.',
  },
  {
    question: 'How do we start?',
    answer:
      'Book a cloud consultation or request an infrastructure assessment. We review your current setup and recommend a practical cloud design and migration path.',
  },
]
