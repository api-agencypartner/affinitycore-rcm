/**
 * Every public page, grouped for the HTML sitemap (/sitemap/) and listed for sitemap.xml.
 * Built from the same data as each route's generateStaticParams, so new services, specialties, states,
 * case studies and articles appear here on the next build. Left out on purpose: /thank-you, the
 * design-system references (noindex) and blog author pages.
 */
import { SERVICES } from './services';
import { SPECIALTIES, GROUPS, getSpecialty } from './specialties';
import { STATES } from './states';
import { CASES, ARTICLES, isLive } from './insights';
import { toUrl } from './url-slugs';

export type SiteLink = { label: string; to: string };
export type SiteGroup = { id: string; title: string; links: SiteLink[]; sub?: { title: string; links: SiteLink[] }[]; /** listed in sitemap.xml only, not on the /sitemap/ page */ xmlOnly?: boolean };

const bySlug = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name);
const liveSpecialties = SPECIALTIES.filter((s) => getSpecialty(s.slug));

export const SITE_GROUPS: SiteGroup[] = [
  {
    id: 'company',
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About us', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    id: 'services',
    title: 'Services',
    links: [{ label: 'All services', to: '/services' }, ...[...SERVICES].sort(bySlug).map((s) => ({ label: s.name, to: `/services/${s.slug}` }))],
  },
  {
    id: 'who-we-help',
    title: 'Who we help',
    links: [
      { label: 'Medical billing for small practices', to: '/medical-billing-for-small-practices' },
      { label: 'Private practice billing services', to: '/medical-billing-for-private-practices' },
      { label: 'Medical billing for large practices', to: '/medical-billing-for-large-practices' },
    ],
  },
  {
    id: 'specialties',
    title: 'Specialties',
    links: [{ label: 'All specialties', to: '/specialties' }],
    sub: GROUPS.map((g) => ({
      title: g,
      links: liveSpecialties.filter((s) => s.group === g).sort(bySlug).map((s) => ({ label: s.name, to: `/specialties/${s.slug}` })),
    })).filter((g) => g.links.length),
  },
  {
    id: 'states',
    title: 'States',
    links: [{ label: 'All states', to: '/states' }, ...STATES.map((s) => ({ label: s.name, to: `/states/${s.slug}` }))],
  },
  {
    id: 'case-studies',
    title: 'Case studies',
    xmlOnly: true,
    links: [{ label: 'All case studies', to: '/case-studies' }, ...CASES.map((c) => ({ label: c.title, to: `/case-studies/${c.slug}` }))],
  },
  {
    id: 'blog',
    title: 'Blog',
    xmlOnly: true,
    links: [{ label: 'All articles', to: '/blog' }, ...ARTICLES.filter(isLive).map((a) => ({ label: a.title, to: `/blog/${a.slug}` }))],
  },
  {
    id: 'legal',
    title: 'Legal and help',
    links: [
      { label: 'Privacy policy', to: '/privacy-policy' },
      { label: 'Terms and conditions', to: '/terms' },
      { label: 'Accessibility statement', to: '/accessibility' },
      { label: 'Sitemap', to: '/sitemap' },
    ],
  },
];

/** groups shown on the /sitemap/ page (blog and case studies stay out: they have their own hubs) */
export const PAGE_GROUPS = SITE_GROUPS.filter((g) => !g.xmlOnly);

/** flat list of every path, for sitemap.xml */
export const SITE_PATHS: string[] = [...new Set(SITE_GROUPS.flatMap((g) => [...g.links, ...(g.sub ?? []).flatMap((s) => s.links)]).map((l) => toUrl(l.to)))];
