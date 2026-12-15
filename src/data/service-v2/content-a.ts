/**
 * v2 content: credentialing, charge entry, medical coding, medical billing, payment posting.
 * Facts used in FAQs, with sources (checked Dec 2026):
 * - CAQH ProView re-attestation every 120 days (180 in Illinois): CAQH guidance, payer manuals (Priority Health, BCBSM).
 * - Medicare enrollment revalidation every 5 years: CMS Revalidations page; 42 CFR 424.515.
 * - Medicare timely filing: 12 months / 1 calendar year from date of service: CMS Pub. 100-04 ch.1 §70; Medicare.gov.
 * - NCCI PTP edits updated quarterly by CMS: cms.gov NCCI PTP edits page.
 * - 2021 office/outpatient E/M: level chosen by MDM or total time: AMA CPT, AAFP FPM (Nov 2020).
 * Hero numbers, proof stats, pricing and timelines are illustrative until confirmed (docs/CONTENT-TO-CONFIRM.md).
 */
import type { ServiceV2 } from './types';

export type Draft = Omit<ServiceV2, 'hero'> & { hero: Omit<ServiceV2['hero'], 'top' | 'bottom'> & { alts: [string, string] } };
const C = '[Confirm with Affinity Core]';
const THIRTY = (a: string, b: string, c: string, d: string): [string, string, string][] => [
  ['Days 1–3', 'Access and BAA', a], ['Week 1', 'Work sorted', b], ['Week 2', 'First results', c], ['Day 30', 'First report', d],
];

