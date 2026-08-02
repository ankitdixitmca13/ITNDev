/**
 * IT Networking & Infrastructure — enterprise page content.
 * Coverage inventory informed by internal capability reference (PDF used for scope only).
 * All copy is original enterprise positioning — not a redesign of the source flyer.
 */

export const networkingAudience = [
  'SMEs',
  'Corporate Offices',
  'Manufacturing',
  'Hospitals',
  'Schools & Colleges',
  'Hotels',
  'Retail Chains',
  'Warehouses',
]

export const networkingProblems = [
  {
    title: 'Unstable connectivity across floors and sites',
    detail:
      'Unstable Wi-Fi and congested LANs interrupt meetings, POS, ERP, and daily operations.',
  },
  {
    title: 'Servers and storage without a continuity plan',
    detail:
      'Aging servers, undocumented AD, and untested backups turn failures into multi-day outages.',
  },
  {
    title: 'Security controls that never became a system',
    detail:
      'Isolated firewalls and endpoints leave gaps for ransomware, phishing, and rogue remote access.',
  },
  {
    title: 'Support that only shows up after an outage',
    detail:
      'Without monitoring and AMC ownership, every ticket becomes emergency firefighting.',
  },
  {
    title: 'Technology decisions made without a roadmap',
    detail:
      'Ad-hoc hardware and licenses raise cost without improving reliability or growth readiness.',
  },
]

/**
 * Seven equal service groups for the interactive catalog.
 */
