/**
 * Case study template data (Dec 20 2026). One schema for every kind of case: billing, coding, denials, A/R, credentialing,
 * prior auth or full RCM, for any specialty or practice size. Every field is optional: `resolveCase()` fills gaps from the
 * base case in data/insights.ts (profile, metrics, challenge, did, timeline), so a new case can start with nothing here and
 * grow section by section. Sections with no data are left out of the page. Field guide: docs/CASE-STUDY-TEMPLATE.md.
 *
 * Results are a list of chart cards, so each case shows the numbers that matter for its service:
 *   monthly  a series of bars (recovered $ each month, denials a month, coding accuracy, collections)
 *   compare  one number before and after as two bars (days in A/R, clean claim rate, days to enroll, $ in aged A/R)
 *   rate     a rate per 100 as two dot grids (denial rate, rejection rate, error rate)
 *   mix      a share split into buckets before and after (A/R aging, payer mix, claim status)
 * Without `cards`, the four core metrics of the base case are drawn (headline metric first).
 *
 * ALL FIGURES ARE ILLUSTRATIVE PLACEHOLDERS until AffinityCore Billers approves a real client story. Practice names are invented.
 */
import groupMeeting from '../assets/ps/large-meeting.webp';
import doctor from '../assets/form-doctor.jpg';
import face0 from '../assets/careers/face-0.webp';
import face1 from '../assets/careers/face-1.webp';
import face2 from '../assets/careers/face-2.webp';
import { METRICS, type Case, type MetricKey } from './insights';

/* ------------------------------------------------------------------ */
/* Schema                                                             */
/* ------------------------------------------------------------------ */
export type ChartCard =
  | { kind: 'monthly'; title: string; value?: string; note: string; months: [string, number][]; fmt?: '$K' | 'n' | '%' }
  | { kind: 'compare'; title: string; value?: string; note: string; before: number; after: number; unit?: string; prefix?: string; max?: number }
  | { kind: 'rate'; title: string; value?: string; note: string; before: number; after: number }
  | { kind: 'mix'; title: string; value?: string; note: string; buckets: string[]; before: number[]; after: number[] };

export type CaseChapter = { problem: string; impact: string[]; fix: string; fixed: string[]; result?: string };

export type CaseDetail = {
  /** practice name as shown (say “name changed” when invented) */
  practice?: string;
  /** e.g. 'Jan–Dec 2026' */
  period?: string;
  /** short practice type for the facts card, e.g. 'Multi-specialty group' */
  type?: string;
  hero?: { lines?: string[]; bold?: string[]; sub?: string; img?: string; alt?: string; pos?: string; stats?: [string, string][]; chip?: [string, string, string] };
  /** [label, value]; labels pick the icons: Providers, Volume, Locations, Specialties, EHR, Engagement, Payers, Period */
  facts?: [string, string][];
  /** one line each: the problem, what we did, the result */
  brief?: [string, string, string];
  summary?: string;
  aboutTitle?: string;
  about?: string;
  challenge?: { lines?: string[]; lead?: string };
  /** one bar split by cause: where the money sat, why claims were denied, where errors came from */
  breakdown?: { title: string; unit?: '$K' | '%' | 'n'; parts: [string, number][] };
  chapters?: CaseChapter[];
  /** one claim followed day by day, before and after (day, event); the ruler runs 0–120 days */
  claim?: { title: string; before: [number, string][]; after: [number, string][]; beforeEnd: string; afterEnd: string; lead?: string };
  approach?: { lines?: string[]; lead?: string; streams?: [string, string, string, string][] };
  timelineTitle?: string;
  results?: { lines?: string[]; lead?: string; rows?: [string, string, string, string][]; cards?: ChartCard[] };
  /** bars by payer, site, provider, procedure…: [label, value, right-hand text] */
  groups?: { title: string; note?: string; unit?: '$K' | '%' | 'n'; rows: [string, number, string?][] };
  method?: string;
  ongoingLead?: string;
  ongoing?: string[];
  quote?: { text: string; who: string; role: string; img?: string; alt?: string };
  /** false hides the team row; omitted uses the default account team */
  team?: { lead?: string; people: [string, string, string, string][] } | false;
  takeaways?: string[];
  faqs?: string[][];
};

/* ------------------------------------------------------------------ */
/* Resolver: everything the view needs, with fallbacks                */
/* ------------------------------------------------------------------ */
export type CaseView = {
  practice: string; period: string; type: string;
  hero: { lines: string[]; bold: string[]; sub: string; img: string; alt: string; pos: string; stats: [string, string][]; chip?: [string, string, string] };
  facts: [string, string][];
  brief: [string, string, string];
  summary: string;
  aboutTitle?: string; about?: string;
  challenge: { title: string; lead: string };
  breakdown?: CaseDetail['breakdown'];
  chapters: CaseChapter[];
  claim?: CaseDetail['claim'];
  approach: { title: string; lead: string; streams: [string, string, string, string][] };
  timeline: [string, string][];
  timelineTitle: string;
  results: { title: string; lead: string; rows: [string, string, string, string][]; cards: ChartCard[] };
  groups?: CaseDetail['groups'];
  method?: string;
  ongoingLead?: string; ongoing?: string[];
  quote?: CaseDetail['quote'];
  team?: { lead: string; people: [string, string, string, string][] };
  takeaways?: string[];
  faqs: string[][];
};

const DEFAULT_TEAM: [string, string, string, string][] = [
  [face0, 'James Carter', 'Account lead', 'Weekly KPI report and the monthly business review.'],
  [face1, 'Maria Lopez', 'A/R and denials lead', 'Runs payer follow-up and appeals.'],
  [face2, 'Priya Shah', 'Coding lead, CPC', 'Coding audits and monthly feedback to providers.'],
];

const fmtMetric = (k: MetricKey, v: number) => (k === 'ar' ? `${v}` : `${v}%`);
const change = (k: MetricKey, a: number, b: number) => `${b - a > 0 ? '+' : '−'}${Math.abs(b - a)}${k === 'ar' ? ' days' : ' pts'}`;
const metricLabel = (k: MetricKey) => METRICS.find((m) => m.key === k)!.label;
const metricOrder = (c: Case): MetricKey[] => [c.headline, ...METRICS.map((m) => m.key).filter((k) => k !== c.headline)];
const metricCard = (c: Case, k: MetricKey): ChartCard => {
  if (k === 'denial') return { kind: 'rate', title: metricLabel(k), note: 'Each dot is one claim in 100', before: c.before[k], after: c.after[k] };
  if (k === 'ar') return { kind: 'compare', title: metricLabel(k), note: 'Average days from claim to payment', before: c.before[k], after: c.after[k], unit: ' days', max: Math.max(c.before[k], 55) * 1.1 };
  return { kind: 'compare', title: metricLabel(k), note: k === 'clean' ? 'Claims accepted on first submission' : 'Share of the collectible amount collected', before: c.before[k], after: c.after[k], unit: '%', max: 100 };
};
const lc = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const fromProfile = (c: Case, re: RegExp) => c.profile.find(([k]) => re.test(k))?.[1];

