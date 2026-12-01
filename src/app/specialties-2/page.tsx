import type { Metadata } from 'next';
import { SpecialtiesHub } from '../../views/SpecialtiesHub';
import { AfterLoader } from '../../views/Home';
import { SPECIALTIES } from '../../data/specialties';

/* Preview of the specialties hub: a wall of specialty photos in the hero and photos on card hover.
   Unlisted, noindex, canonical to /specialties/. Delete once the changes move to the live hub. */
export const metadata: Metadata = {
  title: 'Medical Billing by Specialty',
  description: `Billing and coding for ${SPECIALTIES.length} specialties, each with its own codes, modifiers and payer rules. Find yours and see how we bill it.`,
  alternates: { canonical: '/specialties/' },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};
export default function Page() { return <AfterLoader><SpecialtiesHub v2 /></AfterLoader>; }
