import type { Metadata } from 'next';
import { Redirect } from '../../components/Redirect';

/* Preview URL for the specialties hub redesign. It is live on /specialties/ now, so this only forwards there. */
export const metadata: Metadata = {
  title: 'Medical Billing by Specialty',
  alternates: { canonical: '/specialties/' },
  robots: { index: false, follow: true },
};
export default function Page() { return <Redirect to="/specialties/" />; }
