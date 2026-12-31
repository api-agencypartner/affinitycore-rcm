import type { MetadataRoute } from 'next';
import { SITE_PATHS } from '../data/sitemap';

export const dynamic = 'force-static';
/** sitemap.xml for search engines. Absolute URLs on the production domain, the same one the canonical tags use. */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rcm.affinitycore.co').replace(/\/$/, '');
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return SITE_PATHS.map((p) => ({
    url: `${SITE}${p === '/' ? '/' : `${p}/`}`,
    lastModified: now,
    changeFrequency: p.startsWith('/blog/') || p.startsWith('/case-studies/') ? 'monthly' : 'weekly',
    priority: p === '/' ? 1 : p.split('/').length === 2 ? 0.8 : 0.6,
  }));
}
