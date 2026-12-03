'use client';
/**
 * Child service page template v2 (preview, noindex), built for Revenue Cycle Management first.
 * From the Dec 2026 service-page research, using only folds that already exist on the site:
 * Hero (plain claim form, no x-ray layer) → ProblemWork (stat + work order) → HowWeWork (report story) →
 * TeamPicker (new: who it's for, by practice size) → Switching (30 days) → EhrStrip → Specialities (homepage) →
 * Proof (case cards) → Testimonials → StatesFold → [Rail, single services only] → Assessment → FAQ → CTA.
 */
import { useEffect } from 'react';
import { CTA, FAQ } from '../sections/Closing';
import { Proof } from './ServicesHub';
import { Assessment } from '../sections/Assessment';
import { Testimonials } from '../sections/Testimonials';
import { Specialities } from '../sections/Specialities';
import { StatesFold } from '../sections/StatesFold';
import { TeamPicker } from '../components/ServiceFolds';
import { HomeCopyCtx } from '../copyContext';
import { SHOW_STATES } from '../data/states';
import { Hero, HowWeWork, ProblemWork } from './ServicePage';
import { EhrStrip, Switching } from '../components/ChildFolds';
import { COPY_V2_SERVICES, serviceV2 } from '../data/copy-v2/services';
import { getService } from '../data/services';
import { RCM_V2 } from '../data/service-v2/rcm';

export function ServicePageV2() {
  const slug = 'revenue-cycle-management';
  const v = RCM_V2;
  const base = COPY_V2_SERVICES.includes(slug) ? serviceV2(slug) : { s: getService(slug), copy: {} as ReturnType<typeof serviceV2>['copy'] };
  const s = { ...base.s, heroTitle: v.hero.title, heroAccent: v.hero.accent };
  const c = base.copy;
  const source = `service:${slug}-v2`;
  useEffect(() => {
    let m = document.querySelector('meta[name="robots"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'robots'); document.head.appendChild(m); }
    m.setAttribute('content', 'noindex, follow');
    return () => m?.remove();
  }, []);
  return (
    <main className="page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <Hero s={s} source={source} plain />
      <ProblemWork s={s} workTitle={c.workTitle} staticStat={c.staticStat} />
      <HowWeWork s={s} />
      <TeamPicker d={v.pod} />
      <Switching what="your revenue cycle" />
      <EhrStrip what="revenue cycle management" lines={c.platforms?.lines} copy={c.platforms?.copy} />
      <HomeCopyCtx.Provider value={{ specialtiesLines: v.specialtiesLines, statesLines: v.statesLines }}>
        <Specialities />
        <Proof service={slug} />
        <Testimonials />
        {SHOW_STATES && <StatesFold />}
      </HomeCopyCtx.Provider>
      {/* Rail (before / after this service) goes here on single-service pages; RCM covers the whole cycle. */}
      <Assessment formFirst calc={s.calc} source={source} included={c.included} />
      <FAQ items={v.faqs} eyebrow="/ Revenue cycle management FAQs" lines={v.faqLines} />
      <CTA eyebrow={v.closing.eyebrow} lines={v.closing.lines} />
    </main>
  );
}
