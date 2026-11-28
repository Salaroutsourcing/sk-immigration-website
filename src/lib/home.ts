/**
 * Homepage and related conversion copy for SK Immigration.
 * Keep claims conservative: we prepare and guide; authorities decide.
 */
import { BUSINESS, CONTACT, SOCIAL } from './config';

export const ASSESSMENT_HREF = '/start/';
export const FINDER_HREF = '/fasttrack/';
export const TOOLS_HREF = '/tools/';
export const WHATSAPP_HREF = CONTACT.whatsappLink;
export const SERVICES_HREF = '/services/';
export const BUSINESS_HREF = '/business-registration/';
export const HOW_IT_WORKS_HREF = '/how-it-works/';
export const START_HREF = '/start/';

export const TRUST_ITEMS = [
  {
    title: '100% Online',
    text: 'Remote support from wherever you are.',
    icon: 'globe',
  },
  {
    title: 'Clear Service Scope',
    text: 'Know what is included before payment.',
    icon: 'document',
  },
  {
    title: 'Transparent Fees',
    text: 'Understand our service fees and external costs.',
    icon: 'fees',
  },
  {
    title: 'No False Guarantees',
    text: 'Authorities make the final decisions.',
    icon: 'shield',
  },
  {
    title: 'Human Support',
    text: 'Real guidance for important decisions.',
    icon: 'people',
  },
] as const;

/** Compact home gateways — Study, Visit, Business, Documents. */
export const HOME_GATEWAYS = [
  {
    title: 'Study Visa',
    description: 'University shortlisting, SOP guidance, and study-visa file preparation.',
    href: '/start/study/',
    cta: 'Check study eligibility',
    icon: 'graduation' as const,
    accent: 'blue' as const,
  },
  {
    title: 'Visit Visa',
    description: 'Structured preparation for tourist and family visit applications.',
    href: '/start/visit/',
    cta: 'Check visit eligibility',
    icon: 'plane' as const,
    accent: 'purple' as const,
  },
  {
    title: 'Business Visa',
    description: 'Business travel files and company documentation guidance.',
    href: '/start/business/',
    cta: 'Check business eligibility',
    icon: 'building' as const,
    accent: 'indigo' as const,
  },
  {
    title: 'Document Attestation',
    description: 'MOFA, apostille and embassy legalization pathways — sequenced clearly.',
    href: '/start/attestation/',
    cta: 'Check attestation readiness',
    icon: 'document' as const,
    accent: 'orange' as const,
  },
] as const;

export const TRUST_FACTS = [
  {
    kicker: 'SECP registered',
    title: `CUIN ${BUSINESS.cuin}`,
    text: 'Verify the company on SECP LEAP',
    href: BUSINESS.secpVerifyUrl,
    external: true,
    tone: 'green' as const,
  },
  {
    kicker: 'Since 2020',
    title: 'Rawalpindi office',
    text: 'Satellite Town · Monday–Saturday',
    href: BUSINESS.googleMapsUrl,
    external: true,
    tone: 'gold' as const,
  },
  {
    kicker: 'Find us publicly',
    title: 'Google & Facebook',
    text: 'Real listings — we do not invent review scores',
    href: SOCIAL.facebook,
    maps: BUSINESS.googleMapsUrl,
    external: true,
    tone: 'blue' as const,
  },
] as const;

export const WHY_PILLARS = [
  {
    title: 'Written fees',
    text: 'Every service fee is confirmed in writing before you pay. No surprise add-ons.',
    icon: 'document' as const,
  },
  {
    title: 'Official checklists',
    text: 'Document lists follow embassy, VFS, and government pages — not rumours.',
    icon: 'check' as const,
  },
  {
    title: 'Remote by default',
    text: 'WhatsApp, email, and video from wherever you are. The Rawalpindi office is here if you need it.',
    icon: 'globe' as const,
  },
  {
    title: 'No visa promises',
    text: 'We prepare files and give honest guidance. Authorities make the decision.',
    icon: 'shield' as const,
  },
] as const;

export const PATHWAYS = [
  {
    title: 'Study Visa',
    description: 'University admissions, study pathway guidance and visa file preparation.',
    cta: 'Check study eligibility',
    href: '/start/study/',
    image: '/assets/hubs/study-visa.svg',
  },
  {
    title: 'Visit Visa',
    description: 'Tourist and family visit preparation for legitimate temporary travel.',
    cta: 'Check visit eligibility',
    href: '/start/visit/',
    image: '/assets/hubs/appointments.svg',
  },
  {
    title: 'Business Visa',
    description: 'Business travel files and company documentation guidance.',
    cta: 'Check business eligibility',
    href: '/start/business/',
    image: '/assets/hubs/company-registration.svg',
  },
  {
    title: 'Document Attestation',
    description: 'MOFA, apostille and embassy legalization pathways.',
    cta: 'Check attestation readiness',
    href: '/start/attestation/',
    image: '/assets/hubs/attestation-legal.svg',
  },
] as const;

