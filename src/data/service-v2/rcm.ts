/**
 * Revenue Cycle Management, service page v2 (preview at /services/revenue-cycle-management-2/, noindex).
 * Content for the new SEO folds from the Dec 2026 service-page research:
 * scope table, timeline, reference library, specialty notes, in-house ledger, benchmarks, who it's for.
 * Anything marked CONFIRM is a placeholder figure or promise waiting on the client (see docs/CONTENT-TO-CONFIRM.md).
 */

export type ScopeItem = { title: string; body: string };
export type Stop = { day: string; title: string; body: string };
export type RefCard = { code: string; title: string; means: string; fix: string; prevent: string };
export type RefTab = { id: string; label: string; cards: RefCard[] };
export type SpecNote = { slug: string; name: string; body: string };
export type LedgerRow = { topic: string; inHouse: string; inHouseNote: string; us: string; usNote: string };
export type Kpi = { code: string; name: string; means: string; formula: string; target: string; dir: 'up' | 'down'; /** 0–1 position of the target on the gauge */ at: number; cadence: string };
export type Who = { size: string; title: string; body: string; points: string[] };

export const RCM_V2 = {
  hero: {
    title: ['Revenue cycle management,', 'one team end to end.'] as [string, string],
    accent: 'end',
  },

  scope: {
    eyebrow: '/ What’s included',
    lines: ['What our revenue cycle', 'management service covers.'],
    lead: 'Every step from the first eligibility check to the last patient payment, run by one team. Here is what is in the monthly fee, what we add when you ask, and what stays with your practice.',
    included: [
      { title: 'Eligibility and benefits verification', body: 'Coverage, copays and authorization needs are checked before the visit, so the claim starts clean.' },
      { title: 'Credentialing and payer enrollment', body: 'New providers enrolled, CAQH kept current and revalidations tracked, so nobody sees patients out of network by mistake.' },
      { title: 'Charge entry and certified coding', body: 'Encounters coded by certified coders the same day, with modifiers and units checked against the note.' },
      { title: 'Claim scrubbing and submission', body: 'Payer-specific edits run before a claim leaves, and rejections are fixed within a day.' },
      { title: 'Payment posting and reconciliation', body: 'ERAs and paper EOBs posted line by line and matched to deposits, so underpayments show up.' },
      { title: 'Denial management and appeals', body: 'Every denial worked to paid or closed, with the root cause fixed upstream.' },
      { title: 'A/R follow-up', body: 'Open claims chased by age and value until they pay, with nothing left past 120 days without a reason.' },
      { title: 'Patient statements and balance questions', body: 'Clear statements and a team that answers billing calls in your time zone.' },
      { title: 'Monthly KPI report and review call', body: 'One report with each number against target, what moved it and what we do next.' },
    ] as ScopeItem[],
    onRequest: ['Coding and billing audits', 'Fee schedule and payer contract review', 'Old A/R cleanup from a previous biller', 'Prior authorization for high-volume services'],
    notIncluded: ['Clinical documentation itself', 'Collections agency referrals', 'Legal disputes with payers'],
  },

  timeline: {
    eyebrow: '/ The first 90 days',
    lines: ['How the switch to our', 'RCM team runs, day by day.'],
    lead: 'Handing over the revenue cycle is planned work, not a leap. Most practices see the first clean claims in week two and a full month of reporting by day 60.',
    stops: [
      { day: 'Day 0', title: 'Baseline from your data', body: 'We pull 12 months of claims and payments and measure days in A/R, denial rate and net collections.' },
      { day: 'Day 7', title: 'Access and payer setup', body: 'EHR and clearinghouse access, ERA and EFT enrollment checked, scrubber rules set for your top payers.' },
      { day: 'Day 14', title: 'First claims go out', body: 'New charges move to our team. Open A/R is sorted by age and value and worked from the top.' },
      { day: 'Day 30', title: 'First monthly report', body: 'Your KPIs against baseline and target, the top denial reasons and what we changed to stop them.' },
      { day: 'Day 90', title: 'Steady state', body: 'Old A/R worked down, front-end fixes in place, and a month-on-month trend you can hold us to.' },
    ] as Stop[],
    cadence: [
      ['Daily', 'Charges, claims and rejections'],
      ['Weekly', 'Denials and A/R follow-up'],
      ['Every 2 weeks', 'Status note to your office'],
      ['Monthly', 'KPI report and review call'],
    ],
    note: 'Typical timeline. Your plan is set after the assessment.', // CONFIRM day markers with the client
  },

  library: {
    eyebrow: '/ RCM reference',
    lines: ['The codes, forms and terms', 'we work with every day.'],
    lead: 'A short reference to the denial codes, enrollment forms and revenue cycle terms that come up most. Search it, or skim the tab you need.',
    tabs: [
      {
        id: 'codes', label: 'Denial codes',
        cards: [
          { code: 'CO-16', title: 'Claim lacks information', means: 'The payer needs data that is missing or invalid, such as a referring NPI or a date.', fix: 'We read the remark code, add the missing field and resubmit as a corrected claim.', prevent: 'A scrubber rule for that payer catches the gap before the next claim.' },
          { code: 'CO-197', title: 'No prior authorization', means: 'The service needed approval before it was done and none is on file.', fix: 'We check for a retro authorization and appeal with notes where the payer allows it.', prevent: 'Authorization needs are checked at scheduling for that service and payer.' },
          { code: 'CO-50', title: 'Not medically necessary', means: 'The payer does not think the diagnosis supports the service.', fix: 'We match the note to the payer’s coverage policy and appeal with the documentation.', prevent: 'Coders flag diagnosis–procedure pairs that fail the local coverage rules.' },
          { code: 'CO-4', title: 'Modifier missing or wrong', means: 'The procedure needs a modifier, or the one billed does not fit.', fix: 'We correct the modifier against the note and resubmit.', prevent: 'Modifier edits by payer, reviewed with the coder who missed it.' },
          { code: 'CO-29', title: 'Timely filing limit passed', means: 'The claim reached the payer after its filing deadline.', fix: 'We appeal with proof of the first submission when one exists.', prevent: 'Claims go out daily, and a clock tracks each payer’s limit.' },
          { code: 'CO-97', title: 'Bundled into another service', means: 'The payer counts the service as part of another one on the same claim.', fix: 'We check the edit pair and appeal or add a modifier where the work was separate.', prevent: 'NCCI edits run before submission.' },
          { code: 'PR-1', title: 'Deductible', means: 'Not a true denial. The amount moves to the patient’s deductible.', fix: 'We bill the patient correctly and answer their questions.', prevent: 'Deductible status is shown to the front desk before the visit.' },
          { code: 'CO-22', title: 'Another payer is primary', means: 'Coordination of benefits shows another plan should pay first.', fix: 'We confirm the order with the patient and bill the right payer.', prevent: 'Coverage order is checked at every eligibility run.' },
        ],
      },
      {
        id: 'forms', label: 'Forms and systems',
        cards: [
          { code: 'CMS-1500', title: 'Professional claim form', means: 'The standard claim for physician and outpatient services, sent electronically as an 837P.', fix: 'Every box is filled from the chart and checked by payer rules.', prevent: 'Templates per payer keep recurring fields right.' },
          { code: 'CMS-855I', title: 'Medicare enrollment for individuals', means: 'The application a provider files to bill Medicare.', fix: 'We prepare and track it in PECOS to an effective date.', prevent: 'Revalidation dates are tracked so billing never lapses.' },
          { code: 'CAQH', title: 'CAQH ProView profile', means: 'The shared profile most commercial payers read for credentialing.', fix: 'We build and attest it, and keep documents current.', prevent: 'Re-attestation every 120 days is on our calendar, not yours.' },
          { code: 'ERA 835', title: 'Electronic remittance advice', means: 'The payer’s electronic explanation of what it paid and why.', fix: 'We post every line and flag underpayments against your fee schedule.', prevent: 'ERA enrollment with each payer is checked at setup.' },
          { code: 'NPI', title: 'National Provider Identifier', means: 'The 10-digit ID for a provider (type 1) or an organization (type 2).', fix: 'We confirm the right NPI is on each claim line.', prevent: 'Rendering and billing NPIs are mapped once, at setup.' },
          { code: 'EFT', title: 'Electronic funds transfer', means: 'Direct deposit of payer payments, paired with the ERA.', fix: 'We match each deposit to its remittance.', prevent: 'Unmatched deposits are reviewed weekly.' },
        ],
      },
      {
        id: 'terms', label: 'RCM terms',
        cards: [
          { code: 'A/R', title: 'Accounts receivable', means: 'Money billed but not yet collected, usually grouped by age.', fix: 'We work it from the oldest and largest balances down.', prevent: 'Clean claims keep new A/R from ageing.' },
          { code: 'NCR', title: 'Net collection rate', means: 'The share of collectible money you actually collect.', fix: 'We find the gaps: write-offs, underpayments and unworked denials.', prevent: 'Monthly tracking against a 95%+ target.' },
          { code: 'FPY', title: 'First-pass yield', means: 'The share of claims paid on first submission.', fix: 'We fix the claims that failed and the rule that let them through.', prevent: 'Scrubber rules grow from each month’s denials.' },
          { code: 'COB', title: 'Coordination of benefits', means: 'The order in which two or more plans pay for one patient.', fix: 'We correct the order and rebill.', prevent: 'Checked at each eligibility run.' },
          { code: 'LCD', title: 'Local coverage determination', means: 'A Medicare contractor’s rule for when a service is covered in its region.', fix: 'Appeals cite the LCD and the note that meets it.', prevent: 'Coders check LCDs for high-volume services.' },
          { code: 'EOB', title: 'Explanation of benefits', means: 'The paper or PDF version of what a payer paid, often sent to patients too.', fix: 'Paper EOBs are posted by hand and checked like ERAs.', prevent: 'We move payers to ERA where we can.' },
        ],
      },
    ] as RefTab[],
  },

  specialties: {
    eyebrow: '/ By specialty',
    lines: ['Revenue cycle management', 'for your specialty.'],
    lead: 'The cycle is the same. Where it breaks is not. Here is what we watch most closely in six of the specialties we bill.',
    notes: [
      { slug: 'cardiology', name: 'Cardiology', body: 'Cardiology claims fail on modifiers for imaging and procedures done the same day, and on prior authorization for stress tests and echoes. We check modifier 26 and TC splits and authorization status before the claim goes out, and track remote monitoring by device period.' },
      { slug: 'mental-health', name: 'Mental health', body: 'Behavioral health is mostly time-based codes, session limits and authorizations that run out mid-treatment. We track visits used against each authorization and flag the renewal before the last session, so therapy is never done unpaid.' },
      { slug: 'orthopedics', name: 'Orthopedics', body: 'Orthopedics brings global surgical periods, implants and DME. We check that post-op visits inside the global period are not billed, that separate problems carry modifier 24 or 25, and that implant invoices are attached where payers ask.' },
      { slug: 'anesthesia', name: 'Anesthesia', body: 'Anesthesia is billed by base units plus time. We check start and stop times against the record, medical direction modifiers and concurrency, because a few minutes per case adds up over a month.' },
      { slug: 'internal-medicine', name: 'Internal medicine', body: 'Internal medicine runs on E/M levels, chronic care management and annual wellness visits. We code E/M to medical decision making and make sure care management time is documented and billed each month.' },
      { slug: 'radiology', name: 'Radiology', body: 'Radiology depends on authorization for advanced imaging and on the professional and technical split. We check authorizations by CPT and payer and make sure each read is billed by the right entity.' },
    ] as SpecNote[],
  },

  ledger: {
    eyebrow: '/ In-house vs outsourced',
    lines: ['In-house billing vs', 'outsourced revenue cycle management.'],
    lead: 'Both can work. The difference is who covers the gaps when someone is out, a payer changes a rule, or A/R starts to age.',
    rows: [
      { topic: 'Staffing', inHouse: 'One or two billers', inHouseNote: 'Vacations, sick days and turnover stop the work.', us: 'A team of 30+', usNote: 'Specialists cover each other, so claims go out every day.' },
      { topic: 'Specialty knowledge', inHouse: 'Learned on the job', inHouseNote: 'Payer rule changes are found through denials.', us: 'Coders by specialty', usNote: 'Payer and LCD changes are tracked before they cost you.' },
      { topic: 'Cost', inHouse: 'Salaries, benefits, software', inHouseNote: 'Fixed cost whether collections go up or down.', us: 'One monthly fee', usNote: 'Tied to what we collect, so our incentive matches yours.' },
      { topic: 'Credentialing', inHouse: 'Done between other tasks', inHouseNote: 'Outsourced credentialing alone runs $250–$600 per provider to start, then $66–$129 a month (MGMA).', us: 'Included', usNote: 'Enrollment and revalidation tracked with the rest of the cycle.' },
      { topic: 'Reporting', inHouse: 'Whatever the PM system shows', inHouseNote: 'Numbers without context or targets.', us: 'Monthly KPI report', usNote: 'Each number against target, with what we did about it.' },
      { topic: 'Compliance', inHouse: 'Your policies', inHouseNote: 'Audits and training are on you.', us: 'HIPAA, BAA with every client', usNote: 'Access controls and audits run on our side too.' },
    ] as LedgerRow[],
    source: { label: 'MGMA, credentialing costs', href: 'https://www.mgma.com/articles/navigating-the-credentialing-gauntlet-key-actions-for-revenue-cycle-management' },
  },

  kpis: {
    eyebrow: '/ Benchmarks',
    lines: ['The revenue cycle KPIs', 'we report against.'],
    lead: 'Five numbers tell you whether a revenue cycle is healthy. These are the targets most practices aim for, and the ones your monthly report shows.',
    items: [
      { code: 'NCR', name: 'Net collection rate', means: 'How much of the money you could collect, you do collect.', formula: 'Payments ÷ (charges − contractual adjustments)', target: '95% or higher', dir: 'up', at: 0.86, cadence: 'Monthly' },
      { code: 'DAR', name: 'Days in A/R', means: 'How long, on average, a dollar takes to come in.', formula: 'Total A/R ÷ average daily charges', target: 'Under 40 days', dir: 'down', at: 0.34, cadence: 'Monthly' },
      { code: 'FPY', name: 'Clean claim rate', means: 'Claims accepted and paid without rework on the first try.', formula: 'Claims paid on first pass ÷ claims submitted', target: '95% or higher', dir: 'up', at: 0.88, cadence: 'Weekly' },
      { code: 'DEN', name: 'Denial rate', means: 'The share of claims a payer turns down.', formula: 'Denied claims ÷ claims submitted', target: 'Under 5%', dir: 'down', at: 0.2, cadence: 'Weekly' },
      { code: '120+', name: 'A/R over 120 days', means: 'Old money that gets harder to collect every week.', formula: 'A/R over 120 days ÷ total A/R', target: 'Under 12%', dir: 'down', at: 0.24, cadence: 'Monthly' },
    ] as Kpi[],
    note: 'Common industry targets. Your report sets targets from your own baseline.', // CONFIRM targets with the client
  },

  who: {
    eyebrow: '/ Who it’s for',
    lines: ['Revenue cycle management', 'for practices of every size.'],
    lead: 'We bill for solo providers and for groups with dozens of locations. The work is the same; what changes is how it is organised.',
    cards: [
      { size: '1–3 providers', title: 'Solo and small practices', body: 'No billing department, or one person doing it all. We become that department.', points: ['One named account manager', 'Front desk eligibility support', 'Plain monthly report'] },
      { size: '4–20 providers', title: 'Group practices', body: 'An office manager stretched across billing, staffing and payers. We take the cycle off their desk.', points: ['Provider-level reporting', 'Credentialing for new hires', 'Payer-by-payer denial trends'] },
      { size: '20+ providers', title: 'Multi-location groups', body: 'Several sites, specialties and tax IDs. We keep one standard across all of them.', points: ['Location and specialty dashboards', 'Dedicated pod of specialists', 'Quarterly business review'] },
    ] as Who[],
    states: ['texas', 'florida', 'california', 'new-york', 'pennsylvania'],
  },

  byline: { by: 'AffinityCore revenue cycle team', reviewer: 'Certified coder, CPC', updated: 'December 3, 2026' }, // CONFIRM reviewer name and credential

  faqs: [
    ['What is revenue cycle management?', 'Revenue cycle management is every step between a patient booking a visit and the practice being paid in full: eligibility, credentialing, coding, claims, posting, denials, A/R and patient billing. An RCM service runs those steps for you.'],
    ['What is the difference between medical billing and RCM?', 'Medical billing is the claims part: submitting, posting and following up. Revenue cycle management also covers the work before the claim, such as eligibility, credentialing and coding, and the reporting that ties it together.'],
    ['How much does outsourced revenue cycle management cost?', 'Most RCM services charge a percentage of what they collect, so the fee rises and falls with your revenue. We quote after the free assessment, once we know your volume, payers and specialties.'],
    ['How long does it take to switch to AffinityCore?', 'Most practices hand over new claims within two weeks and get their first monthly report around day 30. Old A/R from a previous biller is worked in parallel.'],
    ['Will we lose money during the switch?', 'No. Your current biller keeps working old claims while we take new ones, and we track every open claim through the handover so nothing is dropped.'],
    ['Do we have to change our EHR or practice management system?', 'No. We work inside the systems you already use, with our own logins and an audit trail.'],
    ['Which KPIs will you report?', 'Net collection rate, days in A/R, clean claim rate, denial rate and A/R over 120 days, each against a target, plus the actions behind any change.'],
    ['Is our patient data safe?', 'Yes. We sign a BAA with every client, use role-based access and keep work inside your systems where possible.'],
    ['Can you take over just part of the cycle?', 'Yes. Many practices start with denials or A/R and hand over the rest later. The full cycle works best because one team sees cause and effect.'],
  ] as string[][],
};