export const serviceGroups = [
  {
    id: 'network',
    name: 'Enterprise Network Infrastructure',
    shortName: 'Network',
    summary:
      'Design and deploy office and multi-site connectivity built for uptime, segmentation, and controlled growth.',
    services: [
      {
        name: 'Office Network Design',
        detail: 'Floor plans, VLAN strategy, and capacity planning before a single cable is pulled.',
      },
      {
        name: 'LAN',
        detail: 'Structured local connectivity for workstations, servers, printers, and IoT endpoints.',
      },
      {
        name: 'WAN',
        detail: 'Reliable links between headquarters, plants, warehouses, and satellite offices.',
      },
      {
        name: 'WiFi',
        detail: 'Coverage planning, access points, and SSID policy for dense office and guest use.',
      },
      {
        name: 'Structured Cabling',
        detail: 'Rack, patch panel, and backbone cabling executed to enterprise installation standards.',
      },
      {
        name: 'Router Configuration',
        detail:
          'Edge routing, modem/router setup, failover paths, and policy-based traffic control for business internet.',
      },
      {
        name: 'Managed Switches',
        detail: 'Layer 2/3 switch configuration, QoS, and port security for business-critical traffic.',
      },
      {
        name: 'VPN',
        detail: 'Remote-access and site-to-site tunnels with least-privilege access policies.',
      },
      {
        name: 'Network Optimization',
        detail:
          'Latency, throughput, and congestion remediation — including wireless and smart network device tuning.',
      },
    ],
  },
  {
    id: 'servers',
    name: 'Server & Infrastructure',
    shortName: 'Servers',
    summary:
      'Business servers, identity services, storage, and virtualization planned as a coherent platform.',
    services: [
      {
        name: 'Windows Server',
        detail: 'Installation, roles, and hardening for domain, file, and application workloads.',
      },
      {
        name: 'Linux Server',
        detail: 'Stable Linux hosts for applications, services, and secure operational tooling.',
      },
      {
        name: 'Active Directory',
        detail: 'Directory services, group policy, and identity foundations for managed workforces.',
      },
      {
        name: 'NAS Storage',
        detail: 'Shared storage with access controls suited to departments and retention needs.',
      },
      {
        name: 'Virtualization',
        detail: 'Hyper-V, VMware, or container-ready hosts to consolidate and isolate workloads.',
      },
      {
        name: 'Business Servers',
        detail: 'Right-sized hardware and roles for accounting, ERP, file services, and line-of-business apps.',
      },
      {
        name: 'Infrastructure Planning',
        detail: 'Capacity, power, rack layout, and growth path documented before procurement.',
      },
    ],
  },
  {
    id: 'managed',
    name: 'Managed IT Services',
    shortName: 'Managed IT',
    summary:
      'Ongoing ownership of business IT — from AMC coverage to audits, monitoring, and asset control.',
    services: [
      {
        name: 'Annual Maintenance Contracts',
        detail: 'Predictable coverage with defined response paths for critical systems.',
      },
      {
        name: 'Remote IT Support',
        detail:
          'Secure remote remediation for system errors, network faults, and software issues without waiting for a site visit.',
      },
      {
        name: 'On-site Business Support',
        detail: 'Field engineers when physical access, cabling, or hardware swaps are required.',
      },
      {
        name: 'IT Health Checks',
        detail: 'Periodic reviews of network, servers, backups, updates, and endpoint hygiene.',
      },
      {
        name: 'Preventive Maintenance',
        detail: 'Scheduled care and update discipline that reduces surprise failures across the estate.',
      },
      {
        name: 'IT Audits',
        detail:
          'Structured assessments of configuration, risk, and how IT aligns to business operating goals.',
      },
      {
        name: 'Monitoring',
        detail: 'Visibility into availability and early-warning alerts before users feel the impact.',
      },
      {
        name: 'Asset Management',
        detail: 'Inventories of hardware, licenses, and lifecycle status for informed refresh cycles.',
      },
    ],
  },
  {
    id: 'productivity',
    name: 'Business Productivity',
    shortName: 'Productivity',
    summary:
      'Collaboration platforms and endpoint support that keep teams productive day to day.',
    services: [
      {
        name: 'Business Email',
        detail:
          'Mailbox setup, sync remediation, and recovery support across Outlook, Gmail, Microsoft 365, Zoho, and similar platforms.',
      },
      {
        name: 'Microsoft 365',
        detail:
          'Tenant setup, identity, Teams collaboration, and productivity apps aligned to departmental needs.',
      },
      {
        name: 'Google Workspace',
        detail:
          'Workspace deployment for mail, drive, Meet, and collaboration with admin controls.',
      },
      {
        name: 'Printer Support',
        detail: 'Fleet setup, sharing, and troubleshooting for office print environments.',
      },
      {
        name: 'Peripheral Support',
        detail: 'Scanners, docking stations, and shared devices integrated into the network.',
      },
      {
        name: 'End User Support',
        detail:
          'Accountable help for staff systems and collaboration tools so operations are not blocked by IT friction.',
      },
      {
        name: 'Technical Training',
        detail:
          'Practical remote or on-site sessions for admins and teams on the platforms your business actually uses.',
      },
    ],
  },
  {
    id: 'security',
    name: 'Security & Protection',
    shortName: 'Security',
    summary:
      'Layered controls for perimeter, endpoints, email, backups, and recovery readiness.',
    services: [
      {
        name: 'Firewall',
        detail: 'Fortinet, Sophos, and comparable edge firewalls with business-ready policies.',
      },
      {
        name: 'Endpoint Protection',
        detail: 'Managed protection for desktops and laptops that leave the office perimeter.',
      },
      {
        name: 'Email Security',
        detail: 'Controls that reduce phishing, spoofing, and malware arriving via mail.',
      },
      {
        name: 'System Hardening',
        detail: 'Baseline lock-down for servers, workstations, and network devices.',
      },
      {
        name: 'Virus Protection',
        detail:
          'Detection and remediation for viruses, malware, and spyware — plus trusted endpoint defense deployment.',
      },
      {
        name: 'Backup',
        detail:
          'Scheduled protection for critical business data, including cloud-backed file recovery where appropriate.',
      },
      {
        name: 'Disaster Recovery',
        detail: 'Documented recovery paths when hosts, sites, or storage fail.',
      },
      {
        name: 'Business Continuity',
        detail: 'Practical continuity planning so operations can resume with minimal loss.',
      },
    ],
  },
  {
    id: 'os-software',
    name: 'Operating Systems & Software',
    shortName: 'OS & Software',
    summary:
      'OS deployment, upgrades, and application support that keep fleets consistent and supportable.',
    services: [
      {
        name: 'Windows Installation',
        detail: 'Standardized Windows builds for business desktops and laptops, including driver readiness.',
      },
      {
        name: 'Linux Installation',
        detail: 'Linux workstation and server installs for specialized operational roles.',
      },
      {
        name: 'OS Upgrade',
        detail:
          'Controlled Windows, macOS, and Linux migration paths that protect applications and user data.',
      },
      {
        name: 'Software Installation',
        detail: 'Business application and utility rollout with licensing and access considerations.',
      },
      {
        name: 'Software Configuration',
        detail: 'Tuning applications for printers, shared drives, and departmental workflows.',
      },
      {
        name: 'Application Support',
        detail: 'Ongoing troubleshooting for the tools your teams depend on daily.',
      },
      {
        name: 'Compatibility Troubleshooting',
        detail:
          'Fix OS, driver, and legacy-app conflicts — including performance work on aging PCs.',
      },
    ],
  },
  {
    id: 'consulting',
    name: 'Business Consulting',
    shortName: 'Consulting',
    summary:
      'Advisory engagement that turns infrastructure spend into a clear multi-year IT roadmap.',
    services: [
      {
        name: 'Technology Planning',
        detail: 'Prioritized plans that balance reliability, security, and budget.',
      },
      {
        name: 'Hardware Consultation',
        detail:
          'Pre-purchase guidance for laptops, desktops, servers, and accessories — with performance testing where decisions need evidence.',
      },
      {
        name: 'Performance Optimization',
        detail: 'Targeted improvements for networks, servers, and user-facing systems.',
      },
      {
        name: 'Technology Reviews',
        detail:
          'Independent assessment of current stack, vendors, and operational gaps — including readiness for emerging platforms.',
      },
      {
        name: 'IT Roadmap',
        detail: 'Phased modernization aligned to headcount growth and branch expansion.',
      },
      {
        name: 'Business IT Consulting',
        detail:
          'Executive-ready guidance connecting infrastructure decisions to efficiency, uptime, and business outcomes.',
      },
    ],
  },
]

