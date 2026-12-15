/**
 * Blog content added Dec 2026: author profiles, two long example posts that use every article component, and the
 * rest of the 36-card library (titles, hooks and cover scenes; marked "Coming soon" until written).
 * Authors are AffinityCore Billers teams until the client names its writers and reviewers: swap in a person (photo,
 * credentials, LinkedIn) per profile when they do. Third-party figures carry their source in the post.
 */
import type { Article } from './insights';

export type Author = {
  slug: string;
  name: string;
  role: string;
  /** short line for cards */
  short: string;
  bio: string[];
  expertise: string[];
  /** image key in components/BlogParts AUTHOR_IMG */
  img: string;
  credentials?: string;
};

export const AUTHORS: Author[] = [
  {
    slug: 'billing-team', name: 'Billing Team, AffinityCore Billers', role: 'Revenue cycle specialists', img: 'billing',
    short: 'The people who submit, post and follow up on claims every day.',
    credentials: 'Certified billing specialists',
    bio: [
      'Our billing team submits claims, posts payments and follows up on unpaid balances for practices across the U.S., from solo providers to multi-site groups.',
      'They write about what they see in the work: which payers are slow, which fees are worth questioning, and how practices can keep cash moving without adding staff.',
    ],
    expertise: ['Claim submission', 'Payment posting', 'A/R follow-up', 'Billing costs', 'Practice operations'],
  },
  {
    slug: 'coding-team', name: 'Coding Team, AffinityCore Billers', role: 'Certified medical coders', img: 'coding',
    short: 'CPC-certified coders who read the note before the claim goes out.',
    credentials: 'CPC-certified coders',
    bio: [
      'Our coding team assigns ICD-10-CM, CPT and HCPCS codes for every specialty we bill, and audits a sample of claims every month.',
      'They write about coding rules, modifiers and documentation, with examples taken from the claims they review.',
    ],
    expertise: ['ICD-10-CM', 'CPT and HCPCS', 'Modifiers', 'E/M coding', 'Coding audits'],
  },
  {
    slug: 'denials-team', name: 'Denials & Compliance Team, AffinityCore Billers', role: 'Denial management and compliance', img: 'denials',
    short: 'Appeals, payer rules and the regulations that change how claims are paid.',
    credentials: 'Denial and appeals specialists',
    bio: [
      'This team works denied claims to paid, writes appeals and tracks payer policy and federal rule changes for every client.',
      'They write about denial codes, appeals, prior authorization, credentialing and compliance, and cite the rule or source behind every claim they make.',
    ],
    expertise: ['Denial management', 'Appeals', 'Prior authorization', 'Credentialing', 'HIPAA and CMS rules'],
  },
];
const byTopic: Record<string, string> = { Coding: 'coding-team', Denials: 'denials-team', 'Prior auth': 'denials-team', Credentialing: 'denials-team', Compliance: 'denials-team' };
export const authorOf = (a: Article) => AUTHORS.find((x) => x.slug === (a.authorId ?? byTopic[a.topic] ?? 'billing-team'))!;
export const getAuthor = (slug: string) => AUTHORS.find((x) => x.slug === slug);

