/**
 * Insights content: case studies + blog (Framer: CMS collections "Case studies", "Articles").
 *
 * CASE STUDIES ARE ILLUSTRATIVE. rcm.affinitycore.co has no published case studies yet, so every
 * figure below is a realistic placeholder and the pages say so. Replace with approved client results.
 * Blog facts are cited to their sources in each article.
 */
// Envato, licensed to project "Affinity Core Website"
import imaging from '../assets/case-imaging-desk.jpg';
import urgentDesk from '../assets/case-urgent-desk.jpg';
import coder from '../assets/case-coder-desk.jpg';
import orthoDesk from '../assets/case-ortho-desk.jpg';
import groupMeeting from '../assets/ps/large-meeting.webp';

export type MetricKey = 'denial' | 'ar' | 'clean' | 'net';
export const METRICS: { key: MetricKey; label: string; unit: string; better: 'down' | 'up'; short: string }[] = [
  { key: 'denial', label: 'Denial rate', unit: '%', better: 'down', short: 'Denials' },
  { key: 'ar', label: 'Days in A/R', unit: '', better: 'down', short: 'Days in A/R' },
  { key: 'clean', label: 'Clean claim rate', unit: '%', better: 'up', short: 'Clean claims' },
  { key: 'net', label: 'Net collection rate', unit: '%', better: 'up', short: 'Net collections' },
];

export type Case = {
  slug: string; tag: string; specialty: string; title: string; photo: string;
  /** documentary cover photo: alt text and optional focal point */
  alt: string; pos?: string;
  profile: [string, string][];
  services: string[];
  before: Record<MetricKey, number>; after: Record<MetricKey, number>;
  headline: MetricKey;
  challenge: string[];
  did: { title: string; body: string }[];
  timeline: { day: number; label: string; body: string }[];
};