export const TRUST_BENEFITS = [
  'Understand which pathway fits your situation',
  'Know which documents are required',
  'Understand the process before you commit',
  'Receive a clear service scope',
  'Understand what we can help with',
  'Understand what remains outside our control',
] as const;

export const HOME_SERVICES = [
  {
    id: 'study',
    title: 'Study Visa & University Admissions',
    description:
      'Guidance for students preparing for international university applications and study visa processes.',
    benefits: [
      'University/program shortlisting',
      'Application documentation',
      'SOP and motivation guidance',
      'Financial-document preparation guidance',
      'Visa file organization',
      'Interview preparation',
    ],
    cta: 'Check study eligibility',
    href: '/start/study/',
    image: '/assets/services/student-visa.svg',
    featured: false,
  },
  {
    id: 'visit',
    title: 'Visit Visa',
    description: 'Structured preparation for tourist and family visit applications.',
    destinations: ['UK', 'Schengen', 'USA', 'Dubai/UAE', 'Other supported destinations'],
    benefits: [
      'Document checklist',
      'Financial evidence organization',
      'Travel-purpose documentation',
      'Itinerary guidance',
      'Application preparation',
      'Interview preparation where applicable',
    ],
    cta: 'Check visit eligibility',
    href: '/start/visit/',
    image: '/assets/services/visit-visa.svg',
    featured: false,
  },
  {
    id: 'business',
    title: 'Business Visa',
    headline: 'Business travel and company documentation — organised clearly.',
    description:
      'Business travel file preparation and company documentation guidance for international entrepreneurs.',
    extra:
      'We help package invitation letters, agendas, company papers and registration steps so your business pathway stays organised.',
    markets: ['United States', 'United Kingdom', 'Canada', 'Australia', 'Selected European jurisdictions', 'Gulf'],
    benefits: [
      'Business-purpose cover letters',
      'Invitation / agenda documentation',
      'Company document packaging',
      'Registration pathway guidance',
      'Financial evidence organization',
      'Clear written scope before payment',
    ],
    disclaimers: [
      'Company registration does not automatically provide immigration status, residency or a visa.',
      'Each jurisdiction has its own rules. We explain the process and support documentation; authorities decide.',
    ],
    cta: 'Check business eligibility',
    href: '/start/business/',
    image: '/assets/hubs/company-registration.svg',
    featured: true,
  },
  {
    id: 'attestation',
    title: 'Document Attestation',
    description:
      'Remote guidance for documents that need verification, attestation or legalization.',
    benefits: [
      'Document review',
      'Attestation pathway map',
      'Legalization sequence',
      'Apostille guidance where applicable',
      'Embassy-related document prep',
    ],
    cta: 'Check attestation readiness',
    href: '/start/attestation/',
    image: '/assets/services/document-attestation.svg',
    featured: false,
  },
] as const;

export const PROCESS_STEPS = [
  {
    n: '01',
    title: 'Tell us your goal',
    text: 'Run a free eligibility check — or contact us online.',
  },
  {
    n: '02',
    title: 'We assess your situation',
    text: 'We review your profile, documents and intended pathway.',
  },
  {
    n: '03',
    title: 'Receive your roadmap',
    text: 'You receive a clear explanation of requirements, scope and next steps.',
  },
  {
    n: '04',
    title: 'We prepare & support',
    text: 'We assist with the agreed documentation, applications, registrations or preparation.',
  },
  {
    n: '05',
    title: 'Stay informed',
    text: 'You receive clear communication throughout the agreed service scope.',
  },
] as const;

export const NEVER_PROMISE = [
  'Guaranteed visa approval',
  'Guaranteed immigration outcomes',
  'Guaranteed university admission',
  'Guaranteed employment',
  'Guaranteed business success',
  'Fake documents',
  'Misleading information',
  'Hidden charges',
] as const;

export const WE_PROMISE = [
  'Honest guidance',
  'Clear service scope',
  'Transparent communication',
  'Proper documentation support',
  'Realistic expectations',
  'Respect for your information',
  'Remote accessibility',
  'Human support when it matters',
] as const;

export const AUDIENCES = [
  { title: 'Students', text: 'Education and international study pathways.' },
  { title: 'Professionals', text: 'Training, career and international opportunity pathways.' },
  { title: 'Travelers', text: 'Legitimate temporary travel applications.' },
  { title: 'Entrepreneurs', text: 'International company formation and expansion.' },
  { title: 'Businesses', text: 'Cross-border documentation and support.' },
] as const;

export const REGIONS = ['Gulf', 'South Asia', 'Africa', 'Europe', 'Worldwide'] as const;

