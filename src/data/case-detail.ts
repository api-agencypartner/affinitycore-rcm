/**
 * Detailed case study template content (Dec 2026). One entry per case that uses the long template
 * (views/CaseStudyDetail.tsx); cases without an entry keep the short template.
 * ALL FIGURES ARE ILLUSTRATIVE PLACEHOLDERS until AffinityCore Billers approves a real client story. The practice name is invented.
 */
import groupMeeting from '../assets/ps/large-meeting.webp';
import billingDesk from '../assets/case-billing-desk.jpg';
import phoneDesk from '../assets/dn-phone-tall.jpg';
import doctor from '../assets/form-doctor.jpg';
import face0 from '../assets/careers/face-0.webp';
import face1 from '../assets/careers/face-1.webp';
import face2 from '../assets/careers/face-2.webp';

export type CaseDetail = {
  practice: string;
  period: string;
  hero: { lines: string[]; bold: string[]; sub: string; img: string; alt: string; stats: [string, string][]; chip: [string, string, string] };
  facts: [string, string][];
  summary: string;
  challenge: { lines: string[]; lead: string; img: string; alt: string; issues: [string, string, string][]; stuck: { total: string; parts: [string, number][] } };
  approach: { lines: string[]; lead: string; img: string; alt: string; streams: [string, string, string, string][] };
  recovery: { lines: string[]; lead: string; months: [string, number][] };
  aging: { lines: string[]; lead: string; buckets: string[]; before: number[]; after: number[] };
  results: { lines: string[]; lead: string; rows: [string, string, string, string][] };
  quote: { text: string; who: string; role: string; img: string; alt: string };
  team: { lines: string[]; lead: string; people: [string, string, string, string][] };
  /** one line each: the problem, what we did, the result (templates A–C) */
  brief?: [string, string, string];
  faqs: string[][];
};