export const CASES: Case[] = [
  {
    slug: 'multi-specialty-group-aged-ar', tag: 'Multi-specialty · 3 locations', specialty: 'Multi-specialty', title: '$1.6M of aged A/R recovered in 12 months.', photo: groupMeeting, alt: 'Clinical leaders of a multi-specialty group reviewing billing results on a laptop', pos: '55% 40%',
    profile: [['Specialty', 'Cardiology, orthopedics and internal medicine'], ['Providers', '24 providers'], ['Location', 'Three sites in North Texas'], ['Systems', 'athenaOne and existing clearinghouse, unchanged'], ['Scope', 'A/R recovery, then full revenue cycle']],
    services: ['ar-recovery', 'denial-management', 'revenue-cycle-management'],
    before: { denial: 11, ar: 58, clean: 84, net: 90 }, after: { denial: 4, ar: 31, clean: 97, net: 97 }, headline: 'ar',
    challenge: ['$2.3M sat in A/R older than 90 days, and nobody owned it after two billers left.', 'Payers were holding claims for medical records that were never sent.', 'Each site billed its own way, so the same error repeated three times.'],
    did: [
      { title: 'A/R split by why it was stuck', body: 'Every open claim was tagged by cause and value, so records requests, auth denials and coding errors each went to the right specialist.' },
      { title: 'A records-request desk', body: 'Payer record requests now come to one queue and go back within 48 hours, with the claim resubmitted the same day.' },
      { title: 'One workflow for three sites', body: 'Charge entry, scrubber rules and follow-up timing were set once and used at every location.' },
    ],
    timeline: [
      { day: 0, label: 'Kickoff', body: 'A/R pulled by site, payer and age.' },
      { day: 14, label: 'A/R segmented', body: '$2.3M tagged by cause and value.' },
      { day: 30, label: 'Records desk live', body: 'Requests answered within 48 hours.' },
      { day: 60, label: 'Auth appeals sent', body: 'Ortho imaging denials appealed with records.' },
      { day: 90, label: 'Day 90 readout', body: '$420K recovered, days in A/R down to 44.' },
    ],
  },
  {
    slug: 'cardiology-group-denials', tag: 'Cardiology · 6 providers', specialty: 'Cardiology', title: 'Denials cut by more than half in 90 days.', photo: imaging, alt: 'Physician reviewing imaging results at a workstation', pos: '50% 30%',
    profile: [['Specialty', 'Non-invasive and interventional cardiology'], ['Providers', '6 physicians, 2 NPs'], ['Location', 'North Texas'], ['Systems', 'Existing EHR and clearinghouse, unchanged'], ['Scope', 'Denials, A/R, coding review']],
    services: ['denial-management', 'ar-recovery', 'medical-coding'],
    before: { denial: 14, ar: 52, clean: 89, net: 92 }, after: { denial: 6, ar: 31, clean: 98, net: 97 }, headline: 'denial',
    challenge: ['Nuclear and echo studies were going out without prior auth on file, and those denials were piling up past appeal limits.', 'Hospital reads were billed globally, so payers rejected them as duplicates of the hospital’s own claim.', 'Nobody owned follow-up, so $310k sat in A/R over 90 days.'],
    did: [
      { title: 'Worked the backlog by value and deadline', body: 'Every open denial was sorted by dollars at stake and filing limit; the expensive ones near their limit went first.' },
      { title: 'Fixed the hospital-read problem at the source', body: 'Studies read on hospital equipment now go out with modifier 26 only, and the scrubber blocks global billing for those locations.' },
      { title: 'Moved auth checks before scheduling', body: 'Imaging can no longer be scheduled until the authorization number is on file and matches the CPT code.' },
    ],
    timeline: [
      { day: 0, label: 'Kickoff', body: 'Baseline pulled: denial rate, A/R aging, clean claim rate.' },
      { day: 7, label: 'Access + mapping', body: 'EHR and clearinghouse access; denial queue imported.' },
      { day: 21, label: 'Backlog triage', body: 'Highest-value denials appealed before their limits.' },
      { day: 45, label: 'Root causes fixed', body: 'Modifier 26 rule and pre-scheduling auth check live.' },
      { day: 90, label: 'Day 90 readout', body: 'Denials down to 6%, days in A/R down to 31.' },
    ],
  },
  {
    slug: 'urgent-care-ar', tag: 'Urgent care · 4 locations', specialty: 'Urgent Care', title: 'Aged A/R cleared while volume kept growing.', photo: urgentDesk, alt: 'Urgent care front desk staff member on a call with a patient', pos: '62% 30%',
    profile: [['Specialty', 'Urgent care'], ['Volume', '~4,200 visits a month'], ['Location', 'Dallas–Fort Worth'], ['Systems', 'Existing PM system, unchanged'], ['Scope', 'A/R recovery, billing, payment posting']],
    services: ['ar-recovery', 'medical-billing', 'payment-posting'],
    before: { denial: 11, ar: 48, clean: 82, net: 91 }, after: { denial: 7, ar: 29, clean: 96, net: 97 }, headline: 'ar',
    challenge: ['31% of A/R was older than 90 days after a staffing gap.', 'Some payers expected a global urgent-care code, others itemized claims; the front desk was guessing.', 'Payments were posted in batches, so underpayments went unnoticed.'],
    did: [
      { title: 'Payer-by-payer billing rules', body: 'Each payer’s urgent-care billing method was documented and built into the scrubber, so the right format goes out the first time.' },
      { title: 'A/R worked oldest and largest first', body: 'A dedicated specialist worked the 90+ bucket daily until each claim paid or closed.' },
      { title: 'Daily line-level posting', body: 'Remittances posted line by line against expected amounts, with underpayments flagged the same day.' },
    ],
    timeline: [
      { day: 0, label: 'Kickoff', body: 'A/R aging and payer mix reviewed.' },
      { day: 10, label: 'Payer rules mapped', body: 'Global vs itemized rules set per payer.' },
      { day: 30, label: '90+ bucket halved', body: 'Oldest, largest claims resolved first.' },
      { day: 60, label: 'Posting daily', body: 'Underpayment flags live for top 5 payers.' },
      { day: 90, label: 'Day 90 readout', body: 'A/R over 90 days down from 31% to 12%.' },
    ],
  },
  {
    slug: 'behavioral-health-coding', tag: 'Mental health · 14 clinicians', specialty: 'Mental Health', title: 'Time-based codes finally matched the notes.', photo: coder, alt: 'Clinician documenting a session at her desk', pos: '55% 30%',
    profile: [['Specialty', 'Outpatient therapy and psychiatry'], ['Providers', '11 therapists, 3 psychiatric NPs'], ['Location', 'Texas, in person + telehealth'], ['Systems', 'Existing EHR, unchanged'], ['Scope', 'Coding, billing, credentialing']],
    services: ['medical-coding', 'medical-billing', 'credentialing'],
    before: { denial: 12, ar: 41, clean: 86, net: 93 }, after: { denial: 5, ar: 27, clean: 97, net: 98 }, headline: 'clean',
    challenge: ['Session lengths in the notes didn’t match the psychotherapy codes billed.', 'Telehealth visits went out with the wrong place-of-service code for several payers.', 'Two new clinicians were seeing patients before their enrollments were complete.'],
    did: [
      { title: 'Minutes-to-code checks', body: 'Every session is coded from documented minutes (90832 / 90834 / 90837), and mismatches are sent back before billing.' },
      { title: 'Telehealth rules per payer', body: 'POS 02 vs 10 and modifiers set for each payer’s current policy.' },
      { title: 'Enrollment before scheduling', body: 'New clinicians are only scheduled with payers they’re enrolled with.' },
    ],
    timeline: [
      { day: 0, label: 'Kickoff', body: 'Coding sample audited against notes.' },
      { day: 14, label: 'Telehealth fixed', body: 'POS and modifiers corrected per payer.' },
      { day: 30, label: 'Enrollments done', body: 'Both new clinicians enrolled with top payers.' },
      { day: 60, label: 'Minutes checks live', body: 'Mismatches caught before submission.' },
      { day: 90, label: 'Day 90 readout', body: 'Clean claim rate up from 86% to 97%.' },
    ],
  },
  {
    slug: 'orthopedic-asc-auth', tag: 'Orthopedics + ASC', specialty: 'Orthopedics', title: 'No more surgeries done without an approval.', photo: orthoDesk, alt: 'Orthopedic surgeon in scrubs checking an authorization on his laptop', pos: '60% 30%',
    profile: [['Specialty', 'Orthopedic practice with an ASC'], ['Providers', '5 surgeons, 3 PAs'], ['Location', 'Central Texas'], ['Systems', 'Existing EHR and ASC system'], ['Scope', 'Full revenue cycle management']],
    services: ['revenue-cycle-management', 'medical-billing', 'denial-management'],
    before: { denial: 13, ar: 55, clean: 87, net: 90 }, after: { denial: 6, ar: 34, clean: 97, net: 96 }, headline: 'net',
    challenge: ['Cases were reaching the OR before authorization was approved.', 'Post-op visits inside the 90-day global period were being billed and denied.', 'Same-day visit + injection claims went out without modifier 25.'],
    did: [
      { title: 'Auth gate on the surgery schedule', body: 'No case is booked without an approval that matches the planned CPT codes.' },
      { title: 'Global period tracking', body: 'Visits inside a global period are flagged as no-charge follow-ups automatically.' },
      { title: 'Modifier 25 with documentation', body: 'Same-day visits get modifier 25 only when the note supports a separate service.' },
    ],
    timeline: [
      { day: 0, label: 'Kickoff', body: 'Full revenue cycle baseline.' },
      { day: 14, label: 'Auth gate live', body: 'Surgery schedule tied to approvals.' },
      { day: 30, label: 'Global tracking', body: 'Post-op visits no longer billed in error.' },
      { day: 60, label: 'Denials reworked', body: 'Backlog appealed or corrected.' },
      { day: 90, label: 'Day 90 readout', body: 'Net collection rate up from 90% to 96%.' },
    ],
  },
];
export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);

