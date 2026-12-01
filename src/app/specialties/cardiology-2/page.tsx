import type { Metadata } from 'next';
import { SpecialtyPage } from '../../../views/SpecialtyPage';
import { CARDIOLOGY_B_META } from '../../../data/copy-v2/cardiology-b';

/* Pilot of the proof folds (results band with HIPAA seal + "What changes") on the cardiology page.
   Unlisted, noindex, canonical to the live cardiology page. Delete when the folds roll out to every specialty. */
export const metadata: Metadata = {
  title: { absolute: CARDIOLOGY_B_META.title },
  description: CARDIOLOGY_B_META.description,
  alternates: { canonical: '/specialties/cardiology/' },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() { return <SpecialtyPage slug="cardiology" proof />; }
