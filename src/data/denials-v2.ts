/**
 * Content for the denial-management preview page (/services/denial-management-2/), Dec 2026.
 * Added after a scan of ten competitor denial pages (MedCare MSO, OmniMD, Helpware, SunTec, Invensis, CureMD,
 * Outsource Strategies, MedSole, CGM ARIA, MD Clarity's buyer guide): they all explain which denials they work
 * by type and reason code, how the engagement is priced, and what the first weeks look like. We did not.
 * Strapi: service.decoder, service.engage, service.specialtyLens.
 */

/* ---------- Denial decoder: the reason codes practices see most ---------- */
export type DecoderRow = {
  code: string; kind: string; label: string;
  /** What the payer is saying, in plain words */ means: string;
  /** What we do, 3 short steps */ fix: [string, string, string];
  route: 'Corrected claim' | 'Appeal' | 'Appeal or bill patient' | 'Contract dispute';
  /** Related service page (internal link) */ rel?: [string, string];
  /** Illustrative remittance line: CPT, what it is, billed, paid */ line: [string, string, number, number];
};

export const DECODER: { eyebrow: string; lines: string[]; lead: string; rows: DecoderRow[]; steps: [string, string][]; note: string } = {
  eyebrow: '/ How we work a denial',
  lines: ['Common denial codes,', 'and how we work each one.'],
  lead: 'Payers explain every denial with a claim adjustment reason code (CARC) on the remittance advice. These are the codes physician practices see most, what each means, and the steps our denial management team takes to get the claim paid.',
  rows: [
    { code: 'CO-197', kind: 'Authorization', label: 'Prior auth missing',
      means: 'The payer says it never received an approval for this service.',
      fix: ['Find the auth in your EHR or the payer portal', 'Attach it and request reprocessing', 'Request a retro-auth if none exists'], route: 'Corrected claim' , line: ['93306', 'Echo, complete', 1240, 0], rel: ['Medical billing', '/services/medical-billing'] },
    { code: 'CO-16', kind: 'Missing info', label: 'Claim incomplete',
      means: 'Something the payer needs is missing or invalid, like an NPI, a referral or a date.',
      fix: ['Read the remark code to find the field', 'Correct it at the source in your PM system', 'Resubmit the same day'], route: 'Corrected claim' , line: ['99214', 'Office visit', 186, 0], rel: ['Medical billing', '/services/medical-billing'] },
    { code: 'CO-50', kind: 'Medical necessity', label: 'Not medically necessary',
      means: 'The payer doesn’t think the record supports doing this service.',
      fix: ['Pull the note, orders and history', 'Write the appeal against the payer’s own policy', 'Set up a peer-to-peer if the physician is needed'], route: 'Appeal' , line: ['72148', 'MRI lumbar spine', 1050, 0], rel: ['Peer-to-peer review', '/services/peer-to-peer-review'] },
    { code: 'CO-97', kind: 'Bundling', label: 'Paid inside another service',
      means: 'The payer folded this line into another one billed on the same day.',
      fix: ['Check the NCCI edit pair', 'Add modifier 59 or 25 only where the note supports it', 'Appeal with the documentation when it was distinct'], route: 'Appeal' , line: ['20610', 'Knee injection', 210, 0], rel: ['Medical coding', '/services/medical-coding'] },
    { code: 'CO-29', kind: 'Timely filing', label: 'Filed too late',
      means: 'The payer says the claim arrived after its filing limit.',
      fix: ['Find proof of the first clean submission', 'Appeal with the clearinghouse acceptance report', 'Fix the hold that made it late'], route: 'Appeal' , line: ['99204', 'New patient visit', 310, 0], rel: ['A/R recovery', '/services/ar-recovery'] },
    { code: 'CO-27', kind: 'Eligibility', label: 'Coverage ended',
      means: 'The patient’s plan wasn’t active on the date of service.',
      fix: ['Re-run eligibility for that date', 'Bill the right primary or secondary plan', 'Move it to patient balance if nothing applies'], route: 'Appeal or bill patient' , line: ['80053', 'Metabolic panel', 38, 0], rel: ['Medical billing', '/services/medical-billing'] },
    { code: 'CO-18', kind: 'Duplicate', label: 'Billed twice',
      means: 'The payer thinks it already received this exact claim.',
      fix: ['Check whether the first claim paid', 'If it’s a separate service, resubmit with the right modifier', 'Void the true duplicate'], route: 'Corrected claim' , line: ['93000', 'ECG', 74, 0], rel: ['Charge entry', '/services/charge-entry'] },
    { code: 'Paid low', kind: 'Underpayment', label: 'Paid under your contract',
      means: 'No denial code at all: the claim paid, just less than your contracted rate.',
      fix: ['Compare every ERA line to your fee schedule', 'Dispute the short payment with the contract attached', 'Track the payer until the rate is fixed'], route: 'Contract dispute' , line: ['99215', 'Office visit, high', 260, 148], rel: ['Payment posting', '/services/payment-posting'] },
  ],
  steps: [['Triage', 'Sorted by dollars and deadline'], ['Read', 'The reason, not just the code'], ['Fix', 'Resubmit or appeal'], ['Track', 'Followed until paid'], ['Prevent', 'Root cause fixed upstream']] as [string, string][],
  note: 'Illustrative remittance. Codes are standard claim adjustment reason codes; exact handling depends on the payer’s policy.',
};

