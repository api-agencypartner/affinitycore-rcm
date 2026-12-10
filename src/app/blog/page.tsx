import type { Metadata } from 'next';
import { BlogHub } from '../../views/Blog';
import { withSeoFinal } from '../../data/seo-final';
export const metadata: Metadata = withSeoFinal('/blog/', { title: 'Blog', description: 'Plain-English guides on denials, coding updates, prior authorization and getting paid.' });
export default function Page() { return <BlogHub />; }
