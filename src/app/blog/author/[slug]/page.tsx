import type { Metadata } from 'next';
import { AUTHORS, getAuthor } from '../../../../data/blog-posts';
import { AuthorPage } from '../../../../views/Blog';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return AUTHORS.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const au = getAuthor((await params).slug)!;
  return { title: `${au.name.split(",")[0]}: articles and guides`, description: `${au.role}. ${au.short}`, alternates: { canonical: `/blog/author/${au.slug}/` } };
}
export default async function Page({ params }: P) { const slug = (await params).slug; return <AuthorPage key={slug} slug={slug} />; }