export const managedItBenefits = [
  {
    title: 'Predictable operating cost',
    detail: 'AMC coverage replaces surprise break-fix bills with defined scope and response expectations.',
  },
  {
    title: 'Faster incident resolution',
    detail: 'Remote support plus on-site escalation reduces mean time to restore for critical systems.',
  },
  {
    title: 'Fewer preventable outages',
    detail: 'Health checks, patch hygiene, and monitoring catch issues before they become emergencies.',
  },
  {
    title: 'Clear ownership',
    detail: 'One accountable partner for network, servers, endpoints, and continuity — not rotating freelancers.',
  },
  {
    title: 'Audit-ready visibility',
    detail: 'Asset inventories, documentation, and periodic reviews support leadership and compliance conversations.',
  },
  {
    title: 'Room to scale',
    detail: 'Support models that grow with new floors, branches, and employee count without redesigning from scratch.',
  },
]

export const networkingProcess = [
  {
    step: '01',
    title: 'Discovery',
    detail: 'Understand sites, headcount, critical applications, and current pain points.',
  },
  {
    step: '02',
    title: 'Assessment',
    detail: 'Evaluate network, servers, security posture, backups, and support readiness.',
  },
  {
    step: '03',
    title: 'Architecture',
    detail: 'Design a target environment with clear priorities and phased delivery options.',
  },
  {
    step: '04',
    title: 'Proposal',
    detail: 'Scope, timeline, and investment aligned to business risk — not generic packages.',
  },
  {
    step: '05',
    title: 'Implementation',
    detail: 'Deploy cabling, network, servers, security, and productivity platforms with milestones.',
  },
  {
    step: '06',
    title: 'Validation',
    detail: 'Test coverage, access, backups, failover, and user workflows before handover.',
  },
  {
    step: '07',
    title: 'Documentation',
    detail: 'Diagrams, credentials ownership, and runbooks your leadership can rely on.',
  },
  {
    step: '08',
    title: 'Managed Support',
    detail: 'AMC, monitoring, and continuous improvement as your infrastructure partner.',
  },
]

