// Single source of truth for aisec.techclick.in — TechClick AI Security Academy

export const SITE = {
  domain: 'aisec.techclick.in',
  baseUrl: 'https://aisec.techclick.in',
  name: 'TechClick AI Security Academy',
  shortName: 'AI Security Academy',
  orgName: 'TechClick Infosec Pvt Ltd',
  location: 'Lucknow, India',
  tagline: 'Secure the AI Era — Learn to Attack, Defend & Govern AI Systems',
  logoPath: '/img/techclick-logo.png',
  logoFullPath: '/img/techclick-logo-full.png',
  logoAlt: 'TechClick Infosec Pvt Ltd logo',
  year: 2026,
  // Centralized contact — mirrors ot.techclick.in & cissp.techclick.in; update here to change site-wide
  contact: {
    whatsappDisplay: '+91-92772-29456',
    whatsappNumber: '919277229456',
    email: 'support@techclick.in',
    website: 'https://techclick.in',
    websiteLabel: 'techclick.in',
  },
  feesLabel: 'Fees: ping us on WhatsApp / email',
  statsScript: 'https://stats.techclick.in/t.js',
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/techclick-infosec', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://www.youtube.com/@techclick', icon: 'youtube' },
    { label: 'GitHub', href: 'https://github.com/ram1047', icon: 'github' },
    { label: 'X', href: 'https://x.com/techclick_in', icon: 'x' },
  ],
  sisterSites: [
    { label: 'ot.techclick.in', name: 'OT Security Academy', href: 'https://ot.techclick.in' },
    { label: 'exam.techclick.in', name: 'Practice Exams', href: 'https://exam.techclick.in' },
    { label: 'simulator.techclick.in', name: 'Simulator Hub', href: 'https://simulator.techclick.in' },
    { label: 'cissp.techclick.in', name: 'CISSP Prep', href: 'https://cissp.techclick.in' },
    { label: 'services.techclick.in', name: 'Security Services', href: 'https://services.techclick.in' },
  ],
};

// All 14 required navigation links
export const PRIMARY_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses/' },
  { label: 'Certifications', href: '/certifications/' },
  { label: 'Syllabus', href: '/syllabus/' },
  { label: 'AI Attack Simulator', href: '/simulator/' },
  { label: '25 Labs', href: '/labs/' },
  { label: 'Roadmaps', href: '/roadmaps/' },
  { label: 'Top 50 Q&A', href: '/interview-qa/' },
];

export const MORE_NAV = [
  { label: 'Blog', href: '/blog/' },
  { label: 'Infographics', href: '/infographics/' },
  { label: 'AI SOC Services', href: '/ai-soc-services/' },
  { label: 'Placement', href: '/placement/' },
  { label: 'Support', href: '/support/' },
  { label: 'Training Enquiry', href: '/enquiry/' },
];

export const ALL_NAV = [...PRIMARY_NAV, ...MORE_NAV];

export function whatsappUrl(message = 'Hi TechClick AI Security Academy, I would like to enquire about AI Security training and fees.') {
  return `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function mailtoUrl(subject = 'AI Security Academy — Training & Fees Enquiry', body = 'Hi TechClick Team,\n\nI would like to know more about the AI Security Academy courses, upcoming batches, and fees.\n\nName:\nPhone:\nCourse of interest:\n') {
  return `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function orgJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    '@id': `${SITE.baseUrl}/#organization`,
    name: SITE.orgName,
    alternateName: SITE.name,
    url: SITE.baseUrl,
    logo: `${SITE.baseUrl}${SITE.logoPath}`,
    telephone: SITE.contact.whatsappDisplay,
    email: SITE.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lucknow',
      addressRegion: 'Uttar Pradesh',
      addressCountry: 'IN',
    },
    sameAs: [
      SITE.contact.website,
      ...SITE.sisterSites.map((s) => s.href),
    ],
  };
}
