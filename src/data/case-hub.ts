/**
 * Case studies hub (Dec 20 2026, direction A “Pick your problem” from the hub research).
 * Cases are filed under the problem they solved. A case lists its problems in `CASE_PROBLEMS`; a case without an entry
 * falls back to the problems its services imply. A problem with no case is hidden. `?problem=<key>` opens the hub filtered.
 */
import { CASES, type Case } from './insights';

export type ProblemKey = 'denials' | 'aged-ar' | 'coding' | 'credentialing' | 'prior-auth' | 'billing' | 'full-rcm';

/** order = order of the tiles; icon = lucide name (rendered by views/CaseStudies.tsx) */
/** match: picks the tile’s result from the hero stats of its cases (main-problem cases first); no match, no result line */
export const PROBLEMS: { key: ProblemKey; label: string; line: string; icon: string; services: string[]; match: RegExp }[] = [
  { key: 'denials', label: 'Denials', line: 'Claims coming back denied, appeals missed.', icon: 'FileX2', services: ['denial-management', 'peer-to-peer-review'], match: /denial/i },
  { key: 'aged-ar', label: 'Aged A/R', line: 'Money stuck past 90 days with no one on it.', icon: 'Hourglass', services: ['ar-recovery'], match: /recovered|A\/R/i },
  { key: 'coding', label: 'Coding', line: 'Codes that don’t match the note, audit risk.', icon: 'FileCode2', services: ['medical-coding', 'medical-billing-audits', 'charge-entry'], match: /coding/i },
  { key: 'credentialing', label: 'Credentialing', line: 'Providers seeing patients before they’re enrolled.', icon: 'IdCard', services: ['credentialing'], match: /enrol|credential/i },
  { key: 'prior-auth', label: 'Prior authorization', line: 'Procedures done before the approval came back.', icon: 'ShieldCheck', services: [], match: /approval|net collection/i },
  { key: 'billing', label: 'Billing and posting', line: 'Claim formats, underpayments, slow posting.', icon: 'Banknote', services: ['medical-billing', 'payment-posting'], match: /collected|over 90|posting/i },
  { key: 'full-rcm', label: 'Full revenue cycle', line: 'One team running everything from charge to cash.', icon: 'RefreshCcw', services: ['revenue-cycle-management'], match: /net collection|collected/i },
];

/** the problems each case is filed under (first = main one) */
export const CASE_PROBLEMS: Record<string, ProblemKey[]> = {
  'multi-specialty-group-aged-ar': ['aged-ar', 'denials', 'full-rcm'],
  'cardiology-group-denials': ['denials'],
  'urgent-care-ar': ['aged-ar', 'billing'],
  'behavioral-health-coding': ['coding', 'credentialing'],
  'orthopedic-asc-auth': ['prior-auth', 'full-rcm'],
};

export const problemsOf = (c: Case): ProblemKey[] =>
  CASE_PROBLEMS[c.slug] ?? PROBLEMS.filter((p) => p.services.some((s) => c.services.includes(s))).map((p) => p.key);

/** the case shown large above the grid */
export const FEATURED = 'multi-specialty-group-aged-ar';

export const HUB = {
  hero: { kick: 'Case studies', lines: ['Real practices.', 'Real money back.'], bold: ['money', 'back.'], lead: 'Practices that handed their billing to AffinityCore Billers, and what changed in their own numbers: fewer denials, old claims paid, codes that match the note.' },
  problems: { title: 'Find a practice with your problem.', lead: 'Pick what’s costing you money. Every case shows where the practice started and where it landed.' },
  note: 'All figures on these case studies are illustrative and practice names are changed until our clients approve their stories.',
};

export const casesFor = (k: ProblemKey | 'all') => (k === 'all' ? CASES : CASES.filter((c) => problemsOf(c).includes(k)));

/** the result shown on a problem tile */
export const problemResult = (k: ProblemKey, stats: (c: Case) => [string, string][]): [string, string] | undefined => {
  const p = PROBLEMS.find((x) => x.key === k)!;
  const list = [...casesFor(k)].sort((a, b) => Number(problemsOf(b)[0] === k) - Number(problemsOf(a)[0] === k));
  for (const c of list) { const hit = stats(c).find(([, l]) => p.match.test(l)); if (hit) return hit; }
  return undefined;
};

/** practice brands (invented practices; marks drawn in components/PracticeLogo.tsx). `bg` + `fg` colour the case thumbnail. */
export const LOGOS: Record<string, { mark: 'lake' | 'heart' | 'star' | 'flower' | 'hills'; name: string; sub: string; bg: string; fg: string }> = {
  'multi-specialty-group-aged-ar': { mark: 'lake', name: 'Lakeshore', sub: 'Medical Group', bg: '#0e4a63', fg: '#ffffff' },
  'cardiology-group-denials': { mark: 'heart', name: 'Prairie Heart', sub: 'Associates', bg: '#f3e6cf', fg: '#8a2432' },
  'urgent-care-ar': { mark: 'star', name: 'Lone Star', sub: 'Urgent Care', bg: '#b4302a', fg: '#ffffff' },
  'behavioral-health-coding': { mark: 'flower', name: 'Bluebonnet', sub: 'Counseling', bg: '#2f3f9e', fg: '#ffffff' },
  'orthopedic-asc-auth': { mark: 'hills', name: 'Hill Country', sub: 'Orthopedics', bg: '#2f5d3a', fg: '#f4eedc' },
};