/* ------------------------------------------------------------------ */
/* Two long example posts                                              */
/* ------------------------------------------------------------------ */
export const NEW_FULL: Article[] = [
  {
    slug: 'medical-billing-cost', image: '/blog/covers/medical-billing-cost.webp', featureImage: '/blog/covers/medical-billing-cost-feature.webp',
    hook: ['What billing really', 'costs a practice.'], cover: { k: 'stat', from: '9%', to: '4%', label: 'Fee as a share of collections', bars: [9, 8, 7, 6, 5, 4] },
    topic: 'Billing', authorId: 'billing-team', author: 'Billing Team, AffinityCore Billers', date: 'Dec 2026', iso: '2026-12-15', read: '12 min read',
    title: 'How much does medical billing cost? A 2026 pricing guide for practices',
    dek: 'Percentage of collections, per claim or a flat fee: what each pricing model costs, what’s usually extra, and how to compare quotes on your own numbers.',
    body: [
      { t: 'lead', text: 'Most medical billing companies charge a share of what they collect for you. The rate matters, but what’s included matters more: two quotes at the same rate can cost very different amounts once denials, patient statements and credentialing are added on.' },
      { t: 'takeaways', items: [
        'Percentage of collections is the most common way outsourced billing is priced, and the only model where the company earns more when you do.',
        'Compare the total monthly cost with every fee included, not the headline rate.',
        'An in-house biller costs more than a salary: add benefits, software, training and cover for time off.',
        'Ask whether the fee is charged on net collections or on gross charges. It changes the bill.',
      ] },
      { t: 'h2', id: 'models', text: 'The three ways billing companies charge' },
      { t: 'p', text: 'Almost every quote you get will use one of three models. Each one rewards the billing company for something different, so it’s worth knowing which behaviour you’re paying for before you compare numbers.' },
      { t: 'compare', caption: 'Medical billing pricing models compared', best: 1,
        head: ['', 'Percentage of collections', 'Per claim', 'Flat monthly fee'],
        rows: [
          ['How it’s priced', 'A share of the money actually collected', 'A fixed amount for each claim submitted', 'One fixed fee each month'],
          ['Company earns more when you’re paid more', 'yes', 'no', 'no'],
          ['Cost moves with your volume', 'yes', 'yes', 'no'],
          ['Pays for working denials', 'yes', 'Often extra', 'Often extra'],
          ['Best for', 'Most practices; volume that changes month to month', 'High volume of simple, low-value claims', 'Steady volume with a small scope of work'],
          ['Watch for', 'Fee charged on gross charges instead of net collections', 'Paying for resubmissions as new claims', 'Scope creep, extra fees for anything “outside the plan”'],
        ] },
      { t: 'p', text: 'Commonly quoted percentage rates for small and mid-sized practices run from about 4% to 9% of collections. Where you land depends on specialty, claim volume, average claim value and what you hand over. A low rate with a long list of extras can cost more than a higher, all-in rate.' },
      { t: 'h2', id: 'included', text: 'What should be included in the fee' },
      { t: 'infographic', kind: 'split', title: 'Read every quote against this list',
        left: { title: 'Usually included', items: ['Charge entry and coding review', 'Claim scrubbing and submission', 'Payment posting from ERAs and EOBs', 'Denial follow-up and appeals', 'A/R follow-up with payers', 'Monthly reporting'] },
        right: { title: 'Often billed as extras', items: ['Patient statements and patient calls', 'Credentialing and payer enrollment', 'Old A/R cleanup from a previous biller', 'Setup or onboarding fees', 'Clearinghouse or software fees', 'Custom reports'] },
        caption: 'Ask each billing company to mark which of these are in its rate. Anything not marked is a fee you’ll find later.' },
      { t: 'p', text: 'None of the extras are unreasonable on their own. Credentialing is real work, and so is cleaning up a backlog someone else left. The problem is finding out about them after you’ve signed, when the comparison you made no longer holds.' },
      { t: 'cta', title: 'Get a written quote on your real numbers', text: 'Send us 30 days of claims. We’ll show you what was missed, denied or underpaid, and what an all-in rate would cost you. Free, no contract.', button: 'Get my free review', person: 0 },
      { t: 'h2', id: 'in-house', text: 'What an in-house biller really costs' },
      { t: 'split', img: 'reception', alt: 'Office manager at the front desk of a small practice', side: 'right', title: 'Salary is only the start',
        text: [
          'The U.S. Bureau of Labor Statistics puts the median pay for medical records specialists, the job category that includes billers and coders, at $51,140 a year (May 2025). That’s before payroll taxes, health insurance and paid time off.',
          'Then come the costs that don’t show up on a payslip: practice management software, clearinghouse fees, training on payer rule changes, and the weeks when your biller is on vacation and claims wait.',
        ] },
      { t: 'stat', value: '$51,140', text: 'median annual pay for medical records specialists, before benefits.', source: 'U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics, May 2025' },
      { t: 'p', text: 'One person also has limits. A single biller can keep up with submission and posting, but denials and older A/R are usually the first things to slip, and that’s where the money is.' },
      { t: 'h2', id: 'calculator', text: 'Compare the two on your own numbers' },
      { t: 'calc', kind: 'cost', title: 'In-house vs outsourced billing cost', lead: 'Move the sliders to match your practice. The salary starts at the BLS median; change it to what you pay.' },
      { t: 'h2', id: 'compare-quotes', text: 'How to compare billing quotes' },
      { t: 'steps', items: [
        ['Use the same month for every quote', 'Give each company the same 30 days of collections and claim volume, so every quote is priced on the same numbers.'],
        ['Ask for the total, every fee included', 'Ask each company what your total cost for that month would have been, with every fee listed. Compare that number.'],
        ['Check what the percentage is charged on', 'Net collections (what was actually paid) and gross charges (what was billed) can differ a lot. The fee should be on net.'],
        ['Read the scope line by line', 'Use the list above. Anything not written into the scope is an extra, even if the salesperson said it was included.'],
        ['Look at the exit terms', 'Notice period, who owns the data and what happens to open claims if you leave.'],
      ] },
      { t: 'quote', text: 'Compare the total, not the rate. A 4% quote with five extras can cost more than a 6% quote with none.', who: 'Billing Team, AffinityCore Billers' },
      { t: 'h2', id: 'red-flags', text: 'Red flags in a billing contract' },
      { t: 'cols', items: [
        ['Fees on gross charges', 'You pay on money that was billed but never collected.'],
        ['Long lock-in periods', 'Multi-year terms with steep exit fees make it hard to leave a bad fit.'],
        ['Vague denial work', '“Denial management” with no turnaround time written into the contract.'],
        ['No reporting standard', 'No commitment to report denial rate, days in A/R and net collection rate.'],
        ['Data held hostage', 'Fees or delays to hand back your data and open claims when you leave.'],
        ['Money held by the vendor', 'Payments should go straight to your bank account, never through theirs.'],
      ] },
      { t: 'h2', id: 'faq', text: 'Frequently asked questions' },
      { t: 'faq', items: [
        ['What percentage do medical billing companies charge?', 'Commonly quoted rates for small and mid-sized practices run from about 4% to 9% of collections. The rate depends on specialty, claim volume, average claim value and which services are included.'],
        ['Is outsourcing cheaper than hiring a biller?', 'Often, once you count benefits, software, training and cover for time off, not just salary. Run your own numbers with the calculator above, and include what slow denials and aging A/R cost you today.'],
        ['What is the difference between net collections and gross charges?', 'Gross charges are what you billed. Net collections are what was actually paid after contractual adjustments. A fee on gross charges means paying on money you never received.'],
        ['Are there setup fees for outsourced billing?', 'Some companies charge for onboarding, payer setup or EDI enrollment. Ask whether these are included in the rate before you compare quotes.'],
        ['How long are medical billing contracts?', 'Terms vary from month-to-month to several years. Look for a reasonable notice period and written terms for handing back your data and open claims.'],
      ] },
    ],
    sources: [
      ['U.S. Bureau of Labor Statistics: Medical Records Specialists, Occupational Employment and Wage Statistics', 'https://www.bls.gov/oes/current/oes292072.htm'],
      ['U.S. Bureau of Labor Statistics: Occupational Outlook Handbook, Medical Records Specialists', 'https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm'],
    ],
  },
  {
    slug: 'claim-denial-rate', image: '/blog/covers/claim-denial-rate.webp',
    hook: ['Your denial rate,', 'and how to cut it.'], cover: { k: 'eob', code: '99214', desc: 'Office visit, est.', amt: '$0.00', reason: 'CO-16', stamp: 'Fixable' },
    topic: 'Denials', authorId: 'denials-team', author: 'Denials & Compliance Team, AffinityCore Billers', date: 'Dec 2026', iso: '2026-12-12', read: '14 min read',
    title: 'Claim denial rates: what’s normal, what causes them, and how to bring yours down',
    dek: 'How to measure your denial rate the same way every month, the denial codes behind most lost revenue, and a calculator for what denials cost your practice.',
    body: [
      { t: 'lead', text: 'Every practice gets denials. The ones that hurt are the ones nobody works: a claim comes back, sits in a queue, and quietly passes its filing limit. Knowing your denial rate, and why claims are denied, is the first step to getting that money back.' },
      { t: 'takeaways', items: [
        '40% of providers say 10% or more of their claims are denied (Experian Health, State of Claims 2026).',
        'Measure denials by payer and by reason code, every month, the same way.',
        'Most denials trace back to the front desk or the note: eligibility, missing information, authorizations and coding.',
        'A denial that isn’t worked is lost. Fix the cause, then the claim.',
      ] },
      { t: 'stat', value: '40%', text: 'of providers say 10% or more of their claims are denied. 14% say more than 15% are.', source: 'Experian Health, State of Claims 2026 (204 respondents, fielded August 2026)' },
      { t: 'h2', id: 'measure', text: 'How to measure your denial rate' },
      { t: 'p', text: 'There’s no single industry formula, so the most important thing is to measure the same way every month. The simplest version counts claims, not dollars, and compares denials with everything submitted in the same period.' },
      { t: 'callout', title: 'The formula', text: 'Denial rate = claims denied ÷ claims submitted, for the same period. Track it overall, by payer and by reason code. A dollar-based rate (denied dollars ÷ billed dollars) shows which denials cost the most.' },
      { t: 'p', text: 'Separate rejections from denials. A rejection is bounced by the clearinghouse or payer before it’s processed, usually for a formatting or data error, and can be corrected and resent. A denial has been processed and refused, and needs a corrected claim or an appeal.' },
      { t: 'h2', id: 'codes', text: 'The denial codes you’ll see most' },
      { t: 'p', text: 'Payers explain each denial with a Claim Adjustment Reason Code (CARC) on the remittance. A handful of codes account for most of the denials small practices see.' },
      { t: 'table', caption: 'Common claim adjustment reason codes and how to fix them',
        head: ['Code', 'What it means', 'Usually caused by', 'First fix'],
        rows: [
          ['CO-16', 'Claim lacks information or has a submission or billing error', 'Missing or invalid patient, provider or claim data', 'Correct the data and resubmit'],
          ['CO-197', 'Precertification or authorization absent', 'No prior auth on file for the service', 'Request a retro auth or appeal with notes'],
          ['CO-50', 'Not deemed medically necessary by the payer', 'Diagnosis doesn’t support the service', 'Appeal with documentation and policy'],
          ['CO-97', 'Payment included in another service already paid', 'Bundling, missing modifier', 'Review NCCI edits; add modifier if supported'],
          ['CO-18', 'Exact duplicate claim or service', 'Resubmitting instead of correcting', 'Check status before sending again'],
          ['CO-29', 'Time limit for filing has expired', 'Claim sent after the payer’s filing limit', 'Appeal only with proof of timely filing'],
          ['CO-27', 'Expenses incurred after coverage ended', 'Eligibility not checked before the visit', 'Bill the correct payer or the patient'],
        ] },
      { t: 'infographic', kind: 'flow', title: 'Where denials start in the claim’s life',
        steps: [
          { label: 'Scheduling', note: 'Insurance details collected' },
          { label: 'Eligibility check', note: 'Coverage ended, wrong payer', hot: true },
          { label: 'Authorization', note: 'Missing prior auth', hot: true },
          { label: 'Visit and note', note: 'Documentation gaps' },
          { label: 'Coding', note: 'Bundling, modifiers, necessity', hot: true },
          { label: 'Claim scrub', note: 'Missing data caught here' },
          { label: 'Payer decision', note: 'Paid, denied or pended' },
          { label: 'Appeal', note: 'Worked within filing limits' },
        ],
        caption: 'The highlighted steps are where most preventable denials begin. Fixing them upstream costs less than appealing later.' },
      { t: 'cta', title: 'Find out what your denials are costing you', text: 'We’ll sort a month of your denials by payer and reason, and show which ones can still be recovered.', button: 'Get my denial review', person: 2 },
      { t: 'h2', id: 'cost', text: 'What denials cost a practice' },
      { t: 'p', text: 'A denial costs twice: the payment that doesn’t arrive, and the staff time spent finding out why. When there’s no time to work them, denials simply age out. Change Healthcare’s 2020 Revenue Cycle Denials Index found that 65% of denied claims were never resubmitted.' },
      { t: 'stat', value: '65%', text: 'of denied claims were never resubmitted.', source: 'Change Healthcare, 2020 Revenue Cycle Denials Index' },
      { t: 'calc', kind: 'denial', title: 'What denials cost your practice each year', lead: 'Enter your own claim volume and denial rate. The share never reworked starts at the Change Healthcare figure.' },
      { t: 'h2', id: 'prevent', text: 'Six ways to prevent denials' },
      { t: 'cols', items: [
        ['Check eligibility before every visit', 'Run real-time eligibility for each appointment, not just new patients. Coverage changes month to month.'],
        ['Track authorizations by service', 'Keep a list of services that need prior auth for each payer, and check it when the visit is booked.'],
        ['Scrub claims before they go out', 'Use payer-specific edits to catch missing data, invalid codes and bundling before submission.'],
        ['Code from the note', 'Coders should read the documentation, not just the superbill. Modifiers need the note to support them.'],
        ['Work denials within days', 'Set a turnaround target, such as 48 hours, so denials are worked well inside filing limits.'],
        ['Report causes back upstream', 'Share the top denial reasons with the front desk and providers every month, with the fix.'],
      ] },
      { t: 'split', img: 'meeting', alt: 'Billing team reviewing a denial report together', side: 'left', title: 'Fix the cause, not just the claim',
        text: [
          'Appealing the same denial every month is a sign the cause hasn’t been fixed. Group denials by reason and by where they started: the front desk, the note, coding or the payer.',
          'Then change one thing at a time, such as an eligibility step or a documentation template, and watch the next month’s rate for that reason.',
        ] },
      { t: 'h2', id: 'appeal', text: 'Correct, appeal or write off?' },
      { t: 'compare', caption: 'Choosing what to do with a denied claim', 
        head: ['', 'Corrected claim', 'Appeal', 'Write-off'],
        rows: [
          ['Use when', 'The claim had a data or coding error', 'The claim was right and the payer disagrees', 'The balance can’t be recovered or billed to the patient'],
          ['Typical codes', 'CO-16, CO-97 (with a supported modifier)', 'CO-50, CO-197 (with a retro auth or notes)', 'CO-29 without proof of timely filing'],
          ['Needs documentation', 'no', 'yes', 'no'],
          ['Deadline matters', 'yes', 'yes', 'no'],
        ] },
      { t: 'quote', text: 'A denial is a message about your process. Read it, fix the step it points to, and the next hundred claims get paid.', who: 'Denials & Compliance Team, AffinityCore Billers' },
      { t: 'h2', id: 'faq', text: 'Frequently asked questions' },
      { t: 'faq', items: [
        ['What is a good claim denial rate?', 'There’s no official benchmark, and it varies by specialty and payer mix. In Experian Health’s State of Claims 2026 survey, 40% of providers said 10% or more of their claims are denied. Track your own rate monthly and aim to bring it down, payer by payer.'],
        ['What is the difference between a rejection and a denial?', 'A rejection is returned before processing, usually for a data or format error, and can be corrected and resent. A denial was processed and refused, and needs a corrected claim or an appeal.'],
        ['How long do I have to appeal a denied claim?', 'It depends on the payer and the plan. Medicare and many commercial plans set specific appeal deadlines, so check the remittance and the payer’s provider manual for each denial.'],
        ['Which denials are most preventable?', 'Eligibility, missing information and authorization denials are usually preventable at the front desk, before the visit. Coding denials are prevented by coding from the documentation.'],
        ['Should every denial be appealed?', 'No. Data and coding errors are faster to fix with a corrected claim. Appeal when the claim was right and the payer disagrees, and include the documentation that shows it.'],
      ] },
    ],
    sources: [
      ['Experian Health: State of Claims 2026', 'https://www.experian.com/blogs/healthcare/state-of-claims-2026/'],
      ['X12: Claim Adjustment Reason Codes', 'https://x12.org/codes/claim-adjustment-reason-codes'],
      ['Change Healthcare: 2020 Revenue Cycle Denials Index', ''],
    ],
  },
];

