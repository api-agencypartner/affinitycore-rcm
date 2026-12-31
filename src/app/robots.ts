import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://rcm.affinitycore.co').replace(/\/$/, '');
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/thank-you/', '/design-system/'] }], sitemap: `${SITE}/sitemap.xml` };
}
