/**
 * "Why AffinityCore Billers" fold for service pages (Dec 2026 test on /services/denial-management-4/).
 * Text-first on purpose: the rest of the page is visual-heavy. Two layouts read the same data:
 * A = reasons (six argued reasons + facts strip), B = comparison (AffinityCore Billers vs common outsourced billing vs in-house).
 * Facts: 40+ years RCM, $20B+ collections managed, 30+ team, HIPAA + BAA are fixed facts (CLAUDE.md).
 * The comparison columns describe common patterns, not named competitors.
 */
export type WhyIcon = 'list' | 'root' | 'calendar' | 'specialty' | 'shield' | 'report' | 'clock' | 'search' | 'badge' | 'money' | 'phone' | 'users';
export type WhyReason = { icon: WhyIcon; title: string; body: string; proof?: string };
export type WhyData = {
  eyebrow: string; lines: string[]; lead: string;
  facts: [string, string][];
  reasons: WhyReason[];
  compare?: { cols: [string, string, string]; rows: { label: string; us: string; them: string; inhouse: string }[]; note: string };
  close?: { title: string; body: string };
};

const C = '[Confirm with Affinity Core]';

export const WHY_DENIAL: WhyData = {
  eyebrow: '/ Why AffinityCore Billers',
  lines: ['Why practices hand us', 'their denials.'],
  lead: 'Most denials aren’t lost because they can’t be won. They’re lost because nobody had time to work them before the deadline. Here is what changes when AffinityCore Billers runs your denial management.',
  facts: [['40+', 'years in revenue cycle management'], ['$20B+', 'in collections managed'], ['30+', 'U.S.-based billing specialists']],
  reasons: [
    { icon: 'list', title: 'Every denial gets worked, not just the big ones.',
      body: 'Busy billing teams rework the high-dollar denials and let the $40 ones go. Those add up: an MGMA study cited by the AAFP found more than half of denied claims are never reworked. We work every denied line, sorted by deadline and dollars at stake.',
      proof: 'Backlog ranked on day one' },
    { icon: 'root', title: 'We fix the cause, not just the claim.',
      body: 'Each denial is tagged by payer, reason code and provider. When a pattern shows up, like missing authorizations on echoes, we fix it where it starts: at the front desk, in the charge master or in the coding rules. The next claim goes out clean.',
      proof: 'Root-cause report every month' },
    { icon: 'calendar', title: 'Deadlines tracked from the day the denial posts.',
      body: 'Medicare allows 120 days to file a redetermination. Commercial and Medicaid plans set their own windows in your contracts. We log every payer’s appeal window, so nothing ages past the point where it can still be won.',
      proof: 'Medicare redetermination: 120 days' },
    { icon: 'specialty', title: 'Appeals written by people who know your specialty.',
      body: 'A cardiology medical-necessity appeal reads differently from an orthopedic one. Your specialist knows the codes, modifiers and payer policies for what you do, and sets up a peer-to-peer call when the payer needs to hear from your physician.',
      proof: `Certified billers and coders ${C}` },
    { icon: 'shield', title: 'U.S.-based, in your time zone, inside your systems.',
      body: 'We work in your EHR and payer portals with our own logins, so every note, appeal and call log stays on the claim where your team can see it. Your specialist is reachable during your business hours.',
      proof: 'HIPAA compliant · BAA with every client' },
    { icon: 'report', title: 'You see every dollar, every month.',
      body: 'Your monthly report shows denials by payer, reason and provider: what we recovered, what’s still open with its deadline, and anything we closed, with the reason. You keep the data; it’s all in your own system.',
      proof: 'Report by payer and reason code' },
  ],
  compare: {
    cols: ['AffinityCore Billers', 'Common in outsourced billing', 'In-house team'],
    rows: [
      { label: 'Which denials get worked', us: 'Every denied line, ranked by deadline and dollars.', them: 'High-dollar claims first; small ones are often written off.', inhouse: 'Whatever fits around the rest of the job.' },
      { label: 'Appeal deadlines', us: 'Tracked per payer from the day the denial posts.', them: 'Checked in batches, when the queue is worked.', inhouse: 'Often kept in one person’s head or calendar.' },
      { label: 'Root causes', us: 'Fixed upstream and reported every month.', them: 'The claim is corrected; the cause is rarely chased.', inhouse: 'Usually known, rarely time to fix.' },
      { label: 'Specialty knowledge', us: 'A specialist matched to your specialty and payers.', them: 'A shared pool working many specialties.', inhouse: 'Depends on who you hired.' },
      { label: 'Where the work happens', us: 'Your EHR and payer portals, with our own logins.', them: 'Often their own system, with exports back to you.', inhouse: 'Your systems.' },
      { label: 'Reporting', us: 'Monthly, by payer, reason code and provider.', them: 'Totals collected, not why claims were denied.', inhouse: 'When someone has time to pull it.' },
      { label: 'When someone is out', us: 'The team covers; deadlines don’t move.', them: 'Varies by vendor.', inhouse: 'The backlog grows until they’re back.' },
      { label: 'How you pay', us: `Tied to what we recover, or included in full billing ${C}`, them: 'Often a flat percentage of all collections.', inhouse: 'Salary, benefits, training and turnover.' },
    ],
    note: 'Middle and right columns describe common patterns, not any named company.',
  },
  close: { title: 'Send us a month of denials.', body: 'We’ll show you which ones can still be won, what each is worth, and the three causes behind most of them. Free, no contract.' },
};

