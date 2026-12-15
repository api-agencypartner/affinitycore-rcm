import type { Metadata } from 'next';
import { Redirect } from '../../../components/Redirect';

/* Pilot URL for the proof folds. The folds are now on every specialty page,
   so this page only forwards to the live cardiology page (noindex, canonical there). */
export const metadata: Metadata = {
  title: 'Cardiology Billing Services | AffinityCore Billers',
  alternates: { canonical: '/specialties/cardiology/' },
  robots: { index: false, follow: true },
};
export default function Page() { return <Redirect to="/specialties/cardiology/" />; }