export const networkingIndustries = [
  {
    name: 'SMEs',
    detail: 'Right-sized infrastructure that stays reliable without a full-time IT department.',
  },
  {
    name: 'Corporate Offices',
    detail: 'Multi-floor networks, identity, and collaboration platforms for professional teams.',
  },
  {
    name: 'Manufacturing',
    detail: 'Plant and office connectivity with segmentation for OT-aware operational needs.',
  },
  {
    name: 'Hospitals',
    detail: 'Uptime-focused environments for clinical and administrative systems.',
  },
  {
    name: 'Schools',
    detail: 'Campus Wi-Fi, labs, and managed endpoints for teaching and administration.',
  },
  {
    name: 'Hotels',
    detail: 'Guest and staff networks with secure separation and reliable coverage.',
  },
  {
    name: 'Retail Chains',
    detail: 'Store connectivity, POS resilience, and centralized support models.',
  },
  {
    name: 'Warehouses',
    detail: 'Coverage for scanners, cameras, and office systems across large footprints.',
  },
]

export const techStack = [
  'Cisco',
  'MikroTik',
  'Ubiquiti',
  'Fortinet',
  'Sophos',
  'Windows Server',
  'Linux',
  'Microsoft 365',
  'Google Workspace',
  'VMware',
  'Hyper-V',
  'Docker',
  'NAS',
]

export const networkingWhy = [
  {
    title: 'Enterprise infrastructure partner',
    detail:
      'We design, deploy, secure, and maintain complete IT environments — not one-off hardware installs.',
  },
  {
    title: 'Business outcomes first',
    detail:
      'Recommendations connect to uptime, security, continuity, and productivity for 10–500 employee organizations.',
  },
  {
    title: 'End-to-end accountability',
    detail:
      'Network, servers, security, productivity platforms, and AMC stay under one delivery team.',
  },
  {
    title: 'Standards-led delivery',
    detail:
      'Architecture, documentation, and validation precede handover so operations are supportable long-term.',
  },
  {
    title: 'Vendor-aware engineering',
    detail:
      'Cisco, MikroTik, Ubiquiti, Fortinet, Sophos, Microsoft, and storage platforms selected for fit — not habit.',
  },
  {
    title: 'Long-term operating model',
    detail:
      'AMC, remote support, and roadmap reviews keep infrastructure current as the business grows.',
  },
]

export const networkingFaqs = [
  {
    question: 'Who is IT Networking & Infrastructure designed for?',
    answer:
      'Organizations with roughly 10–500 employees — SMEs, corporate offices, manufacturing, hospitals, schools, hotels, retail chains, and warehouses that need reliable, secure IT environments without building a large internal IT department overnight.',
  },
  {
    question: 'Do you only install hardware, or do you also operate it?',
    answer:
      'Both. We design and deploy networks, servers, and security platforms, then support them through AMC, remote assistance, on-site escalation, monitoring, and periodic health checks.',
  },
  {
    question: 'How do engagements typically start?',
    answer:
      'Most clients begin with a free IT consultation or infrastructure assessment. We review sites, critical systems, and risks, then propose a phased plan — often starting with the highest-impact reliability or security gap.',
  },
  {
    question: 'Can you work with our existing equipment?',
    answer:
      'Yes. Many projects stabilize and document what is already in place, then modernize switches, firewalls, servers, or Wi-Fi in phases rather than forcing a rip-and-replace.',
  },
  {
    question: 'What does an AMC usually cover?',
    answer:
      'Annual Maintenance Contracts typically include remote support, preventive maintenance, monitoring options, asset tracking, and priority response. Exact scope is defined after assessment so coverage matches your environment.',
  },
  {
    question: 'Do you support Microsoft 365 and Google Workspace?',
    answer:
      'Yes. Business email, Microsoft 365, and Google Workspace setup and administration are part of our Business Productivity practice, alongside endpoint and printer support.',
  },
  {
    question: 'How do you approach security?',
    answer:
      'We treat security as a system: firewall policy, endpoint protection, email controls, hardening, backups, and recovery planning — designed together rather than as disconnected products.',
  },
  {
    question: 'Do you support business email and collaboration tools?',
    answer:
      'Yes. We configure and troubleshoot business email across common platforms, deploy Microsoft 365 or Google Workspace, and support day-to-day collaboration tools so teams stay productive.',
  },
  {
    question: 'Will we receive documentation after deployment?',
    answer:
      'Yes. Diagrams, configuration ownership, and operational notes are part of handover so leadership retains clarity even as staff change.',
  },
]

/** Flat catalog for schema / SEO coverage lists */
export const networkingOfferings = serviceGroups.flatMap((group) =>
  group.services.map((service) => service.name),
)
