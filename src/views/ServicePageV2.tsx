'use client';
/**
 * Service page v2 (preview, noindex): the live service template plus the text-rich SEO folds from the
 * Dec 2026 service-page research. Only Revenue Cycle Management has v2 content so far (data/service-v2/rcm.ts).
 * Order: Hero → Intro → Scope → How we work → Timeline → Reference (dark) → Specialty notes → Ledger →
 * Benchmarks (tinted) → Proof → Who it's for → Byline + Guide → Assessment → FAQ → CTA.
 */
import { useEffect } from 'react';
import { IntroBlock, serviceIntro } from '../components/IntroBlock';
import { PageGuide, serviceGuide } from '../components/PageGuide';
import { CTA, FAQ } from '../sections/Closing';
import { Proof } from './ServicesHub';
import { Assessment } from '../sections/Assessment';
import { Hero, HowWeWork } from './ServicePage';
import { COPY_V2_SERVICES, serviceV2 } from '../data/copy-v2/services';
import { getService } from '../data/services';
import { TOP_SPECIALTIES } from '../data/specialties';
import { RCM_V2 } from '../data/service-v2/rcm';
import { ScopeTable, CycleTimeline, RefLibrary, SpecNotes, Ledger, Benchmarks, WhoFor, Byline } from '../components/ServiceFoldsV2';

export function ServicePageV2() {
  const slug = 'revenue-cycle-management';
  const v = RCM_V2;
  const base = COPY_V2_SERVICES.includes(slug) ? serviceV2(slug) : { s: getService(slug), copy: {} as ReturnType<typeof serviceV2>['copy'] };
  const s = { ...base.s, heroTitle: v.hero.title, heroAccent: v.hero.accent };
  const c = base.copy;
  const source = `service:${slug}-v2`;
  const shown = new Set(v.specialties.notes.map((n) => n.slug));
  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); document.head.appendChild(m); }
    m.setAttribute('content', 'noindex, follow');
    return () => m?.remove();
  }, []);
  return (
    <main className="page [overflow-x:clip]">
      <Hero s={s} source={source} />
      <IntroBlock d={{ ...serviceIntro(s), ...c.intro }} />
      <ScopeTable d={v.scope} />
      <HowWeWork s={s} />
      <CycleTimeline d={v.timeline} />
      <RefLibrary d={v.library} />
      <SpecNotes d={v.specialties} more={TOP_SPECIALTIES.filter((x) => !shown.has(x)).slice(0, 14)} />
      <Ledger d={v.ledger} />
      <Benchmarks d={v.kpis} />
      <Proof service={slug} />
      <WhoFor d={v.who} />
      <Byline b={v.byline} />
      <PageGuide g={serviceGuide(s, c.guide)} />
      <Assessment formFirst calc={s.calc} source={source} included={c.included} />
      <FAQ items={v.faqs} eyebrow="/ Revenue cycle management FAQs" lines={['Revenue cycle management', 'questions, answered.']} />
      <CTA eyebrow={s.closing.eyebrow} lines={s.closing.lines} />
    </main>
  );
}
