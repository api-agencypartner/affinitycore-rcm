/** Proof folds (results band + "what changes" list). Piloted on a few specialty pages before rolling out. */
import { BarChart3, FileCheck2, Handshake, HeartHandshake, PhoneCall, RefreshCw, Scale, ShieldCheck, Smile, TrendingUp, Wallet, type LucideIcon } from 'lucide-react';

/** Specialty slugs that show the proof folds. Empty while the pilot lives at /specialties/cardiology-2/; add slugs here to roll out. */
/** States fold heading in three lines. Long names (over ~18 characters) take line 1 alone. */
export const statesHeading = (label: string): string[] =>
  label.length > 18
    ? [label, 'billing in all 50 states,', 'under every Medicare contractor.']
    : [`${label} billing`, 'in all 50 states, under', 'every Medicare contractor.'];

/** Results band reuses the homepage metrics (ABOUT_STATS in sections/About.tsx). */

/** "What changes" fold. Headline figure from the client's own copy [Confirm with Affinity Core]. */
export const GAINS = {
  pct: 30,
  lines: [
    [FileCheck2, 'Coding', 'Maximizing your reimbursements through accurate claim coding'],
    [ShieldCheck, 'Claim scrubbing', 'Catching errors before submission to prevent costly denials'],
    [RefreshCw, 'Revenue cycle', 'Streamlining your entire revenue cycle for consistent cash flow'],
    [Wallet, 'Overhead', 'Removing the need for in-house billing staff and what they cost'],
    [PhoneCall, 'A/R follow-up', 'Chasing every payment you’re owed with persistent follow-up'],
    [BarChart3, 'Reporting', 'Clear financial reports, so you always know where you stand'],
    [Scale, 'Compliance', 'Keeping up with medical billing rules as payers and CMS change them'],
    [HeartHandshake, 'Your staff', 'Freeing your staff to focus on patient care'],
    [Handshake, 'Payers', 'Working with insurance companies so you’re paid what you’re owed'],
    [TrendingUp, 'Growth', 'A financial foundation that supports your practice’s growth'],
    [Smile, 'Peace of mind', 'Handling the billing headaches so you can practice medicine'],
  ] as [LucideIcon, string, string][],
};

/** Shorter notes for the specialty results band, so each fits on one line (the homepage keeps the longer ones). */
export const BAND_NOTES: Record<string, string> = {
  'Net collection rate': 'Of what you’re owed, collected',
  'Clean claim rate': 'Accepted on first submission',
  'First-pass resolution': 'Paid without rework or appeal',
  'Average days in A/R': 'From visit to payment',
};
