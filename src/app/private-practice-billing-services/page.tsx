import type { Metadata } from 'next';
import { Redirect } from '../../components/Redirect';
/* Old URL: the page lives at /medical-billing-for-private-practices/ (data/url-slugs.ts). */
export const metadata: Metadata = { title: 'Page moved', robots: { index: false, follow: true }, alternates: { canonical: '/medical-billing-for-private-practices/' } };
export default function Page() { return <Redirect to="/medical-billing-for-private-practices" label="private practice billing services" />; }
