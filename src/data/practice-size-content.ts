/**
 * Long-form, search-led content for the practice-size pages (Dec 2026). All three sizes share the layout; each
 * has its own copy and diagrams. Rendered by components/PracticeSizeContent.tsx between the
 * shared folds (services, specialties, EHR, security). Every heading is a real H2/H3 in the server HTML.
 * Third-party figures carry their source; anything unconfirmed stays out.
 */
import type { SizeSlug } from './practice-size';

export type ArtItem = { icon?: string; h: string; p: string[] };
export type ArtTable = { caption: string; head: [string, string, string]; rows: [string, string, string][] };
export type ArtFigure =
  | { kind: 'leak'; title: string; total: number; denied: number; lost: number; labels: [string, string, string]; caption: string }
  | { kind: 'lanes'; title: string; phases: string[]; rows: { who: string; us?: boolean; cells: string[][] }[]; caption: string }
  | { kind: 'gantt'; title: string; weeks: number; bars: { label: string; from: number; to: number; soft?: boolean }[]; marks: { at: number; label: string }[]; caption: string }
  | { kind: 'score'; title: string; cols: string[]; rows: { label: string; dir: 'down' | 'up'; note: string; pts: number[] }[]; caption: string }
  /** Paid vs contracted rate, claim by claim; underpaid lines flagged and totalled (private practices) */
  | { kind: 'gap'; title: string; rows: { code: string; label: string; contract: number; paid: number }[]; caption: string }
  /** Monthly owner report: each measure fills toward its target (private practices) */
  | { kind: 'kpis'; title: string; month: string; rows: { label: string; value: number; unit: string; target: number; max: number; better: 'up' | 'down' }[]; caption: string }
  /** Days in A/R by location against the group average; the aging site is flagged (large practices) */
  | { kind: 'sites'; title: string; target: number; rows: { site: string; ar: number }[]; caption: string }
  /** Weekly claim volume against in-house capacity; our billers fill the gap (large practices) */
  | { kind: 'capacity'; title: string; team: number; rows: { label: string; volume: number }[]; caption: string };
export type ArtSection = {
  /** A diagram shown after the intro */
  figure?: ArtFigure;
  id: string;
  eyebrow: string;
  lines: string[];
  intro: string[];
  /** stack: H3 + paragraphs one after another; grid: two columns with separators; steps: icon timeline */
  layout?: 'stack' | 'grid' | 'steps';
  items?: ArtItem[];
  table?: ArtTable;
  after?: ArtItem[];
  cta?: { title: string; body: string; button: string };
};
/** One run of sections that share a sticky side panel */
/** Side panel: a photo from the earlier page design with a caption and a button (cut: a cut-out on a tinted panel) */
export type ArtAside = { img: string; alt: string; caption: string; button: string; cut?: boolean; /** show the group's first diagram here instead of a photo */ figure?: boolean };
export type ArtGroup = { aside: ArtAside; sections: ArtSection[] };
export type SizeArticle = {
  review: { title: string; body: string; points: string[]; button: string };
  photo: { img: string; alt: string; caption: string };
  groups: { problems: ArtGroup; process: ArtGroup; cost: ArtGroup; guide: ArtGroup };
};

