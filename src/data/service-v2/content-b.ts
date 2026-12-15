/**
 * v2 content: denial management, A/R recovery, revenue cycle management, medical billing audits, peer-to-peer review.
 * Facts used in FAQs, with sources (checked Dec 2026):
 * - Denials: see DENIAL_SEO in ../denials-v2.ts (Experian Health 2026, CMS redetermination 120 days, MGMA via AAFP).
 * - Days in A/R: commonly cited benchmark under 40 days (MGMA; AAFP Family Practice Management).
 * - Adjusted (net) collection rate of 95% or higher as a healthy practice benchmark: AAFP FPM.
 * - Medicare timely filing 12 months from date of service: CMS Pub. 100-04 ch.1 §70.
 * - CMS CERT FY2025 Medicare FFS improper payment rate 6.55% ($28.83B): CMS, FY2025 improper payments fact sheet.
 * - CMS-0057-F: from Jan 1, 2026 impacted payers decide prior auth within 72 hours (expedited) and 7 calendar days (standard).
 * Hero numbers, proof stats, pricing and timelines are illustrative until confirmed (docs/CONTENT-TO-CONFIRM.md).
 */
import type { DocRow } from './types';
import type { Draft } from './content-a';
import { DECODER, SPECIALTY_LENS, ENGAGE, PROOF, DENIAL_SEO } from '../denials-v2';

const C = '[Confirm with Affinity Core]';
const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const THIRTY = (a: string, b: string, c: string, d: string): [string, string, string][] => [
  ['Days 1–3', 'Access and BAA', a], ['Week 1', 'Work sorted', b], ['Week 2', 'First results', c], ['Day 30', 'First report', d],
];

const denialRows: DocRow[] = DECODER.rows.map((r) => ({
  cells: [r.line[0], r.line[1], usd(r.line[2])],
  tag: r.code, kind: `${r.kind} · ${r.label}`, quote: r.means, fix: r.fix,
  route: ['Next', r.route], stake: r.line[3] ? ['Short', usd(r.line[2] - r.line[3])] : ['At stake', usd(r.line[2])], rel: r.rel,
}));

