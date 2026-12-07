import type { Metadata } from 'next';
import { DenialHeroPage } from '../../../views/ServicePage';
import { DENIAL_SEO } from '../../../data/denials-v2';
import { serviceV2 } from '../../../data/copy-v2/services';
import { searchFaqs, pageJsonLd } from '../../../data/seo';

/* Duplicate of the denial-management page (Dec 2026), iteration A, with the SEO/AEO pass (DENIAL_SEO).
   Not linked, noindex while in review, canonical to the live page. Promote by moving this layout to /services/denial-management/.
   JSON-LD (Service + BreadcrumbList + FAQPage) is rendered here on the server so crawlers that don't run JavaScript see it. */
export const metadata: Metadata = {
  title: { absolute: DENIAL_SEO.title },
  description: DENIAL_SEO.description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/denial-management/' },
};

export default function Page() {
  const { s, copy } = serviceV2('denial-management');
  const faqs = [...DENIAL_SEO.faqs, ...(copy.faqs ?? searchFaqs({ name: s.name, kind: 'service', faqs: s.faqs }))];
  const ld = pageJsonLd({ name: 'Denial management services', description: DENIAL_SEO.description, path: '/services/denial-management/', crumb: ['Services', '/services/'], faqs });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
      <DenialHeroPage v="aura" />
    </>
  );
}
