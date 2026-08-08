/**
 * IT Support Services — service page content.
 * Positioning: remote / online IT support. No onsite technician-visit claims.
 * Scope aligned to the IT-Support Services document.
 */

export const itSupportAudience = [
  'Small & Medium Businesses',
  'Startups',
  'Professional Services',
  'Retail Stores',
  'Clinics & Healthcare',
  'Schools & Education',
  'Remote & Hybrid Teams',
  'Individuals & Home Offices',
]

export const itSupportProblems = [
  {
    title: 'Slow computer',
    detail: 'Sluggish startups, freezes, and lag that quietly kill your productivity.',
  },
  {
    title: 'Windows problems',
    detail: 'Update failures, boot errors, and Windows glitches that stop your work.',
  },
  {
    title: 'Software errors',
    detail: 'Crashes, error messages, and applications that refuse to behave.',
  },
  {
    title: 'Email / Outlook problems',
    detail: 'Outlook, Gmail, Yahoo, Zoho, and Microsoft 365 send/receive and setup issues.',
  },
  {
    title: 'Microsoft 365 issues',
    detail: 'Sign-in, licensing, Teams, and Office application problems.',
  },
  {
    title: 'Wi-Fi / network problems',
    detail: 'Dropouts, router, and connectivity troubleshooting to get you back online.',
  },
  {
    title: 'Printer problems',
    detail: "Printers, scanners, and peripherals that won't connect or print.",
  },
  {
    title: 'Virus / malware issues',
    detail: 'Virus, malware, and spyware detection, removal, and protection.',
  },
  {
    title: 'Software installation',
    detail: 'Installing, updating, and configuring the business software you rely on.',
  },
  {
    title: 'System configuration',
    detail: 'Settings, accounts, and device setup done correctly the first time.',
  },
]

/**
 * IT Support service catalog, grouped for the interactive tab browser.
 * All eleven services from the IT-Support Services document are included.
 */
export const serviceGroups = [
  {
    id: 'helpdesk',
    name: 'Technical Support & Helpdesk',
    shortName: 'Support',
    summary:
      'A single, accountable point of contact for everyday IT problems — resolved quickly through secure remote assistance.',
    services: [
      {
        name: 'One-Stop Technical Support',
        detail:
          'One place to report system errors, slow performance, crashes, and application issues — diagnosed and resolved online.',
      },
      {
        name: 'Email Support & Troubleshooting',
        detail:
          'Fix send/receive errors, setup, and sync issues across Outlook, Gmail, Yahoo, Zoho, and Microsoft 365.',
      },
      {
        name: 'End-User Support & Training',
        detail:
          'Practical remote training and guidance for staff on everyday tools, best practices, and common IT tasks.',
      },
    ],
  },
  {
    id: 'system',
    name: 'System & Software Management',
    shortName: 'System & Software',
    summary:
      'Keep computers healthy, up to date, and correctly configured with proactive remote monitoring and software support.',
    services: [
      {
        name: 'System Maintenance & Monitoring',
        detail:
          'Routine health checks, updates, and remote monitoring that keep systems running smoothly and catch issues early.',
      },
      {
        name: 'Software Installation & Configuration',
        detail:
          'Install, update, and configure business software — including Microsoft 365 and Google Workspace apps — with the right settings and licensing.',
      },
      {
        name: 'OS Installation & Upgrade',
        detail:
          'Windows, macOS, and Linux installation and upgrades handled carefully to protect your data and applications.',
      },
    ],
  },
  {
    id: 'security',
    name: 'Security & Data Protection',
    shortName: 'Security & Backup',
    summary:
      'Protect systems and data with virus removal, antivirus setup, and reliable cloud backup — with safe-usage guidance built in.',
    services: [
      {
        name: 'Security & Virus Protection',
        detail:
          'Detect and remove viruses, malware, and spyware, and provide antivirus and firewall assistance with safe-usage guidance.',
      },
      {
        name: 'Cloud Backup & Integration',
        detail:
          'Set up reliable cloud backup and integration so important files are protected and easy to recover.',
      },
    ],
  },
  {
    id: 'infrastructure',
    name: 'Devices & Business IT',
    shortName: 'Devices & IT',
    summary:
      'Guidance on hardware and everyday device support, plus right-sized IT support solutions for growing businesses.',
    services: [
      {
        name: 'Hardware & Upgrade Consultation',
        detail:
          'Honest guidance on hardware upgrades and new device selection to improve speed and reliability — without unnecessary spending.',
      },
      {
        name: 'Network, Wi-Fi, Printer & Peripheral Support',
        detail:
          'Remote help with Wi-Fi connectivity, printers, scanners, and other peripherals so everyday devices keep working.',
      },
      {
        name: 'Business IT Solutions',
        detail:
          'Right-sized IT support for small and growing businesses, delivered remotely and tailored to how you work.',
      },
    ],
  },
]

export const managedItBenefits = [
  {
    title: 'Fast remote resolution',
    detail:
      'Most issues are diagnosed and fixed online — no waiting for a technician to travel to your location.',
  },
  {
    title: 'Less downtime',
    detail:
      'Quick response and proactive monitoring keep systems available so work keeps moving.',
  },
  {
    title: 'Predictable support',
    detail:
      'Dependable, ongoing IT support instead of scrambling for help every time something breaks.',
  },
  {
    title: 'One point of contact',
    detail:
      'A single, accountable team for system, email, software, and security issues.',
  },
  {
    title: 'Stronger protection',
    detail:
      'Antivirus, updates, and safe-usage guidance reduce the risk of infections and data loss.',
  },
  {
    title: 'Support that scales',
    detail:
      'Assistance that grows with your team and devices, without rebuilding from scratch.',
  },
]