export const ARTICLE: Partial<Record<SizeSlug, SizeArticle>> = {
  small: {
    review: {
      title: 'Free claims review',
      body: 'Send us 30 days of claims. Within a week you get a line-by-line list of what was missed, denied or underpaid.',
      points: ['No contract, no cost', 'Your data stays in your EHR', 'A written quote if you want one'],
      button: 'Get my free review',
    },
    photo: { img: 'small-reception', alt: 'Front desk of a small medical practice with a receptionist on the phone', caption: 'Your front desk checks patients in. We take the claims from there.' },
    groups: {
      /* ------------------------------------------------------------ */
      problems: {
        aside: { img: 'small-reception', alt: 'Receptionist taking a call at the front desk of a small clinic', caption: 'One person on phones, check-in and billing. That’s where claims start to wait.', button: 'Get my free review', figure: true },
        sections: [
          {
            id: 'challenges',
            eyebrow: '/ The challenge',
            lines: ['Why medical billing is harder', 'for a small practice.'],
            intro: [
              'A practice with one to five providers bills under the same payer rules as a hospital-owned group of fifty. The codes are the same, the filing limits are the same and the denial reasons are the same. What’s different is the number of people who can keep up with them.',
              'In most small practices, billing belongs to one person who also answers phones, checks patients in and chases prior authorizations. When that works, it works. When that person is busy, out sick or leaves, claims stop moving and revenue quietly leaks. These are the four problems we see most often.',
            ],
            figure: {
              kind: 'leak',
              title: 'Where 100 claims go when nobody has time for denials',
              total: 100, denied: 10, lost: 7,
              labels: ['paid the first time', 'denied', 'never resubmitted'],
              caption: 'Illustration at a 10% denial rate, which 40% of providers meet or exceed (Experian Health, State of Claims 2026). About two in three denied claims are never resubmitted (Change Healthcare, Denials Index 2020).',
            },
            layout: 'stack',
            items: [
              { icon: 'UserRound', h: 'One person holds the whole revenue cycle', p: ['When a single biller knows the payer portals, the passwords and which claims are still open, the practice depends on them every day. A week of vacation is a week of claims that don’t go out. A resignation can mean months of rebuilding, and the backlog ages while you hire.', 'Small practices rarely have a second person trained to step in, so the risk never goes away. It just waits for the next absence.'] },
              { icon: 'FileX2', h: 'Every denial costs more than it looks', p: ['Experian Health’s State of Claims 2026 survey found that 40% of providers have 10% or more of their claims denied. For a small practice, one denied visit can be the difference between a good week and a short one, but appealing it takes time nobody has.', 'Denials that aren’t worked are simply lost. Change Healthcare’s Denials Index found that 65% of denied claims are never resubmitted. Each one is revenue for care you already gave.'] },
              { icon: 'ScrollText', h: 'Payer rules change faster than one person can track', p: ['CMS updates its NCCI coding edits every quarter. Commercial payers change their own policies on their own schedule. The CMS prior authorization rule, which took effect in January 2026, set new decision timelines for Medicare Advantage, Medicaid and marketplace plans. The No Surprises Act requires good faith estimates for uninsured and self-pay patients.', 'Keeping up is a full-time job on its own. In a small office, it usually happens after a claim comes back denied, not before it goes out.'] },
              { icon: 'Wallet', h: 'Patient balances are a bigger share of revenue', p: ['As more patients carry high-deductible plans, more of each visit is owed by the patient rather than the payer. Small practices often send statements late, or not at all, and older balances end up written off.', 'Clear statements, a simple way to pay online and a steady reminder schedule collect far more, and keep patients coming back.'] },
            ],
          },
          {
            id: 'benefits',
            eyebrow: '/ Why outsource',
            lines: ['Benefits of outsourcing medical', 'billing for a small practice.'],
            intro: [
              'Outsourcing gives a small practice the depth of a full billing department without hiring one. You keep your EHR, your front desk and your relationship with patients. We take everything that happens after the note is signed: coding, claims, payments, denials and follow-up.',
            ],
            layout: 'grid',
            items: [
              { icon: 'Send', h: 'Claims out the next business day', p: ['Every visit is coded, scrubbed against payer rules and submitted within 24 hours of a closed note. Faster claims mean faster payment and fewer missed filing limits.'] },
              { icon: 'RotateCcw', h: 'Denials worked to paid', p: ['Every denial is reviewed within 48 hours, appealed or corrected, and tracked until it pays. We fix the cause upstream so the same denial doesn’t return next month.'] },
              { icon: 'PiggyBank', h: 'Lower cost than a full-time biller', p: ['The median medical records specialist earns $51,140 a year before benefits (U.S. Bureau of Labor Statistics, May 2025). We charge a share of what we collect instead, with no setup fee.'] },
              { icon: 'Users', h: 'Coverage when someone is out', p: ['A billing lead knows your practice and two more billers know your account. Vacations, sick days and turnover don’t stop your cash flow.'] },
              { icon: 'BarChart3', h: 'Numbers you can read in five minutes', p: ['One report each month with days in A/R, denial rate, clean-claim rate and net collections, each against a target you agreed with us.'] },
              { icon: 'HeartPulse', h: 'More time for patients', p: ['Your staff stop chasing payers and go back to the work that needs them at the front desk. Fewer late nights spent on billing.'] },
            ],
            cta: { title: 'Find out what billing in-house really costs you.', body: 'Tell us your monthly collections and denial rate. We’ll show what an outside team would recover and what it would cost, in writing.', button: 'Get my free estimate' },
          },
        ],
      },
      /* ------------------------------------------------------------ */
      process: {
        aside: { img: 'claim-form', alt: 'Health insurance claim form being filled in beside a stethoscope', caption: 'Every claim checked step by step, from eligibility to payment.', button: 'Talk to a billing lead', figure: true },
        sections: [
          {
            id: 'process',
            eyebrow: '/ How it works',
            lines: ['Our medical billing process', 'for small practices.'],
            intro: [
              'Most denials start before a claim is ever sent: a missed eligibility check, an authorization that wasn’t on file, a code that doesn’t match the note. Our process checks each of those points in order, so claims are right the first time and the ones that come back are worked quickly.',
            ],
            figure: {
              kind: 'lanes',
              title: 'Who does what, from booking to payment',
              phases: ['Before the visit', 'At the visit', 'After the visit', 'After the payer responds'],
              rows: [
                { who: 'Your practice', cells: [['Book the patient', 'Collect insurance details'], ['Check in, collect copay', 'Document and sign the note'], [], []] },
                { who: 'AffinityCore Billers', us: true, cells: [['Verify eligibility', 'Request prior auth'], [], ['Code the visit', 'Scrub and submit in 24h'], ['Post payments', 'Work denials in 48h', 'Follow up unpaid claims']] },
              ],
              caption: 'Your team keeps the work that needs the patient in the room. Everything after the signed note is ours.',
            },
            layout: 'steps',
            items: [
              { icon: 'ShieldCheck', h: 'Eligibility and benefits verification', p: ['Before the visit, we confirm active coverage, copays, deductibles and whether the provider is in network. Inactive or out-of-network plans are flagged to your front desk while the patient can still be told.'] },
              { icon: 'ClipboardCheck', h: 'Prior authorization', p: ['For services that need it, we request and track authorizations and attach them to the claim, so the visit isn’t denied for a missing approval after the fact.'] },
              { icon: 'FileCode2', h: 'Coding and charge entry', p: ['Certified coders assign ICD-10-CM, CPT and HCPCS codes with the right modifiers, checked against the documentation, NCCI edits and Medicare coverage rules (LCDs and NCDs).'] },
              { icon: 'Send', h: 'Claim scrubbing and submission', p: ['Each claim is scrubbed for payer-specific errors and sent electronically through your clearinghouse within 24 hours. Rejections are corrected and resent the same day.'] },
              { icon: 'Receipt', h: 'Payment posting', p: ['Electronic remittances are posted line by line and checked against your contracted rates. Underpayments are flagged and appealed, and secondary claims go out as soon as the primary pays.'] },
              { icon: 'RotateCcw', h: 'Denial management and appeals', p: ['Every denial is sorted by cause, corrected or appealed with the right documentation, and tracked until it’s paid or closed. Patterns go back to your team with a fix, not just a report.'] },
              { icon: 'PhoneCall', h: 'A/R follow-up and patient statements', p: ['We call payers on unpaid claims before they age, oldest and largest first, and send clear patient statements with online payment and payment plans you approve.'] },
            ],
          },
        ],
      },
      /* ------------------------------------------------------------ */
      cost: {
        aside: { img: 'phone-small', alt: 'Monthly billing report for a small clinic on a phone', caption: 'One report every month: days in A/R, denial rate and collections, each against its target.', button: 'Get my quote', figure: true },
        sections: [
          {
            id: 'switch',
            eyebrow: '/ Switching',
            lines: ['Switching billing companies', 'takes about 30 days.'],
            intro: [
              'You don’t stop seeing patients and you don’t change your EHR. We work inside the systems you already use, with our own named logins, and take over in stages so payments keep coming in while we settle in.',
            ],
            figure: {
              kind: 'gantt',
              title: 'The first 90 days, week by week',
              weeks: 13,
              bars: [
                { label: 'Claims review', from: 1, to: 1 },
                { label: 'Access and setup', from: 2, to: 2 },
                { label: 'We send every new claim', from: 3, to: 13 },
                { label: 'Old A/R worked down', from: 4, to: 13, soft: true },
              ],
              marks: [{ at: 4, label: 'Report 1' }, { at: 8, label: 'Report 2' }, { at: 13, label: 'Day 90 review' }],
              caption: 'New claims and old A/R run side by side from week 4, so cash keeps coming in while the backlog is cleared.',
            },
            layout: 'stack',
            items: [
              { icon: 'FileSearch', h: 'Week 1: we review last month', p: ['We look at 30 days of claims, your payer mix and your open A/R, then agree the targets we’ll report against: days in A/R, denial rate and net collection rate.'] },
              { icon: 'KeyRound', h: 'Week 2: access and setup', p: ['We sign a business associate agreement, get logins to your EHR and clearinghouse, and set up the payer rules for your specialty.'] },
              { icon: 'Send', h: 'Week 3: we take over new claims', p: ['From this week every new visit is coded, scrubbed and sent by us. Your staff stop billing and go back to patients.'] },
              { icon: 'BarChart3', h: 'Week 4 onward: old A/R and the first report', p: ['We work the backlog oldest and largest first, including claims your previous biller left behind while they’re still within filing limits, and send your first monthly report.'] },
              { icon: 'CircleCheckBig', h: 'Day 90: steady state', p: ['Backlog cleared, denials under target and three monthly reports to compare against where you started. We review them with you on a call.'] },
            ],
            cta: { title: 'Start with 30 days of claims.', body: 'We’ll show you what we’d change before you sign anything.', button: 'Get my free review' },
          },
        ],
      },
      /* ------------------------------------------------------------ */
      guide: {
        aside: { img: 'clipboard', alt: 'Checklist of questions to ask a billing company before signing', caption: 'Seven questions to ask any billing company before you sign.', button: 'Get my free review' },
        sections: [
          {
            id: 'guide',
            eyebrow: '/ Buyer’s guide',
            lines: ['How to choose a medical billing', 'company for a small practice.'],
            intro: [
              'A short guide for owners and office managers weighing in-house billing against outsourcing. It’s worth reading whether or not you choose us.',
            ],
            figure: {
              kind: 'score',
              title: 'Three numbers to agree before you start',
              cols: ['Start', 'Day 30', 'Day 60', 'Day 90'],
              rows: [
                { label: 'Days in A/R', dir: 'down', note: 'should fall', pts: [1, 0.82, 0.62, 0.48] },
                { label: 'Denial rate', dir: 'down', note: 'should fall', pts: [1, 0.78, 0.6, 0.45] },
                { label: 'Net collection rate', dir: 'up', note: 'should rise', pts: [0.55, 0.68, 0.8, 0.9] },
              ],
              caption: 'Check the same three numbers at 30, 60 and 90 days. The direction matters more than any single month.',
            },
            layout: 'stack',
            items: [
              { h: 'When outsourcing makes sense', p: ['If one person does billing as part of another job, if claims go out less than daily, or if more than one in ten claims comes back denied, an outside team will usually pay for itself. The tipping point for many practices is the first time a biller leaves and nobody else knows the payer portals.', 'Outsourcing is less likely to pay off if you already have a dedicated, experienced biller, a denial rate under 5% and days in A/R under 35. In that case, an audit is a better first step than a switch.'] },
              { h: 'What a fair price looks like', p: ['Most billing companies charge a percentage of what they collect. For small practices that is usually 4% to 9%, depending on specialty, volume and what’s included. Be wary of very low rates with extra fees for denials, patient statements or credentialing.'] },
              { h: 'Questions to ask any billing company', p: ['Who exactly works on my account, and who covers when they’re out? How fast are claims submitted after the visit? How quickly are denials worked? What does the monthly report show? Can I leave, and what happens to my data if I do?', 'Ask for a sample monthly report before you sign. If it only shows charges and payments, not denial rate, days in A/R and clean-claim rate, you won’t be able to tell whether they’re doing a good job.'] },
              { h: 'What your practice keeps doing', p: ['Your team still checks patients in, collects copays and documents the visit. Good billing starts with good documentation, so a billing partner should tell you when notes are costing you money, not quietly bill less.'] },
              { h: 'How to measure the first 90 days', p: ['Agree three numbers before you start: days in A/R, denial rate and net collection rate. Check them at 30, 60 and 90 days. By day 90 you should see claims going out daily, denials falling and older A/R shrinking.', 'If the numbers aren’t moving, ask why in writing. A good partner will show you which claims, payers or codes are holding things back, and what they’re changing next month.'] },
              { h: 'Patient balances, handled kindly', p: ['Ask whether patient statements, payment plans and patient billing calls are included in the price or billed as extras. Clear statements and an easy way to pay online collect more than collection agencies, and keep patients coming back.'] },
            ],
          },
        ],
      },
    },
  },
  /* ================================================================== */
  /* Private practices                                                    */
  /* ================================================================== */
  private: {
    review: {
      title: 'Free underpayment check',
      body: 'Send us 30 days of remittances. We check every line against your contracted rates and show you the gaps.',
      points: ['No contract, no cost', 'Your data stays in your EHR', 'The report is yours to keep'],
      button: 'Check my payments',
    },
    photo: { img: 'private-owner', alt: 'Physician who owns her practice at her desk', caption: 'You keep the practice. We run the billing.' },
    groups: {
      problems: {
        aside: { img: 'private-owner', alt: 'Physician owner at her desk', caption: '', button: 'Check my payments', figure: true },
        sections: [
          {
            id: 'challenges',
            eyebrow: '/ The challenge',
            lines: ['Why independent practices', 'get paid less.'],
            intro: [
              'A physician-owned practice bills the same codes as the hospital-owned group across town, often for the same payers. Yet independent practices routinely collect less for the same work. The gap rarely comes from the contracts themselves. It comes from what happens after a claim is paid.',
              'Large groups have staff who check every remittance against the contracted rate, appeal the shortfalls and watch payer behavior week by week. Most private practices don’t, so small underpayments add up quietly for years. These are the four problems owners raise most often.',
            ],
            figure: {
              kind: 'gap',
              title: 'Six paid claims, checked against your contract',
              rows: [
                { code: '99214', label: 'Office visit', contract: 132, paid: 132 },
                { code: '93000', label: 'ECG with report', contract: 24, paid: 19 },
                { code: '99213', label: 'Office visit', contract: 96, paid: 96 },
                { code: '20610', label: 'Joint injection', contract: 78, paid: 61 },
                { code: '99204', label: 'New patient visit', contract: 188, paid: 188 },
                { code: '36415', label: 'Blood draw', contract: 9, paid: 6 },
              ],
              caption: 'Illustrative amounts. Underpayments are often a few dollars a line, which is why they go unnoticed. Across thousands of claims a year they add up.',
            },
            layout: 'stack',
            items: [
              { icon: 'Scale', h: 'Payments nobody checks against the contract', p: ['Payers pay what their systems say, not always what your contract says. A fee schedule loaded wrong, a bundling edit applied too broadly or a modifier ignored can each shave a few dollars off a line. On a single claim it looks like noise. Across a year it can be a meaningful share of your collections.', 'Catching it takes your contracted rates loaded line by line and someone who compares every payment against them. That is routine in a large group’s billing office and rare in an independent one.'] },
              { icon: 'EyeOff', h: 'A billing company you can’t see into', p: ['Many owners have tried outsourcing once and left feeling shut out: a ticket queue instead of a person, a quarterly summary instead of the claim itself, and no clear answer to “what did we collect last month?”', 'Control isn’t doing the billing yourself. It’s being able to open any claim, see where it stands and get an answer from a named person within a day.'] },
              { icon: 'FileX2', h: 'Denials found months later', p: ['Experian Health’s State of Claims 2026 survey found that 40% of providers have 10% or more of their claims denied, and Change Healthcare’s Denials Index found 86% of denials are potentially avoidable. In a busy practice, denials often surface only when a patient calls about a bill or A/R is reviewed at quarter-end.', 'By then, appeal windows are closing and the same cause has already hit dozens of other claims.'] },
              { icon: 'Building2', h: 'Pressure to sell', p: ['Rising costs and thin margins push many physician-owners toward a hospital or private-equity offer. Often the practice is undervalued because its revenue cycle isn’t running at full strength, not because the medicine isn’t.', 'A back office that collects like a large group’s gives you a real choice: stay independent, or sell from a position of strength.'] },
            ],
          },
          {
            id: 'benefits',
            eyebrow: '/ Why outsource',
            lines: ['Benefits of outsourcing billing', 'for a private practice.'],
            intro: [
              'The right billing partner gives an independent practice what a large group has in-house: people who check every payment, work every denial and report the numbers an owner needs. You keep your EHR, your staff, your payer contracts and the final say.',
            ],
            layout: 'grid',
            items: [
              { icon: 'Scale', h: 'Every payment checked', p: ['Your contracted rates are loaded at setup. Every remittance line is compared against them, underpayments are appealed, and the amount recovered appears in your monthly report.'] },
              { icon: 'Eye', h: 'Every claim visible to you', p: ['Read access to every claim, plus a named billing lead with a direct line. You never have to ask where something stands.'] },
              { icon: 'RotateCcw', h: 'Denials worked in 48 hours', p: ['Each denial is reviewed within two business days, corrected or appealed, and its cause fixed upstream so it doesn’t return next month.'] },
              { icon: 'BarChart3', h: 'An owner report you can read in five minutes', p: ['Net collection rate, days in A/R, denial rate, clean-claim rate and underpayments recovered, each against the target you set with us.'] },
              { icon: 'Handshake', h: 'No long contract', p: ['Month to month with 60 days’ notice. A partner confident in the work doesn’t need to lock you in, and your data stays in your EHR.'] },
              { icon: 'Users', h: 'Your staff back on patients', p: ['Office managers and front-desk staff stop chasing payers. Most practices move them to scheduling, check-in and patient work.'] },
            ],
            cta: { title: 'Find out what your payers are really paying you.', body: 'Send us 30 days of remittances. We’ll check every line against your contracted rates and show you the gaps. Free, and the report is yours to keep.', button: 'Check my payments' },
          },
        ],
      },
      process: {
        aside: { img: 'private-owner', alt: 'Owner report for a private practice', caption: '', button: 'Talk to a billing lead', figure: true },
        sections: [
          {
            id: 'process',
            eyebrow: '/ How it works',
            lines: ['Our private practice', 'billing process.'],
            intro: [
              'Every step is built around two things an owner cares about: being paid the full contracted rate, and seeing what happened to every claim. You approve the targets at the start, and you get the same numbers back every month.',
            ],
            figure: {
              kind: 'kpis',
              title: 'Your owner report, every month',
              month: 'November',
              rows: [
                { label: 'Net collection rate', value: 97, unit: '%', target: 96, max: 100, better: 'up' },
                { label: 'Days in A/R', value: 31, unit: ' days', target: 35, max: 60, better: 'down' },
                { label: 'Denial rate', value: 4.8, unit: '%', target: 5, max: 12, better: 'down' },
                { label: 'Clean-claim rate', value: 96, unit: '%', target: 95, max: 100, better: 'up' },
                { label: 'Underpayments recovered', value: 7.9, unit: 'K', target: 5, max: 10, better: 'up' },
              ],
              caption: 'Illustrative month. Each measure is reported against the target you agree with your billing lead, and gone through on a monthly call.',
            },
            layout: 'steps',
            items: [
              { icon: 'FileSearch', h: 'Contracted rates loaded', p: ['At setup we load your fee schedules for every payer, so each payment can be checked against what your contract says, not what the payer decided to pay.'] },
              { icon: 'ShieldCheck', h: 'Eligibility and prior authorization', p: ['Coverage, copays and network status are confirmed before the visit, and authorizations are requested and tracked so the claim isn’t denied for a missing approval.'] },
              { icon: 'FileCode2', h: 'Coding to the note', p: ['Certified coders who know your specialty code each visit from the documentation, and tell you when a note is costing you money instead of quietly billing less.'] },
              { icon: 'Send', h: 'Claims out within 24 hours', p: ['Each claim is scrubbed against payer-specific edits and sent through your clearinghouse the next business day. Rejections are fixed and resent the same day.'] },
              { icon: 'Scale', h: 'Every payment checked against contract', p: ['Remittances are posted line by line and compared with your contracted rate. Short payments are appealed with the contract attached, and tracked until they’re paid.'] },
              { icon: 'RotateCcw', h: 'Denials worked to paid', p: ['Every denial is sorted by cause and worked within 48 hours. Patterns, like one payer denying one code, go back to your team with a fix.'] },
              { icon: 'BarChart3', h: 'Owner report and monthly call', p: ['One report each month with every measure against its target, and a call with your billing lead to go through it and agree what changes next.'] },
            ],
          },
        ],
      },
      cost: {
        aside: { img: 'phone-private', alt: 'Owner report for a private practice on a phone', caption: '', button: 'Get my quote', figure: true },
        sections: [
          {
            id: 'switch',
            eyebrow: '/ Switching',
            lines: ['Switching billing companies', 'without losing control.'],
            intro: [
              'You approve each step. You keep your EHR and your staff, and payments keep coming in while we settle in. Your current biller finishes the claims already in flight while we take over new visits.',
            ],
            figure: {
              kind: 'gantt',
              title: 'The first 90 days, week by week',
              weeks: 13,
              bars: [
                { label: 'Review and targets', from: 1, to: 1 },
                { label: 'Access and contract rates', from: 2, to: 2 },
                { label: 'We send every new claim', from: 3, to: 13 },
                { label: 'Underpayments appealed', from: 4, to: 13 },
              ],
              marks: [{ at: 5, label: 'Owner call' }, { at: 9, label: 'Owner call' }, { at: 13, label: 'Day 90' }],
              caption: 'Underpayment appeals start as soon as the first payments are posted against your contracted rates.',
            },
            layout: 'stack',
            items: [
              { icon: 'FileSearch', h: 'Week 1: review and targets', p: ['We review 30 days of claims and remittances, then agree the targets for net collections, A/R, denials and underpayments with you.'] },
              { icon: 'KeyRound', h: 'Week 2: access, BAA and contract rates', p: ['We sign a business associate agreement, set up named logins in your EHR and clearinghouse, and load your contracted rates for every payer.'] },
              { icon: 'Send', h: 'Weeks 3–4: we take over new claims', p: ['New visits are coded, scrubbed and sent by us. Your staff move to front-desk and patient work, and your previous biller finishes what’s already in flight.'] },
              { icon: 'BarChart3', h: 'Month 2 onward: owner report and calls', p: ['Your first owner report arrives with underpayments recovered, and a call with your billing lead to go through it.'] },
              { icon: 'CircleCheckBig', h: 'Day 90: a quarter to compare', p: ['Old A/R worked down, denials under target and three owner reports side by side, so you can judge the results yourself.'] },
            ],
            cta: { title: 'See the gaps before you sign anything.', body: 'Send us 30 days of remittances. You get a line-by-line report of underpayments, whether or not you work with us.', button: 'Check my payments' },
          },
        ],
      },
      guide: { aside: { img: 'clipboard', alt: '', caption: '', button: '' }, sections: [] },
    },
  },

  /* ================================================================== */
  /* Large practices and groups                                           */
  /* ================================================================== */
  large: {
    review: {
      title: 'Free A/R breakdown',
      body: 'Send us an A/R aging export. We break it down by location, payer and provider and show where the money is stuck.',
      points: ['Within one week', 'No access to your systems needed', 'Yours to keep'],
      button: 'Get my A/R breakdown',
    },
    photo: { img: 'large-meeting', alt: 'Revenue cycle team meeting at a multi-specialty group', caption: 'Your team, with more capacity.' },
    groups: {
      problems: {
        aside: { img: 'large-meeting', alt: 'Revenue cycle team at a group practice', caption: '', button: 'Get my A/R breakdown', figure: true },
        sections: [
          {
            id: 'challenges',
            eyebrow: '/ The challenge',
            lines: ['Why billing breaks down', 'as a group practice grows.'],
            intro: [
              'Growth adds providers, payers and locations faster than it adds billing staff. A group that billed well at ten providers can fall behind at forty without anyone doing worse work. The volume simply outgrows the team, and the problems hide inside group-wide averages.',
              'Revenue cycle leaders at multi-site and multi-specialty groups tell us about the same four pressures. Each one is manageable on its own. Together, they turn month-end into a backlog.',
            ],
            figure: {
              kind: 'sites',
              title: 'Days in A/R by location',
              target: 35,
              rows: [
                { site: 'North', ar: 29 },
                { site: 'Downtown', ar: 27 },
                { site: 'East', ar: 34 },
                { site: 'Lakeside', ar: 31 },
                { site: 'West', ar: 52 },
                { site: 'South', ar: 30 },
              ],
              caption: 'Illustrative group. Every site but one is under target, so the group average looks fine while one location quietly ages.',
            },
            layout: 'stack',
            items: [
              { icon: 'Hourglass', h: 'Capacity that never catches up', p: ['Claim volume spikes at month-end, new providers join and experienced billers leave. Hiring and training a replacement takes two to four months, and the backlog ages while you wait.', 'Overtime fills the gap for a while, then it becomes the gap. Teams end up working the newest claims and leaving older ones for later.'] },
              { icon: 'Building2', h: 'Every site bills a little differently', p: ['Each location picks up its own habits: different charge capture, different edits, different follow-up rules. Payer requirements drift between teams, and denial rates drift with them.', 'Group averages hide the difference. One site with A/R over 45 days can cost more than every other location’s denials combined.'] },
              { icon: 'UserRoundCheck', h: 'Credentialing holds up new revenue', p: ['Every new provider waits to be enrolled with each payer before their claims will pay. Across many states and payers, revalidation dates are easy to miss, and a lapsed enrollment stops payment without warning.'] },
              { icon: 'BarChart3', h: 'Reports that arrive too late to act on', p: ['When reports are built by hand at month-end, problems surface weeks after they started. Leadership needs A/R, denials and collections by site, provider and payer while there’s still time to fix them.'] },
            ],
          },
          {
            id: 'benefits',
            eyebrow: '/ Why co-source',
            lines: ['Benefits of outsourcing or', 'co-sourcing group billing.'],
            intro: [
              'Most large groups don’t hand over everything at once. They keep their in-house team and add ours where it’s stretched, usually aged A/R, denials or credentialing, then expand once the numbers move. Either way, you get capacity without adding headcount.',
            ],
            layout: 'grid',
            items: [
              { icon: 'Users', h: 'Capacity in about three weeks', p: ['Trained billers join your team, in your systems and under your workflows. Scale up for month-end or a new site, and down when you don’t need us.'] },
              { icon: 'ShieldCheck', h: 'Turnover becomes our problem', p: ['Coverage is guaranteed in the contract. When someone on our side leaves, your work doesn’t wait for a replacement to be hired and trained.'] },
              { icon: 'BarChart3', h: 'Weekly reporting by site', p: ['A/R, denials, clean-claim rate and collections by location, provider and payer, every week, plus a one-page monthly view for the board.'] },
              { icon: 'FileCode2', h: 'Specialty depth', p: ['Coders and billers matched to each service line, from orthopedics and cardiology to anesthesia and ambulatory surgery centers.'] },
              { icon: 'Workflow', h: 'One playbook for every site', p: ['Shared rules for charge capture, coding review, claim edits and follow-up, rolled out site by site, starting where denials are highest.'] },
              { icon: 'UserRoundCheck', h: 'Credentialing on one calendar', p: ['Every enrollment and revalidation, for every provider, payer and state, tracked on one calendar with a weekly status report.'] },
            ],
            cta: { title: 'See your A/R site by site.', body: 'Send us an A/R aging export. We’ll break it down by location, payer and provider and show you where the money is stuck. Free, within a week.', button: 'Get my A/R breakdown' },
          },
        ],
      },
      process: {
        aside: { img: 'large-meeting', alt: 'Weekly claim volume against team capacity', caption: '', button: 'Request a proposal', figure: true },
        sections: [
          {
            id: 'process',
            eyebrow: '/ How it works',
            lines: ['How co-sourcing works', 'for a large group.'],
            intro: [
              'Our billers work inside your EHR, clearinghouse and payer portals with named logins your IT team controls. We follow your workflows, report against the same KPIs as your own team, and take on the work you choose, from one workstream at one site to the full revenue cycle.',
            ],
            figure: {
              kind: 'capacity',
              title: 'Month-end without the backlog',
              team: 1000,
              rows: [
                { label: 'Week 1', volume: 860 },
                { label: 'Week 2', volume: 940 },
                { label: 'Week 3', volume: 1080 },
                { label: 'Week 4', volume: 1320 },
                { label: 'Month-end', volume: 1480 },
              ],
              caption: 'Illustrative claims per week. Your team handles a steady volume; our billers take everything above it, so nothing rolls into next month.',
            },
            layout: 'steps',
            items: [
              { icon: 'FileSearch', h: 'Assessment by site', p: ['We review A/R, denials and workflows at each location, then agree targets and a shared playbook with your revenue cycle lead.'] },
              { icon: 'KeyRound', h: 'Security and access', p: ['One BAA covers every location. Your IT team grants named, audited logins, and your compliance team reviews our answers before access is granted.'] },
              { icon: 'Send', h: 'Charge entry and claims at volume', p: ['Charges from every location are entered within 24 hours and scrubbed against each payer’s rules, with every site on one queue.'] },
              { icon: 'Receipt', h: 'Payment posting across sites', p: ['Remittances from every location are matched line by line, underpayments flagged, and secondary claims sent as soon as the primary pays.'] },
              { icon: 'RotateCcw', h: 'Denials sorted by cause and site', p: ['Each denial is worked within 48 hours. Patterns are reported by location and payer, and fixed upstream in the shared playbook.'] },
              { icon: 'Hourglass', h: 'Aged A/R worked down', p: ['Older claims across every site are worked oldest and largest first, while they’re still within filing limits, and reported separately from new claims.'] },
              { icon: 'BarChart3', h: 'Weekly KPIs, monthly board page', p: ['A/R, denials and collections by location, provider and payer every Monday, and a one-page summary for leadership each month.'] },
            ],
          },
        ],
      },
      cost: {
        aside: { img: 'phone-large', alt: 'Weekly A/R report by location on a phone', caption: '', button: 'Request a proposal', figure: true },
        sections: [
          {
            id: 'switch',
            eyebrow: '/ Rollout',
            lines: ['A phased rollout,', 'one site at a time.'],
            intro: [
              'We start where the pain is biggest, prove the results there, then roll out to the other locations on a schedule you approve. Your team keeps working throughout, and weekly reporting starts with the first site.',
            ],
            figure: {
              kind: 'gantt',
              title: 'The first 90 days, site by site',
              weeks: 13,
              bars: [
                { label: 'Assessment by site', from: 1, to: 2 },
                { label: 'Security and access', from: 3, to: 4 },
                { label: 'First site live', from: 5, to: 13 },
                { label: 'Remaining sites', from: 9, to: 13 },
              ],
              marks: [{ at: 5, label: 'Weekly KPIs' }, { at: 9, label: 'Rollout' }, { at: 13, label: 'Day 90' }],
              caption: 'Most groups start with aged A/R or denials at one or two sites, then add the rest from month three.',
            },
            layout: 'stack',
            items: [
              { icon: 'FileSearch', h: 'Weeks 1–2: assessment by site', p: ['We review A/R, denials and workflows at each location and agree targets with your revenue cycle lead.'] },
              { icon: 'KeyRound', h: 'Weeks 3–4: security and access', p: ['BAA, security review, named logins and a shared playbook with your team.'] },
              { icon: 'Send', h: 'Month 2: the first site or workstream', p: ['We take over one site or one workstream, often aged A/R or denials, and report weekly from day one.'] },
              { icon: 'Building2', h: 'Month 3 onward: the remaining sites', p: ['More locations or workstreams on the schedule you approve, with the same weekly reporting for each.'] },
              { icon: 'CircleCheckBig', h: 'Day 90: a board-ready review', p: ['A/R by site against the baseline, denial trends and the next quarter’s plan, on one page for leadership.'] },
            ],
            cta: { title: 'Start with one site.', body: 'We’ll show results at the location where A/R is oldest before you decide on the rest.', button: 'Request a proposal' },
          },
        ],
      },
      guide: { aside: { img: 'clipboard', alt: '', caption: '', button: '' }, sections: [] },
    },
  },
};
