import type { Metadata } from 'next';
import { ContactPage } from '../../views/Contact';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/contact/', { title: 'Contact', description: 'Talk to a billing specialist: call, email or request a call-back.' });
export default function Page() { return <ContactPage />; }
