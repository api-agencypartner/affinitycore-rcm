/**
 * Practice-size pages (Dec 2026): /small-practices/, /private-practices/, /large-practices/.
 * One template (views/PracticeSizePage.tsx), three readers. About 2,000 words each.
 * Numbers marked "dummy" in docs/PRACTICE-SIZE-JOB.md are placeholders until AffinityCore Billers sends real figures.
 * Images: src/assets/ps/ (Envato, licensed to "Affinity Core Website"), lightly graded, no purple wash.
 */
import type { CompareRow } from './compare';

export type SizeSlug = 'small' | 'private' | 'large';
export type PsService = { icon: string; slug: string; title: string; body: string };
export type PsStep = { when: string; title: string; body: string; out: string };
export type PsPair = { problem: string; fix: string; stat: [string, string] };

export type PracticeSize = {
  slug: SizeSlug;
  path: string;
  name: string; // menu + switcher label
  navLine: string;
  seo: { title: string; description: string };
  hero: { h1: string; eyebrow: string; lines: string[]; bold: string[]; lead: string; img: string; alt: string; pos: string; stats: [string, string][] };
  summary: string;
  symptoms: { lines: string[]; lead: string; items: string[]; /** Short heading per item, same order. */ heads?: string[]; hit: string };
  changes: { lines: string[]; lead: string; img: string; alt: string; pairs: PsPair[] };
  services: { lines: string[]; lead: string; cut: string; core: PsService[]; addOns: [string, string][] };
  /** The specialty lens: the eight specialties most practices of this size are (slugs from SPECIALTIES) */
  specialties: { lines: string[]; lead: string; featured: string[] };
  midCta: { title: string; body: string };
  switch: { lines: string[]; lead: string; steps: PsStep[] };
  proof: { lines: string[]; name: string; kind: string; story: string; metrics: [string, string][]; timeline: [string, string][]; quote: string; who: string; img: string; alt: string };
  compare: { eyebrow: string; lines: string[]; lead: string; sideA: string; sideB: string; rows: CompareRow[]; pricing: { title: string; points: [string, string][]; cta: string } };
  guide: { lines: string[]; lead: string; sections: { h: string; p: string[]; more?: string[] }[] };
  /** Who the page is for, shown under In short */
  builtFor: string[];
  /** Four third-party figures with their source, shown under In short. Check each against its source before changing. */
  facts: [string, string, string][];
  /** Sample monthly report (illustrative numbers): the measures the AMA tells practices to get from their biller */
  report: { lines: string[]; lead: string; name: string; speed: [string, number, number][]; aging: [string, number][]; denials: [string, number][]; reasons: [string, number][]; sites?: [string, number, string][] };
  /** Data protection + contract terms */
  terms: { lines: string[]; lead: string; protect: [string, string][]; terms: [string, string][] };
  /** Large groups only: how the account grows with the group */
  group?: { lines: string[]; lead: string; cases: { id: string; label: string; title: string; steps: [string, string][] }[]; governance: [string, string][] };
  faqs: string[][];
  faqLines: string[];
  cta: { eyebrow: string; lines: string[] };
  monthly: number;
};