/* ======================== Blog ======================== */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; id: string; text: string }
  | { t: 'list'; items: string[] }
  /** tone: note (default, purple bar), tip (lightbulb), warning (alert) */
  | { t: 'callout'; title: string; text: string; tone?: 'note' | 'tip' | 'warning' }
  | { t: 'stat'; value: string; text: string; source: string }
  | { t: 'timeline'; items: [string, string][] }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  /* Dec 2026 blog components */
  | { t: 'lead'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'takeaways'; items: string[] }
  /** comparison table: 'yes' / 'no' cells render as icons; `best` highlights one column (1-based, after the label column) */
  | { t: 'compare'; caption: string; head: string[]; rows: string[][]; best?: number }
  | { t: 'faq'; items: [string, string][] }
  /** text beside a photo (img: key in the article image map) */
  | { t: 'split'; img: string; alt: string; title?: string; text: string[]; side?: 'left' | 'right' }
  | { t: 'quote'; text: string; who: string }
  | { t: 'cols'; items: [string, string][] }
  | { t: 'steps'; items: [string, string][] }
  /** in-article CTA with a cut-out photo (person: index into the cut-out set, see PEOPLE in BlogParts); tone 'light' = lavender panel */
  | { t: 'cta'; title: string; text: string; button: string; person: number; tone?: 'purple' | 'light' }
  /** code cards: CPT, ICD-10, HCPCS or denial codes with a short label and an optional note */
  | { t: 'codes'; title?: string; items: { code: string; label: string; note?: string }[] }
  /** a row of 2–4 figures with their sources */
  | { t: 'stats'; items: { value: string; label: string; source?: string }[] }
  /** ranked list for “best / top companies” posts; `ours` highlights AffinityCore Billers */
  | { t: 'ranked'; title?: string; items: { name: string; best?: string; text: string; points?: string[]; ours?: boolean }[] }
  /** interactive checklist (ticks are kept only on screen) */
  | { t: 'checklist'; title: string; items: string[] }
  /** a photo from the image library (img: library key or a specialty slug) with a caption */
  | { t: 'figure'; img: string; alt: string; caption?: string }
  | { t: 'infographic'; kind: 'flow'; title: string; steps: { label: string; note: string; hot?: boolean }[]; caption: string }
  | { t: 'infographic'; kind: 'split'; title: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; caption: string }
  /** calculators: cost (in-house vs outsourced), denial (cost of denials), units (Medicare 8-minute rule), ar (cash tied up in A/R) */
  | { t: 'calc'; kind: 'cost' | 'denial' | 'units' | 'ar'; title: string; lead: string };

