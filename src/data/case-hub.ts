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
  hero: { lines: ['Results, measured', 'in practices’ own', 'numbers.'] },
  problems: { kick: 'Start with your problem', title: 'What’s costing you money?', lead: 'Pick the problem that sounds like your practice. You’ll see the cases where we fixed it, and what changed.' },
  note: 'All figures on these case studies are illustrative and practice names are changed until our clients approve their stories.',
  faqs: [
    ['Are these results typical?', 'They show what changed for each practice on the same four numbers we report every month. Your results depend on your specialty, payers and where your revenue is leaking, which is what the free assessment finds.'],
    ['How do you measure the before and after?', 'We take a baseline from your own reports before we start, then compare the same reports at day 90 and beyond. Each case explains its method at the end of its results.'],
    ['Can I talk to a practice you work with?', 'Yes. Once we know your specialty and size, we can set up a call with a practice owner or manager whose situation is close to yours.'],
    ['Do you work with practices like mine?', 'We bill for small practices, private groups and large multi-site groups across specialties in all 50 states. Start with a free assessment and we’ll tell you honestly if we’re a fit.'],
  ] as string[][],
};

export const casesFor = (k: ProblemKey | 'all') => (k === 'all' ? CASES : CASES.filter((c) => problemsOf(c).includes(k)));

/** the result shown on a problem tile */
export const problemResult = (k: ProblemKey, stats: (c: Case) => [string, string][]): [string, string] | undefined => {
  const p = PROBLEMS.find((x) => x.key === k)!;
  const list = [...casesFor(k)].sort((a, b) => Number(problemsOf(b)[0] === k) - Number(problemsOf(a)[0] === k));
  for (const c of list) { const hit = stats(c).find(([, l]) => p.match.test(l)); if (hit) return hit; }
  return undefined;
};
