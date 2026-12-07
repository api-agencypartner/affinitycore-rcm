import type { Metadata } from 'next';
import { DenialHeroPage } from '../../../views/ServicePage';

/* Duplicate of the denial-management page for hero tests (Dec 2026), iteration A: photo stack with live call and gauge.
   Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: 'Denial Management Services (preview A) | AffinityCore' },
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/denial-management/' },
};
export default function Page() { return <DenialHeroPage v="aura" />; }
