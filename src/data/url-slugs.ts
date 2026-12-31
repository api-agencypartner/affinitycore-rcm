/**
 * Public URL slugs (Dec 31 2026, from “AffinityCore RCM and Billers – All Page URLs.xlsx”, column “Dedicated Slugs”).
 * Data keeps its internal ids (specialty / service slugs used for photos, templates, copy and keys); only the public
 * path changes. Every internal link goes through `toUrl()` (Link, u(), go() in router.tsx, sitemap, canonicals, JSON-LD),
 * so code can keep writing `/specialties/cardiology` and the page renders `/specialties/cardiology-billing-services/`.
 * Old paths stay as noindex redirect pages so shared links keep working.
 */
export const URL_MAP: Record<string, string> = {
  '/private-practice-billing-services': '/medical-billing-for-private-practices',
  '/specialties/internal-medicine': '/specialties/internal-medicine-billing-services',
  '/specialties/pediatrics': '/specialties/pediatrics-billing-services',
  '/specialties/urgent-care': '/specialties/urgent-care-billing',
  '/specialties/family-practice-medical-billing': '/specialties/family-practice-billing-services',
  '/specialties/cardiology': '/specialties/cardiology-billing-services',
  '/specialties/gastroenterology': '/specialties/gastroenterology-billing-services',
  '/specialties/nephrology': '/specialties/nephrology-billing-services',
  '/specialties/neurology': '/specialties/neurology-billing-services',
  '/specialties/oncology': '/specialties/oncology-billing-services',
  '/specialties/allergy-and-immunology': '/specialties/allergy-immunology-billing-services',
  '/specialties/obstetrics-and-gynecology': '/specialties/obgyn-medical-billing-services',
  '/specialties/pulmonology-billing': '/specialties/pulmonology-billing-services',
  '/specialties/endocrinology-billing': '/specialties/endocrinology-billing-services',
  '/specialties/rheumatology-billing': '/specialties/rheumatology-billing-services',
  '/specialties/infectious-disease-billing': '/specialties/infectious-disease-billing-services',
  '/specialties/hematology-billing': '/specialties/hematology-billing-services',
  '/specialties/ambulatory-surgery-centers': '/specialties/asc-billing-services',
  '/specialties/orthopedics': '/specialties/orthopedic-billing-services',
  '/specialties/dermatology': '/specialties/dermatology-billing-services',
  '/specialties/ophthalmology': '/specialties/ophthalmology-billing-services',
  '/specialties/pain-management': '/specialties/pain-management-billing-services',
  '/specialties/podiatry': '/specialties/podiatry-billing-services',
  '/specialties/urology': '/specialties/urology-billing-services',
  '/specialties/wound-care': '/specialties/wound-care-billing-services',
  '/specialties/anesthesia': '/specialties/anesthesia-billing-services',
  '/specialties/general-surgery-billing': '/specialties/general-surgery-billing-services',
  '/specialties/thoracic-surgery-billing': '/specialties/thoracic-surgery-billing-services',
  '/specialties/plastic-surgery-billing': '/specialties/plastic-surgery-billing-services',
  '/specialties/chiropractic-billing': '/specialties/chiropractic-billing-services',
  '/specialties/mental-health': '/specialties/behavioral-health-revenue-cycle-management',
  '/specialties/psychiatry': '/specialties/psychiatric-billing-services',
  '/specialties/psychology-billing': '/specialties/psychology-billing-services',
  '/specialties/substance-abuse-billing-services': '/specialties/substance-abuse-billing',
  '/specialties/intensive-outpatient-partial-hospitalization-billing': '/specialties/iop-billing',
  '/specialties/radiology': '/specialties/radiology-billing-services',
  '/specialties/pathology': '/specialties/pathology-lab-billing',
  '/specialties/laboratory-billing': '/specialties/laboratory-billing-services',
  '/specialties/molecular-lab-billing': '/specialties/molecular-lab-billing-services',
  '/specialties/dme-billing': '/specialties/dme-billing-services',
  '/specialties/prostheses-billing': '/specialties/prosthetics-billing-services',
  '/specialties/rehab-billing': '/specialties/rehab-medical-billing-services',
  '/services/credentialing': '/services/credentialing-services',
  '/services/payment-posting': '/services/payment-posting-services',
  '/services/ar-recovery': '/services/ar-recovery-services',
};

const REVERSE: Record<string, string> = Object.fromEntries(Object.entries(URL_MAP).map(([a, b]) => [b, a]));

const split = (to: string): [string, string, boolean] => {
  const i = to.search(/[?#]/);
  const path = i < 0 ? to : to.slice(0, i);
  const rest = i < 0 ? '' : to.slice(i);
  const slash = path.length > 1 && path.endsWith('/');
  return [slash ? path.slice(0, -1) : path, rest, slash];
};

/** internal path → public path (keeps a trailing slash, query and hash) */
export function toUrl(to: string): string {
  if (!to.startsWith('/')) return to;
  const [p, rest, slash] = split(to);
  const n = URL_MAP[p];
  return n ? `${n}${slash ? '/' : ''}${rest}` : to;
}

/** public path → internal path */
export function fromUrl(to: string): string {
  const [p, rest, slash] = split(to);
  const o = REVERSE[p];
  return o ? `${o}${slash ? '/' : ''}${rest}` : to;
}

/** public slug for one section ('specialties' | 'services') from an internal id, and back */
export const urlSlug = (section: string, id: string) => toUrl(`/${section}/${id}`).split('/')[2];
export const idFromUrlSlug = (section: string, slug: string) => fromUrl(`/${section}/${slug}`).split('/')[2];
/** old public paths that now redirect, per section */
export const OLD_SLUGS = (section: string) => Object.keys(URL_MAP).filter((k) => k.startsWith(`/${section}/`)).map((k) => k.split('/')[2]);