export const SIZES: PracticeSize[] = [
  /* ------------------------------------------------------------------ */
  /* Small practices                                                    */
  /* ------------------------------------------------------------------ */
  {
    slug: 'small',
    path: '/medical-billing-for-small-practices/',
    name: 'Small practices',
    navLine: '1–5 providers. Billing that keeps going when one person is out.',
    seo: {
      title: 'Medical Billing Services for Small Practices | AffinityCore Billers',
      description: 'Medical billing services for small practices and solo providers: claims out in 24 hours, denials and A/R follow-up handled, priced as a share of collections.',
    },
    hero: {
      h1: 'Medical billing services for small practices',
      eyebrow: '/ Small practices',
      lines: ['Your billing shouldn’t', 'depend on one person.'],
      bold: ['one', 'person.'],
      lead: 'We run claims, denials and payment follow-up for practices with 1 to 5 providers, so a sick day, a vacation or a resignation never stops your cash flow.',
      img: 'small-hero', alt: 'Office manager on the phone at her desk in a small medical practice that outsources medical billing', pos: '80% 8%',
      stats: [['24h', 'claims out after the visit'], ['97%', 'clean-claim rate'], ['29 days', 'average days in A/R']],
    },
    summary: 'AffinityCore Billers provides medical billing services for small practices and solo providers with 1 to 5 providers. A U.S.-based team submits claims within 24 hours, works every denial, posts payments and follows up on unpaid claims. You keep your EHR and your staff, get one monthly report, and pay a share of what we collect.',
    symptoms: {
      lines: ['Sound familiar?'],
      lead: 'Tick what’s true for your practice this month. Most small practices we talk to tick three or more.',
      items: [
        'One person does billing between phones, check-in and prior auths.',
        'Claims sit for days, sometimes weeks, before they go out.',
        'Denials pile up because nobody has time to appeal them.',
        'You don’t know your days in A/R without asking someone to pull a report.',
        'When your biller is out, billing stops.',
        'Patient balances go unbilled or get written off.',
      ],
      heads: ['Billing squeezed in', 'Claims waiting', 'Unworked denials', 'No view of A/R', 'One person, one point of failure', 'Lost patient balances'],
      hit: 'That’s what we fix first. Send us a month of claims and we’ll show you every line we’d change.',
    },
    changes: {
      lines: ['Why small practices struggle', 'with in-house billing.'],
      lead: 'A small practice runs on the same billing rules as a 50-provider group, with a fraction of the people. Three things hurt most.',
      img: 'small-reception', alt: 'Receptionist taking a call at the front desk of a small clinic',
      pairs: [
        { problem: 'One biller is a single point of failure. A week off means a week of claims that don’t go out, and a resignation can set you back months.', fix: 'A team covers your account. Your billing lead knows your practice, and two more billers know it too, so nothing waits for one person.', stat: ['3', 'people on every account'] },
        { problem: 'Every denial hits harder. When a $180 visit is denied, a small practice feels it in payroll, but there’s rarely time to appeal.', fix: 'Every denial is worked within 48 hours, and we fix the cause upstream so the same denial doesn’t come back next month.', stat: ['48h', 'to work a denial'] },
        { problem: 'You can’t afford a full revenue cycle team. A full-time biller costs $57,000 to $68,000 a year before benefits, and still doesn’t cover coding, credentialing and A/R.', fix: 'You get billing, coding, posting, denials and A/R for a share of what we collect. When collections are slow, so is our fee.', stat: ['1', 'monthly fee, no setup'] },
      ],
    },
    services: {
      lines: ['What our medical billing services', 'for small practices include.'],
      lead: 'Eligibility checks, coding, claim submission, denial management, A/R follow-up, payment posting and credentialing. Start with the full cycle or just the parts that hurt. Most small practices begin with billing and denials, then hand over the rest once they see the first month.',
      cut: 'cut-small',
      core: [
        { icon: 'Send', slug: 'medical-billing', title: 'Claims out in 24 hours', body: 'Every visit scrubbed against payer rules and submitted the next business day.' },
        { icon: 'FileCode2', slug: 'medical-coding', title: 'Certified coding', body: 'CPC-certified coders match codes to the note, so you’re paid for the work you did.' },
        { icon: 'RotateCcw', slug: 'denial-management', title: 'Denials worked to paid', body: 'Appeals written, resubmitted and tracked until the claim pays or closes.' },
        { icon: 'Receipt', slug: 'payment-posting', title: 'Payments posted daily', body: 'Every remittance matched line by line, underpayments flagged the same day.' },
        { icon: 'UserRoundCheck', slug: 'credentialing', title: 'Credentialing', body: 'New providers enrolled with your payers, revalidations tracked on a calendar.' },
      ],
      addOns: [['ar-recovery', 'Old A/R cleanup']],
    },
    specialties: {
      lines: ['The specialties small', 'practices bill most.'],
      lead: 'Most practices with 1 to 5 providers are primary care, therapy or a single-specialty office. Pick yours to see what we watch for on its claims.',
      featured: ['primary-care-billing', 'family-practice-medical-billing', 'pediatrics', 'mental-health', 'physical-therapy-billing', 'chiropractic-billing', 'podiatry', 'dermatology'],
    },
    midCta: { title: 'See what your last month should have paid.', body: 'Send us 30 days of claims. Within a week you get a line-by-line review of what was missed, denied or underpaid. Free, no contract.' },
    switch: {
      lines: ['Switching billing companies', 'takes about 30 days.'],
      lead: 'You don’t stop seeing patients and you don’t change your EHR. We work in your system with our own logins.',
      steps: [
        { when: 'Week 1', title: 'We look at last month', body: 'We review 30 days of claims, your payer mix and your open A/R, then agree the targets we’ll report against.', out: 'Claims review delivered' },
        { when: 'Week 2', title: 'Access and setup', body: 'We sign a BAA, get logins to your EHR and clearinghouse, and set up the payer rules for your specialty.', out: 'BAA signed, access live' },
        { when: 'Week 3', title: 'We take over new claims', body: 'From this week every new visit is coded, scrubbed and sent by us. Your staff stop billing and go back to patients.', out: 'First claims submitted' },
        { when: 'Week 4+', title: 'Old A/R and the first report', body: 'We work the backlog, oldest and largest first, and send your first monthly report with every number against its target.', out: 'First monthly report' },
        { when: 'Day 90', title: 'Steady state', body: 'Backlog cleared, denials under target and three monthly reports to compare against where you started.', out: 'Quarterly review call' },
      ],
    },
    proof: {
      lines: ['Results small practices get', 'with outsourced billing.'],
      name: 'Northside Family Clinic', kind: 'Family medicine · 3 providers · Texas',
      story: 'Their office manager was billing between check-ins. Claims went out twice a week and denials were mostly written off. We took over in March. By July claims went out daily, the denial backlog was cleared and A/R had dropped below 30 days.',
      metrics: [['−18', 'days in A/R'], ['+14%', 'monthly collections'], ['$31K', 'recovered from old A/R']],
      timeline: [['Week 1', 'EHR access set up, every open claim and denial reviewed'], ['Month 1', 'Claims going out daily, clean-claim rate above 95%'], ['Months 2–3', 'Denial backlog appealed, old A/R worked down'], ['Month 5', 'A/R below 30 days, one-page report every month']],
      quote: 'I stopped staying late to do billing. The report tells me where we are in five minutes.', who: 'Office manager, Northside Family Clinic',
      img: 'phone-small', alt: 'Monthly billing report for a small clinic on a phone',
    },
    compare: {
      eyebrow: '/ In-house vs outsourced medical billing',
      lines: ['In-house or outsourced billing', 'for a small practice.'],
      lead: 'Both can work. The difference shows the week your biller is out, a payer changes a rule, or A/R starts to age.',
      sideA: 'One biller in-house', sideB: 'With AffinityCore Billers',
      rows: [
        { topic: 'Who does the work', inHouse: 'One person, usually also on phones and check-in.', us: 'A billing lead plus two backups who know your account.' },
        { topic: 'When they’re out', inHouse: 'Claims wait until they’re back.', us: 'Nothing waits. Claims still go out within 24 hours.' },
        { topic: 'Denials', inHouse: 'Worked when there’s time, often written off.', us: 'Every denial worked within 48 hours.' },
        { topic: 'Knowing your numbers', inHouse: 'Ask someone to pull a report.', us: 'One monthly report, every KPI against a target.' },
        { topic: 'What it costs', inHouse: '$57K–$68K a year in salary, before benefits and software.', us: 'A share of what we collect. No setup fee.' },
      ],
      pricing: {
        title: 'How pricing works',
        points: [['A share of collections', 'Typically 4–7% for small practices. Our fee moves with what we bring in.'], ['No setup fee', 'No charge to switch, and no long contract. 60 days’ notice to leave.'], ['Quoted after the review', 'See where revenue leaks first, then get a written quote.']],
        cta: 'Get your quote',
      },
    },
    guide: {
      lines: ['How to choose a medical billing', 'company for a small practice.'],
      lead: 'A short guide for owners and office managers who are weighing in-house billing against outsourcing. Read it whether or not you choose us.',
      sections: [
        { h: 'When outsourcing makes sense', p: ['If one person does billing as part of another job, if claims go out less than daily, or if more than 1 in 10 claims comes back denied, an outside team will usually pay for itself. The tipping point for most practices is the first time a biller leaves and nobody else knows the payer portals.'], more: ['Outsourcing is less likely to pay off if you already have a dedicated, experienced biller, a denial rate under 5% and days in A/R under 35. In that case, an audit is a better first step than a switch.'] },
        { h: 'What a fair price looks like', p: ['Most billing companies charge a percentage of what they collect. For small practices that is usually 4% to 9%, depending on specialty, volume and what’s included. Be wary of very low rates with extra fees for denials, patient statements or credentialing.'], more: ['Ask every vendor the same question: what would my total monthly cost have been last month, including every fee? Compare that number, not the headline rate.'] },
        { h: 'Questions to ask any billing company', p: ['Who exactly works on my account, and who covers when they’re out? How fast are claims submitted after the visit? How quickly are denials worked? What does the monthly report show? Can I leave, and what happens to my data if I do?'], more: ['Ask for a sample monthly report before you sign. If it only shows charges and payments, not denial rate, days in A/R and clean-claim rate, you won’t be able to tell if they’re doing a good job.'] },
        { h: 'What you keep doing', p: ['Your team still checks patients in, verifies insurance at the front desk and documents the visit. Good billing starts with good documentation, so a partner should tell you when notes are costing you money, not just quietly bill less.'] },
        { h: 'How to measure the first 90 days', p: ['Agree three numbers before you start: days in A/R, denial rate and net collection rate. Check them at 30, 60 and 90 days. By day 90 you should see claims going out daily, denials falling and older A/R shrinking.'], more: ['If the numbers aren’t moving by day 90, ask why in writing. A good partner will show you which claims, payers or codes are holding things back, and what they’re changing next month.'] },
        { h: 'Patient balances, done kindly', p: ['Patient responsibility keeps growing with high-deductible plans, and small practices often bill it late or not at all. Clear statements, a simple way to pay online and a friendly reminder schedule collect more than collection agencies, and keep patients coming back.'], more: ['Ask whether patient statements, payment plans and patient calls are included in the price, or billed as extras. For many small practices they make up 10–20% of what’s collected.'] },
      ],
    },
    builtFor: ['Solo providers', 'Part-time practices', '1–5 providers', 'New practices', 'Practices with one biller'],
    facts: [['40%', 'of providers have 10% or more of their claims denied', 'Experian Health, State of Claims 2026'], ['65%', 'of denied claims are never resubmitted', 'Change Healthcare, Denials Index 2020'], ['$51,140', 'median pay for one medical records specialist', 'U.S. Bureau of Labor Statistics, May 2025'], ['86%', 'of claim denials are potentially avoidable', 'Change Healthcare, Denials Index 2020']],
    report: {
      lines: ['What your monthly report', 'shows you.'],
      lead: 'One page, every month. These are the numbers the AMA tells practices to get from any billing company, so you can see if claims are moving without asking anyone to pull a report.',
      name: 'Northside Family Clinic',
      speed: [['Note closed → claim created', 0.6, 1], ['Claim created → sent', 0.4, 1], ['Sent → accepted by payer', 1.8, 3]],
      aging: [['0–30', 64], ['31–60', 19], ['61–90', 9], ['91–180', 6], ['181+', 2]],
      denials: [['Jun', 11.2], ['Jul', 9.1], ['Aug', 7.4], ['Sep', 6.0], ['Oct', 5.1], ['Nov', 4.3]],
      reasons: [['Eligibility', 38], ['Missing info', 24], ['Coding', 21], ['Prior auth', 17]],
    },
    terms: {
      lines: ['Your data and your money,', 'protected in writing.'],
      lead: 'What we sign before we start, and what stays yours if you ever leave.',
      protect: [
        ['BAA before access', 'We sign a business associate agreement before anyone on our team logs in.'],
        ['Patient data stays in your systems', 'We work inside your EHR and clearinghouse with named logins and two-step sign-in. Nothing is copied to spreadsheets or personal devices.'],
        ['Every action logged', 'Role-based access you can switch off at any time, with an audit trail of who touched which claim.'],
        ['Trained, U.S.-based team', 'HIPAA and security training every year, certified coders and regular coding audits.'],
        ['Rules we track for you', 'NCCI edits, payer policy changes, the No Surprises Act and the CMS prior authorization rule.'],
      ],
      terms: [
        ['Fee on what we collect', 'A share of net collections, not gross charges. If we don’t collect, we don’t earn.'],
        ['No setup fee', 'Onboarding, payer setup and EDI enrollment are included.'],
        ['Money goes to you', 'Payers and patients pay into your bank account. We never hold your funds.'],
        ['Service levels in the contract', 'Claims out within 24 hours of a closed note, denials worked within 48 hours, a report every month.'],
        ['Your data, on your terms', 'Your data stays in your EHR. If you leave, we hand back every open claim and note with 60 days’ notice.'],
      ],
    },
    faqs: [
      ['What do medical billing services for small practices include?', 'Eligibility verification, coding and charge capture, claim submission within 24 hours, denial management, A/R follow-up, payment posting, patient balance billing, credentialing and a monthly report. You can hand over the full revenue cycle or start with one part.'],
      ['Is outsourcing medical billing worth it for a small practice?', 'Usually, if one person does billing alongside other work, claims go out less than daily, or more than 1 in 10 claims is denied. Outsourcing replaces a $57,000–$68,000 salary with a share of collections, and adds a team that covers denials and A/R. If you already have a dedicated biller and strong numbers, start with an audit instead.'],
      ['How small is too small for AffinityCore Billers?', 'We work with solo providers and practices up to 5 providers. If you see patients and bill insurance, we can help. Most of our small-practice clients bill between 200 and 1,500 claims a month.'],
      ['How much does medical billing cost for a small practice?', 'Most medical billing companies charge 4–9% of collections for small practices. We charge a share of net collections, not gross charges, typically 4–7% for small practices, depending on your specialty, volume and the services you hand over. There’s no setup fee. You get a written quote after the free claims review.'],
      ['Do I have to change my EHR or practice management system?', 'No. We work inside the system you already use, including athenahealth, eClinicalWorks, AdvancedMD, Tebra, DrChrono and NextGen, with our own logins.'],
      ['How long does it take to switch?', 'About 30 days. We review your claims in week 1, set up access in week 2, and take over new claims from week 3. Your old A/R is worked from week 4.'],
      ['What happens to claims my current biller left behind?', 'We work the backlog oldest and largest first, including claims your previous biller didn’t finish, as long as they’re still within the payer’s filing limit.'],
      ['Who will I talk to?', 'One billing lead who knows your practice, backed by two more billers on your account. You’ll have their direct email and phone number, in your time zone.'],
      ['Will our cash flow dip while we switch?', 'It shouldn’t. We take over new claims from week 3 and work your existing A/R in parallel, so payments keep coming in while old claims are recovered.'],
      ['Do you work with small practices in any specialty?', 'Yes. We bill for family medicine, primary care, internal medicine, behavioral health, pain management, physical therapy, urgent care and more than 60 other specialties, each with its own payer rules.'],
      ['Is my patient data safe?', 'Yes. We’re HIPAA compliant, sign a business associate agreement with every client, and access your systems only with named, audited logins.'],
      ['Can I start with just denials or A/R?', 'Yes. Many small practices start with denial management or old A/R, then hand over full billing once they see the results.'],
      ['Who owns our data, and what happens if we leave?', 'You do. Your data stays in your EHR and practice management system. If you leave, give us 60 days’ notice and we hand back every open claim, note and report.'],
      ['Do you handle patient statements and billing questions?', 'Yes. We send patient statements, set up payment plans you approve and answer patients’ billing calls under your practice name.'],
    ],
    faqLines: ['Medical billing for', 'small practices: FAQs.'],
    cta: { eyebrow: '/ Ready when you are', lines: ['Keep seeing patients.', 'We’ll keep the claims moving.'] },
    monthly: 60000,
  },

  /* ------------------------------------------------------------------ */
  /* Private practices                                                  */
  /* ------------------------------------------------------------------ */
  {
    slug: 'private',
    path: '/medical-billing-for-private-practices/',
    name: 'Private practices',
    navLine: 'Independent and physician-owned. Stay in control, get paid like a group.',
    seo: {
      title: 'Private Practice Billing Services | AffinityCore Billers',
      description: 'Private practice billing services for independent physicians: a named billing lead, every claim visible, underpayments recovered and no long contract.',
    },
    hero: {
      h1: 'Private practice billing services',
      eyebrow: '/ Private practices',
      lines: ['Stay independent.', 'Get paid like a large group.'],
      bold: ['large', 'group.'],
      lead: 'For physician-owned practices that want group-level collections without giving up control: a named billing lead, every claim visible, and no long contract.',
      img: 'private-hero', alt: 'Physician who owns her practice at her desk by the window', pos: '62% 40%',
      stats: [['96%', 'first-pass claims'], ['31 days', 'average days in A/R'], ['60 days', 'notice to leave, any time']],
    },
    summary: 'AffinityCore Billers provides private practice billing services and revenue cycle management for independent, physician-owned practices, usually 3 to 15 providers. You get a named billing lead, read access to every claim, a monthly owner report and payer follow-up that larger groups have in-house, without a long contract or a change of EHR.',
    symptoms: {
      lines: ['Sound familiar?'],
      lead: 'Tick what’s true for your practice. If you tick three or more, you’re leaving money on the table.',
      items: [
        'You’ve been approached to sell to a hospital or private-equity group.',
        'Payers pay you less than the group down the road for the same code.',
        'Your last billing company felt like a black box.',
        'You find out about denials months after they happen.',
        'Your office manager spends half the week on billing.',
        'You can’t answer “what did we collect last month?” without a spreadsheet.',
      ],
      heads: ['Pressure to sell', 'Lower payer rates', 'A black-box biller', 'Denials found late', 'Manager stuck billing', 'No monthly number'],
      hit: 'Independent doesn’t have to mean underpaid. Let’s look at your last month together.',
    },
    changes: {
      lines: ['What owners worry about', 'and what we do about it.'],
      lead: 'Owning a practice means every dollar is yours, and so is every problem. These are the three we hear most.',
      img: 'private-hero', alt: 'Physician owner at her desk by the window in her private office',
      pairs: [
        { problem: 'Losing control. Handing billing to an outside company can feel like handing over the business. Many owners have been burned by a vendor they couldn’t see into.', fix: 'You see everything. Read access to every claim, a named lead you can call, and a monthly owner report you can check in five minutes.', stat: ['100%', 'of claims visible to you'] },
        { problem: 'Getting paid less than the groups. Larger groups have staff who chase underpayments and know each payer’s rules. Independent practices often don’t.', fix: 'Every payment is checked against your contracted rate. Underpayments are flagged and appealed, and you see what was recovered each month.', stat: ['$7.9K', 'recovered per month, on average'] },
        { problem: 'Pressure to sell. Rising costs and thin margins push practices toward acquisition, often because the revenue cycle isn’t running at full strength.', fix: 'We run the back office like a large group would, so your margins look like one too, and selling becomes a choice, not a necessity.', stat: ['+11%', 'collections in the first 6 months'] },
      ],
    },
    services: {
      lines: ['Medical billing for private', 'practices, run for an owner.'],
      lead: 'Private practice medical billing covers coding, claims, payment posting, denials, A/R and credentialing. Hand over the full cycle or the parts you choose. Either way, you keep the reports, the data and the final say.',
      cut: 'cut-tablet',
      core: [
        { icon: 'Workflow', slug: 'revenue-cycle-management', title: 'Full revenue cycle', body: 'Eligibility to final payment, run by one accountable team.' },
        { icon: 'FileCode2', slug: 'medical-coding', title: 'Coding to the note', body: 'Certified coders, with feedback when documentation costs you money.' },
        { icon: 'Scale', slug: 'payment-posting', title: 'Underpayment checks', body: 'Every payment checked against your contracted rate, gaps appealed.' },
        { icon: 'RotateCcw', slug: 'denial-management', title: 'Denials and appeals', body: 'Worked within 48 hours, root cause fixed upstream.' },
        { icon: 'UserRoundCheck', slug: 'credentialing', title: 'Credentialing', body: 'New providers in-network faster, revalidations never missed.' },
        { icon: 'FileSearch', slug: 'medical-billing-audits', title: 'Billing audits', body: 'An outside look at coding and collections, once a year or before a big decision.' },
        { icon: 'Hourglass', slug: 'ar-recovery', title: 'A/R recovery', body: 'Aged and forgotten claims chased until they pay or close.' },
      ],
      addOns: [['peer-to-peer-review', 'Peer-to-peer prep']],
    },
    specialties: {
      lines: ['Private practice billing', 'for specialists.'],
      lead: 'Most physician-owned practices are single-specialty, with procedures, prior auths and modifiers that groups have whole teams for. Pick yours to see where its revenue leaks.',
      featured: ['cardiology', 'gastroenterology', 'orthopedics', 'dermatology', 'ophthalmology', 'pain-management', 'urology', 'allergy-and-immunology'],
    },
    midCta: { title: 'Find out what your payers are really paying you.', body: 'Send us 30 days of remittances. We’ll check every line against your contracted rates and show you the gaps. Free, and the report is yours to keep.' },
    switch: {
      lines: ['Switching billing companies', 'without losing control.'],
      lead: 'You approve each step. Your staff keep their jobs and we take the billing off their plate.',
      steps: [
        { when: 'Week 1', title: 'Review and targets', body: 'We review 30 days of claims and remittances, then agree the targets for A/R, denials and collections with you.', out: 'Targets signed off' },
        { when: 'Week 2', title: 'Access, BAA, payer rules', body: 'We sign a BAA, set up named logins in your EHR and load your contracted rates so underpayments are caught.', out: 'Contracted rates loaded' },
        { when: 'Week 3–4', title: 'We take over new claims', body: 'New visits are coded, scrubbed and sent by us. Your staff move to front-desk and patient work.', out: 'First claims submitted' },
        { when: 'Month 2+', title: 'Owner report every month', body: 'One report with every KPI against its target, plus a call with your billing lead to go through it.', out: 'Monthly owner call' },
        { when: 'Day 90', title: 'Steady state', body: 'Old A/R worked down, denials under target and your first quarter of owner reports to compare.', out: 'Quarterly review' },
      ],
    },
    proof: {
      lines: ['An independent practice', 'that chose to stay that way.'],
      name: 'Lakeview Internal Medicine', kind: 'Internal medicine · 8 providers · Illinois',
      story: 'Lakeview had an offer from a hospital system on the table. Before deciding, the owners wanted to see what their practice could earn with the back office running properly. Six months later collections were up 11%, underpayments were being recovered every month, and they turned the offer down.',
      metrics: [['+11%', 'collections in 6 months'], ['$95K', 'underpayments recovered in year one'], ['31 days', 'in A/R, down from 46']],
      timeline: [['Month 1', 'Fee schedules loaded, every payer checked against contract'], ['Month 2', 'Underpayments flagged and appealed every month'], ['Month 4', 'Owner report showing collections by provider and payer'], ['Month 6', 'Collections up 11%, offer from the hospital system declined']],
      quote: 'We get a report we actually understand, and a person who picks up the phone. We’re staying independent.', who: 'Managing partner, Lakeview Internal Medicine',
      img: 'phone-private', alt: 'Owner report for a private practice on a phone',
    },
    compare: {
      eyebrow: '/ In-house, a big vendor or AffinityCore Billers',
      lines: ['In-house or outsourced billing', 'for a private practice.'],
      lead: 'Owners usually compare three options: keep billing in-house, hand it to a large vendor, or work with a partner they can see into.',
      sideA: 'In-house or a big vendor', sideB: 'With AffinityCore Billers',
      rows: [
        { topic: 'Who you talk to', inHouse: 'Your staff, or a ticket queue at a large vendor.', us: 'A named billing lead with a direct line.' },
        { topic: 'What you can see', inHouse: 'Whatever the system prints, or a quarterly summary.', us: 'Read access to every claim, plus a monthly owner report.' },
        { topic: 'Underpayments', inHouse: 'Rarely checked against contracted rates.', us: 'Every payment checked, gaps appealed.' },
        { topic: 'Contract', inHouse: 'Big vendors often ask for 2–3 years.', us: 'No long contract. 60 days’ notice to leave.' },
        { topic: 'Your data', inHouse: 'Hard to get back from some vendors.', us: 'Stays in your EHR. Exported on request, any time.' },
      ],
      pricing: {
        title: 'How pricing works',
        points: [['A share of collections', 'Typically 3.5–6% for private practices, set by volume and scope.'], ['No setup fee', 'No charge to switch. 60 days’ notice to leave.'], ['Quoted after the review', 'See the gaps first, then get a written quote.']],
        cta: 'Get your quote',
      },
    },
    guide: {
      lines: ['How to outsource private practice', 'billing without losing control.'],
      lead: 'For physician-owners deciding whether to keep medical billing in-house, hire a large vendor or outsource to a private practice billing company. Written to be useful whichever you choose.',
      sections: [
        { h: 'Why independent practices get paid less', p: ['Large groups negotiate harder, but they also collect harder: they have staff who check every payment against the contract and appeal the gaps. Most independent practices don’t, so underpayments of 2–5% go unnoticed for years.'], more: ['Before you renegotiate payer contracts, check whether you’re being paid what your current contracts already say. It’s the fastest money most practices can find.'] },
        { h: 'What control really means', p: ['Control isn’t doing the work yourself. It’s seeing it. You should be able to open any claim, see its status, and get an answer from a named person within a day. If a vendor can’t offer that, you don’t have control, whatever the contract says.'] },
        { h: 'Contracts to avoid', p: ['Watch for terms longer than one year, high cancellation fees, and clauses that make it hard to get your data back. A partner confident in their work doesn’t need to lock you in.'], more: ['Ask how your claims, reports and payer correspondence will be handed back if you leave, and in what format. Get the answer in writing.'] },
        { h: 'The numbers to track as an owner', p: ['Five numbers tell you almost everything: net collection rate (aim for 96% or more), days in A/R (under 35), denial rate (under 5%), clean-claim rate (95% or more) and underpayments recovered. Ask for all five, every month.'] },
        { h: 'If you’re thinking about selling', p: ['Buyers value practices on their earnings. A revenue cycle running at full strength for 6 to 12 months before a sale raises those earnings, and with them the offer. It also gives you a real choice about whether to sell at all.'], more: ['Keep clean records of every month: collections, A/R aging, denial trends and payer mix. Buyers ask for them first, and gaps in the data usually lower the offer more than weak numbers do.'] },
        { h: 'Keeping your team in the loop', p: ['Your staff know your patients and your payers. The best switches keep them involved: they still verify insurance at the front desk, flag unusual visits and see the same monthly report you do. Billing moves out of their week, not out of their sight.'], more: ['Plan who on your team owns the relationship with your billing lead. In most private practices it’s the office manager, with the owner joining the monthly call.'] },
        { h: 'Specialty rules matter', p: ['A cardiology practice and a dermatology practice bill very different codes, modifiers and prior authorizations. Ask any partner who on their team has billed your specialty before, and which of your payers they already work with every week.'] },
      ],
    },
    builtFor: ['Physician-owned practices', 'Single-specialty groups', '3–15 providers', 'Practices weighing a hospital offer', 'Owners who want to see every claim'],
    facts: [['40%', 'of providers have 10% or more of their claims denied', 'Experian Health, State of Claims 2026'], ['86%', 'of claim denials are potentially avoidable', 'Change Healthcare, Denials Index 2020'], ['65%', 'of denied claims are never resubmitted', 'Change Healthcare, Denials Index 2020'], ['39', 'prior authorizations per physician, every week', 'AMA 2024 Prior Authorization Physician Survey']],
    report: {
      lines: ['The owner report', 'you get every month.'],
      lead: 'The same measures the AMA tells owners to ask any billing company for, on one page, with your billing lead on a call to go through it.',
      name: 'Lakeview Internal Medicine',
      speed: [['Note closed → claim created', 0.8, 1], ['Claim created → sent', 0.5, 1], ['Sent → accepted by payer', 2.0, 3]],
      aging: [['0–30', 61], ['31–60', 21], ['61–90', 9], ['91–180', 7], ['181+', 2]],
      denials: [['Jun', 9.8], ['Jul', 8.6], ['Aug', 7.1], ['Sep', 6.3], ['Oct', 5.4], ['Nov', 4.8]],
      reasons: [['Underpaid vs contract', 31], ['Prior auth', 26], ['Coding', 23], ['Eligibility', 20]],
    },
    terms: {
      lines: ['Stay in control,', 'in writing.'],
      lead: 'Owners tell us the fear is losing control of the business. These are the protections and terms we put in the contract before we touch a claim.',
      protect: [
        ['BAA before access', 'We sign a business associate agreement before anyone on our team logs in.'],
        ['Patient data stays in your systems', 'We work inside your EHR and clearinghouse with named logins and two-step sign-in. Nothing is copied to spreadsheets or personal devices.'],
        ['Every action logged', 'Role-based access you can switch off at any time, with an audit trail of who touched which claim.'],
        ['Trained, U.S.-based team', 'HIPAA and security training every year, certified coders and regular coding audits.'],
        ['Rules we track for you', 'NCCI edits, payer policy changes, the No Surprises Act and the CMS prior authorization rule.'],
      ],
      terms: [
        ['Fee on what we collect', 'A share of net collections, not gross charges. If we don’t collect, we don’t earn.'],
        ['No setup fee', 'Onboarding, payer setup and EDI enrollment are included.'],
        ['Money goes to you', 'Payers and patients pay into your bank account. We never hold your funds.'],
        ['Service levels in the contract', 'Claims out within 24 hours of a closed note, denials worked within 48 hours, a report every month.'],
        ['Your data, on your terms', 'Your data stays in your EHR. If you leave, we hand back every open claim and note with 60 days’ notice.'],
      ],
    },
    faqs: [
      ['What do private practice billing services include?', 'Eligibility checks, coding, claim submission, payment posting with underpayment checks, denial management, A/R follow-up, patient billing and credentialing, plus a monthly owner report. You choose the full revenue cycle or just the parts you want to hand over.'],
      ['Is your fee based on gross charges or net collections?', 'Net collections. We’re paid a share of what actually comes in, so our fee rises and falls with your revenue.'],
      ['Will I lose control of my billing?', 'No. You keep read access to every claim, a named billing lead with a direct line, and a monthly owner report. Nothing changes in your EHR without your approval.'],
      ['How much do private practice billing services cost?', 'Most billing companies charge 4–8% of collections for independent practices. We charge a share of net collections, typically 3.5–6% for private practices, depending on volume, specialty and scope. No setup fee. You get a written quote after the free review.'],
      ['Do you check payments against our contracted rates?', 'Yes. We load your contracted rates at setup and check every payment against them. Underpayments are flagged and appealed, and the totals appear in your monthly report.'],
      ['Is there a long-term contract?', 'No. Our agreements run month to month with 60 days’ notice. Your data stays in your EHR, and we hand everything back if you leave.'],
      ['What happens to our billing staff?', 'Most practices move billing staff to front-desk, scheduling or patient work. We can also work alongside an in-house biller if you want to keep one.'],
      ['Which specialties do you support?', 'Primary care, internal medicine, cardiology, orthopedics, dermatology, behavioral health and more than 60 other specialties, each with its own payer rules.'],
      ['Can you help us get credentialed with new payers?', 'Yes. Credentialing and enrollment are part of the full revenue cycle, and available on their own.'],
      ['Is my data safe?', 'Yes. We’re HIPAA compliant, sign a BAA with every client, and use named, audited logins.'],
      ['Will cash flow dip while we switch?', 'It shouldn’t. Your current biller or team finishes the claims already in flight while we take over new visits, so there is no gap in what goes out. We work the old A/R in parallel.'],
      ['What happens to old unpaid claims?', 'We work them as part of onboarding, oldest and largest first, and show you what was recovered in your first owner report.'],
      ['Who owns our data, and what happens if we leave?', 'You do. Your data stays in your EHR. With 60 days’ notice we hand back every open claim, note and report.'],
      ['Do payments go into our own bank account?', 'Yes. Payers and patients pay your practice directly. We never hold your funds.'],
    ],
    faqLines: ['Private practice billing', 'services: FAQs.'],
    cta: { eyebrow: '/ Ready when you are', lines: ['Your practice, your call.', 'We’ll run the billing.'] },
    monthly: 180000,
  },

  /* ------------------------------------------------------------------ */
  /* Large practices and groups                                         */
  /* ------------------------------------------------------------------ */
  {
    slug: 'large',
    path: '/medical-billing-for-large-practices/',
    name: 'Large practices and groups',
    navLine: 'Multi-site and multi-specialty. Add capacity without adding headcount.',
    seo: {
      title: 'Billing & RCM for Large Group Practices | AffinityCore Billers',
      description: 'Medical billing and revenue cycle management for large group practices and multi-specialty, multi-location groups: co-sourcing, A/R by site and provider.',
    },
    hero: {
      h1: 'Medical billing and RCM for large group practices',
      eyebrow: '/ Large practices and groups',
      lines: ['Add billing capacity', 'without adding headcount.'],
      bold: ['without', 'adding', 'headcount.'],
      lead: 'For multi-location and multi-specialty groups with 20 or more providers: a team that works alongside yours, reporting by site and provider, and month-end without the backlog.',
      img: 'large-hero', alt: 'Physician leadership team meeting around a table by the window', pos: '64% 40%',
      stats: [['42', 'providers on our largest account'], ['4.1%', 'denial rate across sites'], ['34 days', 'average days in A/R']],
    },
    summary: 'AffinityCore Billers provides medical billing and revenue cycle management for large group practices, multi-specialty groups and multi-location practices with 20 or more providers. We add capacity to your billing team, take over the parts you choose, and report A/R, denials and collections by location, provider and payer each week.',
    symptoms: {
      lines: ['Sound familiar?'],
      lead: 'Tick what’s true for your group. Three or more usually means the team is at capacity.',
      items: [
        'Month-end close always ends with a backlog.',
        'Billing staff turnover means retraining every few months.',
        'A/R looks fine overall but one location is quietly aging.',
        'Each site bills a little differently.',
        'Credentialing new providers holds up revenue for months.',
        'Your reports take a week to build and are out of date when they’re done.',
      ],
      heads: ['Month-end backlog', 'Constant retraining', 'One site aging', 'Every site different', 'Credentialing delays', 'Slow reports'],
      hit: 'That’s a capacity problem, not a people problem. Let’s look at it site by site.',
    },
    changes: {
      lines: ['Multi-location and multi-specialty', 'billing, without the gaps.'],
      lead: 'Growth adds providers, payers and locations faster than it adds billing staff. These are the three gaps we fill.',
      img: 'large-meeting', alt: 'Clinical team meeting with a laptop at a multi-specialty group practice',
      pairs: [
        { problem: 'Capacity. Volume spikes at month-end, new providers join and staff leave. Hiring and training billers takes months you don’t have.', fix: 'We add trained billers to your team within weeks. Scale up at month-end or for a new site, scale down when you don’t need us.', stat: ['3 wks', 'to add capacity'] },
        { problem: 'Consistency across sites. Every location picks up its own habits, and payer rules drift between teams. Problems hide in the averages.', fix: 'One playbook for every site, with A/R, denials and collections reported by location, provider and payer, every week.', stat: ['Weekly', 'A/R by site and provider'] },
        { problem: 'Credentialing and enrollment. Each new provider waits months to bill, and revalidations across many states are easy to miss.', fix: 'Credentialing runs as part of the cycle, with every application and revalidation on one calendar and a weekly status report.', stat: ['50', 'states covered'] },
      ],
    },
    services: {
      lines: ['Group practice billing:', 'full outsourcing or co-sourcing.'],
      lead: 'Hand over the full revenue cycle, or keep your team and add ours where you’re stretched. Most groups start with A/R and denials, then grow from there.',
      cut: 'cut-large',
      core: [
        { icon: 'Users', slug: 'revenue-cycle-management', title: 'Co-sourcing', body: 'Our billers work alongside yours, in your systems, under your workflows.' },
        { icon: 'Hourglass', slug: 'ar-recovery', title: 'A/R backlog clearing', body: 'Aged claims across every site worked oldest and largest first.' },
        { icon: 'RotateCcw', slug: 'denial-management', title: 'Denial management at scale', body: 'Denials sorted by cause and site, root causes fixed upstream.' },
        { icon: 'UserRoundCheck', slug: 'credentialing', title: 'Multi-state credentialing', body: 'Enrollment and revalidation for every provider, every payer, every state.' },
        { icon: 'FileCode2', slug: 'medical-coding', title: 'Coding across specialties', body: 'Certified coders for each specialty, with audit feedback to providers.' },
        { icon: 'BarChart3', slug: 'medical-billing-audits', title: 'Audits and reporting', body: 'Weekly KPIs by location, provider and payer, plus periodic audits.' },
        { icon: 'Send', slug: 'medical-billing', title: 'Claims at volume', body: 'Thousands of claims a week scrubbed against each payer’s rules, every site on one queue.' },
        { icon: 'Receipt', slug: 'payment-posting', title: 'Payment posting', body: 'Remittances from every site matched line by line, underpayments flagged.' },
        { icon: 'ClipboardList', slug: 'charge-entry', title: 'Charge entry', body: 'Charges from every location entered within 24 hours, so nothing waits in a tray.' },
        { icon: 'MessagesSquare', slug: 'peer-to-peer-review', title: 'Peer-to-peer prep', body: 'Medical-necessity denials prepped for the physician call, then appealed if upheld.' },
      ],
      addOns: [],
    },
    specialties: {
      lines: ['Multi-specialty billing,', 'one team for every service line.'],
      lead: 'Large groups bill several specialties at once, often with surgery centers and hospital-based services. Pick a service line to see what we watch for.',
      featured: ['orthopedics', 'cardiology', 'oncology', 'radiology', 'anesthesia', 'ambulatory-surgery-centers', 'general-surgery-billing', 'urgent-care'],
    },
    midCta: { title: 'See your A/R site by site.', body: 'Send us an A/R aging export. We’ll break it down by location, payer and provider and show you where the money is stuck. Free, within a week.' },
    switch: {
      lines: ['A phased rollout,', 'one site at a time.'],
      lead: 'We start where the pain is biggest, prove it there, then roll out to the other sites on a plan you approve.',
      steps: [
        { when: 'Weeks 1–2', title: 'Assessment by site', body: 'We review A/R, denials and workflows at each location and agree targets with your revenue cycle lead.', out: 'Site-by-site assessment' },
        { when: 'Weeks 3–4', title: 'Security and access', body: 'BAA, security review, named logins and a shared playbook with your team.', out: 'Security review passed' },
        { when: 'Month 2', title: 'First site or workstream', body: 'We take over one site or one workstream, often aged A/R or denials, and report weekly.', out: 'Weekly KPI report live' },
        { when: 'Month 3+', title: 'Roll out to the rest', body: 'More sites or workstreams on the schedule you approve, with the same weekly reporting.', out: 'All sites reporting' },
      ],
    },
    proof: {
      lines: ['A multi-specialty group,', 'six locations, one view of A/R.'],
      name: 'Summit Medical Group', kind: 'Multi-specialty · 6 locations · 42 providers',
      story: 'Summit’s in-house team was losing ground at month-end, and one location’s A/R had aged without anyone noticing. We started with aged A/R and denials at two sites, then rolled out to all six. Within a year A/R was down 12 days and month-end closed on time.',
      metrics: [['−12', 'days in A/R across sites'], ['$640K', 'recovered from aged A/R'], ['4.1%', 'denial rate, down from 9.3%']],
      timeline: [['Quarter 1', 'Aged A/R and denials taken over at two sites'], ['Quarter 2', 'Rolled out to all six locations, one A/R view by site'], ['Quarter 3', 'Denial rate under 5%, month-end closing on time'], ['Year 1', 'A/R down 12 days, $640K recovered from aged claims']],
      quote: 'They work like part of our team. I see every site’s numbers on Monday morning instead of the end of the month.', who: 'Director of Revenue Cycle, Summit Medical Group',
      img: 'phone-large', alt: 'Weekly A/R report by location on a phone',
    },
    compare: {
      eyebrow: '/ Hiring more or outsourcing',
      lines: ['Hire more billers or', 'outsource group billing.'],
      lead: 'When volume outgrows the team, groups either hire and train more staff or add a partner. Here’s how they compare.',
      sideA: 'Hiring in-house', sideB: 'Adding AffinityCore Billers',
      rows: [
        { topic: 'Time to capacity', inHouse: 'Two to four months to hire and train.', us: 'About three weeks, already trained.' },
        { topic: 'Turnover', inHouse: 'Every resignation restarts training.', us: 'Our problem, not yours. Coverage is guaranteed.' },
        { topic: 'Reporting', inHouse: 'Built by hand, usually monthly.', us: 'Weekly, by location, provider and payer.' },
        { topic: 'Specialty depth', inHouse: 'Generalists across many specialties.', us: 'Coders and billers matched to each specialty.' },
        { topic: 'Cost', inHouse: 'Salaries, benefits, software and management time.', us: 'A share of collections, or a fixed fee for co-sourcing.' },
      ],
      pricing: {
        title: 'How pricing works',
        points: [['Share of collections', 'Typically 2.5–5% for full outsourcing at group volume.'], ['Or a fixed fee', 'For co-sourcing and project work like A/R clean-up.'], ['Quoted after the assessment', 'Site-by-site findings first, then a written proposal.']],
        cta: 'Request a proposal',
      },
    },
    guide: {
      lines: ['Revenue cycle management for', 'large groups: what to outsource.'],
      lead: 'For practice administrators, CFOs and revenue cycle directors choosing medical billing services for a large practice or multi-specialty group over the next 12 months.',
      sections: [
        { h: 'Full outsourcing or co-sourcing', p: ['Full outsourcing hands the whole cycle to one partner. Co-sourcing keeps your team and adds capacity where it’s stretched, usually aged A/R, denials or credentialing. Most groups with an experienced in-house team start with co-sourcing.'], more: ['Co-sourcing works best with one shared playbook and one set of KPIs. If your partner reports different numbers from your own team, you’ll spend more time reconciling than improving.'] },
        { h: 'What to measure, by site', p: ['Group averages hide problems. Track days in A/R, denial rate, clean-claim rate and net collection rate by location, by provider and by payer. A single site with A/R over 45 days can cost more than every other site’s denials combined.'] },
        { h: 'Security and compliance questions', p: ['Ask any partner for a signed BAA, how access is granted and revoked, whether logins are named and audited, and how they handle PHI on their side. Your compliance team should see the answers before access is granted.'] },
        { h: 'How to run a pilot', p: ['Pick one site or one workstream with a clear baseline, such as aged A/R at one location. Agree the targets and the reporting before the pilot starts. Ninety days is enough to see whether a partner moves the numbers.'], more: ['Set an exit plan before you start: what happens to work in progress, and how data is handed back. A good partner will offer this without being asked.'] },
        { h: 'Planning for growth', p: ['Every new provider, site or acquisition adds payers and credentialing work before it adds revenue. Build credentialing and billing capacity into the plan for each new site, so revenue starts on day one, not month four.'], more: ['When you acquire a practice, its old A/R often arrives with it. Decide early who works it, by when, and how it’s reported separately from the new site’s claims.'] },
        { h: 'Standardizing without slowing down', p: ['Sites that bill differently produce different denial rates. A shared playbook for charge capture, coding review, claim edits and follow-up brings every location to the same standard. Roll it out site by site, starting where denials are highest.'], more: ['Keep the playbook short: one page per workflow, with the payer rules that matter most to your group. Update it every quarter from the denial data, not from memory.'] },
        { h: 'Working with your EHR and IT team', p: ['A partner should work inside your EHR, clearinghouse and payer portals with named logins your IT team controls. Ask how access is requested, reviewed and removed, and make sure every action is logged under a person’s name, not a shared account.'] },
        { h: 'Reporting the board will read', p: ['Leadership needs a one-page view: collections against budget, A/R by site, denial trends and the three biggest issues with an owner and a date. Weekly detail for the revenue cycle team, a monthly page for the board.'] },
      ],
    },
    builtFor: ['Multi-site groups', 'Multi-specialty groups', '20+ providers', 'MSOs and PE-backed platforms', 'Groups adding acquired practices'],
    facts: [['40%', 'of providers have 10% or more of their claims denied', 'Experian Health, State of Claims 2026'], ['86%', 'of claim denials are potentially avoidable', 'Change Healthcare, Denials Index 2020'], ['65%', 'of denied claims are never resubmitted', 'Change Healthcare, Denials Index 2020'], ['39', 'prior authorizations per physician, every week', 'AMA 2024 Prior Authorization Physician Survey']],
    report: {
      lines: ['Every site, provider and payer,', 'in one weekly report.'],
      lead: 'The measures your board and the AMA both ask for, by location, provider and payer, every week. Pick a view.',
      name: 'Summit Medical Group',
      speed: [['Note closed → claim created', 0.9, 1], ['Claim created → sent', 0.5, 1], ['Sent → accepted by payer', 2.2, 3]],
      aging: [['0–30', 58], ['31–60', 22], ['61–90', 10], ['91–180', 7], ['181+', 3]],
      denials: [['Jun', 9.3], ['Jul', 8.1], ['Aug', 6.8], ['Sep', 5.6], ['Oct', 4.7], ['Nov', 4.1]],
      reasons: [['Prior auth', 33], ['Coding', 25], ['Eligibility', 22], ['Medical necessity', 20]],
      sites: [['North', 29, '3.8%'], ['East', 34, '4.6%'], ['Downtown', 27, '3.2%'], ['West', 38, '5.1%']],
    },
    terms: {
      lines: ['Security and terms', 'your compliance team will ask for.'],
      lead: 'What we put in place before go-live across every location, and the terms in the contract.',
      protect: [
        ['One BAA for every site', 'One business associate agreement covers every location, signed before anyone logs in.'],
        ['Patient data stays in your systems', 'We work inside your EHR and clearinghouse with named logins and two-step sign-in. Nothing is copied to spreadsheets or personal devices.'],
        ['Every action logged, by site', 'Role-based access per location you can switch off at any time, with an audit trail of who touched which claim.'],
        ['Trained, U.S.-based team', 'HIPAA and security training every year, certified coders and regular coding audits.'],
        ['Rules we track for you', 'NCCI edits, payer policy changes, the No Surprises Act and the CMS prior authorization rule.'],
      ],
      terms: [
        ['Fee on what we collect', 'A share of net collections, not gross charges. If we don’t collect, we don’t earn.'],
        ['No setup fee', 'Onboarding, payer setup and EDI enrollment are included.'],
        ['Money goes to you', 'Payers and patients pay into your bank account. We never hold your funds.'],
        ['Service levels in the contract', 'Claims out within 24 hours of a closed note, denials worked within 48 hours, KPI reports every week.'],
        ['Your data, on your terms', 'Your data stays in your EHR. If you leave, we hand back every open claim and note with 60 days’ notice.'],
      ],
    },
    group: {
      lines: ['Billing that grows', 'with the group.'],
      lead: 'Groups add providers, open sites and buy practices. Pick what is happening next and see what we do.',
      cases: [
        { id: 'provider', label: 'Add a provider', title: 'A new provider starts in 60 days', steps: [['Day 1', 'Credentialing and payer enrollment started for every payer you bill'], ['Week 2', 'Provider set up in your EHR fee schedules and our coding team'], ['Start date', 'Claims billed from the first visit, tracked in the weekly report']] },
        { id: 'site', label: 'Open a site', title: 'A new location opens next quarter', steps: [['Month 1', 'Site added to the BAA, logins and clearinghouse set up'], ['Month 2', 'Front-desk eligibility checks and payer rules loaded for the site'], ['Opening day', 'Site appears as its own line in your weekly report']] },
        { id: 'acquire', label: 'Buy a practice', title: 'You close on a practice next month', steps: [['Before close', 'We review its A/R, denials and payer mix so you know what you are buying'], ['Days 1–30', 'Providers re-credentialed under your group, old A/R taken over'], ['Days 30–60', 'Practice billed and reported like every other site']] },
      ],
      governance: [
        ['Named account manager', 'One person who owns your account and knows every site.'],
        ['Specialty teams', 'Coders stay on their specialty. They are not rotated across service lines.'],
        ['Monthly business review', 'KPIs by site, provider and payer with your revenue cycle lead.'],
        ['Written escalation path', 'Who to call for what, and how fast they answer.'],
      ],
    },
    faqs: [
      ['What does revenue cycle management for large group practices include?', 'Eligibility and prior authorization, coding across specialties, claim submission, payment posting, denial management, A/R recovery, multi-state credentialing and weekly reporting by location, provider and payer, as full outsourcing or co-sourcing alongside your team.'],
      ['Do you work with groups that already have a billing team?', 'Yes. Most large groups use us for co-sourcing: our billers work alongside yours, in your systems, on the work you choose, such as aged A/R, denials or credentialing.'],
      ['Can you report by location and provider?', 'Yes. Weekly reports show A/R, denials, clean-claim rate and collections by location, provider and payer, against the targets agreed in the assessment.'],
      ['How fast can you add capacity?', 'Usually about three weeks from signed agreement to our billers working claims, including BAA, security review and access.'],
      ['How is pricing set for large groups?', 'Full outsourcing is typically 2.5–5% of collections at group volume. Co-sourcing and project work like A/R clean-up can be a fixed monthly fee. You get a written proposal after the assessment.'],
      ['Which EHRs do you work in?', 'Epic, athenahealth, eClinicalWorks, NextGen, ModMed, Greenway, Oracle Health, MEDITECH and others. We work in your system with named logins.'],
      ['Can you handle credentialing across many states?', 'Yes. We manage enrollment and revalidation for every provider, payer and state on one calendar, with a weekly status report.'],
      ['How do you handle security and HIPAA?', 'We’re HIPAA compliant, sign a BAA with every client, use named and audited logins, and complete your security review before access is granted.'],
      ['Do you support multi-specialty groups?', 'Yes. Coders and billers are matched to each specialty in your group, with specialty-specific payer edits, modifiers and documentation checks, and one set of KPIs across all service lines.'],
      ['Can we start with a pilot?', 'Yes. Most groups start with one site or one workstream for 90 days, with agreed targets and weekly reporting, before rolling out further.'],
      ['How do you handle a practice we acquire?', 'We assess its A/R and payer setup, credential its providers under your group and move it onto your reporting, usually within 30–60 days of close.'],
      ['Can you work across different EHRs at different sites?', 'Yes. We work inside each site’s EHR with named logins and report every site in one view.'],
      ['Who owns our data, and what happens if we leave?', 'You do. Data stays in your systems. With 60 days’ notice we hand back every open claim, note and report.'],
      ['How is the account run?', 'A named account manager, a weekly KPI report, a monthly business review with your revenue cycle lead, and a written escalation path for anything urgent.'],
    ],
    faqLines: ['Billing for large group', 'practices: FAQs.'],
    cta: { eyebrow: '/ Ready when you are', lines: ['Close month-end on time.', 'We’ll add the capacity.'] },
    monthly: 900000,
  },
];

export const getSize = (slug: SizeSlug) => SIZES.find((s) => s.slug === slug)!;
