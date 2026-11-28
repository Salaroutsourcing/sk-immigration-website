/**
 * Template-facing site config. Identity lives in site.ts — this file
 * shapes navigation, footer, and AstroWind-style imports.
 */
import { SITE as CORE } from './site';

export const SITE = {
  name: CORE.brandFull,
  legalName: CORE.legalName,
  tagline: CORE.tagline,
  description:
    'Digital immigration desk with offices in Pakistan, Saudi Arabia, the UAE, Nepal and Bangladesh. Study visas, visit visas, business visa guidance and document attestation — online by default. Embassies decide. No visa guarantees.',
  url: CORE.url,
  ogImage: CORE.defaultOg,
  logo: CORE.logo,
};

export const CONTACT = {
  phone: CORE.phoneE164,
  phoneFormatted: CORE.phone,
  email: CORE.email,
  whatsappLink: CORE.whatsappLink,
  whatsappB2BLink: CORE.whatsappLink.replace(
    'I%20need%20guidance.',
    'we%20want%20to%20hire%20manpower%20from%20Pakistan.',
  ),
  address: {
    street: CORE.office.street,
    city: CORE.office.city,
    region: CORE.office.region,
    postalCode: CORE.office.postalCode,
    country: CORE.office.country,
    full: `${CORE.office.street}, ${CORE.office.city}, ${CORE.office.region}, Pakistan`,
  },
  geo: CORE.geo,
  hours: CORE.office.hours,
};

export const BUSINESS = {
  cuin: CORE.cuin,
  secpVerifyUrl: CORE.secpVerify,
  googleMapsUrl: CORE.office.map,
  googleReviewsUrl: CORE.office.map,
  googleKgUrl: 'https://www.google.com/search?kgmid=/g/11zfnqjfgx',
};

export const SOCIAL = CORE.social;

export const ANALYTICS = {
  gtmId: CORE.analytics.gtm,
  ga4Id: CORE.analytics.ga,
  adsenseId: CORE.analytics.adsense,
  clarityId: CORE.analytics.clarity,
};

/** Desktop header: Home, Services, Blogs, About, FAQ. Contact lives in the mobile drawer + footer. */
export const NAVIGATION = [
  { label: 'Study Visa', href: '/study-visa/' },
  { label: 'Services', href: '/services/' },
  { label: 'SK Live', href: '/tools/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'About', href: '/about/' },
];

export const FOOTER_LINKS = {
  explore: [
    { label: 'Services', href: '/services/' },
    { label: 'SK Live tools', href: '/tools/' },
    { label: 'Business Registration', href: '/business-registration/' },
    { label: 'How It Works', href: '/how-it-works/' },
    { label: 'About', href: '/about/' },
    { label: 'FAQ', href: '/faq/' },
    { label: 'Contact', href: '/contact/' },
  ],
  services: [
    { label: 'Study Visa', href: '/study-visa/' },
    { label: 'Visit Visa', href: '/visit-visa/' },
    { label: 'Business Visa', href: '/business-registration/' },
    { label: 'Document Attestation', href: '/document-services/' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Terms', href: '/terms/' },
    { label: 'Disclaimer', href: '/disclaimer/' },
    { label: 'Contact', href: '/contact/' },
  ],
};

export const SERVICE_HUBS = [
  {
    title: 'Study Visa',
    badge: 'Higher Education',
    image: '/assets/hubs/study-visa.svg',
    alt: 'Study visa admissions for Germany, UK, Canada, Italy, and Europe',
    description:
      'University shortlisting, SOP support, and visa file preparation for Germany, UK, Canada, Italy, Australia, and 15+ destinations.',
    tags: ['Germany', 'UK CAS', 'Canada SDS', 'Italy DSU'],
    href: '/study-visa/',
  },
  {
    title: 'Visit Visa',
    badge: 'Tourism & Family',
    image: '/assets/hubs/appointments.svg',
    alt: 'Visit and tourist visas for UK, USA, Schengen, and Dubai',
    description:
      'UK Standard Visitor, US B1/B2, Schengen, Dubai, and Malaysia files with ties-to-home and financial documentation.',
    tags: ['UK Visit', 'Schengen', 'Dubai', 'USA B1/B2'],
    href: '/visit-visa/',
  },
  {
    title: 'Business Visa',
    badge: 'Travel & Company docs',
    image: '/assets/hubs/company-registration.svg',
    alt: 'Business visa and company documentation guidance',
    description:
      'Business travel file preparation plus company documentation support for international entrepreneurs.',
    tags: ['Business travel', 'Company docs', 'Written scope'],
    href: '/business-registration/',
  },
  {
    title: 'Document Attestation',
    badge: 'MOFA · HEC · Apostille',
    image: '/assets/hubs/attestation-legal.svg',
    alt: 'Document attestation, MOFA, Apostille, Musadaqa, and QVP',
    description:
      'MOFA attestation, HEC degree verification, Apostille, Musadaqa, and QVP equivalence guidance.',
    tags: ['MOFA', 'Musadaqa', 'Apostille', 'IBCC / QVP'],
    href: '/document-services/',
  },
] as const;
