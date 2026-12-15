import type { Metadata } from 'next';
import { DenialHeroPage } from '../../../views/ServicePage';

/* Duplicate of the denial-management page for hero tests (Dec 2026), iteration B: centred headline, live work panel and photo cards.
   Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: 'Denial Management Services (preview B) | AffinityCore Billers' },
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/denial-management/' },
};
export default function Page() { return <DenialHeroPage v="pomio" />; }
