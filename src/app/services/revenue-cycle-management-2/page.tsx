import type { Metadata } from 'next';
import { ServicePageV2 } from '../../../views/ServicePageV2';
import { pageJsonLd } from '../../../data/seo';
import { RCM_V2 } from '../../../data/service-v2/rcm';

/* Preview of a shorter RCM page (~1,000 words) built from existing folds. Not linked anywhere, noindex,
   canonical to the live page. JSON-LD is rendered in the server HTML here, as the research recommends. */
const description = 'Revenue cycle management services for U.S. practices: eligibility, credentialing, coding, claims, posting, denials and A/R run by one team, with a monthly KPI report.';
export const metadata: Metadata = {
  title: { absolute: 'Revenue Cycle Management Services for Medical Practices | AffinityCore' },
  description,
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/revenue-cycle-management/' },
};
const ld = pageJsonLd({ name: 'Revenue Cycle Management', description, path: '/services/revenue-cycle-management', crumb: ['Services', '/services'], faqs: RCM_V2.faqs });

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ServicePageV2 />
    </>
  );
}