export const CONTENT_B: Draft[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'denial-management',
    seo: DENIAL_SEO,
    hero: {
      lines: ['Denied today.', 'Paid in 14 days.'],
      bullets: ['Every denial read by reason code', 'Appealed before the payer deadline', 'Root cause fixed so it stops'],
      alts: ['A billing specialist on a call while checking a claim on a laptop', 'A revenue chart on a laptop screen'],
      live: { icon: 'phone', title: 'Calling Aetna · claim 0418', live: 'Live call', meter: 'wave', right: '02:14', foot: 'CO-197 · Echo, complete · $1,240', pending: 'Checking auth…', done: 'Auth found' },
      ring: { value: 92, label: 'Denials overturned', delta: '↑ 6 pts this quarter' },
      bars: { label: 'Recovered this quarter', value: 48210, prefix: '$' },
    },
    doc: {
      eyebrow: DECODER.eyebrow, lines: DECODER.lines, lead: DECODER.lead, steps: DECODER.steps,
      doc: {
        title: 'Remittance advice', meta: 'Payer: Aetna · ERA 835 · Check 000912', side: 'Sample Cardiology Group\nNPI 1234567893',
        cols: [{ label: 'CPT', w: '8rem' }, { label: 'Service', w: 'minmax(0,1fr)' }, { label: 'Billed', w: '9rem', right: true, hideSm: true }],
        tagLabel: 'Reason', rows: denialRows,
        foot: ['8 lines denied or short', usd(DECODER.rows.reduce((a, r) => a + r.line[2] - r.line[3], 0)) + ' at stake'],
      },
      note: DECODER.note,
    },
    lens: { eyebrow: SPECIALTY_LENS.eyebrow, lines: SPECIALTY_LENS.lines, lead: SPECIALTY_LENS.lead },
    engage: {
      ...ENGAGE,
      models: [ENGAGE.models[0], ENGAGE.models[1]],
      queue: { title: 'Denial queue', sort: 'By deadline', rows: [['CO-197', 'Echo · Aetna · $1,240', '6 days'], ['CO-50', 'MRI · UHC · $1,050', '11 days'], ['CO-16', 'Visit · BCBS · $186', 'Fixed'], ['CO-29', 'New patient · Cigna · $310', 'Appealed']] },
    },
    proof: PROOF,
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ar-recovery',
    seo: {
      title: 'A/R Recovery & Insurance Follow-Up Services | AffinityCore Billers',
      description: 'A/R recovery for U.S. practices: aged insurance claims worked by filing deadline and dollar value, followed up with every payer and collected or closed.',
      h1: 'A/R recovery services',
      opening: 'AffinityCore Billers’ A/R recovery services collect the money payers still owe you. U.S.-based specialists sort every open claim by filing deadline and dollar value, call and follow up with each payer, fix what’s holding the claim, and close each balance with a reason.',
      workTitle: 'What our A/R recovery services include.',
      faqs: [
        ['What is A/R recovery in medical billing?', 'A/R recovery is working the accounts receivable that insurers and patients still owe a practice: claims with no response, claims stuck in review, short payments and denials nobody appealed. It means checking each claim’s status, fixing what’s blocking it, and following up until it’s paid or closed with a documented reason.'],
        ['What is a good number of days in A/R?', 'Commonly cited benchmarks, including MGMA’s, put days in accounts receivable for a physician practice under 40, with less than about 15% of A/R older than 90 days. Higher numbers usually mean claims aren’t being followed up or denials are piling up.'],
        ['Can old claims still be collected?', 'Often, if they were filed on time. A claim that reached the payer inside its filing limit can usually still be pursued, so the first job is proving the original submission. Medicare’s filing limit is 12 months from the date of service, according to CMS, and commercial plans set their own.'],
        ['Which claims do you work first?', 'The ones closest to a deadline and with the most money at stake. On day one we rank every open claim by filing or appeal deadline, then by balance, so nothing that can still be collected ages out while smaller claims get worked.'],
      ],
    },
    hero: {
      lines: ['Old claims, worked.', 'What you’re owed, paid.'],
      bullets: ['Every open claim ranked on day one', 'Payers called until each one moves', 'Each balance paid or closed with a reason'],
      alts: ['A specialist on a headset working insurance follow-up', 'A stack of paper claims and reports on a desk'],
      live: { icon: 'phone', title: 'Calling Cigna · claim 0277', live: 'Live call', meter: 'wave', right: '04:52', foot: '97 days old · $2,340 · no response', pending: 'Tracing claim…', done: 'Reprocessing' },
      ring: { value: 88, label: 'A/R under 60 days', delta: 'Up from 61%' },
      bars: { label: 'Recovered from old A/R', value: 96400, prefix: '$' },
    },
    doc: {
      eyebrow: '/ How we work A/R',
      lines: ['Every bucket,', 'worked to zero.'],
      lead: 'Each line below is one claim from an aging report. Pick one to see why it’s stuck and what we do to collect it.',
      steps: [['Rank', 'By deadline and dollars'], ['Trace', 'Status with every payer'], ['Fix', 'What’s holding the claim'], ['Follow up', 'Until it pays'], ['Close', 'Paid or closed with a reason']],
      doc: {
        title: 'A/R aging report', meta: 'Open insurance A/R · as of 09/30/26', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Age', w: '8rem' }, { label: 'Payer · claim', w: 'minmax(0,1fr)' }, { label: 'Balance', w: '9rem', right: true, hideSm: true }],
        tagLabel: 'Status',
        rows: [
          { cells: ['31–60', 'UHC · Echo, complete', '$1,240'], tag: 'Pending', kind: 'In review', quote: 'The payer has the claim but hasn’t decided after 45 days.', fix: ['Check status in the payer portal', 'Call if it’s past the payer’s processing time', 'Send any records the payer asked for'], route: ['Next', 'Paid or denied'], stake: ['Balance', '$1,240'] },
          { cells: ['61–90', 'Cigna · New patient visit', '$310'], tag: 'No record', kind: 'Lost claim', quote: 'The payer says it never received the claim.', fix: ['Pull the clearinghouse acceptance report', 'Resubmit with proof of the first filing', 'Confirm the payer ID and address'], route: ['Next', 'Resubmitted on time'], stake: ['Balance', '$310'], rel: ['Medical billing', '/services/medical-billing'] },
          { cells: ['91–120', 'Aetna · MRI lumbar', '$1,050'], tag: 'Denied', kind: 'Unworked denial', quote: 'Denied two months ago, and nobody appealed it.', fix: ['Read the reason code', 'Appeal before the window closes', 'Track until it’s decided'], route: ['Next', 'Appeal'], stake: ['Deadline', '29 days left'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['91–120', 'BCBS · Office visit', '$186'], tag: 'Secondary', kind: 'Crossover', quote: 'The primary paid, but the secondary was never billed.', fix: ['Get the primary’s remittance', 'Bill the secondary with it attached', 'Move any remainder to the patient'], route: ['Next', 'Secondary paid'], stake: ['Balance', '$37'] },
          { cells: ['120+', 'Medicare · Knee injection', '$210'], tag: 'Timely', kind: 'Filing limit', quote: 'This one is near the 12-month filing limit and was never accepted.', fix: ['Fix the rejection today', 'Submit ahead of the queue', 'Keep the acceptance report'], route: ['Next', 'Filed in time'], stake: ['Deadline', '18 days left'] },
          { cells: ['120+', 'Humana · ECG', '$74'], tag: 'Close', kind: 'Write-off', quote: 'Past every appeal window, with nothing left to pursue.', fix: ['Confirm every option is exhausted', 'Close with a documented reason', 'Fix the cause so it doesn’t repeat'], route: ['Next', 'Closed with a reason'] },
        ],
        foot: ['6 claims · $3,070 open', '5 collectible'],
      },
      note: 'Illustrative aging report. Deadlines depend on each payer’s contract.',
    },
    lens: { eyebrow: '/ A/R by specialty', lines: ['Every specialty’s A/R', 'ages differently.'], lead: 'High-dollar procedures, long reviews and payer mix change where claims get stuck. Pick your specialty to see what we chase first.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us your A/R.'],
      lead: 'Hand us the backlog on its own, or let us run billing end to end so claims stop aging in the first place.',
      models: [
        { tag: 'A/R cleanup', title: 'We work your old A/R', body: 'Your team keeps billing new claims. We take the aged backlog, oldest deadlines first.', points: ['A dedicated A/R specialist', 'Backlog ranked on day one', `Fee tied to what we collect ${C}`, 'Weekly recovery report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'A/R inside billing', body: 'Every claim followed from submission, so nothing drifts past 60 days unnoticed.', points: [`No separate A/R fee ${C}`, 'Follow-up on a set schedule', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Follow-up queue', sort: 'By deadline', rows: [['MCR', 'Knee injection · $210', '18 days'], ['AET', 'MRI lumbar · $1,050', '29 days'], ['CIG', 'New patient · $310', 'Resubmitted'], ['UHC', 'Echo · $1,240', 'In review']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own payer portal logins.', 'Every open claim ranked by deadline and balance.', 'Payer calls and resubmissions, oldest first.', 'Collected, in progress and closed, by payer.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['$96K', `recovered from one practice’s 90+ day A/R ${C}`], ['−22', `days in A/R within 4 months ${C}`], ['0', `collectible claims lost to filing limits ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'revenue-cycle-management',
    seo: {
      title: 'Revenue Cycle Management Services for Practices | AffinityCore Billers',
      description: 'End-to-end revenue cycle management for U.S. practices: eligibility, coding, billing, posting, denials and A/R run by one team, with monthly reporting.',
      h1: 'Revenue cycle management services',
      opening: 'AffinityCore Billers’ revenue cycle management services run every step from appointment to final payment. One U.S.-based team handles credentialing, eligibility, coding, charge entry, claims, posting, denials and A/R, and reports to you on every dollar each month.',
      workTitle: 'What our revenue cycle management services include.',
      faqs: [
        ['What is revenue cycle management in healthcare?', 'Revenue cycle management (RCM) is the full process of getting paid for patient care: verifying coverage before the visit, coding and billing the service, submitting claims, posting payments, working denials, following up on unpaid claims and billing patients. Outsourced RCM puts all of those steps with one accountable team.'],
        ['What is a good collection rate for a medical practice?', 'The adjusted (net) collection rate, meaning what you collected out of what you were allowed to collect, should be 95% or higher, according to the American Academy of Family Physicians. Lower rates usually point to denials, unworked A/R or patient balances that aren’t collected.'],
        ['What is the difference between medical billing and RCM?', 'Medical billing covers the claim: building it, submitting it and getting it paid. RCM covers everything around it as well, from eligibility and credentialing before the visit to denials, A/R, patient billing and reporting after it, so problems are fixed where they start.'],
        ['How do you report on our revenue cycle?', 'Each month you get a report with charges, payments, adjusted collection rate, days in A/R, denial rate by payer and reason, and the fixes we made. You keep your own EHR and practice management system, so the numbers are always yours to check.'],
      ],
    },
    hero: {
      lines: ['One team, every step.', 'Paid for every visit.'],
      bullets: ['Front desk to final payment, one team', 'Fixes made where problems start', 'A monthly report on every dollar'],
      alts: ['A practice team reviewing results together in an office', 'A revenue dashboard on a laptop'],
      live: { icon: 'layers', title: 'Month-end close · September', live: 'Closing the month', meter: 'progress', foot: '1,284 claims · 8 stages · 1 team', pending: 'Reconciling…', done: 'Closed' },
      ring: { value: 96, label: 'Net collection rate', delta: 'Up from 89%' },
      bars: { label: 'Collected this month', value: 412800, prefix: '$' },
    },
    doc: {
      eyebrow: '/ How we run your revenue cycle',
      lines: ['Every stage,', 'one accountable team.'],
      lead: 'Each line below is one stage of your revenue cycle, with what we measure there. Pick one to see what we do and what it protects.',
      steps: [['Before', 'Credentialing and eligibility'], ['During', 'Coding and charge entry'], ['Submit', 'Clean claims, daily'], ['After', 'Posting, denials, A/R'], ['Report', 'Every dollar, monthly']],
      doc: {
        title: 'Revenue cycle · monthly scorecard', meta: 'September 2026 · all providers', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Stage', w: '4rem' }, { label: 'What happens', w: 'minmax(0,1fr)' }, { label: 'Metric', w: '10rem', right: true, hideSm: true }],
        tagLabel: 'Result',
        rows: [
          { cells: ['01', 'Credentialing', 'In-network'], tag: '5 of 5', kind: 'Before the visit', quote: 'Every provider is in-network with every payer you bill before claims go out.', fix: ['Track every enrollment to approval', 'Keep CAQH attested', 'Hold claims until the effective date'], route: ['Protects', 'Out-of-network denials'], rel: ['Credentialing', '/services/credentialing'] },
          { cells: ['02', 'Eligibility checks', 'Verified'], tag: '100%', kind: 'Before the visit', quote: 'Coverage is checked before the visit, so claims go to the right plan.', fix: ['Run eligibility 48 hours ahead', 'Flag inactive or changed plans', 'Collect copays at check-in'], route: ['Protects', 'CO-27 denials'] },
          { cells: ['03', 'Coding and charges', 'First pass'], tag: '98%', kind: 'After the visit', quote: 'Every visit is coded to the note and entered within a day.', fix: ['Certified coders on every chart', 'Charges entered within 24 hours', 'Missed charges reconciled daily'], route: ['Protects', 'Missed revenue'], rel: ['Medical coding', '/services/medical-coding'] },
          { cells: ['04', 'Claims', 'Clean claims'], tag: '97%', kind: 'Submission', quote: 'Claims are scrubbed against payer rules and submitted the same day.', fix: ['Scrub against payer edits', 'Submit daily', 'Track acknowledgments'], route: ['Protects', 'Rejections and delays'], rel: ['Medical billing', '/services/medical-billing'] },
          { cells: ['05', 'Posting and denials', 'Denial rate'], tag: '4.1%', kind: 'After payment', quote: 'Every remittance is posted, and every denial is worked by reason code.', fix: ['Post within 48 hours', 'Flag underpayments', 'Appeal before deadlines'], route: ['Protects', 'Lost payments'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['06', 'A/R and patients', 'Days in A/R'], tag: '34', kind: 'Follow-up', quote: 'Unpaid claims and patient balances are followed until they’re collected.', fix: ['Follow up on a set schedule', 'Send clear patient statements', 'Close balances with a reason'], route: ['Protects', 'Aging A/R'], rel: ['A/R recovery', '/services/ar-recovery'] },
        ],
        foot: ['Net collection rate', '96%'],
      },
      note: 'Illustrative scorecard. Your first report uses your own numbers.',
    },
    lens: { eyebrow: '/ RCM by specialty', lines: ['Every specialty’s revenue', 'cycle is its own.'], lead: 'Procedures, payer mix and patient balances change by specialty. Pick yours to see where its revenue leaks.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to', 'outsource RCM.'],
      lead: 'Start with the stages that hurt most, or hand us the whole cycle from the front desk to the final payment.',
      models: [
        { tag: 'Selected services', title: 'Pick the stages you need', body: 'Coding, billing, denials or A/R, alongside your own team.', points: ['A dedicated specialist per service', 'Works inside your EHR and PM system', `Priced per service ${C}`, 'Monthly report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full RCM', title: 'The whole revenue cycle', body: 'One team runs every stage, so problems are fixed where they start.', points: [`One fee as a share of collections ${C}`, 'Front-end fixes so fewer claims fail', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'This month', sort: 'By stage', rows: [['ELIG', 'Eligibility · 412 visits', 'Done'], ['CODE', 'Coding · 640 charts', 'Done'], ['CLM', 'Claims · 1,284', 'Submitted'], ['A/R', 'Follow-up · 96 claims', 'Working']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own logins.', 'A baseline of your collections, denials and A/R.', 'Every stage running, backlog worked first.', 'Your first monthly scorecard.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['96%', `net collection rate after 6 months ${C}`], ['34', `days in A/R, down from 58 ${C}`], ['+18%', `collections in the first year ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'medical-billing-audits',
    seo: {
      title: 'Medical Billing & Coding Audit Services | AffinityCore Billers',
      description: 'Medical billing and coding audits for U.S. practices: charts checked against documentation, findings ranked by risk and revenue, with a plan to fix each one.',
      h1: 'Medical billing audit services',
      opening: 'AffinityCore Billers’ medical billing audits show where your practice is losing money or taking on risk. Certified auditors compare a sample of claims to the documentation, rank every finding by dollars and compliance risk, and hand you a plan to fix each one.',
      workTitle: 'What our medical billing audit services include.',
      faqs: [
        ['What is a medical billing audit?', 'A medical billing audit compares what a practice billed with what its documentation supports, for a sample of visits. It checks codes, modifiers, units, E/M levels and medical necessity, and it finds both undercoding (lost revenue) and overcoding (compliance risk).'],
        ['Why do practices need billing audits?', 'Because errors are common and payers look for them. CMS’s Comprehensive Error Rate Testing program estimated a Medicare fee-for-service improper payment rate of 6.55%, about $28.83 billion, for fiscal year 2025, with insufficient documentation a leading cause. An internal audit finds those problems before a payer does.'],
        ['How often should a practice audit its billing?', 'Many compliance programs audit at least once a year, and more often after a new provider joins, a coding change takes effect, or a payer flags a pattern. We can run a one-time audit or a recurring quarterly review.'],
        ['What do we get at the end of an audit?', 'A findings report ranked by dollars and risk, the accuracy rate by provider and code family, the documentation gaps behind each finding, and a fix plan. When overpayments are found, we explain the options so you can decide with your compliance advisor.'],
      ],
    },
    hero: {
      lines: ['Find the leaks.', 'Before a payer does.'],
      bullets: ['Charts checked against the documentation', 'Findings ranked by dollars and risk', 'A fix plan for every finding'],
      alts: ['Two auditors reviewing a report together', 'A reviewer checking a printed report with a pen'],
      live: { icon: 'search', title: 'Audit · 40 charts · Dr. Shah', live: 'Reviewing charts', meter: 'progress', foot: '3 findings so far', pending: 'Auditing…', done: 'Report ready' },
      ring: { value: 91, label: 'Documentation accuracy', delta: 'Target 95%' },
      bars: { label: 'Revenue found', value: 38600, prefix: '$' },
    },
    doc: {
      eyebrow: '/ How we audit',
      lines: ['Every finding,', 'ranked by risk.'],
      lead: 'Each line below is a finding from a sample audit. Pick one to see what we found, what it costs or risks, and the fix.',
      steps: [['Sample', 'Claims by provider and code'], ['Compare', 'Codes against the note'], ['Rank', 'By dollars and risk'], ['Explain', 'Findings with each provider'], ['Fix', 'Root causes, then recheck']],
      doc: {
        title: 'Audit findings', meta: '40 charts · Q3 2026 · 3 providers', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Area', w: '8rem' }, { label: 'Finding', w: 'minmax(0,1fr)' }, { label: 'Impact', w: '9rem', right: true, hideSm: true }],
        tagLabel: 'Risk',
        rows: [
          { cells: ['E/M', '99213 billed where 99214 is supported', '+$11,200'], tag: 'Revenue', kind: 'Undercoding', quote: 'Visits with moderate decision making were billed a level low.', fix: ['Score decision making on each visit', 'Train providers on the 2021 E/M rules', 'Recheck the next 20 visits'], route: ['Impact', 'Revenue left unbilled'], rel: ['Medical coding', '/services/medical-coding'] },
          { cells: ['Mod 25', 'Modifier 25 on visits with no separate service', '−$4,800'], tag: 'High', kind: 'Compliance', quote: 'The note doesn’t show a separate service, so the extra payment isn’t supported.', fix: ['Stop the default modifier', 'Review affected claims with your advisor', 'Teach what makes a visit separate'], route: ['Impact', 'Overpayment risk'] },
          { cells: ['Dx', 'Unspecified codes where detail is documented', '—'], tag: 'Medium', kind: 'Specificity', quote: 'The note has the detail, but the claim uses a vague diagnosis code.', fix: ['Code to the highest specificity', 'Add EHR prompts for the detail', 'Track the rate monthly'], route: ['Impact', 'Medical necessity denials'] },
          { cells: ['Missed', 'Documented injections never billed', '+$6,300'], tag: 'Revenue', kind: 'Missed charges', quote: 'Drugs and administrations were in the note but not on the claim.', fix: ['Reconcile orders against charges', 'Add the drug codes and units', 'Fix the superbill template'], route: ['Impact', 'Revenue left unbilled'], rel: ['Charge entry', '/services/charge-entry'] },
          { cells: ['Sign', 'Notes signed after the claim was billed', '—'], tag: 'High', kind: 'Documentation', quote: 'Claims went out before the provider signed the note.', fix: ['Hold claims until the note is signed', 'Report unsigned notes daily', 'Set a signing deadline'], route: ['Impact', 'Audit exposure'] },
          { cells: ['Units', 'Drug units billed per vial, not per dose', '+$3,100'], tag: 'Revenue', kind: 'Units', quote: 'The units on the claim didn’t match the HCPCS billing unit.', fix: ['Convert doses to HCPCS units', 'Add the NDC where required', 'Update the charge master'], route: ['Impact', 'Underpaid drugs'] },
        ],
        foot: ['40 charts · 91% accurate', '$20,600 net found'],
      },
      note: 'Illustrative findings. Overpayment decisions should be made with your compliance advisor.',
    },
    lens: { eyebrow: '/ Audits by specialty', lines: ['Every specialty has', 'its own audit risks.'], lead: 'Procedure families, modifiers and drug billing change what auditors look for. Pick your specialty to see where we start.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to', 'audit your billing.'],
      lead: 'Start with a one-time audit to see where you stand, or keep a quarterly review running so problems never build up.',
      models: [
        { tag: 'One-time audit', title: 'A full audit, once', body: 'A sample across providers and code families, with a findings report and fix plan.', points: ['Certified auditors', 'Sample sized to your volume', `Flat fee per audit ${C}`, 'Findings call with each provider'], cta: 'Get a free revenue assessment' },
        { tag: 'Ongoing review', title: 'Quarterly audits', body: 'A recurring review that tracks accuracy by provider and checks every fix took hold.', points: [`Included with full billing ${C}`, 'Trends by provider and code', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Audit sample', sort: 'By provider', rows: [['DR R', 'Dr. Reed · 14 charts', 'Done'], ['DR S', 'Dr. Shah · 14 charts', '9 of 14'], ['DR L', 'Dr. Lee · 12 charts', 'Queued'], ['RPT', 'Findings report', 'Draft']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get read access to your EHR.', 'Sample pulled across providers and code families.', 'Charts reviewed and findings ranked.', 'Findings report and a fix plan for each item.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['$38K', `in unbilled revenue found in one audit ${C}`], ['91% → 97%', `documentation accuracy in two quarters ${C}`], ['40', `charts in a standard sample ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'peer-to-peer-review',
    seo: {
      title: 'Peer-to-Peer Review Support for Practices | AffinityCore Billers',
      description: 'Peer-to-peer review support for U.S. practices: prior auth denials prepared, scheduled and briefed so your physician can win the call with the payer’s reviewer.',
      h1: 'Peer-to-peer review services',
      opening: 'AffinityCore Billers’ peer-to-peer review services help your physicians overturn prior authorization and medical necessity denials. U.S.-based specialists request the call, build a one-page case brief against the payer’s own criteria, schedule it and follow through until the approval is on file.',
      workTitle: 'What our peer-to-peer review services include.',
      faqs: [
        ['What is a peer-to-peer review?', 'A peer-to-peer review is a phone call between the treating physician and the payer’s medical director or physician reviewer, usually after a prior authorization or medical necessity denial. The treating physician explains why the service is needed, and the reviewer can reverse the decision on the call.'],
        ['Who has to be on a peer-to-peer call?', 'The treating physician or another qualified clinician, depending on the payer’s rules. Our team requests the call, prepares the case brief, handles scheduling and follow-up, so the physician’s time is spent only on the conversation itself.'],
        ['How fast do payers have to decide on prior authorization?', 'Under the CMS Interoperability and Prior Authorization final rule (CMS-0057-F), starting January 1, 2026, Medicare Advantage, Medicaid, CHIP and marketplace plans must decide within 72 hours for expedited requests and 7 calendar days for standard requests, and give a specific reason when they deny.'],
        ['What if the peer-to-peer doesn’t overturn the denial?', 'Then we move to a formal written appeal with the documentation and the reviewer’s stated reason, inside the payer’s appeal window. Many payers also offer an external review after internal appeals are used up.'],
      ],
    },
    hero: {
      lines: ['Denied care, argued.', 'Approved on the call.'],
      bullets: ['Calls requested the day a denial lands', 'A one-page brief for every physician', 'Followed through to the approval'],
      alts: ['A physician on a video call at a desk', 'A doctor reviewing a case on a tablet'],
      live: { icon: 'phone', title: 'UHC medical director · Dr. Reed', live: 'Peer-to-peer call', meter: 'wave', right: '06:38', foot: 'Lumbar MRI · CO-50 · case brief sent', pending: 'Presenting…', done: 'Approved' },
      ring: { value: 74, label: 'Overturned on peer review', delta: 'Up from 52%' },
      bars: { label: 'Approvals this quarter', value: 63 },
    },
    doc: {
      eyebrow: '/ How we prepare a case',
      lines: ['From denial', 'to approval.'],
      lead: 'Each line below is one step in a real peer-to-peer timeline. Pick one to see what we do so the physician walks in prepared.',
      steps: [['Request', 'The call, same day'], ['Brief', 'One page against payer criteria'], ['Schedule', 'Around the physician'], ['Call', 'Physician to physician'], ['Close', 'Approval on file or appeal']],
      doc: {
        title: 'Peer-to-peer case file', meta: 'Patient A. Kim · Lumbar MRI 72148 · UHC', side: 'Sample Orthopedic Group\nPlano, TX',
        cols: [{ label: 'Day', w: '6rem' }, { label: 'Step', w: 'minmax(0,1fr)' }, { label: 'Owner', w: '10rem', hideSm: true }],
        tagLabel: 'Status',
        rows: [
          { cells: ['Day 0', 'Prior auth denied, not medically necessary', 'Payer'], tag: 'CO-50', kind: 'Denial', quote: 'The payer says the record doesn’t meet its criteria for an MRI.', fix: ['Read the stated reason and criteria', 'Check the payer’s peer-to-peer window', 'Request the call the same day'], route: ['Next', 'Call requested'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['Day 0', 'Peer-to-peer requested', 'AffinityCore Billers'], tag: 'Sent', kind: 'Request', quote: 'The call is requested inside the payer’s window, with a reference number.', fix: ['Call or use the payer portal', 'Record the reference number', 'Offer times that suit the physician'], route: ['Next', 'Scheduling'] },
          { cells: ['Day 1', 'Case brief written', 'AffinityCore Billers'], tag: 'Brief', kind: 'Preparation', quote: 'One page that matches the record to each line of the payer’s policy.', fix: ['Pull notes, imaging and therapy history', 'Quote the payer’s own criteria', 'List the three points to make'], route: ['Next', 'Physician review'] },
          { cells: ['Day 2', 'Call scheduled with medical director', 'Payer'], tag: 'Booked', kind: 'Scheduling', quote: 'A set time with the payer’s reviewer, on the physician’s calendar.', fix: ['Confirm the time and dial-in', 'Send the brief to the physician', 'Remind the morning of the call'], route: ['Next', 'The call'] },
          { cells: ['Day 3', 'Physician presents the case', 'Your physician'], tag: 'Call', kind: 'Peer-to-peer', quote: 'Fifteen minutes, physician to physician, built on the brief.', fix: ['Lead with what meets the criteria', 'Answer the reviewer’s concern directly', 'Ask for the decision on the call'], route: ['Next', 'Decision'] },
          { cells: ['Day 3', 'Denial reversed, auth on file', 'Payer'], tag: 'Approved', kind: 'Outcome', quote: 'The reviewer reversed the denial and issued the authorization.', fix: ['Get the auth number in writing', 'Add it to the order and the claim', 'Schedule the patient'], route: ['Result', 'Service covered'] },
        ],
        foot: ['3 days · 15 minutes of physician time', 'Approved'],
      },
      note: 'Illustrative case. Peer-to-peer windows and rules vary by payer.',
    },
    lens: { eyebrow: '/ Peer reviews by specialty', lines: ['Every specialty fights', 'different denials.'], lead: 'Imaging, surgery, infusions and therapy each meet their own payer criteria. Pick your specialty to see what we prepare for.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us peer reviews.'],
      lead: 'Hand us peer-to-peer preparation on its own, or let us run prior auths and denials end to end so fewer cases need a call.',
      models: [
        { tag: 'Peer-to-peer only', title: 'We prepare every call', body: 'Your physicians take the calls. We request, brief, schedule and follow through.', points: ['A dedicated clinical reviewer', 'Calls requested the same day', `Fee per case ${C}`, 'Outcome report by payer'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'Peer reviews inside billing', body: 'Prior auths, denials and peer-to-peers handled by one team.', points: [`No separate per-case fee ${C}`, 'Auths checked before the service', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Peer-to-peer queue', sort: 'By window', rows: [['UHC', 'Lumbar MRI · Dr. Reed', 'Approved'], ['AET', 'Knee arthroscopy · Dr. Lee', 'Booked'], ['CIG', 'Infusion · Dr. Shah', 'Brief'], ['HUM', 'PET scan · Dr. Ortiz', 'Requested']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own payer portal logins.', 'Open denials checked for peer-to-peer windows.', 'First calls prepared and scheduled.', 'Overturn rate by payer and service.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['74%', `of denials overturned on peer review ${C}`], ['15 min', `of physician time per case, on average ${C}`], ['3 days', `from denial to decision, on average ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },
];
