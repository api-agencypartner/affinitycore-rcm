'use client';
/**
 * Practice-size page (/small-practices/, /private-practices/, /large-practices/).
 * Fold order: Hero → In short + sizes → [rail | Sound familiar? → What changes → Services → Switch → Video CTA → Results → Guide]
 * → In-house vs AffinityCore + pricing → Testimonials → Assessment → FAQ → CTA.
 */
import { useEffect } from 'react';
import { PszHero, PszSizes, PszRail, PszFamiliar, PszChanges, PszServices, PszSwitch, PszVideoCta, PszProof, PszGuide } from '../components/PracticeSize';
import { Compare } from '../components/Compare';
import { Testimonials } from '../sections/Testimonials';
import { Assessment } from '../sections/Assessment';
import { CTA, FAQ } from '../sections/Closing';
import { getSize, type SizeSlug } from '../data/practice-size';
import { setJsonLd } from '../data/seo';
import { finalDesc, finalTitle } from '../data/seo-final';

export function PracticeSizePage({ slug }: { slug: SizeSlug }) {
  const p = getSize(slug);
  useEffect(() => {
    document.title = finalTitle(p.seo.title);
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', finalDesc(p.seo.description));
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Service', name: `Medical billing for ${p.name.toLowerCase()}`, description: p.summary, serviceType: 'Medical billing and revenue cycle management', provider: { '@type': 'Organization', name: 'AffinityCore', url: base }, areaServed: { '@type': 'Country', name: 'United States' }, audience: { '@type': 'BusinessAudience', name: p.name }, url: base + p.path },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: p.name, item: base + p.path }] },
        { '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [p]);

  return (
    <>
      <PszHero p={p} />
      <PszSizes p={p} />
      <div className="psz-body container [padding-inline:var(--gutter)] [padding-top:14rem] [display:grid] [grid-template-columns:24rem_minmax(0,_1fr)] [gap:6.4rem] [align-items:start] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[grid-template-columns:20rem_minmax(0,_1fr)] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[gap:4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding-inline:2rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
        <PszRail />
        <div className="psz-body__main [min-width:0]">
          <PszFamiliar p={p} />
          <PszChanges p={p} />
          <PszServices p={p} />
          <PszSwitch p={p} />
          <PszVideoCta p={p} />
          <PszProof p={p} />
          <PszGuide p={p} />
        </div>
      </div>
      <div id="pricing" className="[scroll-margin-top:6rem]"><Compare d={p.compare} /></div>
      <Testimonials />
      <Assessment monthly={p.monthly} source={`practice-size:${p.slug}`} />
      <FAQ items={p.faqs} lines={p.faqLines} />
      <CTA eyebrow={p.cta.eyebrow} lines={p.cta.lines} />
    </>
  );
}
