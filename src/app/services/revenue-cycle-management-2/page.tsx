import type { Metadata } from 'next';
import { RcmCopyPage } from '../../../views/ServicePage';

/* Duplicate of the revenue cycle management page for layout tests (Dec 2026): no case studies or guide,
   the specialty-page EHR fold and dark states fold. Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: 'Revenue Cycle Management Services (preview) | AffinityCore Billers' },
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/revenue-cycle-management/' },
};
export default function Page() { return <RcmCopyPage />; }