export const itSupportProcess = [
  {
    step: '01',
    title: 'Tell us your IT problem',
    detail: 'Reach out and describe the issue by phone, email, or message — whatever is easiest.',
  },
  {
    step: '02',
    title: 'Connect with our IT expert online',
    detail: 'We start a secure remote session with your approval — no onsite visit required.',
  },
  {
    step: '03',
    title: 'We diagnose the issue',
    detail: 'We identify the root cause across system, software, email, network, or security.',
  },
  {
    step: '04',
    title: 'We troubleshoot and guide you',
    detail: 'We fix the problem online and walk you through the solution step by step.',
  },
  {
    step: '05',
    title: 'Get your system back on track',
    detail: "You're back to work, with simple tips to help prevent it from happening again.",
  },
]

export const itSupportIndustries = [
  {
    name: 'Small & Medium Businesses',
    detail: 'Reliable IT support without the cost of a full-time internal IT team.',
  },
  {
    name: 'Startups',
    detail: 'Fast, flexible remote support that keeps lean teams productive.',
  },
  {
    name: 'Professional Services',
    detail: 'Dependable systems, email, and security for client-facing work.',
  },
  {
    name: 'Retail Stores',
    detail: 'Keep billing systems, email, and devices running through the day.',
  },
  {
    name: 'Clinics & Healthcare',
    detail: 'Stable computers and protected data for busy front-desk and admin teams.',
  },
  {
    name: 'Schools & Education',
    detail: 'Support for staff computers, software, and everyday troubleshooting.',
  },
  {
    name: 'Remote & Hybrid Teams',
    detail: 'Online support for distributed staff, wherever they work from.',
  },
  {
    name: 'Individuals & Home Offices',
    detail: 'Friendly help with system, software, email, and security issues.',
  },
]

export const techStack = [
  'Windows',
  'macOS',
  'Linux',
  'Microsoft 365',
  'Google Workspace',
  'Outlook',
  'Gmail',
  'Yahoo Mail',
  'Zoho Mail',
  'Antivirus',
  'Firewall',
  'Cloud Backup',
  'AnyDesk',
  'TeamViewer',
  'Wi-Fi & Printers',
]

export const itSupportWhy = [
  {
    title: 'Remote & Convenient Support',
    detail:
      'Help delivered online, wherever you are — no waiting for a technician to travel to you.',
  },
  {
    title: 'Fast Technical Assistance',
    detail:
      'Quick response so problems are resolved before they slow you down.',
  },
  {
    title: 'Business & Individual Support',
    detail:
      'IT support for companies, teams, and individuals alike.',
  },
  {
    title: 'Secure Troubleshooting',
    detail:
      'Safe, permission-based remote sessions that protect your data.',
  },
  {
    title: 'Wide Range of IT Issues',
    detail:
      'From system errors and email to security, software, networks, and devices.',
  },
  {
    title: 'Flexible Support Options',
    detail:
      'One-off fixes or ongoing support that fits how you work.',
  },
]

export const itSupportFaqs = [
  {
    question: 'What kind of IT support do you provide?',
    answer:
      'We provide remote IT support for system errors, slow performance, software problems, email issues, virus and security concerns, OS installation and upgrades, cloud backup, and everyday device support.',
  },
  {
    question: 'Is support provided remotely or on-site?',
    answer:
      'Support is delivered online through secure remote assistance. This lets us resolve most issues quickly without waiting for a technician to travel to your location.',
  },
  {
    question: 'How does remote IT support work?',
    answer:
      'You contact us with the problem, we confirm the fastest fix, and — with your approval — connect securely to your system to diagnose and resolve the issue.',
  },
  {
    question: 'Do you help with email problems?',
    answer:
      'Yes. We troubleshoot send/receive errors, configuration, and sync issues across Outlook, Gmail, Microsoft 365, and other email platforms.',
  },
  {
    question: 'Can you remove viruses and protect my computer?',
    answer:
      'Yes. We detect and remove viruses, malware, and spyware, set up antivirus protection, and share safe-usage guidance to reduce future risk.',
  },
  {
    question: 'Do you support software and operating system installation?',
    answer:
      'Yes. We install and configure business software and handle OS installation and upgrades for Windows, macOS, and Linux while protecting your data.',
  },
  {
    question: 'Can you help with Wi-Fi, printers, and other devices?',
    answer:
      'Yes. We provide remote help with Wi-Fi connectivity, printers, scanners, and peripherals so everyday devices keep working.',
  },
  {
    question: 'Do you offer cloud backup?',
    answer:
      'Yes. We set up reliable cloud backup and integration so important files are protected and easy to recover.',
  },
  {
    question: 'How do I get started?',
    answer:
      'Start with a free consultation. Tell us the issue and our experts will guide you to the right IT support solution.',
  },
]

/** Flat catalog for schema / SEO coverage lists */
export const itSupportOfferings = serviceGroups.flatMap((group) =>
  group.services.map((service) => service.name),
)
