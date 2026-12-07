import type { Metadata } from 'next';
import { CredentialingStagePage } from '../../../views/ServicePage';

/* Duplicate of the credentialing page for hero tests (Dec 2026): a photo with live widgets in place of the
   claim-form close-up. Not linked, noindex, canonical to the live page. */
export const metadata: Metadata = {
  title: { absolute: 'Credentialing & Enrollment Services (preview) | AffinityCore' },
  robots: { index: false, follow: true },
  alternates: { canonical: '/services/credentialing/' },
};
export default function Page() { return <CredentialingStagePage />; }
