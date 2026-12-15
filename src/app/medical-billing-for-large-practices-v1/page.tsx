import type { Metadata } from 'next';
import { PracticeSizePageV1 } from '../../views/PracticeSizePageV1';

/* Archived design-heavy version (Dec 15 2026), kept for reference. Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: 'Practice page, previous version (preview) | AffinityCore Billers' },
  robots: { index: false, follow: true },
  alternates: { canonical: '/medical-billing-for-large-practices/' },
};
export default function Page() { return <PracticeSizePageV1 slug="large" />; }
