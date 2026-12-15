/**
 * Long-form, search-led content for the practice-size pages (Dec 2026). Small practices first; private and large
 * keep their earlier layout until they get an entry here. Rendered by components/PracticeSizeContent.tsx between the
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
  | { kind: 'score'; title: string; cols: string[]; rows: { label: string; dir: 'down' | 'up'; note: string; pts: number[] }[]; caption: string };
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
export type ArtAside = { img: string; alt: string; caption: string; button: string; cut?: boolean };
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
        aside: { img: 'small-reception', alt: 'Receptionist taking a call at the front desk of a small clinic', caption: 'One person on phones, check-in and billing. That’s where claims start to wait.', button: 'Get my free review' },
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
        aside: { img: 'claim-form', alt: 'Health insurance claim form being filled in beside a stethoscope', caption: 'Every claim checked step by step, from eligibility to payment.', button: 'Talk to a billing lead' },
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
                { who: 'AffinityCore', us: true, cells: [['Verify eligibility', 'Request prior auth'], [], ['Code the visit', 'Scrub and submit in 24h'], ['Post payments', 'Work denials in 48h', 'Follow up unpaid claims']] },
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
        aside: { img: 'phone-small', alt: 'Monthly billing report for a small clinic on a phone', caption: 'One report every month: days in A/R, denial rate and collections, each against its target.', button: 'Get my quote' },
        sections: [
          {
            id: 'cost',
            eyebrow: '/ In-house vs outsourced',
            lines: ['In-house or outsourced billing:', 'what it costs a small practice.'],
            intro: [
              'Both can work. The difference shows up the week your biller is out, the month a payer changes a rule, or the quarter A/R starts to age. Here is how the two compare for a practice with one to five providers.',
            ],
            table: {
              caption: 'In-house billing compared with AffinityCore for a small practice',
              head: ['', 'One biller in-house', 'With AffinityCore'],
              rows: [
                ['Who does the work', 'One person, often also on phones and check-in', 'A billing lead plus two backups who know your account'],
                ['When they’re out', 'Claims wait until they’re back', 'Claims still go out within 24 hours'],
                ['Denials', 'Worked when there’s time, often written off', 'Every denial worked within 48 hours'],
                ['Coding', 'Whoever has time, rarely audited', 'Certified coders with regular coding audits'],
                ['Payer rule changes', 'Found out when claims are denied', 'Tracked and applied before claims go out'],
                ['Your numbers', 'Ask someone to pull a report', 'One monthly report, every KPI against a target'],
                ['Cost', 'A full salary plus benefits, software and training', 'A share of what we collect, no setup fee'],
              ],
            },
            after: [
              { h: 'How our pricing works', p: ['We charge a percentage of net collections, not gross charges, so our fee moves with what we actually bring in. For small practices it’s typically 4–7%, depending on your specialty, claim volume and which services you hand over. There’s no setup fee and no long contract: 60 days’ notice if you ever want to leave.', 'You get a written quote after the free claims review, based on your real numbers. Ask any billing company the same question: what would my total cost have been last month, including every fee? Compare that number, not the headline rate.'] },
            ],
          },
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
};