import type { Cover } from '../components/BlogCover';
import { NEW_FULL } from './blog-posts';
import { IMPORTED } from './blog-imported';
export type Article = {
  /** cover widget, e.g. '/blog/widgets/<slug>.webp': the card image only, on a transparent background, sized for the cover's
   *  right-hand container. The cover background (/blog/cover-bg.webp), the topic chip, the hook and the logo are fixed
   *  or come from `topic` and `hook`, so a writer only uploads this image in the CMS. The share image is /blog/og/<slug>.webp. */
  widget?: string;
  /** Optional complete decorative image per ratio; the category, hook and logo remain live overlays. */
  coverArtwork?: Partial<Record<'card' | 'wide' | 'og', string>>;
  /** scene thumbnail (components/BlogCover): the animated fallback when there's no image */
  cover?: Cover;
  /** text-on-image cover: a short hook (accent words in the 2nd item) — also the OG / featured image text */
  hook?: [string, string];
  slug: string; topic: string; title: string; dek: string; date: string; read: string; author: string;
  body?: Block[]; sources?: [string, string][];
  /** body kept in data/blog-bodies/<slug>.json (imported posts), loaded by the article route */
  ext?: boolean;
  /** author profile slug (data/blog-posts.ts AUTHORS); falls back by topic */
  authorId?: string;
  /** ISO date for JSON-LD and sorting (published posts) */
  iso?: string;
};

export const TOPICS = ['All', 'Billing', 'Coding', 'Denials', 'Specialties', 'Company guides', 'A/R', 'Prior auth', 'Credentialing', 'Compliance', 'Practice management'] as const;

/* Newest first: the two long example posts, the earlier live posts, then the rest (data/blog-posts.ts) */
/** Published articles, newest first. The unwritten NEW_SOON placeholders (data/blog-posts.ts) stay out of the hub now that
 *  the imported library is live; their widgets remain on the design-system thumbnails page. */
export const ARTICLES: Article[] = [...NEW_FULL, ...IMPORTED].sort((a, b) => (b.iso ?? '').localeCompare(a.iso ?? ''));
/** an article with a body to read (inline, or in data/blog-bodies) */
export const isLive = (a: Article) => !!a.body || !!a.ext;
export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