export function resolveCase(c: Case, d: CaseDetail = {}): CaseView {
  const order = metricOrder(c);
  const head = c.headline;
  const facts: [string, string][] = d.facts ?? ([
    ['Providers', fromProfile(c, /provider/i)], ['Volume', fromProfile(c, /volume/i)], ['Locations', fromProfile(c, /location/i)],
    ['Specialties', fromProfile(c, /specialty/i)], ['EHR', fromProfile(c, /system|ehr/i)], ['Engagement', fromProfile(c, /scope|engagement/i)],
  ].filter(([, v]) => v) as [string, string][]);
  return {
    practice: d.practice ?? `${c.specialty} practice`,
    period: d.period ?? 'First 90 days',
    type: d.type ?? c.tag.split('·')[0].trim(),
    hero: {
      lines: d.hero?.lines ?? [c.title],
      bold: d.hero?.bold ?? [],
      sub: d.hero?.sub ?? c.challenge[0],
      img: d.hero?.img ?? c.photo,
      alt: d.hero?.alt ?? c.alt,
      pos: d.hero?.pos ?? c.pos ?? '50% 40%',
      stats: d.hero?.stats ?? order.slice(0, 3).map((k) => [`${fmtMetric(k, c.before[k])} → ${fmtMetric(k, c.after[k])}`, lc(metricLabel(k))] as [string, string]),
      chip: d.hero?.chip,
    },
    facts,
    brief: d.brief ?? [c.challenge[0], c.did[0]?.body ?? '', `${metricLabel(head)} went from ${fmtMetric(head, c.before[head])} to ${fmtMetric(head, c.after[head])}.`],
    summary: d.summary ?? '',
    about: d.about,
    aboutTitle: d.aboutTitle,
    challenge: { title: d.challenge?.lines?.join(' ') ?? 'What was going wrong.', lead: d.challenge?.lead ?? '' },
    breakdown: d.breakdown,
    chapters: d.chapters ?? c.challenge.map((p, i) => ({ problem: p, impact: [], fix: c.did[i]?.title ?? '', fixed: c.did[i] ? [c.did[i].body] : [] })),
    claim: d.claim,
    approach: { title: d.approach?.lines?.join(' ') ?? 'How we worked.', lead: d.approach?.lead ?? '', streams: d.approach?.streams ?? [] },
    timeline: c.timeline.map((x) => [/^day/i.test(x.label) ? x.label : `Day ${x.day}: ${x.label}`, x.body] as [string, string]),
    timelineTitle: d.timelineTitle ?? 'The first 90 days',
    results: {
      title: d.results?.lines?.join(' ') ?? 'The results, each with its proof.',
      lead: d.results?.lead ?? 'Measured on the same reports the practice used before we started.',
      rows: d.results?.rows ?? order.map((k) => [metricLabel(k), fmtMetric(k, c.before[k]), fmtMetric(k, c.after[k]), change(k, c.before[k], c.after[k])] as [string, string, string, string]),
      cards: d.results?.cards ?? order.map((k) => metricCard(c, k)),
    },
    groups: d.groups,
    method: d.method,
    ongoing: d.ongoing,
    ongoingLead: d.ongoingLead,
    quote: d.quote,
    team: d.team === false ? undefined : { lead: d.team?.lead ?? 'Named people the practice can call, not a ticket queue.', people: d.team?.people ?? DEFAULT_TEAM },
    takeaways: d.takeaways,
    faqs: d.faqs ?? [
      ['How long did it take to see results?', 'The first changes showed within 30 days. The figures on this page compare the practice’s numbers before we started with day 90.'],
      ['Did the practice have to change its EHR?', 'No. We worked inside the systems the practice already used, with named logins under a business associate agreement.'],
      ['Can you do the same for my practice?', 'Start with a free assessment. Send us a month of claims and we’ll show you, line by line, what we’d change.'],
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Cases                                                              */
/* ------------------------------------------------------------------ */
export const CASE_DETAIL: Record<string, CaseDetail> = {
  /* A/R recovery, then full RCM: multi-specialty group */
  'multi-specialty-group-aged-ar': {
    practice: 'Lakeshore Medical Group',
    period: 'Jan–Dec 2026',
    type: 'Multi-specialty group',
    hero: {
      lines: ['$1.6M of aged A/R', 'recovered in 12 months.'],
      bold: ['$1.6M'],
      sub: 'A three-site multi-specialty group had $2.3M in claims older than 90 days and no one to work them. We sorted every claim by why it was stuck, fixed the causes, then took over the full revenue cycle.',
      img: groupMeeting, alt: 'Clinical leaders of a multi-specialty group reviewing billing results on a laptop', pos: '55% 40%',
      stats: [['$1.6M', 'aged A/R recovered'], ['58 → 31', 'days in A/R'], ['11% → 4%', 'denial rate']],
      chip: ['Recovered from aged A/R', '$1.6M', 'of $2.3M over 90 days'],
    },
    facts: [
      ['Providers', '24 physicians and APPs'], ['Locations', '3 sites in North Texas'], ['Specialties', 'Cardiology, orthopedics, internal medicine'],
      ['EHR', 'athenaOne, unchanged'], ['Engagement', '90-day A/R project, then full RCM'],
    ],
    brief: [
      '$2.3M in claims older than 90 days, stuck for six different reasons, with nobody assigned to work them.',
      'We sorted every claim by why it was stuck, gave each cause an owner, and fixed what was creating new aged claims.',
      '$1.6M recovered in 12 months. Days in A/R fell from 58 to 31 and the denial rate from 11% to 4%.',
    ],
    summary: 'Lakeshore Medical Group, a 24-provider multi-specialty group with three locations, recovered $1.6M of A/R older than 90 days in 12 months after moving billing to AffinityCore Billers. Days in A/R fell from 58 to 31, the denial rate from 11% to 4%, and the share of A/R over 90 days from 37% to 10%. The group kept its EHR and its front-desk staff.',
    aboutTitle: 'A physician-owned group with three clinics in North Texas.',
    about: 'Lakeshore Medical Group is a physician-owned group with 24 physicians and advanced practice providers across three clinics in North Texas. It sends about 7,500 claims a month across cardiology, orthopedics and internal medicine, and about 40% of its patients are on Medicare or Medicare Advantage.',
    challenge: { lines: ['Aged A/R is never', 'one problem.'], lead: 'When we pulled the A/R, $2.3M was older than 90 days. It was stuck for six different reasons, and each needed a different fix.' },
    breakdown: { title: 'Where the $2.3M was stuck', unit: '$K', parts: [['Records requests', 620], ['No follow-up', 480], ['Auth denials', 540], ['Coding and modifiers', 410], ['Underpayments', 250]] },
    chapters: [
      { problem: 'Nobody owned the aged A/R', impact: ['$2.3M sat in A/R older than 90 days', 'Claims close to filing limits went unnoticed', 'Collections fell 15% in one quarter'], fix: 'A/R split by why it was stuck', fixed: ['Every open claim tagged by cause, payer, site and filing limit', 'Each cause given a named owner', 'Claims close to filing limits worked first'], result: '$2.3M mapped in two weeks' },
      { problem: 'Records requests sat in a shared inbox', impact: ['640 claims on hold waiting for medical records', 'Requests answered after the payer’s deadline', 'The same claims denied twice'], fix: 'A records-request desk', fixed: ['One queue for every payer records request', 'Notes sent back within 48 hours', 'The claim resubmitted the same day'], result: '640 requests cleared in 60 days' },
      { problem: 'Three sites, three ways of billing', impact: ['The same modifier error repeated at every site', 'No single report across the three locations', 'A six-day charge lag at the busiest clinic'], fix: 'One workflow for three sites', fixed: ['One charge-entry workflow and one set of scrubber rules', 'Modifier use checked against notes every month', 'One weekly report for all three sites'], result: 'Claims out within 24 hours at every site' },
    ],
    claim: {
      title: 'Knee MRI, Medicare Advantage, $1,480',
      before: [[0, 'Visit and MRI'], [6, 'Claim sent'], [34, 'Denied: no prior authorization on file'], [52, 'Payer asks for the medical records'], [118, 'Still unpaid, nobody assigned']],
      after: [[0, 'Auth checked before the MRI was booked'], [1, 'Claim sent with the auth number'], [3, 'Accepted by the payer'], [19, 'Paid in full']],
      beforeEnd: 'Unpaid on day 118', afterEnd: 'Paid on day 19',
    },
    approach: {
      lines: ['Six workstreams,', 'run at the same time.'],
      lead: 'We didn’t work the A/R oldest-first. We split it by cause, gave each cause an owner, and fixed what was creating new aged claims while the old ones were worked.',
      streams: [
        ['ListFilter', 'Segment the A/R', 'Every open claim tagged by cause, payer, site, value and filing limit.', 'Week 2: $2.3M mapped'],
        ['FileSearch', 'Records-request desk', 'One queue for payer requests, answered within 48 hours with the claim resubmitted.', '640 requests cleared'],
        ['ShieldCheck', 'Auth review and appeals', 'Imaging denials appealed with the approval and the note; auth checks moved before scheduling.', '71% overturned'],
        ['FileCode2', 'Coding and modifier review', 'Modifier use audited against notes, with feedback to each provider every month.', 'Modifier denials down 80%'],
        ['PhoneCall', 'Payer follow-up cadence', 'Every claim over 30 days touched on a fixed schedule until paid or closed.', 'No claim untouched 30+ days'],
        ['Building2', 'One workflow for three sites', 'Charge entry, scrubber rules and reporting set once and used at every location.', 'One weekly report'],
      ],
    },
    results: {
      lines: ['Four numbers, each with its proof.'],
      lead: 'Measured on the same reports the group used before we started, January against December.',
      rows: [
        ['Days in A/R', '58', '31', '−27 days'], ['Denial rate', '11.4%', '4.2%', '−7.2 pts'], ['Clean claim rate', '84%', '97%', '+13 pts'], ['Net collection rate', '90%', '97%', '+7 pts'],
        ['A/R over 90 days', '37%', '10%', '−27 pts'], ['Claims sent within 24 hours', '52%', '99%', '+47 pts'], ['Monthly collections', '$1.42M', '$1.71M', '+20%'],
      ],
      cards: [
        { kind: 'monthly', title: 'Aged A/R recovered', value: '$1.6M', note: 'Recovered each month, January to December', fmt: '$K', months: [['Jan', 60], ['Feb', 95], ['Mar', 140], ['Apr', 175], ['May', 185], ['Jun', 170], ['Jul', 160], ['Aug', 150], ['Sep', 135], ['Oct', 125], ['Nov', 110], ['Dec', 95]] },
        { kind: 'compare', title: 'Days in A/R', note: 'Average days from claim to payment', before: 58, after: 31, unit: ' days', max: 65 },
        { kind: 'rate', title: 'Denial rate', note: 'Each dot is one claim in 100', before: 11, after: 4 },
        { kind: 'mix', title: 'A/R over 90 days', value: '37% → 10%', note: 'Share of open A/R by age, in days', buckets: ['0–30', '31–60', '61–90', '91–180', '181+'], before: [34, 18, 11, 19, 18], after: [62, 20, 8, 7, 3] },
      ],
    },
    groups: { title: 'Recovered by payer', note: 'Days in A/R, January → December', unit: '$K', rows: [['Medicare', 420, '52 → 27'], ['Medicare Advantage', 390, '71 → 34'], ['Blue Cross Blue Shield', 310, '55 → 29'], ['UnitedHealthcare', 260, '63 → 31'], ['Aetna', 140, '49 → 26'], ['Medicaid and other', 80, '66 → 38']] },
    method: 'All figures compare January with December 2026, taken from the group’s own athenaOne reports and payer remittances. Days in A/R is total A/R divided by average daily charges over the prior 90 days. Denial rate counts first-pass denials by claim. These figures are illustrative and the practice name has been changed.',
    ongoingLead: 'After the 90-day A/R project, the group moved its full revenue cycle to AffinityCore Billers. This is what runs every week now.',
    ongoing: ['A one-page KPI report every Monday for all three sites', 'A monthly business review with the managing partner', 'A coding audit every quarter, with feedback to each provider', 'Every payment checked against the contract, short pays appealed', 'A named account lead and a direct phone line'],
    quote: { text: 'We had written most of that money off in our heads. Now I see every site on one page on Monday morning, and I know who to call when a number moves.', who: 'Dr. Daniel Reyes', role: 'Managing partner, Lakeshore Medical Group (name changed)', img: doctor, alt: 'Managing partner of a multi-specialty group reviewing a report at his desk' },
    team: { lead: 'Named people the group can call, not a ticket queue.', people: [
      [face0, 'James Carter', 'Account lead', 'Weekly KPI report and the monthly business review.'],
      [face1, 'Maria Lopez', 'A/R recovery lead', 'Ran the aged A/R workstreams and the payer follow-up cadence.'],
      [face2, 'Priya Shah', 'Coding lead, CPC', 'Modifier audit and monthly feedback to providers.'],
    ] },
    takeaways: ['Aged A/R is several problems at once. Sort it by cause before you work it.', 'Fix what creates new aged claims while the old ones are worked.', 'A records-request desk brings back money that looks lost.', 'One workflow across sites stops the same error repeating three times.'],
    faqs: [
      ['How much aged A/R can a group realistically recover?', 'It depends on why it is stuck and how close claims are to filing limits. In this case 70% of A/R over 90 days was recovered, because most of it was waiting on records or appeals rather than past timely filing.'],
      ['How long did it take to see results?', 'About $420K came back in the first 90 days. Recovery peaked in months four and five, once the records-request backlog was cleared.'],
      ['Did the group have to change its EHR?', 'No. We worked inside athenaOne and the existing clearinghouse with named logins.'],
      ['What happened to the group’s billing staff?', 'Front-desk staff stayed in place. The two open billing roles were not refilled; that work moved to AffinityCore Billers.'],
    ],
  },

  /* Denial management: cardiology */
  'cardiology-group-denials': {
    practice: 'Prairie Heart Associates',
    period: 'Feb–May 2026',
    type: 'Cardiology group',
    hero: { lines: ['Denials cut by more', 'than half in 90 days.'], bold: ['half'], sub: 'A six-physician cardiology group was losing imaging claims to missing authorizations and hospital reads billed the wrong way. We worked the denial backlog by value and deadline, then fixed both causes at the source.', stats: [['14% → 6%', 'denial rate'], ['$240K', 'recovered on appeal'], ['52 → 31', 'days in A/R']], chip: ['Recovered on appeal', '$240K', 'of $310K denied'] },
    facts: [['Providers', '6 cardiologists, 2 NPs'], ['Locations', 'One office, two hospitals, North Texas'], ['Specialties', 'Non-invasive and interventional cardiology'], ['EHR', 'Existing EHR and clearinghouse, unchanged'], ['Engagement', 'Denial management, A/R, coding review']],
    brief: ['Imaging went out without authorizations, hospital reads were billed globally, and $310K of denials sat past 90 days.', 'We worked every denial by value and deadline, added modifier 26 rules for hospital reads, and moved auth checks before scheduling.', 'The denial rate fell from 14% to 6% in 90 days and $240K came back on appeal.'],
    summary: 'Prairie Heart Associates, a cardiology group with six physicians and two nurse practitioners, cut its denial rate from 14% to 6% in 90 days after moving denial management to AffinityCore Billers. $240K of the $310K in open denials was recovered on appeal, and days in A/R fell from 52 to 31.',
    aboutTitle: 'A busy cardiology group reading at two hospitals.',
    about: 'Prairie Heart Associates sees patients in one office and reads studies at two local hospitals. About 60% of its revenue comes from imaging: echocardiograms, nuclear stress tests and vascular studies, most of which need prior authorization.',
    challenge: { lines: ['Two causes made', 'most of the denials.'], lead: 'When we grouped six months of denials by reason, two causes made up more than 60% of them. Both started before the claim was ever sent.' },
    breakdown: { title: 'Why claims were denied', unit: '%', parts: [['No prior auth on file', 38], ['Hospital reads billed globally', 24], ['Missing or wrong modifier', 16], ['Medical necessity', 14], ['Eligibility', 8]] },
    chapters: [
      { problem: 'Imaging scheduled before authorization', impact: ['38% of denials were for a missing prior auth', 'Denials piled up past appeal limits', 'Patients rescheduled when auths came back late'], fix: 'Auth check before scheduling', fixed: ['No study can be booked until the auth number is on file', 'The auth must match the CPT code being scheduled', 'Pending auths tracked daily with the payer'], result: 'Auth denials down 85%' },
      { problem: 'Hospital reads billed as global', impact: ['Payers rejected them as duplicates of the hospital claim', '24% of all denials', 'The same error repeated every week'], fix: 'Modifier 26 rules by location', fixed: ['Studies read on hospital equipment go out with modifier 26 only', 'The scrubber blocks global billing for those locations', 'Past claims corrected and resubmitted'], result: 'Duplicate denials stopped' },
      { problem: 'Nobody owned the denial queue', impact: ['$310K in denials older than 90 days', 'Appeals sent after the payer’s deadline', 'No report of what was denied and why'], fix: 'Backlog worked by value and deadline', fixed: ['Every open denial sorted by dollars and filing limit', 'Appeals written with the note and the auth attached', 'A weekly denial report by reason and payer'], result: '$240K recovered on appeal' },
    ],
    claim: {
      title: 'Nuclear stress test, Blue Cross, $1,920',
      before: [[0, 'Stress test done'], [3, 'Claim sent'], [28, 'Denied: no prior authorization'], [61, 'Appeal sent without the auth'], [95, 'Past the appeal window']],
      after: [[0, 'Auth matched to CPT 78452 before booking'], [1, 'Claim sent'], [2, 'Accepted by the payer'], [16, 'Paid in full']],
      beforeEnd: 'Written off on day 95', afterEnd: 'Paid on day 16',
    },
    approach: {
      lines: ['Fix the backlog and', 'the cause at the same time.'],
      lead: 'Appeals bring back money that’s already lost. Fixing the cause stops new denials. We ran both from week one.',
      streams: [
        ['ListFilter', 'Denials sorted by value', 'Every open denial ranked by dollars at stake and days left to appeal.', '$310K triaged in a week'],
        ['ShieldCheck', 'Auth gate on the schedule', 'Imaging can’t be booked without a matching authorization.', 'Auth denials down 85%'],
        ['FileCode2', 'Modifier 26 rules', 'Hospital reads billed professional-only, blocked in the scrubber if not.', 'Duplicate denials stopped'],
        ['FileSearch', 'Appeals with evidence', 'Each appeal sent with the note, the auth and the payer’s own policy.', '77% overturned'],
      ],
    },
    results: {
      lines: ['Denials down, cash up.'],
      lead: 'Measured on the group’s own denial and A/R reports, February against May.',
      rows: [['Denial rate', '14%', '6%', '−8 pts'], ['Auth-related denials', '38% of denials', '6% of denials', '−32 pts'], ['Appeals overturned', '41%', '77%', '+36 pts'], ['Days in A/R', '52', '31', '−21 days'], ['Denials older than 90 days', '$310K', '$70K', '−$240K'], ['Clean claim rate', '89%', '98%', '+9 pts']],
      cards: [
        { kind: 'rate', title: 'Denial rate', note: 'Each dot is one claim in 100', before: 14, after: 6 },
        { kind: 'monthly', title: 'Denied claims a month', value: '225 → 88', note: 'Claims denied each month, February to May', fmt: 'n', months: [['Feb', 225], ['Mar', 190], ['Apr', 140], ['May', 88]] },
        { kind: 'compare', title: 'Denials older than 90 days', value: '$310K → $70K', note: 'Open denied dollars past 90 days', before: 310, after: 70, prefix: '$', unit: 'K', max: 340 },
        { kind: 'compare', title: 'Days in A/R', note: 'Average days from claim to payment', before: 52, after: 31, unit: ' days', max: 60 },
      ],
    },
    groups: { title: 'Recovered on appeal, by study', note: 'Denial rate, February → May', unit: '$K', rows: [['Nuclear stress tests', 95, '22% → 7%'], ['Echocardiograms', 70, '15% → 5%'], ['Vascular studies', 35, '12% → 6%'], ['Cath and interventional', 30, '9% → 4%'], ['Office visits', 10, '6% → 3%']] },
    method: 'Figures compare February with May 2026, from the group’s clearinghouse denial reports and A/R aging. Denial rate counts first-pass denials by claim. These figures are illustrative and the practice name has been changed.',
    ongoingLead: 'The group kept AffinityCore Billers on denial management and A/R. This runs every week now:',
    ongoing: ['Every denial worked within 48 hours of the remittance', 'A weekly denial report by reason, payer and study', 'Auth status checked daily for the next two weeks of studies', 'A quarterly modifier and coding review with the physicians'],
    quote: { text: 'We used to find out about a missing auth a month after the study. Now the schedule won’t let it happen.', who: 'Karen Holt', role: 'Practice administrator, Prairie Heart Associates (name changed)' },
    takeaways: ['Group denials by reason before you work them: two causes usually make most of them.', 'Appeals recover money; fixing the cause stops new denials. Do both.', 'Put the auth check where the study is scheduled, not where the claim is sent.'],
    faqs: [
      ['How fast can denials come down?', 'Here the denial rate fell from 14% to 6% in 90 days, because two root causes made up most of the denials and both were fixed in the first six weeks.'],
      ['Were old denials recovered?', 'Yes. $240K of the $310K in denials older than 90 days was recovered on appeal. The rest was past the payer’s appeal limit when we started.'],
      ['Did the physicians have to change how they work?', 'Only for hospital reads: the scrubber now applies modifier 26 by location, so the physicians document the same way as before.'],
    ],
  },

  /* A/R recovery, billing and payment posting: urgent care */
  'urgent-care-ar': {
    practice: 'Lone Star Urgent Care',
    period: 'Jan–Jun 2026',
    type: 'Urgent care group',
    hero: { lines: ['Aged A/R cleared while', 'volume kept growing.'], bold: ['cleared'], sub: 'A four-location urgent care group had 31% of its A/R older than 90 days after a staffing gap. We worked the oldest claims first, set billing rules payer by payer, and started posting payments line by line.', stats: [['31% → 12%', 'A/R over 90 days'], ['48 → 29', 'days in A/R'], ['+$210K', 'collected a month']], chip: ['A/R over 90 days', '31% → 12%', 'in 90 days'] },
    facts: [['Volume', 'About 4,200 visits a month'], ['Locations', '4 clinics in Dallas–Fort Worth'], ['Specialties', 'Urgent care and occupational health'], ['EHR', 'Existing PM system, unchanged'], ['Engagement', 'A/R recovery, billing, payment posting']],
    brief: ['After two billers left, 31% of A/R was older than 90 days and nobody knew which payers wanted which claim format.', 'We worked the oldest and largest claims first, set billing rules for each payer, and posted payments line by line every day.', 'A/R over 90 days fell from 31% to 12% and monthly collections rose by $210K.'],
    summary: 'Lone Star Urgent Care, a four-clinic group seeing about 4,200 patients a month, cut its A/R over 90 days from 31% to 12% after moving A/R recovery, billing and payment posting to AffinityCore Billers. Days in A/R fell from 48 to 29 and monthly collections rose from $610K to $820K while visit volume grew.',
    aboutTitle: 'Four clinics, one billing team, and a busy winter.',
    about: 'Lone Star Urgent Care runs four walk-in clinics in Dallas–Fort Worth, with occupational health at two of them. Volume jumps every winter, and the in-house billing team of three lost two people in the same quarter.',
    challenge: { lines: ['The A/R aged faster', 'than it was worked.'], lead: 'With one biller left, new claims went out but nobody worked the old ones. Each payer also wanted urgent care claims in a different format.' },
    breakdown: { title: 'Where the $580K over 90 days sat', unit: '$K', parts: [['Never followed up', 210], ['Wrong claim format', 160], ['Underpaid, never flagged', 90], ['Eligibility and coverage', 70], ['Patient balances', 50]] },
    chapters: [
      { problem: 'Nobody worked the old claims', impact: ['31% of A/R older than 90 days', 'Claims crossing timely filing limits', 'Cash flow down in the busiest season'], fix: 'Oldest and largest first', fixed: ['A dedicated specialist on the 90+ bucket every day', 'Claims ranked by value and filing limit', 'Each claim worked until paid or closed'], result: '90+ bucket halved in 30 days' },
      { problem: 'The front desk guessed the claim format', impact: ['Some payers want a global urgent care code, others itemized claims', 'Rejections came back weeks later', 'The same payer rejected the same way every week'], fix: 'Billing rules payer by payer', fixed: ['Each payer’s method documented', 'Built into the scrubber so the right format goes out first time', 'The front desk no longer chooses'], result: 'Format rejections stopped' },
      { problem: 'Payments posted in batches', impact: ['Underpayments never noticed', 'Patient balances wrong on statements', 'No view of what each payer actually paid'], fix: 'Daily line-level posting', fixed: ['Every remittance posted line by line', 'Each line checked against the expected amount', 'Underpayments flagged and appealed the same week'], result: '$90K of underpayments recovered' },
    ],
    claim: {
      title: 'Laceration repair and visit, UnitedHealthcare, $410',
      before: [[0, 'Visit and repair'], [9, 'Billed with the global urgent care code'], [31, 'Rejected: payer wants itemized claims'], [70, 'Still in the rejection queue'], [104, 'Past timely filing']],
      after: [[0, 'Visit and repair'], [1, 'Itemized claim sent, per payer rule'], [2, 'Accepted'], [17, 'Paid, posted and checked line by line']],
      beforeEnd: 'Lost on day 104', afterEnd: 'Paid on day 17',
    },
    approach: {
      lines: ['Clear the old,', 'stop the new.'],
      lead: 'One specialist worked the aged A/R full time while the rest of the team fixed what was sending new claims into it.',
      streams: [
        ['ListFilter', 'Aged A/R desk', 'One specialist on claims older than 90 days, biggest and closest to the limit first.', '$480K resolved'],
        ['FileCode2', 'Payer rules in the scrubber', 'Global vs itemized billing set for each payer.', 'Format rejections stopped'],
        ['Banknote', 'Line-level posting', 'Every payment checked against the expected amount on the day it arrives.', 'Underpayments flagged same week'],
        ['PhoneCall', 'Patient balance follow-up', 'Clear statements and a text reminder before collections.', 'Patient collections up 18%'],
      ],
    },
    results: {
      lines: ['Older A/R down, collections up.'],
      lead: 'Measured on the group’s own A/R aging and deposit reports, January against June.',
      rows: [['A/R over 90 days', '31%', '12%', '−19 pts'], ['Days in A/R', '48', '29', '−19 days'], ['Monthly collections', '$610K', '$820K', '+$210K'], ['Clean claim rate', '82%', '96%', '+14 pts'], ['Denial rate', '11%', '7%', '−4 pts'], ['Underpayments recovered', '—', '$90K', 'new']],
      cards: [
        { kind: 'mix', title: 'A/R over 90 days', value: '31% → 12%', note: 'Share of open A/R by age, in days', buckets: ['0–30', '31–60', '61–90', '91–180', '181+'], before: [38, 16, 15, 14, 17], after: [60, 19, 9, 7, 5] },
        { kind: 'monthly', title: 'Collections a month', value: '$610K → $820K', note: 'Deposits each month, January to June', fmt: '$K', months: [['Jan', 610], ['Feb', 640], ['Mar', 700], ['Apr', 760], ['May', 790], ['Jun', 820]] },
        { kind: 'compare', title: 'Days in A/R', note: 'Average days from claim to payment', before: 48, after: 29, unit: ' days', max: 55 },
        { kind: 'compare', title: 'Clean claim rate', note: 'Claims accepted on first submission', before: 82, after: 96, unit: '%', max: 100 },
      ],
    },
    groups: { title: 'Aged A/R cleared, by clinic', note: 'A/R over 90 days, January → June', unit: '$K', rows: [['Arlington', 170, '34% → 11%'], ['Fort Worth', 150, '30% → 12%'], ['Plano', 140, '29% → 13%'], ['Denton', 120, '31% → 12%']] },
    method: 'Figures compare January with June 2026, from the group’s practice management A/R aging and bank deposits. Visit volume grew 9% over the same period. These figures are illustrative and the practice name has been changed.',
    ongoing: ['Daily line-level payment posting for every clinic', 'A weekly A/R aging report by clinic and payer', 'Payer rule updates built into the scrubber as policies change', 'A named account lead for all four clinics'],
    quote: { text: 'For the first time in a year, the winter rush didn’t mean a cash crunch in spring.', who: 'Marcus Webb', role: 'Operations director, Lone Star Urgent Care (name changed)' },
    takeaways: ['Aged A/R needs its own owner; it never gets worked in the gaps.', 'Write each payer’s claim format into the scrubber instead of leaving it to the front desk.', 'Post payments line by line or underpayments stay invisible.'],
  },

  /* Coding, billing and credentialing: behavioral health */
  'behavioral-health-coding': {
    practice: 'Bluebonnet Counseling',
    period: 'Jan–Apr 2026',
    type: 'Behavioral health practice',
    hero: { lines: ['Time-based codes finally', 'matched the notes.'], bold: ['matched'], sub: 'A 14-clinician therapy and psychiatry practice was coding sessions by habit, billing telehealth with the wrong place of service, and seeing patients before new clinicians were enrolled. We fixed all three in 90 days.', stats: [['86% → 97%', 'clean claim rate'], ['81% → 97%', 'coding accuracy'], ['12% → 5%', 'denial rate']], chip: ['Coding accuracy on audit', '97%', 'up from 81%'] },
    facts: [['Providers', '11 therapists, 3 psychiatric NPs'], ['Locations', 'Texas, in person and telehealth'], ['Specialties', 'Outpatient therapy and psychiatry'], ['EHR', 'Existing EHR, unchanged'], ['Engagement', 'Coding, billing, credentialing']],
    brief: ['Session codes didn’t match documented minutes, telehealth went out with the wrong place of service, and two new clinicians weren’t enrolled.', 'We coded every session from its minutes, set telehealth rules per payer, and finished both enrollments before scheduling.', 'The clean claim rate rose from 86% to 97% and denials fell from 12% to 5%.'],
    summary: 'Bluebonnet Counseling, a behavioral health practice with 11 therapists and 3 psychiatric nurse practitioners, raised its clean claim rate from 86% to 97% in 90 days after moving coding, billing and credentialing to AffinityCore Billers. Coding accuracy on audit rose from 81% to 97% and the denial rate fell from 12% to 5%.',
    aboutTitle: 'Therapy and psychiatry, half of it by video.',
    about: 'Bluebonnet Counseling offers individual and family therapy and medication management across Texas. About half its sessions are telehealth, and it added two clinicians in the quarter before we started.',
    challenge: { lines: ['Small coding gaps,', 'repeated every session.'], lead: 'No single error was large. But each repeated across hundreds of sessions a month, and payers had started auditing.' },
    breakdown: { title: 'Why claims were rejected or denied', unit: '%', parts: [['Minutes didn’t support the code', 41], ['Wrong telehealth place of service', 27], ['Clinician not enrolled', 18], ['Missing telehealth modifier', 9], ['Other', 5]] },
    chapters: [
      { problem: 'Codes chosen by habit, not minutes', impact: ['Sessions of 50 minutes billed as 90837', '19% of a coding sample didn’t match the note', 'A payer audit letter in January'], fix: 'Minutes-to-code checks', fixed: ['Every session coded from documented start and stop times', '90832, 90834 or 90837 set by minutes, not habit', 'Mismatches sent back to the clinician before billing'], result: 'Coding accuracy 81% → 97%' },
      { problem: 'Telehealth billed the old way', impact: ['POS 02 and 10 mixed up by payer', 'Modifiers 95 and GT used inconsistently', '27% of rejections'], fix: 'Telehealth rules per payer', fixed: ['Place of service set for each payer’s current policy', 'Modifiers applied by payer in the scrubber', 'Rules reviewed when payers update their policies'], result: 'Telehealth rejections stopped' },
      { problem: 'New clinicians seeing patients too early', impact: ['Two clinicians not yet enrolled with major payers', 'Sessions billed, denied, then written off', 'Patients asked to pay out of pocket'], fix: 'Enrollment before scheduling', fixed: ['Both clinicians enrolled with the top payers in 30 days', 'Scheduling only with payers each clinician is enrolled with', 'Re-credentialing dates tracked for everyone'], result: 'Both enrolled in 30 days' },
    ],
    claim: {
      title: '50-minute telehealth session, Aetna, $165',
      before: [[0, 'Session, 50 minutes documented'], [2, 'Billed as 90837 with POS 11'], [19, 'Denied: place of service'], [40, 'Rebilled, denied: minutes don’t support 90837'], [75, 'Still open']],
      after: [[0, 'Session, 50 minutes documented'], [1, 'Coded 90834 (38–52 min), POS 10 per Aetna'], [2, 'Accepted'], [14, 'Paid']],
      beforeEnd: 'Unpaid on day 75', afterEnd: 'Paid on day 14',
    },
    approach: {
      lines: ['Code from the note,', 'every time.'],
      lead: 'We audited a sample of sessions first, then built the fixes into the workflow so they didn’t depend on anyone remembering.',
      streams: [
        ['FileSearch', 'Coding audit', '120 sessions checked against their notes before anything changed.', 'Baseline: 81% accurate'],
        ['FileCode2', 'Minutes-to-code rules', 'Time ranges for each psychotherapy code checked on every claim.', 'Mismatches caught pre-billing'],
        ['ShieldCheck', 'Telehealth rules', 'Place of service and modifiers set per payer and kept current.', 'Rejections stopped'],
        ['Building2', 'Credentialing', 'Enrollments filed and tracked; scheduling limited to enrolled payers.', '2 clinicians enrolled'],
      ],
    },
    results: {
      lines: ['Cleaner claims, fewer denials.'],
      lead: 'Measured on the practice’s own claim reports and a repeat coding audit, January against April.',
      rows: [['Clean claim rate', '86%', '97%', '+11 pts'], ['Coding accuracy on audit', '81%', '97%', '+16 pts'], ['Denial rate', '12%', '5%', '−7 pts'], ['Days in A/R', '41', '27', '−14 days'], ['Net collection rate', '93%', '98%', '+5 pts'], ['Clinicians not enrolled', '2', '0', 'fixed']],
      cards: [
        { kind: 'compare', title: 'Clean claim rate', note: 'Claims accepted on first submission', before: 86, after: 97, unit: '%', max: 100 },
        { kind: 'monthly', title: 'Coding accuracy on audit', value: '81% → 97%', note: 'Share of sampled sessions coded correctly, each month', fmt: '%', months: [['Jan', 81], ['Feb', 86], ['Mar', 92], ['Apr', 97]] },
        { kind: 'rate', title: 'Denial rate', note: 'Each dot is one claim in 100', before: 12, after: 5 },
        { kind: 'compare', title: 'Days in A/R', note: 'Average days from claim to payment', before: 41, after: 27, unit: ' days', max: 50 },
      ],
    },
    groups: { title: 'Clean claim rate, by service', note: 'January → April', unit: '%', rows: [['Psychotherapy, 53+ min (90837)', 97, '79% → 97%'], ['Psychotherapy, 38–52 min (90834)', 98, '88% → 98%'], ['Psychiatric visits (E/M)', 96, '90% → 96%'], ['Intake evaluations (90791)', 95, '87% → 95%'], ['Telehealth, all codes', 97, '76% → 97%']] },
    method: 'Figures compare January with April 2026, from the practice’s clearinghouse reports. Coding accuracy comes from a monthly sample of 40 sessions checked against their notes. These figures are illustrative and the practice name has been changed.',
    ongoing: ['A monthly coding audit with feedback to each clinician', 'Telehealth rules updated as payers change their policies', 'Credentialing and re-credentialing dates tracked for every clinician', 'A weekly claims report by payer and code'],
    quote: { text: 'The clinicians didn’t have to learn billing. The claims just started coming back paid.', who: 'Dr. Elena Ruiz', role: 'Clinical director, Bluebonnet Counseling (name changed)' },
    takeaways: ['In time-based coding, small mismatches add up across hundreds of sessions.', 'Telehealth rules differ by payer and change often; keep them in the scrubber, not in people’s heads.', 'Enroll new clinicians before their first patient, not after the first denial.'],
  },

  /* Full RCM: orthopedics with an ASC */
  'orthopedic-asc-auth': {
    practice: 'Hill Country Orthopedics',
    period: 'Jan–Jun 2026',
    type: 'Orthopedic practice with an ASC',
    hero: { lines: ['No more surgeries done', 'without an approval.'], bold: ['approval'], sub: 'An orthopedic practice with its own surgery center was booking cases before authorizations came back, billing post-op visits inside the global period and missing modifier 25. We took over the full revenue cycle and put an approval gate on the surgery schedule.', stats: [['90% → 96%', 'net collection rate'], ['13% → 6%', 'denial rate'], ['+$250K', 'collected a month']], chip: ['Surgeries without approval', '0', 'down from 14 a month'] },
    facts: [['Providers', '5 surgeons, 3 PAs'], ['Locations', 'Clinic and ASC, Central Texas'], ['Specialties', 'Orthopedics, sports medicine, ASC'], ['EHR', 'Existing EHR and ASC system'], ['Engagement', 'Full revenue cycle management']],
    brief: ['Surgeries reached the OR before approvals, post-op visits were billed inside the global period, and same-day visits missed modifier 25.', 'We tied the surgery schedule to approvals, tracked every global period and checked modifier 25 against the note.', 'The net collection rate rose from 90% to 96% and the denial rate fell from 13% to 6%.'],
    summary: 'Hill Country Orthopedics, a five-surgeon practice with its own ambulatory surgery center, raised its net collection rate from 90% to 96% after moving its full revenue cycle to AffinityCore Billers. Surgeries done without an approval fell from 14 a month to none, and monthly collections rose from $1.18M to $1.43M.',
    aboutTitle: 'A surgical practice with its own surgery center.',
    about: 'Hill Country Orthopedics has a clinic and an ambulatory surgery center under one roof. Most revenue comes from arthroscopy, joint replacement and fracture care, much of it needing prior authorization and carrying a 10- or 90-day global period.',
    challenge: { lines: ['Surgical revenue leaks', 'before and after the OR.'], lead: 'The biggest losses happened before surgery (no approval) and after it (visits billed inside the global period).' },
    breakdown: { title: 'Where revenue leaked over six months', unit: '$K', parts: [['Surgery without approval', 280], ['Implant and supply underpayments', 120], ['Missing modifier 25', 90], ['Post-op visits billed in global', 60], ['Timely filing', 40]] },
    chapters: [
      { problem: 'Cases reached the OR before approval', impact: ['14 surgeries a month done without an approval', '$280K denied in six months', 'Retro-authorizations mostly refused'], fix: 'Approval gate on the surgery schedule', fixed: ['No case booked without an approval matching the planned CPT codes', 'Approval requested at booking and tracked daily', 'Surgeons alerted when a code changes in the OR'], result: 'Surgeries without approval: 0' },
      { problem: 'Post-op visits billed inside the global period', impact: ['Visits billed and denied as part of the surgery', 'Patients sent confusing statements', '$60K of denials to clear'], fix: 'Global period tracking', fixed: ['Every surgery’s global period tracked automatically', 'Visits inside it flagged as no-charge follow-ups', 'Unrelated visits billed with the right modifier'], result: 'Global-period denials stopped' },
      { problem: 'Modifier 25 missing or unsupported', impact: ['Same-day visit and injection billed without 25', 'Or with 25 when the note didn’t support it', 'Audit risk either way'], fix: 'Modifier 25 checked against the note', fixed: ['25 applied only when the note supports a separate service', 'Documentation tips for each surgeon', 'A quarterly audit of same-day claims'], result: '$90K recovered on rebills' },
    ],
    claim: {
      title: 'Knee arthroscopy at the ASC, Cigna, $6,850',
      before: [[0, 'Surgery booked'], [12, 'Surgery done; approval still pending'], [30, 'Denied: no authorization'], [60, 'Retro-authorization refused'], [90, 'Written off']],
      after: [[0, 'Approval requested at booking'], [6, 'Approval matched to CPT 29881'], [14, 'Surgery done'], [15, 'Claim sent'], [33, 'Paid in full']],
      beforeEnd: 'Written off on day 90', afterEnd: 'Paid on day 33',
    },
    approach: {
      lines: ['One team for the clinic', 'and the surgery center.'],
      lead: 'We took over billing for both, so an approval, a global period or an implant invoice is tracked once from booking to payment.',
      streams: [
        ['ShieldCheck', 'Approval gate', 'Surgery schedule tied to approvals that match the planned codes.', '0 cases without approval'],
        ['Hourglass', 'Global period tracking', 'Every post-op visit checked against the surgery’s global period.', 'Global denials stopped'],
        ['FileCode2', 'Modifier 25 review', 'Same-day visits coded only when the note supports a separate service.', '$90K rebilled'],
        ['Banknote', 'Implant and supply carve-outs', 'Invoices attached and carve-outs billed per contract.', '$120K recovered'],
      ],
    },
    results: {
      lines: ['More collected per case.'],
      lead: 'Measured on the practice’s own collection and denial reports, January against June.',
      rows: [['Net collection rate', '90%', '96%', '+6 pts'], ['Denial rate', '13%', '6%', '−7 pts'], ['Days in A/R', '55', '34', '−21 days'], ['Surgeries without approval', '14 a month', '0', 'stopped'], ['Monthly collections', '$1.18M', '$1.43M', '+$250K'], ['Clean claim rate', '87%', '97%', '+10 pts']],
      cards: [
        { kind: 'compare', title: 'Net collection rate', note: 'Share of the collectible amount collected', before: 90, after: 96, unit: '%', max: 100 },
        { kind: 'monthly', title: 'Collections a month', value: '$1.18M → $1.43M', note: 'Clinic and ASC deposits, January to June', fmt: '$K', months: [['Jan', 1180], ['Feb', 1210], ['Mar', 1290], ['Apr', 1360], ['May', 1400], ['Jun', 1430]] },
        { kind: 'rate', title: 'Denial rate', note: 'Each dot is one claim in 100', before: 13, after: 6 },
        { kind: 'compare', title: 'Days in A/R', note: 'Average days from claim to payment', before: 55, after: 34, unit: ' days', max: 60 },
      ],
    },
    groups: { title: 'Net collection rate, by payer', note: 'January → June', unit: '%', rows: [['Medicare', 97, '93% → 97%'], ['Blue Cross Blue Shield', 96, '89% → 96%'], ['UnitedHealthcare', 95, '88% → 95%'], ['Cigna', 95, '86% → 95%'], ['Workers’ compensation', 92, '84% → 92%']] },
    method: 'Figures compare January with June 2026, from the practice’s and the ASC’s own collection and denial reports. Net collection rate is payments divided by allowed amounts. These figures are illustrative and the practice name has been changed.',
    ongoing: ['A daily approval check on the next three weeks of surgeries', 'Global periods tracked for every case', 'Implant invoices matched to claims before they go out', 'A monthly review with the practice administrator and the surgeons'],
    quote: { text: 'The schedule simply won’t book a case without an approval now. That one change paid for everything else.', who: 'Dr. Ryan Mitchell', role: 'Managing surgeon, Hill Country Orthopedics (name changed)' },
    takeaways: ['For surgical practices, the approval gate belongs on the schedule.', 'Track global periods automatically; post-op visits are where small denials hide.', 'Bill implant and supply carve-outs with the invoice attached.'],
  },
};

export const getCaseDetail = (slug: string) => CASE_DETAIL[slug];
