/** The v2 service template content, one entry per service (Dec 2026). See types.ts. */
import type { ServiceV2 } from './types';
import { CONTENT_A, type Draft } from './content-a';
import { CONTENT_B } from './content-b';
import { PHOTOS } from './photos';

/** States-fold heading line 1 and the EHR wall sentence, per service */
const FOLDS: Record<string, { states: string; ehr: string }> = {
  'credentialing': { states: 'Payer enrollment', ehr: 'with our own logins, so enrollments and claims stay in step' },
  'charge-entry': { states: 'Charges entered', ehr: 'with our own logins, so charges post where your team already looks' },
  'medical-coding': { states: 'Charts coded', ehr: 'with our own logins, so coders read the full note' },
  'medical-billing': { states: 'Claims billed', ehr: 'with our own logins, so claims go out from your systems' },
  'payment-posting': { states: 'Payments posted', ehr: 'with our own logins, so every remittance posts in your system' },
  'denial-management': { states: 'Denials worked', ehr: 'with our own logins, so appeals go out from your systems' },
  'ar-recovery': { states: 'A/R recovered', ehr: 'with our own logins, so every follow-up is on the claim' },
  'revenue-cycle-management': { states: 'Revenue cycles run', ehr: 'with our own logins and a full audit trail' },
  'medical-billing-audits': { states: 'Practices audited', ehr: 'with read access, so we audit the record as it stands' },
  'peer-to-peer-review': { states: 'Peer reviews won', ehr: 'with our own logins, so every case brief pulls the full record' },
};

/** Icons for the three proof stats, per service (keys of PROOF_ICONS in components/DenialFolds.tsx) */
const PROOF_ICONS: Record<string, string[]> = {
  'credentialing': ['timer', 'shield', 'network'], 'charge-entry': ['clock', 'found', 'clean'], 'medical-coding': ['badge', 'clock', 'down'],
  'medical-billing': ['clean', 'up', 'calendar'], 'payment-posting': ['clock', 'money', 'list'], 'denial-management': ['down', 'money', 'timer'],
  'ar-recovery': ['money', 'down', 'calendar'], 'revenue-cycle-management': ['percent', 'down', 'up'], 'medical-billing-audits': ['money', 'up', 'audit'],
  'peer-to-peer-review': ['badge', 'clock', 'timer'],
};

const build = (d: Draft): ServiceV2 => {
  const p = PHOTOS[d.slug];
  const { alts, ...hero } = d.hero;
  return { ...d, proof: { ...d.proof, icons: PROOF_ICONS[d.slug] }, hero: { ...hero, top: { ...p.top, alt: alts[0] }, bottom: { ...p.bottom, alt: alts[1] } } };
};

export const SERVICE_V2: Record<string, ServiceV2> = Object.fromEntries([...CONTENT_A, ...CONTENT_B].map((d) => [d.slug, build(d)]));
export const getServiceV2 = (slug: string): ServiceV2 | undefined => SERVICE_V2[slug];
export const serviceV2Folds = (slug: string) => FOLDS[slug] ?? { states: 'Practices served', ehr: 'with our own logins' };