export const HOME_FAQS = [
  {
    q: 'Who is SK Immigration Services?',
    a: 'SK Immigration Services (SMC-Private) Limited, CUIN 0304985, is a digital immigration desk. Files are prepared online with a written scope. We have a head office in Rawalpindi, Pakistan, and appointment offices in Saudi Arabia, Dubai (UAE), Nepal and Bangladesh. Embassies decide outcomes — we do not sell visa guarantees.',
  },
  {
    q: 'Do you help with a Germany study visa from Pakistan?',
    a: 'Yes. We prepare Germany degree and Ausbildung files: APS sequencing, blocked-account guidance, documents, and appointment prep. German missions decide the visa. Start with the Germany study visa guide, then an assessment.',
  },
  {
    q: 'Can I study abroad from Pakistan without IELTS?',
    a: 'Sometimes. Several European pathways accept MOI letters, other English tests, or German language instead of IELTS. It depends on the university and visa category — not on a consultant promise. See our without-IELTS guide and we will map realistic options for your marks and budget.',
  },
  {
    q: 'Are you a study visa consultant in Rawalpindi?',
    a: 'Yes. The head office is Office No. 10, Alfazal Plaza 64C, Satellite Town, Rawalpindi. Most clients still work with us online. Walk-in is optional.',
  },
  {
    q: 'Do you serve clients in Dubai, Saudi Arabia, Nepal and Bangladesh?',
    a: 'Yes. The service is digital-first in every country: WhatsApp, written fees, embassy-sourced checklists. We also meet by appointment in Dubai, Saudi Arabia, Kathmandu and Dhaka. We do not sell jobs in Saudi Arabia or the UAE.',
  },
  {
    q: 'Do you guarantee visa approval or immigration outcomes?',
    a: 'No. We help you understand options, prepare documentation and navigate the process clearly. Government, embassy, university and regulatory authorities make the final decisions. We will never tell you something is guaranteed when it is not.',
  },
  {
    q: 'Do you arrange jobs in Saudi Arabia?',
    a: 'No. We do not offer, arrange or sell jobs in Saudi Arabia. We only assist with Saudi visa processing when a sponsor in Saudi Arabia has already initiated the process.',
  },
  {
    q: 'Does company registration give me a visa or residency?',
    a: 'No. Company registration does not automatically provide immigration status, residency, a visa, a work permit or the right to operate in a particular country. Each jurisdiction has its own legal, tax and regulatory requirements.',
  },
  {
    q: 'Will I know the fees and scope before I pay?',
    a: 'Yes. You receive a written service scope and clear pricing before payment. Government, embassy, university and visa-centre charges are separate from the SK Immigration service fee.',
  },
  {
    q: 'How does a fully online service work?',
    a: 'You start with a short assessment or a WhatsApp conversation. We review your situation, explain the likely pathway and scope, then support documentation and preparation remotely. You stay informed at every step of the agreed service.',
  },
  {
    q: 'Can you guarantee a visa appointment?',
    a: 'No. Appointment availability is controlled by visa centres and authorities. We can guide the process and help you prepare, but we cannot guarantee a slot.',
  },
] as const;

export const WE_HANDLE = [
  'Profile review',
  'Documentation guidance',
  'File preparation',
  'Application guidance',
  'File organization',
  'Interview preparation',
  'Process communication',
  'Company registration documentation support',
] as const;

export const AUTHORITIES_DECIDE = [
  'Visa approval',
  'Immigration status',
  'University admission',
  'Government decisions',
  'Regulatory approvals',
  'Appointment availability',
  'Registration approvals',
] as const;

export const HOW_WE_WORK = [
  { title: 'Written scope', text: 'You know what is included before you pay.' },
  { title: 'Transparent pricing', text: 'Service fees are separated from government and third-party costs.' },
  { title: 'Clear communication', text: 'You stay informed throughout the agreed service.' },
  { title: 'Official-source guidance', text: 'We explain requirements using public, official information.' },
  { title: 'No guarantees', text: 'We prepare and guide. Authorities decide.' },
] as const;

export const BEFORE_YOU_PAY = [
  { q: 'What service are you buying?', a: 'A clearly defined documentation and guidance service, confirmed in writing before you pay.' },
  { q: 'What is included?', a: 'Specific deliverables for your case — such as file review, document guidance and application support.' },
  { q: 'What does it cost?', a: 'The SK Immigration service fee for the agreed work.' },
  { q: 'What other fees may apply?', a: 'Government, embassy, university, visa-centre and other third-party charges, paid to those providers.' },
  { q: 'What can we control?', a: 'Preparation, documentation quality and clear communication.' },
  { q: 'What can we not control?', a: 'Visa, immigration, university, appointment and regulatory decisions.' },
  { q: 'What happens next?', a: 'Assessment, written scope, then the agreed work. Authorities decide the outcome.' },
] as const;