/* ---------- Specialty lens: where each specialty's claims get denied ---------- */
export const SPECIALTY_LENS = {
  eyebrow: '/ Denials by specialty',
  lines: ['Denials look different', 'in every specialty.'],
  lead: 'Denial management changes with your specialty, because the codes, modifiers and payer rules change. Pick yours to see what our team watches for.',
  featured: ['cardiology', 'orthopedics', 'gastroenterology', 'dermatology', 'mental-health', 'oncology', 'pain-management', 'urgent-care'],
};

/* ---------- Engagement: two ways to hand us denials + the first 30 days ---------- */
export const ENGAGE = {
  eyebrow: '/ How it works with us',
  lines: ['Two ways to outsource', 'denial management.'],
  lead: 'Keep your billing team and hand us only the denied claims, or let us run medical billing end to end so fewer claims are denied in the first place.',
  models: [
    { tag: 'Denials only', title: 'We work your denial queue', body: 'Your team keeps billing. We take every denial and the backlog, by deadline and dollar value.',
      points: ['A dedicated, certified denial specialist', 'Backlog sorted on day one', 'Fee tied to what we recover [Confirm with Affinity Core]', 'Monthly report by payer and reason code'], cta: 'Send us a month of denials' },
    { tag: 'Full billing', title: 'Denials handled inside billing', body: 'We run your claims end to end, so the causes are fixed before the claim goes out.',
      points: ['No separate denial fee [Confirm with Affinity Core]', 'Claims scrubbed against payer rules', 'One team, one report'], cta: 'See revenue cycle management', to: '/services/revenue-cycle-management', featured: true },
  ],
  stepsTitle: 'Your first 30 days',
  steps: [
    ['Days 1–3', 'Access and BAA', 'We sign the BAA and get our own logins to your EHR and payer portals.'],
    ['Week 1', 'Backlog sorted', 'Every open denial ranked by filing deadline and dollars at stake.'],
    ['Week 2', 'First appeals out', 'Corrected claims and appeals go out, oldest deadlines first.'],
    ['Day 30', 'Root-cause report', 'Denials by payer, reason and provider, with the fix for each pattern.'],
  ] as [string, string, string][],
  note: 'Timeline is typical for a single-location practice. [Confirm with Affinity Core]',
};

/* ---------- Proof band (placeholder until the client sends real results) ---------- */
export const PROOF = {
  stats: [
    ['38%', 'fewer denials within 90 days [Confirm with Affinity Core]'],
    ['$212K', 'recovered from one practice’s backlog in the first quarter [Confirm with Affinity Core]'],
    ['14 days', 'average from denial to paid [Confirm with Affinity Core]'],
  ] as [string, string][],
  note: 'Illustrative figures until client results are confirmed.',
};

/* ---------- Answer-first FAQs (AEO/GEO), placed before the service FAQs. Sources in comments. ---------- */
export const DENIAL_SEO = {
  title: 'Denial Management Services for Practices | AffinityCore',
  description: 'Outsourced denial management for U.S. medical practices: every denied claim worked by reason code, appealed before the payer deadline and fixed at the root cause.',
  h1: 'Denial management services',
  opening: 'AffinityCore’s denial management services get denied insurance claims paid. U.S.-based specialists read every reason code, correct and resubmit or appeal before the payer’s deadline, and fix the root cause so the same denial doesn’t come back.',
  workTitle: 'What our denial management services include.',
  faqs: [
    ['What is denial management in medical billing?',
      'Denial management in medical billing is the work of finding out why an insurance claim was denied, correcting or appealing it before the payer’s deadline, and fixing the cause so the same denial doesn’t repeat. It covers reading the reason code on the remittance advice, sending a corrected claim or a written appeal, following up with the payer until the claim is paid, and reporting on denial trends by payer and reason.'],
    // Experian Health, State of Claims 2026, via Medical Economics (Nov 2026): 40% report 10%+ denied, 14% report more than 15%.
    ['What is a good claim denial rate for a medical practice?',
      'Billing benchmarks commonly put a healthy denial rate for a physician practice under 5% of claims. Many practices run well above that: in Experian Health’s 2026 State of Claims survey, 40% of providers said 10% or more of their claims are denied, and 14% said more than 15%.'],
    // CMS, First Level of Appeal: Redetermination by a Medicare Contractor; MLN006562.
    ['How long do you have to appeal a denied claim?',
      'It depends on the payer. For Medicare Part A and B, the first appeal (a redetermination) must be filed within 120 days of receiving the initial determination on the remittance advice, according to CMS. Commercial and Medicaid plans set their own appeal windows in your provider contract, so we track each payer’s deadline from the day the denial posts.'],
    // MGMA study cited by AAFP Family Practice Management (2015): ~$25 to rework, more than 50% never reworked.
    ['Why do so many denied claims never get paid?',
      'Because most are never worked. An MGMA study cited by the American Academy of Family Physicians found that reworking a denied claim costs about $25 and that more than half of denied claims are never reworked. Denials that sit past the appeal window become write-offs, which is why we sort every denial by deadline and dollar value on day one.'],
  ] as string[][],
};