export const CONTENT_A: Draft[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'credentialing',
    seo: {
      title: 'Medical Credentialing & Payer Enrollment Services | AffinityCore Billers',
      description: 'Provider credentialing and payer enrollment for U.S. practices: CAQH, PECOS, Medicaid and commercial plans, tracked to in-network and kept current.',
      h1: 'Credentialing and payer enrollment services',
      opening: 'AffinityCore Billers’ credentialing services get your providers in-network with every payer you bill. U.S.-based specialists build the CAQH profile, file each enrollment, follow up until the contract is signed, and keep every attestation and revalidation current.',
      workTitle: 'What our credentialing services include.',
      faqs: [
        ['What is the difference between credentialing and payer enrollment?', 'Credentialing is the payer checking a provider’s licenses, training, board certification and history. Enrollment is getting the provider loaded into that payer’s system with a contract and an effective date, so claims pay at in-network rates. You need both before the first claim goes out.'],
        ['How long does payer enrollment take?', 'It varies by payer and state. Once the CAQH profile is complete and attested, commercial plans and Medicaid commonly take 60 to 120 days or more to review, approve and load a provider. We start the slowest payers first and follow up on every application weekly.'],
        ['How often does a CAQH profile need to be re-attested?', 'Every 120 days (every 180 days in Illinois). If the window lapses, the profile expires and payers can’t use it for credentialing or recredentialing until it’s attested again. We re-attest ahead of the deadline and refresh expiring licenses and insurance certificates first.'],
        ['How often do Medicare providers have to revalidate enrollment?', 'Generally every five years, according to CMS (every three years for DMEPOS suppliers), and CMS can request off-cycle revalidations. We track each provider’s revalidation due date in PECOS so billing privileges don’t lapse.'],
      ],
    },
    hero: {
      lines: ['In-network sooner.', 'Every payer, every provider.'],
      bullets: ['CAQH built, attested and kept current', 'Every application followed up weekly', 'Revalidations tracked before they lapse'],
      alts: ['A clinician in scrubs with a hospital ID badge', 'A provider’s lab coat with a credential badge'],
      live: { icon: 'badge', title: 'Aetna enrollment · Dr. Reed', live: 'Application in review', meter: 'progress', foot: 'Day 34 of the payer’s review', pending: 'Following up…', done: 'Approved' },
      ring: { value: 80, label: 'Payers in-network', delta: '4 of 5 approved' },
      bars: { label: 'Days to in-network', value: 47, suffix: ' days' },
    },
    doc: {
      eyebrow: '/ How we credential',
      lines: ['One tracker,', 'every payer’s status.'],
      lead: 'Credentialing stalls in the gaps between payers. Each line below is one enrollment for one provider; pick it to see where it stands and what we do next.',
      steps: [['Collect', 'Licenses, DEA, board, malpractice'], ['Profile', 'CAQH built and attested'], ['File', 'Applications to every payer'], ['Chase', 'Weekly follow-up to approval'], ['Maintain', 'Re-attest and revalidate on time']],
      doc: {
        title: 'Enrollment tracker', meta: 'Dr. M. Reed, MD · NPI 1234567893', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Payer', w: '11rem' }, { label: 'Step', w: 'minmax(0,1fr)' }, { label: 'Days', w: '7rem', right: true, hideSm: true }],
        tagLabel: 'Status',
        rows: [
          { cells: ['Medicare', 'PECOS · 855I + 855R', '38'], tag: 'Approved', kind: 'Medicare', quote: 'Enrolled with an effective date, so claims from that date can be billed.', fix: ['File 855I and 855R in PECOS', 'Answer the MAC’s development letter fast', 'Load the PTAN into your PM system'], route: ['Next', 'Revalidation in 5 years'], rel: ['Medicare contractors by state', '/states'] },
          { cells: ['Medicaid TX', 'State portal · MCO links', '52'], tag: 'In review', kind: 'Medicaid', quote: 'The state is reviewing the application before the managed care plans can contract.', fix: ['Submit with every supporting document', 'Call the enrollment line weekly', 'Start each MCO contract the day it’s approved'], route: ['Next', 'MCO contracts'] },
          { cells: ['Aetna', 'Credentialing committee', '34'], tag: 'Applied', kind: 'Commercial', quote: 'The application is in; the credentialing committee hasn’t ruled yet.', fix: ['Confirm CAQH access was granted', 'Follow up by reference number', 'Escalate past the payer’s stated timeline'], route: ['Next', 'Contract and load date'] },
          { cells: ['BCBS', 'CAQH re-attestation', '—'], tag: 'Attest', kind: 'CAQH', quote: 'The CAQH profile is due for its 120-day attestation.', fix: ['Refresh expiring documents', 'Review and attest the profile', 'Confirm payer access is still granted'], route: ['Deadline', 'Every 120 days'] },
          { cells: ['UHC', 'Contract sent for signature', '61'], tag: 'Contract', kind: 'Commercial', quote: 'Credentialing passed; the participation agreement is waiting on your signature.', fix: ['Check the fee schedule before signing', 'Return the signed agreement', 'Get the effective date in writing'], route: ['Next', 'Load into the PM system'], rel: ['Payment posting', '/services/payment-posting'] },
          { cells: ['Cigna', 'Loaded · effective 09/01', '44'], tag: 'Live', kind: 'Commercial', quote: 'In-network and loaded, so claims pay at the contracted rate.', fix: ['Verify the provider shows in the directory', 'Send a test claim', 'Calendar recredentialing'], route: ['Next', 'Recredential in about 3 years'] },
        ],
      },
      note: 'Illustrative tracker. Timelines vary by payer and state.',
    },
    lens: { eyebrow: '/ Credentialing by specialty', lines: ['Every specialty has', 'its own paperwork.'], lead: 'Board certifications, facility privileges and payer panels differ by specialty. Pick yours to see where its claims tend to get stuck.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us credentialing.'],
      lead: 'Hand us credentialing on its own, or as part of running your billing so enrollments and claims stay in step.',
      models: [
        { tag: 'Credentialing only', title: 'We run every enrollment', body: 'New providers, new locations and every payer you want to add, tracked to approval.', points: ['A dedicated credentialing specialist', 'CAQH and PECOS kept current', `Flat fee per provider ${C}`, 'Weekly status report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'Credentialing inside billing', body: 'Enrollments and claims handled by one team, so nothing bills before a provider is live.', points: [`No separate credentialing fee ${C}`, 'Claims held until the effective date', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Enrollment queue', sort: 'By go-live', rows: [['MCR', 'Medicare · Dr. Reed', 'Approved'], ['AET', 'Aetna · Dr. Shah', 'Day 34'], ['UHC', 'UHC · Dr. Lee', 'Contract'], ['CIG', 'Cigna · Dr. Ortiz', 'Applied']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and collect every provider document.', 'CAQH profiles built or cleaned up and attested.', 'Applications filed with every payer, slowest first.', 'A status report for every provider and payer.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['47 days', `average to in-network across payers ${C}`], ['0', `lapsed CAQH attestations ${C}`], ['5', `payers enrolled per new provider ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'charge-entry',
    seo: {
      title: 'Medical Charge Entry Services for Practices | AffinityCore Billers',
      description: 'Charge entry for U.S. medical practices: every service on the superbill entered with the right codes, modifiers, units and diagnosis pointers within 24 hours.',
      h1: 'Medical charge entry services',
      opening: 'AffinityCore Billers’ charge entry services turn every visit into a clean claim line. U.S.-based specialists enter each service from the superbill with the right codes, modifiers, units and diagnosis links, and flag anything missing before the claim leaves.',
      workTitle: 'What our charge entry services include.',
      faqs: [
        ['What is charge entry in medical billing?', 'Charge entry is entering each billable service from the encounter or superbill into the practice management system as a claim line: CPT or HCPCS code, modifiers, units, charge amount, place of service, and the diagnosis codes that support it. Errors here become denials later.'],
        ['How soon should charges be entered after a visit?', 'As soon as the documentation is complete. Medicare requires claims to be filed within 12 months (one calendar year) of the date of service, and many commercial plans allow less, so charges that sit unentered can age out. We aim to enter charges within 24 hours of the signed note.'],
        ['What do you check during charge entry?', 'That every service documented was billed, each line points to a supporting diagnosis, modifiers and units match the note, the provider and place of service are right, and the patient’s coverage was active. Anything unclear goes back to your team the same day.'],
        ['Can you enter charges directly in our EHR?', 'Yes. We work in your EHR or practice management system with our own logins, so charges post where your team already looks.'],
      ],
    },
    hero: {
      lines: ['Every visit billed.', 'Nothing left on the superbill.'],
      bullets: ['Charges entered within 24 hours', 'Codes, modifiers and units checked', 'Missing charges caught every day'],
      alts: ['A provider typing at a keyboard beside a health summary', 'A clinician filling in a medical form next to a laptop'],
      live: { icon: 'file', title: 'Superbill batch · 42 visits', live: 'Entering charges', meter: 'progress', foot: 'Tuesday clinic · 3 providers', pending: 'Entering…', done: 'All entered' },
      ring: { value: 99, label: 'Entered within 24 hours', delta: 'Lag down from 4 days' },
      bars: { label: 'Charges entered this week', value: 1284 },
    },
    doc: {
      eyebrow: '/ How we enter charges',
      lines: ['From superbill', 'to clean claim lines.'],
      lead: 'Each line below came off one day’s superbills. Pick one to see what we checked before it became a claim line.',
      steps: [['Capture', 'Superbills and notes pulled daily'], ['Reconcile', 'Schedule vs. charges, nothing missed'], ['Enter', 'Codes, modifiers, units, pointers'], ['Check', 'Coverage and edits before release'], ['Release', 'Clean lines to the claim queue']],
      doc: {
        title: 'Superbill · daily batch', meta: 'DOS 09/12/26 · 3 providers · 42 visits', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'CPT', w: '8rem' }, { label: 'Service', w: 'minmax(0,1fr)' }, { label: 'Units', w: '6rem', right: true, hideSm: true }, { label: 'Charge', w: '9rem', right: true, hideSm: true }],
        tagLabel: 'Check',
        rows: [
          { cells: ['99214', 'Office visit, established', '1', '$186'], tag: 'Mod 25', kind: 'Modifier', quote: 'A significant, separate visit on the same day as a procedure needs modifier 25.', fix: ['Confirm the note supports a separate service', 'Add modifier 25 to the E/M line', 'Point it to its own diagnosis'], route: ['Result', 'Paid with the procedure'], rel: ['Medical coding', '/services/medical-coding'] },
          { cells: ['93000', 'ECG with interpretation', '1', '$74'], tag: 'Dx linked', kind: 'Diagnosis pointer', quote: 'Every line has to point to the diagnosis that justifies it.', fix: ['Read the indication in the order', 'Link the line to that ICD-10 code', 'Check the payer’s covered diagnoses'], route: ['Result', 'Medical necessity met'] },
          { cells: ['J1885', 'Ketorolac injection', '2', '$22'], tag: 'Units', kind: 'Units', quote: 'Drug codes bill per unit of the HCPCS description, not per vial.', fix: ['Read the dose given in the note', 'Convert to HCPCS billing units', 'Add the NDC where the payer requires it'], route: ['Result', 'Paid at the full dose'] },
          { cells: ['93306', 'Echo, complete', '1', '$1,240'], tag: 'Auth', kind: 'Prior auth', quote: 'The payer requires an approval number on the claim for this service.', fix: ['Find the auth in the portal or EHR', 'Add it to the claim', 'Hold the line if none exists'], route: ['Result', 'No CO-197 later'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['36415', 'Venipuncture', '1', '$12'], tag: 'Found', kind: 'Missed charge', quote: 'The draw was documented but never made it onto the superbill.', fix: ['Reconcile orders against charges', 'Add the missing line', 'Tell the clinic which field was skipped'], route: ['Result', 'Revenue recovered'] },
          { cells: ['99204', 'New patient visit', '1', '$310'], tag: 'Eligible', kind: 'Coverage', quote: 'Coverage was checked for the date of service before the claim was built.', fix: ['Run eligibility for the DOS', 'Fix the subscriber ID or plan', 'Bill the right primary'], route: ['Result', 'No CO-27 later'] },
        ],
        foot: ['42 visits · 118 lines', '0 held'],
      },
      note: 'Illustrative batch. Payer rules vary.',
    },
    lens: { eyebrow: '/ Charge entry by specialty', lines: ['Every specialty bills', 'a different superbill.'], lead: 'Procedures, drugs and modifiers change with what you do. Pick your specialty to see what we watch for.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us charge entry.'],
      lead: 'Hand us charge entry on its own, or let us run billing end to end so charges, claims and payments stay in one place.',
      models: [
        { tag: 'Charge entry only', title: 'We enter every charge', body: 'Your team sees patients and signs notes. We enter and reconcile every charge daily.', points: ['A dedicated charge entry specialist', 'Charges entered within 24 hours', `Fee per claim line ${C}`, 'Daily missed-charge report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'Charge entry inside billing', body: 'Charges flow straight into scrubbed claims, so nothing sits between steps.', points: [`No separate charge entry fee ${C}`, 'Claims scrubbed against payer rules', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Today’s batch', sort: 'By provider', rows: [['DR R', 'Dr. Reed · 18 visits', 'Entered'], ['DR S', 'Dr. Shah · 14 visits', '12 of 14'], ['DR L', 'Dr. Lee · 10 visits', 'Queued'], ['HOLD', 'Missing note · 1 visit', 'Flagged']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own EHR and PM logins.', 'Unbilled visits reconciled against the schedule.', 'Daily entry running, with a missed-charge report.', 'Charge lag and missed-charge totals by provider.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['24 hours', `from signed note to entered charge ${C}`], ['3.2%', `of visits had a missed charge recovered ${C}`], ['99%', `of lines clean on first entry ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'medical-coding',
    seo: {
      title: 'Medical Coding Services for Physician Practices | AffinityCore Billers',
      description: 'Certified medical coding for U.S. practices: CPT, HCPCS and ICD-10-CM assigned from the documentation, E/M levels by MDM or time, NCCI edits checked.',
      h1: 'Medical coding services',
      opening: 'AffinityCore Billers’ medical coding services assign the codes your documentation supports, no more and no less. Certified coders read every note, choose CPT, HCPCS and ICD-10-CM codes, set E/M levels by decision making or time, and check edits before the claim goes out.',
      workTitle: 'What our medical coding services include.',
      faqs: [
        ['What do medical coders do?', 'Medical coders read the provider’s documentation and translate it into standard codes: CPT and HCPCS for what was done, ICD-10-CM for why it was done, plus any modifiers. The codes drive what the payer pays, so they have to match the note exactly.'],
        ['How is the level of an office visit (E/M) chosen?', 'Since 2021, office and outpatient E/M codes (99202–99215) are chosen by either the level of medical decision making or the total time the provider spent on the date of the visit, per the AMA CPT guidelines that CMS adopted. History and exam are documented as medically appropriate but no longer set the level.'],
        ['What are NCCI edits?', 'National Correct Coding Initiative procedure-to-procedure edits are CMS’s list of code pairs that shouldn’t be billed together for the same patient on the same day without a supporting modifier. CMS updates them every quarter, so we check each claim against the current edition.'],
        ['Do you code from the documentation only?', 'Yes. We code only what the note supports. When documentation is unclear or missing, we send the provider a specific query rather than guessing, and we track which gaps repeat so they can be fixed at the source.'],
      ],
    },
    hero: {
      lines: ['Coded to the note.', 'Paid on first pass.'],
      bullets: ['Certified coders on every chart', 'E/M levels by decision making or time', 'Edits checked before the claim leaves'],
      alts: ['A physician reviewing a patient record on a desktop computer', 'A clinician’s hand writing on a medical chart'],
      live: { icon: 'stethoscope', title: 'Chart 0418 · cardiology', live: 'Coding in progress', meter: 'progress', foot: '99214-25 · 93306 · I25.10', pending: 'Coding…', done: 'Coded' },
      ring: { value: 98, label: 'First-pass acceptance', delta: 'Up from 91%' },
      bars: { label: 'Charts coded this week', value: 640 },
    },
    doc: {
      eyebrow: '/ How we code',
      lines: ['From the note', 'to the code.'],
      lead: 'Each line below is a phrase from one visit note and the code it supports. Pick one to see why that code, and what would change it.',
      steps: [['Read', 'The full note, orders and results'], ['Assign', 'CPT, HCPCS, ICD-10-CM, modifiers'], ['Level', 'E/M by decision making or time'], ['Edit', 'NCCI and payer rules checked'], ['Query', 'Gaps sent back to the provider']],
      doc: {
        title: 'Visit note · coding', meta: 'Patient J. Rivera · DOS 09/12/26 · Dr. Reed', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Line', w: '5rem' }, { label: 'From the note', w: 'minmax(0,1fr)' }],
        tagLabel: 'Code',
        rows: [
          { cells: ['01', 'Chest pain on exertion, 3 weeks'], tag: 'R07.9', kind: 'Diagnosis', quote: 'A symptom is coded when no confirmed diagnosis explains it yet.', fix: ['Check whether a definitive diagnosis was made', 'Code the symptom if not', 'Link it to the tests it justifies'], route: ['Supports', 'ECG and echo'] },
          { cells: ['02', 'Coronary artery disease, native vessel'], tag: 'I25.10', kind: 'Diagnosis', quote: 'The confirmed chronic condition the visit managed.', fix: ['Confirm the type and vessel in the note', 'Code to the highest specificity', 'Sequence it first when it drove the visit'], route: ['Supports', 'The E/M level'] },
          { cells: ['03', 'Established patient, moderate decision making'], tag: '99214', kind: 'E/M level', quote: 'Two chronic problems, tests reviewed and ordered: moderate medical decision making.', fix: ['Score problems, data and risk', 'Or total the provider’s time that day', 'Pick the level the note supports'], route: ['Rule', '2021 AMA E/M guidelines'] },
          { cells: ['04', 'Echo ordered and performed today'], tag: '93306', kind: 'Procedure', quote: 'A complete transthoracic echo with Doppler and color flow.', fix: ['Confirm all components were done', 'Check the auth on file', 'Add modifier 25 to the same-day E/M'], route: ['Edit', 'NCCI pair checked'], rel: ['Charge entry', '/services/charge-entry'] },
          { cells: ['05', 'Hypertension, controlled on meds'], tag: 'I10', kind: 'Diagnosis', quote: 'A managed chronic condition that adds to the visit’s complexity.', fix: ['Confirm it was addressed, not just listed', 'Code it as secondary', 'Leave it off if it wasn’t managed'], route: ['Supports', 'The E/M level'] },
          { cells: ['06', 'Smoking status not documented'], tag: 'Query', kind: 'Documentation gap', quote: 'Something the code needs isn’t in the note, so we ask rather than guess.', fix: ['Send the provider a specific query', 'Hold the line until it’s answered', 'Track the gap so it stops repeating'], route: ['Result', 'Coded once answered'], rel: ['Medical billing audits', '/services/medical-billing-audits'] },
        ],
      },
      note: 'Illustrative note. Codes depend on the full documentation and payer policy.',
    },
    lens: { eyebrow: '/ Coding by specialty', lines: ['Every specialty codes', 'its own way.'], lead: 'Procedure families, modifiers and bundling rules change by specialty. Pick yours to see what our coders watch for.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us coding.'],
      lead: 'Hand us coding on its own, or let us run billing end to end so codes, claims and denials are owned by one team.',
      models: [
        { tag: 'Coding only', title: 'We code every chart', body: 'Your providers document; certified coders code every visit and send queries where the note falls short.', points: ['Certified coders matched to your specialty', 'Charts coded within 24–48 hours', `Fee per chart ${C}`, 'Monthly coding accuracy report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'Coding inside billing', body: 'Coded charts go straight to scrubbed claims, and denials feed back into coding.', points: [`No separate coding fee ${C}`, 'Edits checked before submission', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Coding queue', sort: 'By visit date', rows: [['0418', 'Dr. Reed · cardiology', 'Coded'], ['0419', 'Dr. Shah · follow-up', 'Coding'], ['0420', 'Dr. Lee · new patient', 'Queued'], ['0421', 'Dr. Ortiz · procedure', 'Query']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own EHR logins.', 'Backlog of uncoded visits sorted by date.', 'Daily coding running, queries going to providers.', 'Accuracy, query and E/M distribution report.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['98%', `first-pass acceptance on coded claims ${C}`], ['24–48 h', `from signed note to coded chart ${C}`], ['−40%', `coding-related denials in 90 days ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'medical-billing',
    seo: {
      title: 'Medical Billing Services for Practices | AffinityCore Billers',
      description: 'Outsourced medical billing for U.S. practices: claims scrubbed against payer rules, submitted daily, tracked to payment and filed inside every timely filing limit.',
      h1: 'Medical billing services',
      opening: 'AffinityCore Billers’ medical billing services get your claims out clean and paid. U.S.-based billers scrub every claim against payer rules, submit the same day, track each one to payment and keep every claim inside the payer’s filing limit.',
      workTitle: 'What our medical billing services include.',
      faqs: [
        ['What does a medical billing company do?', 'A medical billing company turns your coded visits into insurance claims, checks them against payer rules, submits them electronically, tracks them until they pay, posts the payments and works any denials. Many also bill patients for their share and report on collections.'],
        ['What is a clean claim rate, and what is good?', 'It’s the share of claims a payer accepts on the first submission without errors. Industry benchmarks commonly put a strong clean claim rate at 95% or higher; below 90% usually points to front-end problems like eligibility, coding or missing information.'],
        ['How long do we have to submit a claim?', 'For Medicare, 12 months (one calendar year) from the date of service, according to CMS. Commercial and Medicaid plans set their own limits, often shorter, so we track each payer’s window from the date of service.'],
        ['Will we lose visibility if we outsource billing?', 'No. You keep your own EHR and practice management system, we work in it with our own logins, and you get a monthly report on charges, payments, denials and A/R by payer.'],
      ],
    },
    hero: {
      lines: ['Claims out clean.', 'Paid on the first pass.'],
      bullets: ['Claims scrubbed against payer rules', 'Submitted the same day', 'Tracked until every one is paid'],
      alts: ['A billing specialist working through claims on a laptop', 'A health insurance claim form being filled in'],
      live: { icon: 'send', title: 'Claims batch to clearinghouse', live: 'Scrubbing 86 claims', meter: 'progress', foot: '2 edits caught and fixed', pending: 'Scrubbing…', done: 'Submitted' },
      ring: { value: 97, label: 'Clean claim rate', delta: 'Up from 88%' },
      bars: { label: 'Collected this month', value: 182400, prefix: '$' },
    },
    doc: {
      eyebrow: '/ How we bill',
      lines: ['Caught before', 'the payer sees it.'],
      lead: 'Each line below is an edit our scrubber caught in one day’s batch. Pick one to see what was wrong and how it was fixed before submission.',
      steps: [['Scrub', 'Every claim against payer rules'], ['Fix', 'Edits corrected the same day'], ['Submit', 'Electronic, daily'], ['Track', 'Acknowledgments and status'], ['Collect', 'Followed until paid']],
      doc: {
        title: 'Claim scrubber · daily batch', meta: '86 claims · 2 payers flagged · 09/12/26', side: 'Sample Cardiology Group\nPlano, TX',
        cols: [{ label: 'Claim', w: '8rem' }, { label: 'Edit found', w: 'minmax(0,1fr)' }, { label: 'Payer', w: '8rem', hideSm: true }],
        tagLabel: 'Fix',
        rows: [
          { cells: ['0418', 'Column 2 code billed with column 1', 'Medicare'], tag: 'NCCI', kind: 'Bundling edit', quote: 'Two codes on the claim are an NCCI pair that won’t both pay without a modifier.', fix: ['Check whether the services were distinct', 'Add 59 or XU only if the note supports it', 'Otherwise drop the bundled line'], route: ['Result', 'No CO-97 later'], rel: ['Medical coding', '/services/medical-coding'] },
          { cells: ['0422', 'Referring provider NPI missing', 'Aetna'], tag: 'NPI', kind: 'Missing info', quote: 'The payer requires the referring provider on this service.', fix: ['Pull the referral from the chart', 'Add the referring NPI in box 17', 'Check the referral is still valid'], route: ['Result', 'No CO-16 later'] },
          { cells: ['0425', 'Diagnosis pointer to an unrelated code', 'UHC'], tag: 'Pointer', kind: 'Medical necessity', quote: 'A line points to a diagnosis that doesn’t justify it.', fix: ['Read the order’s indication', 'Repoint the line to the right ICD-10', 'Check the payer’s covered list'], route: ['Result', 'No CO-50 later'] },
          { cells: ['0431', 'Coverage termed before the visit', 'Cigna'], tag: 'Eligibility', kind: 'Coverage', quote: 'The plan on file ended before the date of service.', fix: ['Re-run eligibility for the DOS', 'Find the new plan with the patient', 'Bill the right payer first'], route: ['Result', 'No CO-27 later'] },
          { cells: ['0433', 'Service 11 months old', 'Medicare'], tag: 'Timely', kind: 'Filing limit', quote: 'This claim is close to Medicare’s 12-month filing limit.', fix: ['Submit it today, ahead of the queue', 'Keep the acceptance report', 'Find why it was held so long'], route: ['Result', 'Filed in time'], rel: ['A/R recovery', '/services/ar-recovery'] },
          { cells: ['0440', 'Place of service doesn’t match', 'BCBS'], tag: 'POS', kind: 'Claim data', quote: 'The place of service code doesn’t match where the visit happened.', fix: ['Check the location in the note', 'Correct the POS code', 'Fix the default in the PM system'], route: ['Result', 'Paid at the right rate'] },
        ],
        foot: ['86 claims · 6 edits', 'All fixed before submit'],
      },
      note: 'Illustrative batch. Payer edits vary.',
    },
    lens: { eyebrow: '/ Billing by specialty', lines: ['Every specialty bills', 'against different rules.'], lead: 'Payer policies, bundling and modifiers change with what you do. Pick your specialty to see what we watch for.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to', 'outsource billing.'],
      lead: 'Hand us claims and follow-up, or the whole revenue cycle from eligibility to reporting.',
      models: [
        { tag: 'Billing', title: 'We run your claims', body: 'Claims scrubbed, submitted and followed to payment, with denials worked along the way.', points: ['A dedicated billing team', 'Claims out the same day', `Fee as a share of collections ${C}`, 'Monthly collections report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full revenue cycle', title: 'Billing plus everything around it', body: 'Eligibility, coding, posting, denials and A/R run by one accountable team.', points: [`One fee for the whole cycle ${C}`, 'Front-end fixes so fewer claims fail', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Claims queue', sort: 'By filing limit', rows: [['0433', 'Medicare · 11 months old', 'Today'], ['0418', 'Medicare · NCCI edit', 'Fixed'], ['0422', 'Aetna · missing NPI', 'Fixed'], ['0431', 'Cigna · coverage', 'Rebill']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own logins.', 'Unbilled and held claims sorted by filing limit.', 'Daily submissions running with scrubbing.', 'Charges, payments, denials and A/R by payer.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['97%', `clean claim rate on first submission ${C}`], ['+12%', `collections in the first 6 months ${C}`], ['0', `claims lost to filing limits ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'payment-posting',
    seo: {
      title: 'Payment Posting Services in Medical Billing | AffinityCore Billers',
      description: 'Payment posting for U.S. practices: ERAs and EOBs posted line by line, adjustments coded, underpayments flagged against your fee schedule within 48 hours.',
      h1: 'Payment posting services',
      opening: 'AffinityCore Billers’ payment posting services match every payer remittance to the claim line it pays. U.S.-based posters read each ERA and EOB, post payments and adjustments by reason code, flag underpayments against your contract and route denials the same day.',
      workTitle: 'What our payment posting services include.',
      faqs: [
        ['What is payment posting in medical billing?', 'Payment posting is recording what each payer and patient paid against the claim lines they paid for, along with contractual adjustments, patient responsibility and any denial. Accurate posting is what makes A/R, patient statements and denial work trustworthy.'],
        ['What is the difference between an ERA and an EOB?', 'An ERA (electronic remittance advice) is the payer’s electronic payment file, the HIPAA-standard X12 835, which can post automatically. An EOB is the paper or PDF version that has to be keyed in by hand. Both explain what was paid, adjusted and denied on each line.'],
        ['What do the codes on a remittance mean?', 'Each adjustment carries a group code (CO for contractual, PR for patient responsibility, OA for other) and a claim adjustment reason code (CARC) that says why, often with a remark code (RARC) adding detail. We post by those codes so every adjustment is explained.'],
        ['How do you find underpayments?', 'We compare every paid line to your contracted fee schedule. When a payer pays less than the contract, we flag it, dispute it with the contract attached and track the payer until the rate is corrected.'],
      ],
    },
    hero: {
      lines: ['Every dollar posted.', 'Every short payment found.'],
      bullets: ['ERAs and EOBs posted within 48 hours', 'Adjustments posted by reason code', 'Underpayments flagged against contract'],
      alts: ['An accountant working a printing calculator at a desk', 'A hand on a calculator over invoices'],
      live: { icon: 'receipt', title: 'ERA from UHC · check 0912', live: 'Posting 64 lines', meter: 'progress', foot: '$18,420 · 3 lines short', pending: 'Posting…', done: 'Posted' },
      ring: { value: 99, label: 'Posted within 48 hours', delta: 'Backlog cleared' },
      bars: { label: 'Underpayments flagged', value: 6820, prefix: '$' },
    },
    doc: {
      eyebrow: '/ How we post',
      lines: ['Every line of', 'the remittance, read.'],
      lead: 'Each line below is from one ERA. Pick one to see what the payer did, how we posted it, and what happens next.',
      steps: [['Receive', 'ERAs and EOBs, daily'], ['Match', 'Each line to its claim'], ['Post', 'Payments and adjustments by code'], ['Compare', 'Paid vs. contracted rate'], ['Route', 'Denials and short pays the same day']],
      doc: {
        title: 'Remittance advice', meta: 'Payer: UHC · ERA 835 · Check 000912', side: 'Sample Cardiology Group\nNPI 1234567893',
        cols: [{ label: 'CPT', w: '8rem' }, { label: 'What the payer did', w: 'minmax(0,1fr)' }, { label: 'Paid', w: '9rem', right: true, hideSm: true }],
        tagLabel: 'Code',
        rows: [
          { cells: ['99214', 'Paid at contract', '$128.40'], tag: 'Paid', kind: 'Payment', quote: 'Paid in full at the contracted rate, with the difference written off as contractual.', fix: ['Post the payment to the line', 'Post the CO-45 contractual adjustment', 'Close the line'], route: ['Balance', '$0'] },
          { cells: ['93306', 'Paid below the fee schedule', '$612.00'], tag: 'Short', kind: 'Underpayment', quote: 'Paid, but $96 less than your contracted rate for this code.', fix: ['Compare against the contract fee schedule', 'Dispute with the contract attached', 'Track until the payer reprocesses'], route: ['Owed', '$96.00'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['93000', 'Patient deductible applied', '$0.00'], tag: 'PR-1', kind: 'Patient responsibility', quote: 'The allowed amount went to the patient’s deductible.', fix: ['Post the PR-1 adjustment', 'Move the balance to the patient', 'Send a clear statement'], route: ['Bill', 'Patient · $58.20'] },
          { cells: ['99213', 'Copay taken at the visit', '$61.10'], tag: 'PR-3', kind: 'Copay', quote: 'The payer paid the rest after the patient’s copay.', fix: ['Match the copay already collected', 'Post the payer payment', 'Close with no patient balance'], route: ['Balance', '$0'] },
          { cells: ['36415', 'Denied, information missing', '$0.00'], tag: 'CO-16', kind: 'Denial', quote: 'Denied because something the payer needs is missing from the claim.', fix: ['Post the denial with its codes', 'Route to the denial team the same day', 'Fix and resubmit'], route: ['Next', 'Corrected claim'], rel: ['Denial management', '/services/denial-management'] },
          { cells: ['99215', 'Recouped from an earlier payment', '−$142.00'], tag: 'WO', kind: 'Takeback', quote: 'The payer took back money it paid on an earlier claim.', fix: ['Find the original claim it came from', 'Post the recoupment against it', 'Appeal if the takeback is wrong'], route: ['Check', 'Original claim 0391'] },
        ],
        foot: ['64 lines · $18,420 paid', '$238 to recover'],
      },
      note: 'Illustrative remittance. Codes are standard X12 group and reason codes.',
    },
    lens: { eyebrow: '/ Posting by specialty', lines: ['Every specialty is', 'paid differently.'], lead: 'Fee schedules, bundling and patient share change by specialty. Pick yours to see what we check on every remittance.' },
    engage: {
      eyebrow: '/ How it works with us', lines: ['Two ways to hand', 'us payment posting.'],
      lead: 'Hand us posting on its own, or let us run billing end to end so posting, denials and A/R work off the same numbers.',
      models: [
        { tag: 'Posting only', title: 'We post every remittance', body: 'ERAs, EOBs and patient payments posted daily, with variances flagged against your contracts.', points: ['A dedicated posting specialist', 'Posted within 48 hours', `Fee per remittance line ${C}`, 'Monthly underpayment report'], cta: 'Get a free revenue assessment' },
        { tag: 'Full billing', title: 'Posting inside billing', body: 'Short pays and denials go straight to the people who recover them.', points: [`No separate posting fee ${C}`, 'Underpayments disputed for you', 'One team, one report'], cta: 'Get a free revenue assessment', to: '#assessment', featured: true },
      ],
      queue: { title: 'Remittance queue', sort: 'By deposit date', rows: [['UHC', 'Check 0912 · 64 lines', 'Posted'], ['AET', 'ERA 3381 · 41 lines', 'Posting'], ['BCBS', 'EOB · paper · 9 lines', 'Queued'], ['MCR', 'ERA 7720 · 120 lines', 'Queued']] },
      stepsTitle: 'Your first 30 days',
      steps: THIRTY('We sign the BAA and get our own logins.', 'Unposted ERAs and EOBs cleared, oldest first.', 'Daily posting with variance flags.', 'Underpayments by payer and code.'),
      note: `Timeline is typical for a single-location practice. ${C}`,
    },
    proof: { stats: [['48 hours', `from deposit to posted ${C}`], ['$6,820', `in underpayments found in one month ${C}`], ['100%', `of adjustments posted with a reason code ${C}`]], note: 'Illustrative figures until client results are confirmed.' },
  },
];