export const CASE_DETAIL: Record<string, CaseDetail> = {
  'multi-specialty-group-aged-ar': {
    practice: 'Lakeshore Medical Group',
    period: 'Jan–Dec 2026',
    hero: {
      lines: ['$1.6M of aged A/R', 'recovered in 12 months.'],
      bold: ['$1.6M'],
      sub: 'A three-site multi-specialty group had $2.3M in claims older than 90 days and no one to work them. We sorted every claim by why it was stuck, fixed the causes, then took over the full revenue cycle.',
      img: groupMeeting, alt: 'Clinical leaders of a multi-specialty group reviewing billing results on a laptop',
      stats: [['$1.6M', 'aged A/R recovered'], ['58 → 31', 'days in A/R'], ['11% → 4%', 'denial rate']],
      chip: ['Recovered from aged A/R', '$1.6M', 'of $2.3M over 90 days'],
    },
    facts: [
      ['Practice', 'Lakeshore Medical Group (name changed)'], ['Type', 'Multi-specialty group'], ['Locations', '3 sites in North Texas'], ['Providers', '24 physicians and APPs'],
      ['Specialties', 'Cardiology, orthopedics, internal medicine'], ['EHR', 'athenaOne, unchanged'], ['Engagement', '90-day A/R project, then full RCM'], ['Period', 'Jan–Dec 2026'],
    ],
    summary: 'Lakeshore Medical Group, a 24-provider multi-specialty group with three locations, recovered $1.6M of A/R older than 90 days in 12 months after moving billing to AffinityCore Billers. Days in A/R fell from 58 to 31, the denial rate from 11% to 4%, and the share of A/R over 90 days from 37% to 10%. The group kept its EHR and its front-desk staff.',
    challenge: {
      lines: ['Aged A/R is never', 'one problem.'],
      lead: 'When we pulled the A/R, $2.3M was older than 90 days. It was stuck for six different reasons, and each needed a different fix.',
      img: phoneDesk, alt: 'Billing specialist on a call with a payer while checking a claim on a laptop',
      issues: [
        ['Hourglass', '$2.3M past 90 days', 'Two billers left in the same quarter and their queues were never reassigned.'],
        ['FileSearch', 'Records never sent', 'Payers asked for notes on 640 claims. The requests sat in a shared inbox.'],
        ['ShieldAlert', 'Auth denials on imaging', 'Orthopedic MRIs and cardiac stress tests went out without a matching approval.'],
        ['FileCode2', 'Modifier errors', 'Modifier 25 and 59 were added by habit, not by documentation, and payers denied them.'],
        ['Building2', 'Three sites, three workflows', 'Each location entered charges and followed up on its own schedule.'],
        ['Banknote', 'Underpayments missed', 'Payments were posted in batches, so short pays against contract were never flagged.'],
      ],
      stuck: { total: '$2.3M', parts: [['Records requests', 620], ['No follow-up', 480], ['Auth denials', 540], ['Coding and modifiers', 410], ['Underpayments', 250]] },
    },
    approach: {
      lines: ['Six workstreams,', 'run at the same time.'],
      lead: 'We didn’t work the A/R oldest-first. We split it by cause, gave each cause an owner, and fixed what was creating new aged claims while the old ones were worked.',
      img: billingDesk, alt: 'AffinityCore Billers billing specialist working claims across two screens',
      streams: [
        ['ListFilter', 'Segment the A/R', 'Every open claim tagged by cause, payer, site, value and filing limit.', 'Week 2: $2.3M mapped'],
        ['FileSearch', 'Records-request desk', 'One queue for payer requests, answered within 48 hours with the claim resubmitted.', '640 requests cleared'],
        ['ShieldCheck', 'Auth review and appeals', 'Imaging denials appealed with the approval and the note; auth checks moved before scheduling.', '71% overturned'],
        ['FileCode2', 'Coding and modifier review', 'Modifier use audited against notes, with feedback to each provider every month.', 'Modifier denials down 80%'],
        ['PhoneCall', 'Payer follow-up cadence', 'Every claim over 30 days touched on a fixed schedule until paid or closed.', 'No claim untouched 30+ days'],
        ['Building2', 'One workflow for three sites', 'Charge entry, scrubber rules and reporting set once and used at every location.', 'One weekly report'],
      ],
    },
    recovery: {
      lines: ['What came back,', 'month by month.'],
      lead: 'Recovery peaked in months four and five, when the records-request backlog was cleared. After that, the monthly figure falls because there is less old A/R left to recover.',
      months: [['Jan', 60], ['Feb', 95], ['Mar', 140], ['Apr', 175], ['May', 185], ['Jun', 170], ['Jul', 160], ['Aug', 150], ['Sep', 135], ['Oct', 125], ['Nov', 110], ['Dec', 95]],
    },
    aging: {
      lines: ['Where the A/R sits now.'],
      lead: 'Share of open A/R by age, in days, before we started and in December.',
      buckets: ['0–30', '31–60', '61–90', '91–180', '181+'],
      before: [34, 18, 11, 19, 18],
      after: [62, 20, 8, 7, 3],
    },
    results: {
      lines: ['Before and after,', 'line by line.'],
      lead: 'Measured on the same reports the group used before we started, January against December.',
      rows: [
        ['Days in A/R', '58', '31', '−27 days'],
        ['Denial rate', '11.4%', '4.2%', '−7.2 pts'],
        ['Clean claim rate', '84%', '97%', '+13 pts'],
        ['Net collection rate', '90%', '97%', '+7 pts'],
        ['A/R over 90 days', '37%', '10%', '−27 pts'],
        ['Claims sent within 24 hours', '52%', '99%', '+47 pts'],
        ['Monthly collections', '$1.42M', '$1.71M', '+20%'],
      ],
    },
    quote: {
      text: 'We had written most of that money off in our heads. Now I see every site on one page on Monday morning, and I know who to call when a number moves.',
      who: 'Dr. Daniel Reyes', role: 'Managing partner, Lakeshore Medical Group (name changed)', img: doctor, alt: 'Managing partner of a multi-specialty group reviewing a report at his desk',
    },
    team: {
      lines: ['The team on', 'the account.'],
      lead: 'Named people the group can call, not a ticket queue.',
      people: [
        [face0, 'Maria Lopez', 'Account lead', 'Weekly KPI report and the monthly business review.'],
        [face1, 'James Carter', 'A/R recovery lead', 'Ran the aged A/R workstreams and the payer follow-up cadence.'],
        [face2, 'Priya Shah', 'Coding lead, CPC', 'Modifier audit and monthly feedback to providers.'],
      ],
    },
    brief: [
      '$2.3M in claims older than 90 days, stuck for six different reasons, with nobody assigned to work them.',
      'We sorted every claim by why it was stuck, gave each cause an owner, and fixed what was creating new aged claims.',
      '$1.6M recovered in 12 months. Days in A/R fell from 58 to 31 and the denial rate from 11% to 4%.',
    ],
    faqs: [
      ['How much aged A/R can a group realistically recover?', 'It depends on why it is stuck and how close claims are to filing limits. In this case 70% of A/R over 90 days was recovered, because most of it was waiting on records or appeals rather than past timely filing.'],
      ['How long did it take to see results?', 'About $420K came back in the first 90 days. Recovery peaked in months four and five, once the records-request backlog was cleared.'],
      ['Did the group have to change its EHR?', 'No. We worked inside athenaOne and the existing clearinghouse with named logins.'],
      ['What happened to the group’s billing staff?', 'Front-desk staff stayed in place. The two open billing roles were not refilled; that work moved to AffinityCore Billers.'],
    ],
  },
};

export const getCaseDetail = (slug: string) => CASE_DETAIL[slug];
