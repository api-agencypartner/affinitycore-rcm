import type { Metadata } from 'next';
import { SERVICES, getService } from '../../../data/services';
import { COPY_V2_SERVICES, serviceV2 } from '../../../data/copy-v2/services';
import { getServiceV2 } from '../../../data/service-v2';
import { searchFaqs, pageJsonLd } from '../../../data/seo';
import { ServicePage } from '../../../views/ServicePage';
import { withSeoFinal } from '../../../data/seo-final';
import { urlSlug, idFromUrlSlug, OLD_SLUGS, toUrl } from '../../../data/url-slugs';
import { Redirect } from '../../../components/Redirect';
/* params are public slugs (data/url-slugs.ts); old slugs render a noindex redirect to the new URL */
const isOld = (slug: string) => OLD_SLUGS('services').includes(slug);
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return [...SERVICES.map((s) => ({ slug: urlSlug('services', s.slug) })), ...OLD_SLUGS('services').map((slug) => ({ slug }))]; }
async function baseMetadata({ params }: P): Promise<Metadata> {
  const slug = idFromUrlSlug('services', (await params).slug);
  const v = getServiceV2(slug);
  if (v) return { title: { absolute: v.seo.title }, description: v.seo.description, alternates: { canonical: `/services/${slug}/` } };
  if (COPY_V2_SERVICES.includes(slug)) {
    const { s, copy } = serviceV2(slug);
    return { title: copy.title ? { absolute: copy.title } : s.seoTitle, description: s.seoDescription, alternates: { canonical: `/services/${slug}/` } };
  }
  const s = getService(slug);
  return { title: s.seoTitle, description: s.seoDescription, alternates: { canonical: `/services/${s.slug}/` } };
}

/* v2 pages: JSON-LD (Service + BreadcrumbList + FAQPage) is rendered here on the server, so crawlers that don't run
   JavaScript see it. The FAQ list matches the one the page shows. */
export default async function Page({ params }: P) {
  const raw = (await params).slug;
  if (isOld(raw)) return <Redirect to={`/services/${raw}`} label={getService(raw)?.name ?? 'this service'} />;
  const slug = idFromUrlSlug('services', raw);
  const v = getServiceV2(slug);
  let ld: object | null = null;
  if (v) {
    const { s, copy } = COPY_V2_SERVICES.includes(slug) ? serviceV2(slug) : { s: getService(slug), copy: { faqs: undefined } };
    const faqs = [...v.seo.faqs, ...(copy.faqs ?? searchFaqs({ name: s.name, kind: 'service', faqs: s.faqs }))];
    ld = pageJsonLd({ name: v.seo.h1, description: v.seo.description, path: `/services/${slug}/`, crumb: ['Services', '/services/'], faqs });
  }
  return (
    <>
      {ld && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />}
      <ServicePage slug={slug} />
    </>
  );
}

export async function generateMetadata(props: P): Promise<Metadata> {
  const raw = (await props.params).slug;
  if (isOld(raw)) return { title: 'Page moved', robots: { index: false, follow: true }, alternates: { canonical: toUrl(`/services/${raw}/`) } };
  const slug = idFromUrlSlug('services', raw);
  return withSeoFinal(`/services/${slug}/`, await baseMetadata(props));
}