/* ------------------------------------------------------------------ */
/* The rest of the library (coming soon)                               */
/* ------------------------------------------------------------------ */
type Soon = [slug: string, topic: string, title: string, dek: string, hook: [string, string], cover: Article['cover'], read: string];
const SOON: Soon[] = [
  ['in-house-vs-outsourced-billing', 'Billing', 'In-house or outsourced billing: a decision checklist', 'Ten questions that tell you whether to keep billing in-house, outsource it, or start with one part.', ['In-house or out?', 'Ten questions.'], { k: 'sticky', note: 'Biller gives notice Friday.', sub: 'Hire, or hand it off?' }, '7 min read'],
  ['month-end-billing-checklist', 'Billing', 'A month-end billing checklist for small practices', 'What to check before the month closes, so nothing slips into the next one.', ['Close the month', 'with nothing left.'], { k: 'clock', n: 29, of: 30, unit: 'days', label: 'Month-end close' }, '6 min read'],
  ['secondary-claims', 'Billing', 'Secondary claims: the money practices forget', 'Why secondary claims go unbilled, and how to send them the day the primary pays.', ['The secondary', 'nobody sent.'], { k: 'claim', code: '99213', mod: '', box: 'Box 11d', label: 'Other insurance: yes' }, '6 min read'],
  ['patient-statements', 'A/R', 'Patient statements that actually get paid', 'Clear statements, online payment and a reminder schedule that collects without hurting the relationship.', ['Statements', 'patients pay.'], { k: 'stat', from: '38%', to: '71%', label: 'Patient balances collected', bars: [38, 45, 52, 60, 66, 71] }, '7 min read'],
  ['underpayments', 'A/R', 'How to spot underpayments on your remittances', 'Checking payments against your contracted rates, and what to do when a payer pays short.', ['Paid, but', 'paid short.'], { k: 'eob', code: '99214', desc: 'Office visit, est.', amt: '$88.40', reason: 'CO-45', stamp: 'Short' }, '8 min read'],
  ['reading-an-835', 'A/R', 'Reading an 835 remittance without guessing', 'What each part of an electronic remittance means, and which adjustment codes need action.', ['Read the 835', 'line by line.'], { k: 'eob', code: '20610', desc: 'Joint injection', amt: '$64.12', reason: 'PR-2', stamp: 'Bill pt' }, '9 min read'],
  ['ncci-edits', 'Coding', 'NCCI edits explained: PTP and MUE in plain English', 'How procedure-to-procedure edits and medically unlikely edits work, and when a modifier is allowed.', ['NCCI edits,', 'in plain English.'], { k: 'claim', code: '29881', mod: '59', box: 'Box 24D', label: 'Two procedures, one knee' }, '9 min read'],
  ['em-coding-mdm', 'Coding', 'E/M coding by medical decision making: a quick guide', 'Problems, data and risk: how to pick the office visit level the note supports.', ['Pick the level', 'the note supports.'], { k: 'claim', code: '99214', mod: '', box: 'MDM: moderate', label: 'Established patient visit' }, '10 min read'],
  ['chronic-care-management', 'Coding', 'Chronic care management billing: codes and time rules', 'Who qualifies, how time is counted, and what consent and care plan documentation needs to show.', ['Bill CCM time', 'the right way.'], { k: 'clock', n: 20, of: 20, unit: 'min', label: 'Clinical staff time this month' }, '8 min read'],
  ['medical-necessity-denials', 'Denials', 'CO-50 medical necessity denials: how to appeal', 'What payers look for, which documents to send, and how to stop the same denial next month.', ['Necessary?', 'Prove it on paper.'], { k: 'eob', code: '93306', desc: 'Echo, complete', amt: '$0.00', reason: 'CO-50', stamp: 'Appeal' }, '8 min read'],
  ['duplicate-claim-denials', 'Denials', 'CO-18 duplicate claim denials and how to stop them', 'Why resubmitting instead of correcting creates duplicates, and the status check that prevents them.', ['Sent it twice?', 'That’s a CO-18.'], { k: 'eob', code: '99213', desc: 'Office visit, est.', amt: '$0.00', reason: 'CO-18', stamp: 'Duplicate' }, '5 min read'],
  ['eligibility-denials', 'Denials', 'Eligibility denials start at the front desk', 'A simple eligibility routine for every visit, and the questions to ask when coverage changes.', ['Check coverage', 'before the visit.'], { k: 'sticky', note: 'New card at check-in?', sub: 'Run eligibility again.' }, '6 min read'],
  ['appeal-letters', 'Denials', 'How to write an appeal letter payers actually read', 'A one-page structure: the claim, the reason it was right, and the evidence that proves it.', ['An appeal', 'they can’t skim.'], { k: 'hold', payer: 'Appeals unit', time: '00:22:40', label: 'Second-level appeal' }, '7 min read'],
  ['retro-authorization', 'Prior auth', 'Retro authorizations: when you can still get one', 'Which payers allow a retroactive authorization, the time limits, and what to send.', ['Forgot the auth?', 'Ask for a retro.'], { k: 'clock', n: 13, of: 14, unit: 'days', label: 'Retro auth window' }, '6 min read'],
  ['prior-auth-tracking', 'Prior auth', 'A prior auth tracker your front desk will actually use', 'One list per payer, the dates that matter, and how to flag a request before it goes late.', ['Track every auth', 'to the hour.'], { k: 'clock', n: 70, of: 72, unit: 'hours', label: 'Urgent auth decision due' }, '6 min read'],
  ['medicare-revalidation', 'Credentialing', 'Medicare revalidation: keep your billing privileges', 'How the revalidation cycle works, where to find your due date, and what happens if you miss it.', ['Revalidate', 'before it lapses.'], { k: 'sticky', note: 'PECOS: due date listed.', sub: 'Revalidate in time.' }, '6 min read'],
  ['caqh-profile', 'Credentialing', 'Keeping your CAQH profile current', 'Attestation, documents and the small expirations that hold up enrollment.', ['CAQH attested?', 'Check the date.'], { k: 'clock', n: 118, of: 120, unit: 'days', label: 'Next CAQH attestation' }, '5 min read'],
  ['new-provider-billing', 'Credentialing', 'Adding a new provider: the billing checklist', 'Enrollment, effective dates and the claims to hold until each payer says yes.', ['New provider?', 'Enroll first.'], { k: 'sticky', note: 'Dr. Lee starts the 1st.', sub: 'Every payer enrolled?' }, '7 min read'],
  ['billing-baa', 'Compliance', 'What a BAA with your billing company should cover', 'The terms to look for in a business associate agreement, and the questions to ask before access is granted.', ['Sign the BAA', 'before access.'], { k: 'sticky', note: 'Billing vendor logs in Monday.', sub: 'Is the BAA signed?' }, '6 min read'],
  ['good-faith-estimates', 'Compliance', 'Good faith estimates for self-pay patients', 'What the No Surprises Act asks practices to give uninsured and self-pay patients, and when.', ['Self-pay patient?', 'Estimate first.'], { k: 'sticky', note: 'Self-pay visit Tuesday.', sub: 'Estimate sent?' }, '7 min read'],
  ['mips-small-practices', 'Compliance', 'MIPS for small practices: what to report', 'Eligibility, the four categories and the small-practice rules that change how you’re scored.', ['MIPS, for', 'a small practice.'], { k: 'stat', from: '62', to: '81', label: 'MIPS final score', bars: [62, 66, 70, 74, 78, 81] }, '9 min read'],
  ['billing-kpis', 'Practice management', 'Five billing numbers every practice owner should know', 'Days in A/R, denial rate, net collection rate, clean claim rate and charge lag, and what good looks like.', ['Five numbers', 'to read monthly.'], { k: 'stat', from: '48', to: '29', label: 'Days in A/R', bars: [48, 44, 40, 35, 31, 29] }, '8 min read'],
  ['front-desk-copays', 'Practice management', 'Front-desk scripts for collecting copays', 'Short, friendly words for asking at check-in, and what to do when a patient can’t pay today.', ['Ask for the copay', 'at check-in.'], { k: 'sticky', note: 'Copay due today: $40', sub: 'Card on file?' }, '5 min read'],
  ['switching-billing-companies', 'Practice management', 'Switching billing companies without losing cash flow', 'A 30-day handover plan: what to ask your current biller for, and how to keep payments coming in.', ['Switch billers,', 'keep cash flowing.'], { k: 'stat', from: 'Wk 1', to: 'Wk 4', label: 'Handover in four weeks', bars: [20, 40, 70, 90, 100, 100] }, '8 min read'],
  ['payer-contract-review', 'Practice management', 'Reviewing a payer contract before you sign', 'Fee schedules, timely filing, recoupment and termination: the clauses worth reading twice.', ['Read the contract', 'before you sign.'], { k: 'sticky', note: 'New payer contract.', sub: 'Fee schedule attached?' }, '8 min read'],
];
export const NEW_SOON: Article[] = SOON.map(([slug, topic, title, dek, hook, cover, read]) => ({
  slug, topic, title, dek, hook, cover, read, image: `/blog/covers/${slug}.webp`, date: 'Coming soon', author: 'AffinityCore Billers',
}));