/* ---------- Variation A content for every service (live Dec 2026, placed before the testimonials) ---------- */
const FACTS: [string, string][] = [['40+', 'years in revenue cycle management'], ['$20B+', 'in collections managed'], ['30+', 'U.S.-based billing specialists']];
const SYSTEMS = (what: string) => ({ icon: 'shield' as const, title: 'U.S.-based, in your time zone, inside your systems.',
  body: `We work in your EHR, practice management system and payer portals with our own logins, so every ${what} stays where your team can see it. Your specialist is reachable during your business hours, under a BAA.` });
const W = (lines: string[], lead: string, reasons: WhyReason[]): WhyData => ({ eyebrow: '/ Why AffinityCore Billers', lines, lead, facts: FACTS, reasons });

export const WHY: Record<string, WhyData> = {
  'credentialing': W(['Why practices hand us', 'their credentialing.'],
    'Every week a provider waits to be in-network is a week of visits you can’t bill at your contracted rate. Here is what changes when AffinityCore Billers runs your credentialing and payer enrollment.', [
    { icon: 'list', title: 'Every payer, every provider, on one tracker.', body: 'Commercial plans, Medicare, Medicaid and their managed care plans each run their own process. We keep one tracker per provider with every application, its reference number and the next follow-up date, so nothing sits unanswered in a portal.' },
    { icon: 'clock', title: 'The slow payers start first.', body: 'Some payers take months to review and load a new provider. We file those first, then follow up every week by reference number, and escalate when an application runs past the payer’s own stated timeline.' },
    { icon: 'calendar', title: 'Attestations and revalidations done before they’re due.', body: 'A CAQH profile has to be re-attested every 120 days, and Medicare enrollment is revalidated about every five years. We track each date and refresh expiring licenses and insurance certificates first, so billing privileges never lapse.' },
    { icon: 'money', title: 'No claim goes out before a provider is live.', body: 'When we also run your billing, claims for a new provider are held until the effective date is confirmed, then released. That keeps out-of-network denials off your books from day one.' },
    SYSTEMS('application, letter and contract'),
    { icon: 'report', title: 'You always know where each enrollment stands.', body: 'A weekly status report shows every provider and payer: submitted, in review, contract sent, loaded, with dates. No more chasing your billing team for an answer.' },
  ]),
  'charge-entry': W(['Why practices hand us', 'their charge entry.'],
    'A charge that never makes it onto a claim is revenue you earned and never see. Here is what changes when AffinityCore Billers enters your charges.', [
    { icon: 'clock', title: 'Charges entered within a day of the signed note.', body: 'The longer a charge waits, the closer it gets to the payer’s filing limit and the harder it is to fix. We pull superbills and signed notes daily and aim to enter every charge within 24 hours.' },
    { icon: 'search', title: 'Missed charges found every day, not at month-end.', body: 'We reconcile the schedule and the orders against what was billed. A documented injection, a venipuncture or a second procedure that never reached the superbill gets added the same day.' },
    { icon: 'badge', title: 'Codes, modifiers, units and pointers checked line by line.', body: 'Every line points to the diagnosis that supports it, drug units match the HCPCS billing unit, and modifiers match the note. Those are the small errors that turn into denials weeks later.' },
    { icon: 'list', title: 'Coverage checked before the claim is built.', body: 'Eligibility is run for the date of service and the right primary is billed first, so the claim doesn’t come back for inactive coverage.' },
    SYSTEMS('charge and note'),
    { icon: 'report', title: 'You see your charge lag, by provider.', body: 'A daily missed-charge report and a monthly summary show how long charges take to enter and which fields are skipped at the front desk, so the cause gets fixed.' },
  ]),
  'medical-coding': W(['Why practices hand us', 'their coding.'],
    'Undercoding leaves money unbilled. Overcoding invites audits. Here is what changes when AffinityCore Billers’ coders code your charts.', [
    { icon: 'badge', title: 'Coded to the note, no more and no less.', body: 'Every chart is coded from the full documentation: CPT and HCPCS for what was done, ICD-10-CM for why, and the modifiers the note supports. Nothing is added that the record can’t defend.' },
    { icon: 'specialty', title: 'Coders matched to your specialty.', body: 'Cardiology, orthopedics and behavioral health each have their own procedure families, bundling rules and payer policies. Your charts go to coders who work in your specialty every day.' },
    { icon: 'list', title: 'E/M levels set by the rules that apply now.', body: 'Since 2021, office visit levels are set by medical decision making or total time on the date of service. We score each visit that way, so you stop leaving moderate-complexity visits billed a level low.' },
    { icon: 'search', title: 'Edits checked before the claim leaves.', body: 'CMS updates NCCI edits every quarter. Each claim is checked against the current edition and the payer’s own rules, so bundling problems are fixed before the payer sees them.' },
    { icon: 'phone', title: 'Questions go to the provider, not into a guess.', body: 'When the note is missing something the code needs, we send the provider a specific query and track it. Gaps that repeat are reported so they can be fixed in the template.' },
    { icon: 'report', title: 'You see accuracy and E/M patterns every month.', body: 'Monthly reports show first-pass acceptance, coding-related denials, query rates and E/M distribution by provider, so documentation and coding improve together.' },
  ]),
  'medical-billing': W(['Why practices hand us', 'their billing.'],
    'Most billing problems start before the claim is sent: a wrong plan, a missing referral, a modifier left off. Here is what changes when AffinityCore Billers runs your medical billing.', [
    { icon: 'search', title: 'Every claim scrubbed before it’s sent.', body: 'Claims are checked against payer rules, NCCI edits and your own denial history before submission. Missing NPIs, wrong place of service and bad diagnosis pointers are fixed the same day.' },
    { icon: 'clock', title: 'Claims out the same day.', body: 'Clean claims are submitted daily, and acknowledgments and rejections are worked as they come back, so nothing sits in a queue while the filing limit runs down.' },
    { icon: 'calendar', title: 'Every payer’s filing limit tracked.', body: 'Medicare allows 12 months from the date of service. Many commercial and Medicaid plans allow less. We track each payer’s window from the date of service and move older claims to the front.' },
    { icon: 'list', title: 'Followed until it’s paid, not just sent.', body: 'Unpaid claims are followed up on a set schedule. Denials go straight to people who work them by reason code, so a sent claim doesn’t quietly become a write-off.' },
    SYSTEMS('claim, note and call log'),
    { icon: 'report', title: 'One report for every dollar.', body: 'Each month you see charges, payments, adjusted collection rate, denial rate and A/R by payer, in plain numbers, from your own system.' },
  ]),
  'payment-posting': W(['Why practices hand us', 'their payment posting.'],
    'If payments are posted wrong, every number after them is wrong too: A/R, patient balances, denial reports. Here is what changes when AffinityCore Billers posts your payments.', [
    { icon: 'clock', title: 'Every remittance posted within 48 hours.', body: 'ERAs post daily and paper EOBs are keyed in by hand, so your A/R and patient balances reflect what payers actually paid, not what they were sent last month.' },
    { icon: 'money', title: 'Short payments caught against your contract.', body: 'Every paid line is compared to your contracted fee schedule. When a payer pays less, we flag it, dispute it with the contract attached and follow it until the payer reprocesses.' },
    { icon: 'list', title: 'Every adjustment posted with its reason.', body: 'Contractual write-offs, deductibles, copays and denials are posted with their group and reason codes. Nothing is written off without a code that says why.' },
    { icon: 'search', title: 'Denials and takebacks routed the same day.', body: 'A denial on a remittance goes to the denial team the day it posts. Recoupments are matched to the original claim and appealed if they’re wrong.' },
    SYSTEMS('payment and adjustment'),
    { icon: 'report', title: 'Underpayments reported by payer and code.', body: 'A monthly report shows what each payer paid against contract, by CPT code, so you have the numbers in hand when contracts come up for renewal.' },
  ]),
  'denial-management': { ...WHY_DENIAL, reasons: WHY_DENIAL.reasons.map(({ proof: _p, ...r }) => r) },
  'ar-recovery': W(['Why practices hand us', 'their old A/R.'],
    'Aged A/R isn’t lost money yet. It becomes lost money when filing and appeal windows close while nobody is calling. Here is what changes when AffinityCore Billers works your A/R.', [
    { icon: 'list', title: 'Every open claim ranked on day one.', body: 'We pull your aging report and rank every claim by filing or appeal deadline, then by balance. The claims closest to closing are worked first, whatever their size.' },
    { icon: 'phone', title: 'Payers called until each claim moves.', body: 'Portals only show so much. When a claim is stuck, we call the payer, get a reference number and a reason, and do what it takes: resubmit, send records, or appeal.' },
    { icon: 'search', title: 'Lost and unbilled claims found.', body: 'Claims the payer never received, secondaries that were never billed and denials nobody appealed are found and fixed while there is still time to collect them.' },
    { icon: 'calendar', title: 'Deadlines kept, with proof.', body: 'For a claim near its filing limit, we keep the clearinghouse acceptance report as proof of timely filing, so a late payer response doesn’t turn into a timely-filing denial.' },
    { icon: 'badge', title: 'Every balance closed with a reason.', body: 'Claims are paid, or closed with a documented reason once every option is used up. Nothing disappears from the aging report without a note that explains it.' },
    { icon: 'report', title: 'Weekly recovery numbers, by payer.', body: 'Each week you see what was collected, what is in progress and what was closed, so you can watch days in A/R come down.' },
  ]),
  'revenue-cycle-management': W(['Why practices hand us', 'their revenue cycle.'],
    'When credentialing, coding, billing and A/R sit with different people, problems fall between them. Here is what changes when one AffinityCore Billers team runs the whole cycle.', [
    { icon: 'users', title: 'One accountable team, front desk to final payment.', body: 'Credentialing, eligibility, coding, charge entry, claims, posting, denials, A/R and patient billing are run by one team with one lead, so there is always one answer to “why wasn’t this paid?”' },
    { icon: 'root', title: 'Problems fixed where they start.', body: 'A denial pattern is traced back to its cause: an eligibility check, a template, a charge master entry. The fix is made upstream, so the next claim goes out clean.' },
    { icon: 'clock', title: 'Every step on a clock.', body: 'Eligibility checked before the visit, charges entered within a day, claims out the same day, payments posted within 48 hours. Each step has a target, and the report shows whether it was met.' },
    { icon: 'specialty', title: 'Built around your specialty and payer mix.', body: 'Your team works in your specialty’s codes and modifiers and knows your payers’ policies, so appeals and edits are written for how you actually practice.' },
    SYSTEMS('claim, note and payment'),
    { icon: 'report', title: 'A monthly scorecard you can read in five minutes.', body: 'Adjusted collection rate, days in A/R, clean claim rate and denial rate by payer, with the fixes made that month. You keep the data; it lives in your own system.' },
  ]),
  'medical-billing-audits': W(['Why practices hand us', 'their billing audits.'],
    'An audit should find money and risk before a payer does, and leave you with fixes you can act on. Here is what changes when AffinityCore Billers audits your billing.', [
    { icon: 'search', title: 'Charts checked against what was documented.', body: 'Certified auditors compare a sample of claims to the full record: codes, modifiers, units, E/M levels and medical necessity, across every provider and code family you bill.' },
    { icon: 'money', title: 'Undercoding and overcoding, both counted.', body: 'An audit that only looks for risk misses revenue. We count what was billed too low and what was billed without support, so you see the net picture.' },
    { icon: 'list', title: 'Findings ranked by dollars and risk.', body: 'Every finding is ranked by what it costs or risks, so your team fixes the few patterns that matter most first, not a long list in no order.' },
    { icon: 'users', title: 'Explained to each provider, not just emailed.', body: 'Findings are walked through with each provider, with examples from their own charts and what the documentation needs to show next time.' },
    { icon: 'badge', title: 'Recheck to confirm the fix held.', body: 'After the fixes, we audit a fresh sample to check accuracy actually improved. When overpayments are found, we explain the options so you can decide with your compliance advisor.' },
    { icon: 'report', title: 'A report you can act on.', body: 'You get accuracy by provider and code family, the documentation gaps behind each finding, and a fix plan with an owner for each item.' },
  ]),
  'peer-to-peer-review': W(['Why practices hand us', 'their peer-to-peer reviews.'],
    'A prior authorization denial can often be reversed in a short call, if the call is requested in time and the physician walks in prepared. Here is what changes when AffinityCore Billers handles your peer-to-peer reviews.', [
    { icon: 'clock', title: 'Calls requested the day the denial lands.', body: 'Payers give a short window to request a peer-to-peer. We request it the same day, get a reference number and offer times that fit your physician’s schedule.' },
    { icon: 'list', title: 'A one-page brief for every call.', body: 'We match the record to each line of the payer’s own policy and list the three points to make. Your physician reads one page, not the whole chart.' },
    { icon: 'calendar', title: 'Scheduled around your physician.', body: 'We handle the back-and-forth with the payer, confirm the time and dial-in, and send a reminder. Physician time goes to the conversation, not the logistics.' },
    { icon: 'specialty', title: 'Prepared by people who know your specialty.', body: 'Imaging, surgery, infusions and therapy each meet different criteria. Briefs are written by reviewers who know the policies for what you do.' },
    { icon: 'badge', title: 'Followed through to the approval.', body: 'After the call, we get the authorization number in writing and add it to the order and the claim. If the denial stands, we move to a written appeal inside the payer’s window.' },
    { icon: 'report', title: 'Outcomes reported by payer and service.', body: 'You see how often each payer reverses on peer review and for which services, so you know where to push and where to change the request up front.' },
  ]),
};
