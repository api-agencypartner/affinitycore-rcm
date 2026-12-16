import type { Metadata } from 'next';
import { ARTICLES, getArticle, isLive, type Block } from '../../../data/insights';
import { ArticlePage } from '../../../views/Blog';
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return ARTICLES.filter(isLive).map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const a = getArticle((await params).slug)!;
  // Share image: the cover with the hook written on it (public/blog/og/); the card cover itself is background + widget only
  const img = a.widget ? `${process.env.NEXT_PUBLIC_BASE ?? ''}/blog/og/${a.slug}.webp` : undefined;
  return { title: a.title, description: a.dek, ...(img ? { openGraph: { images: [img] }, twitter: { card: 'summary_large_image', images: [img] } } : {}) };
}
export default async function Page({ params }: P) {
  const slug = (await params).slug;
  // Imported posts keep their body in data/blog-bodies/<slug>.json; it is read here at build time, so only this page carries it.
  const body = getArticle(slug)?.ext ? ((await import(`../../../data/blog-bodies/${slug}.json`)).default as Block[]) : undefined;
  return <ArticlePage key={slug} slug={slug} body={body} />;
}
