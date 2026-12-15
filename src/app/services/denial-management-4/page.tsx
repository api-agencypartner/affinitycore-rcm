import type { Metadata } from 'next';
import { DenialWhyPage } from '../../../views/ServicePage';
import { DENIAL_SEO } from '../../../data/denials-v2';

/* Duplicate of the live denial-management page (Dec 2026) to review the "Why AffinityCore Billers" fold:
   variation A (reasons) and B (comparison) after the testimonials. Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: `${DENIAL_SEO.title} (why-us preview)` },
  description: DENIAL_SEO.description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/denial-management/' },
};

export default function Page() { return <DenialWhyPage />; }
