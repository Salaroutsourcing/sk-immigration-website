/**
 * Pathway eligibility wizards — Study, Visit, Business, Documents.
 * Guidance only; authorities decide outcomes.
 */

export type PathwayId = 'study' | 'visit' | 'business' | 'attestation';

export interface PathwayMeta {
  id: PathwayId;
  title: string;
  short: string;
  eyebrow: string;
  lead: string;
  accent: string;
  hubHref: string;
  checklistHint: string;
}

export const PATHWAY_META: Record<PathwayId, PathwayMeta> = {
  study: {
    id: 'study',
    title: 'Study Visa',
    short: 'Study',
    eyebrow: 'Study eligibility check',
    lead: 'Answer a few questions. See how ready your file looks — then get a clear next step.',
    accent: '#0161ef',
    hubHref: '/study-visa/',
    checklistHint: 'study',
  },
  visit: {
    id: 'visit',
    title: 'Visit Visa',
    short: 'Visit',
    eyebrow: 'Visit eligibility check',
    lead: 'Tourist or family visit — check ties, funds and purpose before you build the file.',
    accent: '#7c3aed',
    hubHref: '/visit-visa/',
    checklistHint: 'visit',
  },
  business: {
    id: 'business',
    title: 'Business Visa',
    short: 'Business',
    eyebrow: 'Business eligibility check',
    lead: 'Meetings, trade or company travel — see what your invitation and papers need next.',
    accent: '#6366f1',
    hubHref: '/business-registration/',
    checklistHint: 'business',
  },
  attestation: {
    id: 'attestation',
    title: 'Document Attestation',
    short: 'Documents',
    eyebrow: 'Attestation readiness check',
    lead: 'Map your document type, destination and current stage — then follow the sequence.',
    accent: '#ea580c',
    hubHref: '/document-services/',
    checklistHint: 'docs',
  },
};

export const PATHWAY_ORDER: PathwayId[] = ['study', 'visit', 'business', 'attestation'];

export function isPathwayId(value: string | null | undefined): value is PathwayId {
  return value === 'study' || value === 'visit' || value === 'business' || value === 'attestation';
}

/** Canonical start URL for a pathway wizard. */
export function startHref(path?: PathwayId): string {
  return path ? `/start/${path}/` : '/start/';
}
