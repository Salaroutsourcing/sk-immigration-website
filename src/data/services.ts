/**
 * Services catalog — Study, Visit, Business, Documents only.
 * Meanings stay aligned with HOME_SERVICES — no invented outcomes.
 */
import { HOME_SERVICES } from '../lib/home';

export type ServiceAccent = 'blue' | 'teal' | 'purple' | 'orange' | 'violet' | 'emerald' | 'indigo';

export const SERVICE_ACCENTS: Record<
  ServiceAccent,
  { hex: string; soft: string; border: string; glow: string }
> = {
  blue: {
    hex: '#0161ef',
    soft: 'rgba(1, 97, 239, 0.12)',
    border: 'rgba(1, 97, 239, 0.28)',
    glow: 'rgba(37, 99, 235, 0.22)',
  },
  teal: {
    hex: '#0d9488',
    soft: 'rgba(13, 148, 136, 0.12)',
    border: 'rgba(13, 148, 136, 0.28)',
    glow: 'rgba(16, 185, 129, 0.2)',
  },
  purple: {
    hex: '#7c3aed',
    soft: 'rgba(124, 58, 237, 0.12)',
    border: 'rgba(124, 58, 237, 0.28)',
    glow: 'rgba(139, 92, 246, 0.22)',
  },
  orange: {
    hex: '#ea580c',
    soft: 'rgba(234, 88, 12, 0.12)',
    border: 'rgba(234, 88, 12, 0.28)',
    glow: 'rgba(249, 115, 22, 0.2)',
  },
  violet: {
    hex: '#8b5cf6',
    soft: 'rgba(139, 92, 246, 0.12)',
    border: 'rgba(139, 92, 246, 0.28)',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
  emerald: {
    hex: '#10b981',
    soft: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.3)',
    glow: 'rgba(13, 148, 136, 0.22)',
  },
  indigo: {
    hex: '#6366f1',
    soft: 'rgba(99, 102, 241, 0.12)',
    border: 'rgba(99, 102, 241, 0.28)',
    glow: 'rgba(99, 102, 241, 0.22)',
  },
};

type HomeService = (typeof HOME_SERVICES)[number];

function byId(id: string): HomeService {
  const found = HOME_SERVICES.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown service id: ${id}`);
  return found;
}

export interface ServiceCardData {
  id: string;
  title: string;
  description: string;
  features: readonly string[];
  href: string;
  cta: string;
  accent: ServiceAccent;
  category: string;
  icon: 'graduation' | 'briefcase' | 'passport' | 'document' | 'calendar' | 'shield' | 'building' | 'plane';
  notice?: string;
}

const study = byId('study');
const visit = byId('visit');
const business = byId('business');
const docs = byId('attestation');

/** Primary product surface — four clear software-style pathways. */
export const SERVICE_CARDS: ServiceCardData[] = [
  {
    id: study.id,
    title: 'Study Visa',
    description: study.description,
    features: study.benefits,
    href: study.href,
    cta: 'Open Study Visa',
    accent: 'blue',
    category: 'Education',
    icon: 'graduation',
  },
  {
    id: visit.id,
    title: 'Visit Visa',
    description: visit.description,
    features: visit.benefits,
    href: visit.href,
    cta: 'Open Visit Visa',
    accent: 'purple',
    category: 'Travel',
    icon: 'passport',
  },
  {
    id: business.id,
    title: 'Business Visa',
    description: business.description,
    features: business.benefits,
    href: business.href,
    cta: 'Open Business Visa',
    accent: 'indigo',
    category: 'Business',
    icon: 'building',
  },
  {
    id: docs.id,
    title: 'Document Attestation',
    description: docs.description,
    features: docs.benefits,
    href: docs.href,
    cta: 'Open Attestation',
    accent: 'orange',
    category: 'Documents',
    icon: 'document',
  },
];

export interface OrbitNode {
  id: string;
  title: string;
  sub: string;
  em: string;
  href: string;
  accent: ServiceAccent;
  icon: ServiceCardData['icon'] | 'home';
  position: 'study' | 'work' | 'settle' | 'visit';
}

export const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'study',
    title: 'Study',
    sub: 'Visa & admissions',
    em: 'University pathways with clear file steps.',
    href: '/study-visa/',
    accent: 'blue',
    icon: 'graduation',
    position: 'study',
  },
  {
    id: 'business',
    title: 'Business',
    sub: 'Visa guidance',
    em: 'Business travel and company documentation.',
    href: '/business-registration/',
    accent: 'indigo',
    icon: 'building',
    position: 'work',
  },
  {
    id: 'docs',
    title: 'Documents',
    sub: 'Attestation',
    em: 'MOFA, apostille and embassy sequences.',
    href: '/document-services/',
    accent: 'orange',
    icon: 'document',
    position: 'settle',
  },
  {
    id: 'visit',
    title: 'Visit',
    sub: 'Visa & travel',
    em: 'Tourist and family visit file prep.',
    href: '/visit-visa/',
    accent: 'purple',
    icon: 'passport',
    position: 'visit',
  },
];

export const TRUST_PILLARS = [
  {
    title: 'Clear scope',
    text: 'Every engagement starts with written fees and a defined checklist.',
    icon: 'lock' as const,
  },
  {
    title: 'Expert guidance',
    text: 'Pathway advice tailored to your destination and documents.',
    icon: 'guidance' as const,
  },
  {
    title: 'Fast & organised',
    text: 'Remote support with structured steps — more software, less brochure.',
    icon: 'bolt' as const,
  },
  {
    title: 'Global desks',
    text: 'Study, visit, business and attestation — online by default.',
    icon: 'globe' as const,
  },
];
