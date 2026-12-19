'use client';
/**
 * Long case study template, “The claim file” (Dec 20 2026, from the case-studies research: direction A, with the
 * MedCare MSO / athenahealth structure of summary → challenge with impact → what we fixed → results → ongoing).
 * Used by every case: data/case-detail.ts resolveCase() merges the base case with its optional detail entry, and any
 * section without data is left out. Charts are chosen by kind (monthly / compare / rate / mix); see docs/CASE-STUDY-TEMPLATE.md.
 *
 * Order: Hero (result headline, practice facts, stats, photo + result chip) → In short (problem / what we did / result)
 * → the file: sticky facts rail (practice card, services, CTA, share) beside the chapters:
 *   The practice → The challenge (where the money was stuck + problem cards: impact → what we fixed → result)
 *   → One claim, start to finish (before / with us toggle) → How we worked (workstreams + first 90 days)
 *   → The results (one chart per number, recovery by payer, every line in <details>, how we measured)
 *   → What continues (checklist) → In their words (quote + team) → Key takeaways
 * → More case studies → Assessment → FAQ → CTA.
 * Blog blocks reused: steps, checklist, takeaways (BlockPart) and ShareBar. No 01/02 numbering, no mono labels.
 * All figures are illustrative placeholders. BEM block: csf (csx kept on <main> for older scoped rules).
 */
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight, Check, ChevronLeft, Quote, Users, MapPin, Stethoscope, MonitorSmartphone, Briefcase, CircleAlert, Info, Calendar, Landmark,
  Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall, type LucideIcon,
} from 'lucide-react';
import { Button, SplitWords } from '../components/ui';
import { CTA, FAQ } from '../sections/Closing';
import { Assessment } from '../sections/Assessment';
import { Link } from '../router';
import { CASES, type Case } from '../data/insights';
import { resolveCase, type CaseDetail, type CaseView, type ChartCard } from '../data/case-detail';
import { SERVICES } from '../data/services';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { setJsonLd } from '../data/seo';
import { BlockPart, ShareBar } from '../components/BlogParts';
import { CaseCard } from './CaseStudies';

const ICONS: Record<string, LucideIcon> = { Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall };
const Ico = ({ name, size = 19 }: { name: string; size?: number }) => { const I = ICONS[name] ?? Check; return <I size={size} strokeWidth={1.8} aria-hidden />; };

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H1 = '[font-weight:500] [font-size:6.12rem] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:4.2rem] [@media(max-width:_640px)]:[font-size:3.6rem]';
const H2 = '[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const H2S = '[font-weight:500] [font-size:4rem] [line-height:1.1] [letter-spacing:-0.1rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.2rem] [@media(max-width:_640px)]:[font-size:2.8rem]';
const KICK = '[display:block] [margin-bottom:1.2rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const SMALL = '[font-size:max(1.5rem,14px)] [line-height:1.55] [color:#4a4f63]';
const CARD = '[border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [background:#fff]';
const CH = '[scroll-margin-top:16rem] [@media(max-width:_1099px)]:[scroll-margin-top:13rem]';

const fmtK = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(2).replace(/\.?0+$/, '')}M` : `$${n}K`);
const fmtU = (n: number, unit?: '$K' | '%' | 'n') => (unit === '$K' ? fmtK(n) : unit === '%' ? `${n}%` : n.toLocaleString('en-US'));
/** fact label → icon (any label works; unknown labels get a dot) */
const FACT_ICONS: [RegExp, LucideIcon][] = [[/provider|clinician|volume|claims/i, Users], [/location|site|state/i, MapPin], [/special/i, Stethoscope], [/ehr|system|pm\b/i, MonitorSmartphone], [/engage|scope|service/i, Briefcase], [/period|date/i, Calendar], [/payer/i, Landmark]];
const factIcon = (k: string) => FACT_ICONS.find(([re]) => re.test(k))?.[1] ?? Check;
const MONTHS: Record<string, string> = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', May: 'May', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Oct: 'October', Nov: 'November', Dec: 'December' };
/** 'Jan–Dec 2026' → ['January', 'December']; anything else → ['Before', 'After'] */
const periodEnds = (p: string): [string, string] => { const m = p.match(/^([A-Z][a-z]{2})\w*\s*[–-]\s*([A-Z][a-z]{2})/); return m && MONTHS[m[1]] && MONTHS[m[2]] ? [MONTHS[m[1]], MONTHS[m[2]]] : ['Before', 'After']; };
const initials = (n: string) => n.replace(/^(Dr|Mr|Ms|Mrs)\.?\s+/, '').split(/\s+/).map((w) => w[0]).slice(0, 2).join('');


export function CaseStudyDetail({ c, d: raw }: { c: Case; d?: CaseDetail }) {
  const d = resolveCase(c, raw);
  const others = CASES.filter((x) => x.slug !== c.slug).slice(0, 3);
  const ends = periodEnds(d.period);
  useEffect(() => {
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', headline: `${d.practice}: ${d.hero.lines.join(' ')}`, description: d.summary || d.brief.join(' '), about: c.specialty, author: { '@type': 'Organization', name: 'AffinityCore Billers' }, url: `${base}/case-studies/${c.slug}/` },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: 'Case studies', item: base + '/case-studies/' }, { '@type': 'ListItem', position: 3, name: c.specialty, item: `${base}/case-studies/${c.slug}/` }] },
        { '@type': 'FAQPage', mainEntity: d.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [c, d]);

  return (
    <main className="page csx csf [overflow-x:clip]">
      <Hero c={c} d={d} />
      <Brief d={d} />
      <div className={`csf__file ${SEC} [padding-top:10rem]! [display:grid] [grid-template-columns:34rem_minmax(0,_1fr)] [gap:8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:6rem] [@media(max-width:_1099px)]:[padding-top:6rem]! [@media(min-width:_1100px)_and_(max-width:_1599px)]:[grid-template-columns:30rem_minmax(0,_1fr)] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[gap:5.6rem]`}>
        <Rail c={c} d={d} />
        <div className="csf__story [display:flex] [flex-direction:column] [gap:12rem] [min-width:0] [@media(max-width:_1099px)]:[gap:8rem]">
          {d.about && (
            <section id="csf-practice" className={CH} aria-labelledby="csf-practice-t">
              <span className={KICK}>The practice</span>
              <h2 id="csf-practice-t" className={H2S}>{d.aboutTitle ?? d.practice}</h2>
              <p className={`${LEAD} [margin-top:1.6rem] [max-width:72rem]`}>{d.about}</p>
            </section>
          )}
          <Challenge d={d} />
          {d.claim && <OneClaim d={d} />}
          <Work d={d} />
          <Results d={d} ends={ends} />
          {d.ongoing && d.ongoing.length > 0 && (
            <section id="csf-ongoing" className={CH} aria-labelledby="csf-ongoing-t">
              <span className={KICK}>What continues</span>
              <h2 id="csf-ongoing-t" className={H2S}>The work that keeps running.</h2>
              <p className={`${LEAD} [margin-top:1.6rem] [margin-bottom:3.2rem] [max-width:70rem]`}>{d.ongoingLead ?? 'This is what runs every week now.'}</p>
              <ul className="[list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
                {d.ongoing.map((t) => (
                  <li key={t} className="[display:flex] [align-items:flex-start] [gap:1.4rem] [padding:2.2rem_2.4rem] [border-radius:2rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)]">
                    <span className="[flex:none] [display:grid] [place-items:center] [width:3.2rem] [height:3.2rem] [border-radius:50%] [background:var(--grad)] [color:#fff]" aria-hidden><Check size={15} strokeWidth={3} /></span>
                    <span className="[padding-top:0.3rem] [font-size:max(1.7rem,15px)] [line-height:1.5] [color:var(--ink-2)]">{t}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {(d.quote || d.team) && <Voice d={d} />}
          {d.takeaways && d.takeaways.length > 0 && <BlockPart b={{ t: 'takeaways', items: d.takeaways }} />}
        </div>
      </div>
      {others.length > 0 && (
        <section className={`cs ${SEC}`} aria-labelledby="csf-more-t">
          <div className="[display:flex] [justify-content:space-between] [align-items:flex-end] [gap:2rem] [flex-wrap:wrap]">
            <div id="csf-more-t"><SplitWords className={H2} lines={['More results', 'from practices like yours.']} /></div>
            <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [min-height:44px] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--purple)]">All case studies <ArrowRight size={18} aria-hidden /></Link>
          </div>
          <div className="cs__grid [display:grid] [margin-top:4rem] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
            {others.map((x, i) => <CaseCard key={x.slug} c={x} k={i} />)}
          </div>
        </section>
      )}
      <Assessment source={`case:${c.slug}`} />
      <FAQ items={d.faqs} lines={['Questions about', 'this case.']} />
      <CTA eyebrow="/ Your practice next" lines={['Want numbers like these?', 'Start with a free baseline.']} />
    </main>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ c, d }: { c: Case; d: CaseView }) {
  const off = useMotionOff();
  const h = d.hero;
  const facts = d.facts.filter(([k]) => !/ehr|system|engage|scope/i.test(k)).slice(0, 3);
  return (
    <section className="csf__hero [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6.4rem] [align-items:center] [padding:16.4rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem] [@media(max-width:_1099px)]:[gap:4rem]">
      <div className="[display:flex] [flex-direction:column] [gap:2.4rem] [min-width:0]">
        <nav aria-label="Breadcrumb" className="[display:flex] [flex-wrap:wrap] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:#636673]">
          <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.4rem] [min-height:44px] [color:var(--purple)] [font-weight:500]"><ChevronLeft size={16} aria-hidden /> Case studies</Link>
          <span aria-hidden>/</span><span>{c.specialty}</span><span aria-hidden>·</span><span>{d.period}</span>
        </nav>
        <SplitWords as="h1" className={H1} lines={h.lines} bold={h.bold} animateNow />
        <motion.p className={`${LEAD} [max-width:60rem]`} initial={off ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>{h.sub}</motion.p>
        {facts.length > 0 && (
          <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
            {facts.map(([k, v]) => { const I = factIcon(k); return <li key={k} className={`[display:flex] [align-items:center] [gap:0.8rem] ${SMALL}`}><I size={17} className="[color:var(--purple)] [flex:none]" aria-hidden /><span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">{k}: </span>{v}</li>; })}
          </ul>
        )}
        <ul className="[list-style:none] [margin:0.8rem_0_0] [padding:2.4rem_0_0] [border-top:1px_solid_var(--lav-border)] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
          {h.stats.slice(0, 3).map(([v, l], i) => (
            <motion.li key={l} className="[display:flex] [flex-direction:column] [gap:0.4rem] [min-width:0]" initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.5 + i * 0.08 }}>
              <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.05] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:3rem]">{v}</b>
              <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{l}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <motion.figure className="[position:relative] [margin:0] [aspect-ratio:1_/_1] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_1099px)]:[aspect-ratio:4_/_3]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
        <img src={h.img} alt={h.alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover]" style={{ objectPosition: h.pos }} />
        {h.chip && (
          <motion.div className="[position:absolute] [left:2.4rem] [bottom:2.4rem] [padding:2rem_2.4rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.95)] [box-shadow:0_2rem_5rem_rgba(25,_37,_51,_0.18)] [min-width:26rem] [max-width:calc(100%_-_4.8rem)] [@media(max-width:_480px)]:[left:1.6rem] [@media(max-width:_480px)]:[bottom:1.6rem] [@media(max-width:_480px)]:[min-width:0]"
            initial={off ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.8 }}>
            <span className="[font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--purple)]">{h.chip[0]}</span>
            <b className="[display:block] [margin-top:0.4rem] [font-weight:500] [font-size:4.4rem] [line-height:1] [letter-spacing:-0.12rem] [color:var(--ink-2)] [white-space:nowrap]">{h.chip[1]}</b>
            <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.4rem,13px)] [color:#3d4152]">{h.chip[2]}</span>
            <span className="[display:block] [margin-top:1.4rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb] [overflow:hidden]"><motion.i className="[display:block] [height:100%] [background:var(--grad-x)]" initial={off ? false : { width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1.4, ease: ease.out, delay: 1.1 }} /></span>
          </motion.div>
        )}
      </motion.figure>
    </section>
  );
}

/* ---------------- In short ---------------- */
function Brief({ d }: { d: CaseView }) {
  return (
    <section id="csf-summary" className={`csf__brief ${SEC} [padding-top:6rem]! ${CH}`} aria-labelledby="csf-summary-t">
      <h2 id="csf-summary-t" className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">Summary</h2>
      <ol className="[list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        {(['The problem', 'What we did', 'The result'] as const).map((t, i) => (
          <li key={t} className="[padding:3.2rem] [border-left:1px_solid_var(--lav-border)] first:[border-left:0] [@media(max-width:_1099px)]:[border-left:0] [@media(max-width:_1099px)]:[border-top:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:first:[border-top:0] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
            <h3 className={`[font-weight:600] [font-size:max(1.7rem,15px)] ${i === 2 ? '[color:var(--purple)]' : '[color:var(--ink-2)]'}`}>{t}</h3>
            <p className="[margin-top:0.8rem] [font-size:max(2rem,17px)] [line-height:1.45] [color:var(--ink-2)] [text-wrap:pretty]">{d.brief[i]}</p>
          </li>
        ))}
      </ol>
      {d.summary && <p className={`${LEAD} [margin-top:3.2rem] [max-width:110rem]`}>{d.summary}</p>}
    </section>
  );
}

/* ---------------- Facts rail ---------------- */
function Rail({ c, d }: { c: Case; d: CaseView }) {
  const used = c.services.map((s) => SERVICES.find((x) => x.slug === s)).filter(Boolean) as typeof SERVICES;
  const rows = d.facts.filter(([k]) => !/special/i.test(k));
  return (
    <aside className="csf__rail [position:sticky] [top:15rem] [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1099px)]:[position:static]" aria-label="Practice facts">
      <div className={`${CARD} [padding:2.8rem] [@media(max-width:_640px)]:[padding:2.4rem_2rem]`}>
        <b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{d.practice}</b>
        <span className={`[display:block] [margin-top:0.2rem] ${SMALL} [color:#636673]`}>{d.type} · {d.period}</span>
        {rows.length > 0 && (
          <dl className="[margin:2rem_0_0] [display:flex] [flex-direction:column] [gap:1.4rem] [@media(min-width:_641px)_and_(max-width:_1099px)]:[display:grid] [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
            {rows.map(([k, v]) => { const I = factIcon(k); return (
              <div key={k} className="[display:grid] [grid-template-columns:2rem_minmax(0,_1fr)] [gap:1rem]">
                <I size={17} className="[margin-top:0.3rem] [color:var(--purple)]" aria-hidden />
                <div><dt className="[font-size:max(1.4rem,13px)] [color:#636673]">{k}</dt><dd className="[margin:0.2rem_0_0] [font-size:max(1.6rem,15px)] [line-height:1.4] [color:var(--ink-2)]">{v}</dd></div>
              </div>
            ); })}
          </dl>
        )}
        {used.length > 0 && (
          <div className="[margin-top:2.4rem] [padding-top:2rem] [border-top:1px_solid_var(--lav-border)]">
            <span className="[font-size:max(1.4rem,13px)] [color:#636673]">Services used</span>
            <ul className="[list-style:none] [margin:1rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem]">
              {used.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="[display:inline-flex] [align-items:center] [min-height:40px] [padding:0_1.4rem] [white-space:nowrap] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)] [transition:border-color_0.3s] [&:hover]:[border-color:var(--purple)]">{s.name}</Link></li>)}
            </ul>
          </div>
        )}
      </div>
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [padding:0_0.4rem]">
        <Button block>Get a free baseline</Button>
        <ShareBar a={{ slug: c.slug, title: c.title }} path={`/case-studies/${c.slug}/`} label="Share this case" />
      </div>
    </aside>
  );
}

/* ---------------- The challenge ---------------- */
function Challenge({ d }: { d: CaseView }) {
  const off = useMotionOff();
  return (
    <section id="csf-challenge" className={CH} aria-labelledby="csf-challenge-t">
      <span className={KICK}>The challenge</span>
      <h2 id="csf-challenge-t" className={H2S}>{d.challenge.title}</h2>
      {d.challenge.lead && <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.challenge.lead}</p>}
      {d.breakdown && <Breakdown b={d.breakdown} />}
      <ul className={`[list-style:none] ${d.breakdown ? '[margin:1.2rem_0_0]' : '[margin:4rem_0_0]'} [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]`}>
        {d.chapters.map((x, i) => (
          <motion.li key={x.problem} className="[display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]"
            initial={off ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.05 }}>
            <div className="[padding:2.8rem] [background:#fff] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [font-weight:600] [color:#636673]"><CircleAlert size={14} strokeWidth={2.4} aria-hidden /> Before</span>
              <b className="[display:block] [margin-top:0.8rem] [font-weight:500] [font-size:max(2rem,17px)] [line-height:1.35] [color:var(--ink-2)]">{x.problem}</b>
              {x.impact.length > 0 && (
                <>
                  <span className="[display:block] [margin-top:1.6rem] [font-size:max(1.4rem,13px)] [color:#636673]">Impact</span>
                  <ul className="[list-style:none] [margin:0.6rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:0.6rem]">
                    {x.impact.map((t) => <li key={t} className={`[display:flex] [gap:1rem] ${SMALL}`}><span aria-hidden className="[flex:none] [margin-top:0.85rem] [width:0.6rem] [height:0.6rem] [border-radius:50%] [background:#b5a3ff]" />{t}</li>)}
                  </ul>
                </>
              )}
            </div>
            <div className="[padding:2.8rem] [background:var(--panel)] [border-left:1px_solid_var(--lav-border)] [display:flex] [flex-direction:column] [@media(max-width:_767px)]:[border-left:0] [@media(max-width:_767px)]:[border-top:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [font-weight:600] [color:var(--purple)]"><Check size={14} strokeWidth={3} aria-hidden /> What we fixed</span>
              {x.fix && <b className="[display:block] [margin-top:0.8rem] [font-weight:500] [font-size:max(2rem,17px)] [line-height:1.35] [color:var(--ink-2)]">{x.fix}</b>}
              <ul className="[list-style:none] [margin:1.2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:0.6rem]">
                {x.fixed.map((t) => <li key={t} className={`[display:flex] [gap:1rem] ${SMALL}`}><Check size={15} strokeWidth={2.6} className="[flex:none] [margin-top:0.3rem] [color:var(--purple)]" aria-hidden />{t}</li>)}
              </ul>
              {x.result && <span className="[margin-top:auto] [padding-top:1.6rem] [align-self:flex-start]"><span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--ink-2)]">Result: {x.result}</span></span>}
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}

/** one bar split by cause; labels in the bar only when the slice is wide enough */
function Breakdown({ b }: { b: NonNullable<CaseView['breakdown']> }) {
  const off = useMotionOff();
  const total = b.parts.reduce((s, [, n]) => s + n, 0);
  const shades = ['#6a41f9', '#8a6bff', '#a993ff', '#c6b8ff', '#ddd4ff', '#ece6ff'];
  const pct = (n: number) => Math.round((n / total) * 100);
  return (
    <div className="csf__breakdown [margin-top:4rem] [padding:2.8rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]">
      <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{b.title}</b>
      <div className="[margin-top:2rem] [display:flex] [height:4.8rem] [border-radius:1.2rem] [overflow:hidden] [gap:0.3rem]" role="img" aria-label={b.parts.map(([l, n]) => `${l} ${fmtU(n, b.unit)}`).join(', ')}>
        {b.parts.map(([l, n], i) => (
          <motion.span key={l} className="[display:grid] [place-items:center] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap] [overflow:hidden] [font-variant-numeric:tabular-nums] [min-width:0]" style={{ background: shades[i % shades.length], color: i % shades.length > 2 ? '#2b1f66' : '#fff' }}
            initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: n }} viewport={vp} transition={{ duration: 1.1, ease: ease.out, delay: i * 0.06 }}>{pct(n) >= 12 ? fmtU(n, b.unit) : ''}</motion.span>
        ))}
      </div>
      <ul className="[list-style:none] [margin:1.6rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
        {b.parts.map(([l, n], i) => <li key={l} className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]"><i className="[flex:none] [width:1.2rem] [height:1.2rem] [border-radius:0.3rem]" style={{ background: shades[i % shades.length] }} aria-hidden />{l} <span className="[color:#636673] [font-variant-numeric:tabular-nums]">{b.unit === '%' ? `${n}%` : `${fmtU(n, b.unit)} · ${pct(n)}%`}</span></li>)}
      </ul>
    </div>
  );
}

/* ---------------- One claim, start to finish ---------------- */
function OneClaim({ d }: { d: CaseView }) {
  const off = useMotionOff();
  const cl = d.claim!;
  const [after, setAfter] = useState(false);
  const ev = after ? cl.after : cl.before;
  const last = Math.max(cl.before[cl.before.length - 1]?.[0] ?? 0, cl.after[cl.after.length - 1]?.[0] ?? 0);
  const maxDay = Math.max(60, Math.ceil(last / 30) * 30);
  return (
    <section id="csf-claim" className={CH} aria-labelledby="csf-claim-t">
      <span className={KICK}>One claim, start to finish</span>
      <h2 id="csf-claim-t" className={H2S}>The same claim, before and after.</h2>
      <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{cl.lead ?? 'A typical claim, followed day by day. Switch to see what happens to the same kind of claim now.'}</p>
      <div className={`${CARD} [margin-top:4rem] [padding:3.2rem] [@media(max-width:_640px)]:[padding:2.4rem_1.8rem]`}>
        <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:center] [gap:1.6rem]">
          <span className="[display:inline-flex] [align-items:center] [gap:1rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]"><span className="[flex:none] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><FileSearch size={18} aria-hidden /></span>{cl.title}</span>
          <div role="group" aria-label="Which version" className="[display:flex] [gap:0.4rem] [padding:0.4rem] [border-radius:999px] [border:1px_solid_var(--lav-border)] [background:var(--panel)]">
            {[['Before', false], ['With AffinityCore Billers', true]].map(([l, v]) => (
              <button key={String(l)} type="button" aria-pressed={after === v} onClick={() => setAfter(v as boolean)}
                className={`[min-height:44px] [padding:0_1.6rem] [border:0] [border-radius:999px] [cursor:pointer] [font:inherit] [font-size:max(1.4rem,13px)] [white-space:nowrap] [transition:background_0.3s,color_0.3s] ${after === v ? '[background:var(--purple)] [color:#fff]' : '[background:transparent] [color:#4a4f63]'}`}>{l as string}</button>
            ))}
          </div>
        </div>
        <div className="[position:relative] [margin-top:4.8rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb]" aria-hidden>
          <motion.span className="[position:absolute] [left:0] [top:0] [bottom:0] [border-radius:999px]" style={{ background: after ? 'var(--grad-x)' : '#b5a3ff' }}
            animate={{ width: `${(ev[ev.length - 1][0] / maxDay) * 100}%` }} transition={{ duration: off ? 0 : 0.8, ease: ease.out }} />
          {ev.map(([day], i) => <motion.span key={`${after}-${i}`} className="[position:absolute] [top:50%] [width:1.6rem] [height:1.6rem] [margin:-0.8rem_0_0_-0.8rem] [border-radius:50%] [background:#fff] [border:0.3rem_solid_var(--purple)]" style={{ left: `${(day / maxDay) * 100}%` }} initial={off ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.4, delay: off ? 0 : 0.2 }} />)}
        </div>
        <div className="[display:flex] [justify-content:space-between] [margin-top:1rem] [font-size:12px] [color:#636673]" aria-hidden><span>Day 0</span><span>Day {maxDay / 2}</span><span>Day {maxDay}</span></div>
        <ol className="[list-style:none] [margin:3.2rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(auto-fit,_minmax(16rem,_1fr))] [gap:1.2rem]" aria-live="polite">
          {ev.map(([day, t], i) => (
            <motion.li key={`${after}-${i}`} className={`[padding:1.8rem] [border-radius:1.6rem] ${i === ev.length - 1 ? (after ? '[background:var(--grad)] [color:#fff]' : '[background:#f4f1fe] [color:var(--ink-2)] [border:1px_dashed_#b5a3ff]') : '[background:var(--panel)] [color:var(--ink-2)]'}`}
              initial={off ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: off ? 0 : i * 0.06 }}>
              <span className={`[display:block] [font-size:max(1.4rem,13px)] [font-weight:600] ${i === ev.length - 1 && after ? '[color:rgba(255,_255,_255,_0.9)]' : '[color:var(--purple)]'}`}>Day {day}</span>
              <span className="[display:block] [margin-top:0.4rem] [font-size:max(1.6rem,15px)] [line-height:1.4]">{t}</span>
            </motion.li>
          ))}
        </ol>
        <p className="[margin-top:2.4rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]">{after ? cl.afterEnd : cl.beforeEnd}</p>
      </div>
    </section>
  );
}

/* ---------------- How we worked ---------------- */
function Work({ d }: { d: CaseView }) {
  const off = useMotionOff();
  const a = d.approach;
  if (!a.streams.length && !d.timeline.length) return null;
  return (
    <section id="csf-work" className={CH} aria-labelledby="csf-work-t">
      <span className={KICK}>How we worked</span>
      <h2 id="csf-work-t" className={H2S}>{a.title}</h2>
      {a.lead && <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{a.lead}</p>}
      {a.streams.length > 0 && (
        <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {a.streams.map(([icon, t, b, out], i) => (
            <motion.li key={t} className={`${CARD} [padding:2.4rem] [display:flex] [flex-direction:column] [gap:1rem]`}
              initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: (i % 2) * 0.06 }}>
              <div className="[display:flex] [align-items:center] [gap:1.2rem]">
                <span className="[flex:none] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><Ico name={icon} size={18} /></span>
                <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{t}</b>
              </div>
              <p className={SMALL}>{b}</p>
              {out && <span className="[margin-top:auto] [align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:var(--panel)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><Check size={13} strokeWidth={3} className="[color:var(--purple)]" aria-hidden /> {out}</span>}
            </motion.li>
          ))}
        </ul>
      )}
      {d.timeline.length > 0 && (
        <div className={a.streams.length ? '[margin-top:6.4rem]' : '[margin-top:4rem]'}>
          <h3 className="[font-weight:500] [font-size:max(2.6rem,20px)] [color:var(--ink-2)] [margin-bottom:3.2rem]">{d.timelineTitle}</h3>
          <BlockPart b={{ t: 'steps', items: d.timeline }} />
        </div>
      )}
    </section>
  );
}

/* ---------------- Results ---------------- */
function Results({ d, ends }: { d: CaseView; ends: [string, string] }) {
  const r = d.results;
  return (
    <section id="csf-results" className={CH} aria-labelledby="csf-results-t">
      <span className={KICK}>The results</span>
      <h2 id="csf-results-t" className={H2S}>{r.title}</h2>
      {r.lead && <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{r.lead}</p>}
      {r.cards.length > 0 && (
        <div className="[margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
          {r.cards.map((card) => <Chart key={card.title} card={card} ends={ends} />)}
        </div>
      )}
      {d.groups && <Groups g={d.groups} />}
      {r.rows.length > 0 && (
        <details className="csf__table [margin-top:1.2rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [&[open]_summary_svg]:[rotate:90deg]">
          <summary className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [min-height:6.4rem] [padding:0_2.8rem] [cursor:pointer] [list-style:none] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)] [&::-webkit-details-marker]:[display:none] [@media(max-width:_640px)]:[padding:0_2rem]">See every line, {ends[0] === 'Before' ? 'before and after' : `${ends[0]} against ${ends[1]}`} <ArrowRight size={18} className="[flex:none] [color:var(--purple)] [transition:rotate_0.3s]" aria-hidden /></summary>
          <div className="[overflow-x:auto] [border-top:1px_solid_var(--lav-border)]">
            <table className="[width:100%] [min-width:52rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [font-variant-numeric:tabular-nums]">
              <thead className="[background:var(--panel)]"><tr>{['Metric', ends[0], ends[1], 'Change'].map((t) => <th key={t} scope="col" className="[text-align:left] [font-weight:500] [color:#636673] [padding:1.6rem_2.8rem]">{t}</th>)}</tr></thead>
              <tbody>{r.rows.map(([m, b, a, ch]) => (
                <tr key={m} className="[border-top:1px_solid_var(--lav-border)]"><th scope="row" className="[text-align:left] [font-weight:500] [color:var(--ink-2)] [padding:1.6rem_2.8rem]">{m}</th><td className="[padding:1.6rem_2.8rem] [color:#636673]">{b}</td><td className="[padding:1.6rem_2.8rem] [font-weight:600] [color:var(--ink-2)]">{a}</td><td className="[padding:1.6rem_2.8rem] [color:var(--purple)] [font-weight:500]">{ch}</td></tr>
              ))}</tbody>
            </table>
          </div>
        </details>
      )}
      {d.method && (
        <aside className="[margin-top:1.2rem] [display:grid] [grid-template-columns:4rem_minmax(0,_1fr)] [gap:1.6rem] [padding:2.4rem_2.8rem] [border-radius:2rem] [background:var(--panel)] [border-left:4px_solid_var(--purple)] [@media(max-width:_640px)]:[padding:2rem]" aria-label="How we measured">
          <span className="[display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#fff] [color:var(--purple)]"><Info size={18} aria-hidden /></span>
          <div><b className="[display:block] [font-weight:600] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">How we measured</b><p className={`[margin-top:0.6rem] ${SMALL}`}>{d.method}</p></div>
        </aside>
      )}
    </section>
  );
}

/** a result card picks its chart by kind */
function Chart({ card, ends }: { card: ChartCard; ends: [string, string] }) {
  let value = card.value;
  let chart: React.ReactNode = null;
  if (card.kind === 'monthly') {
    const f = (n: number) => fmtU(n, card.fmt ?? '$K');
    value ??= `${f(card.months[0][1])} → ${f(card.months[card.months.length - 1][1])}`;
    chart = <MiniBars months={card.months} fmt={f} />;
  } else if (card.kind === 'compare') {
    const u = card.unit ?? '', p = card.prefix ?? '';
    const short = u.startsWith(' ') ? '' : u;
    value ??= `${p}${card.before}${short} → ${p}${card.after}${short}`;
    chart = <TwoBars a={card.before} b={card.after} max={card.max ?? Math.max(card.before, card.after) * 1.1} unit={u} prefix={p} ends={ends} />;
  } else if (card.kind === 'rate') {
    value ??= `${card.before}% → ${card.after}%`;
    chart = <DotPair a={card.before} b={card.after} ends={ends} />;
  } else {
    chart = <MixBars buckets={card.buckets} before={card.before} after={card.after} ends={ends} />;
  }
  return <ResultCard title={card.title} value={value ?? ''} note={card.note}>{chart}</ResultCard>;
}

function Groups({ g }: { g: NonNullable<CaseView['groups']> }) {
  const off = useMotionOff();
  const side = g.rows.some(([, , t]) => t);
  /* a right-hand “a → b” in the same unit is drawn as a faint “before” bar behind the value */
  const prev = (t?: string) => { const m = t?.match(/^\s*\$?([\d.]+)\s*%?\s*→/); return m ? Number(m[1]) : undefined; };
  const pct = g.unit === '%';
  const lows = g.rows.map(([, n, t]) => Math.min(n, (pct && prev(t)) || n));
  /* rates near 100% start the scale lower so the change is visible; the floor is stated under the chart */
  const floor = pct ? Math.max(0, Math.floor((Math.min(...lows) - 10) / 10) * 10) : 0;
  const max = pct ? 100 : Math.max(...g.rows.map(([, n]) => n));
  const w = (n: number) => `${Math.max(14, ((n - floor) / (max - floor)) * 100)}%`;
  return (
    <div className={`csf__groups ${CARD} [margin-top:1.2rem] [padding:3.2rem] [@media(max-width:_640px)]:[padding:2.4rem_1.8rem]`}>
      <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:baseline] [gap:1rem]">
        <b className="[font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)]">{g.title}</b>
        {g.note && <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{g.note}</span>}
      </div>
      <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.4rem]">
        {g.rows.map(([name, n, t], i) => {
          const before = pct ? prev(t) : undefined;
          return (
            <li key={name} className={`[display:grid] ${side ? '[grid-template-columns:minmax(0,_0.42fr)_minmax(0,_1fr)_auto]' : '[grid-template-columns:minmax(0,_0.42fr)_minmax(0,_1fr)]'} [align-items:center] [gap:1.6rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)_auto] [@media(max-width:_640px)]:[gap:0.6rem_1.2rem]`}>
              <span className="[font-size:max(1.5rem,14px)] [line-height:1.35] [color:var(--ink-2)]">{name}</span>
              <span className="[position:relative] [height:3.2rem] [border-radius:0.8rem] [background:#f4f1fe] [overflow:hidden] [@media(max-width:_640px)]:[grid-column:1_/_-1] [@media(max-width:_640px)]:[order:3]">
                <motion.span className="[position:relative] [display:flex] [align-items:center] [height:100%] [padding-left:1rem] [border-radius:0.8rem] [background:var(--grad-x)] [color:#fff] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap] [font-variant-numeric:tabular-nums]"
                  initial={off ? false : { width: 0 }} whileInView={{ width: w(n) }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: 0.15 + i * 0.05 }}>{fmtU(n, g.unit)}</motion.span>
                {before !== undefined && <motion.span aria-hidden className="[position:absolute] [top:0.4rem] [bottom:0.4rem] [width:0.3rem] [margin-left:-0.15rem] [border-radius:999px] [background:#fff] [box-shadow:0_0_0_1px_var(--purple)]" style={{ left: w(before) }} initial={off ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={vp} transition={{ duration: 0.4, delay: 1 + i * 0.05 }} />}
              </span>
              {t ? <span className="[justify-self:end] [font-size:max(1.4rem,13px)] [color:#4a4f63] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{t.includes('→') ? <>{t.split('→')[0]}→ <b className="[font-weight:600] [color:var(--ink-2)]">{t.split('→')[1].trim()}</b></> : t}</span> : side ? <span /> : null}
            </li>
          );
        })}
      </ul>
      {floor > 0 && <p className="[margin-top:1.8rem] [font-size:max(1.4rem,13px)] [color:#636673]">The scale starts at {floor}% so the change shows. The thin mark is where each rate started.</p>}
    </div>
  );
}

function ResultCard({ title, value, note, children }: { title: string; value: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`${CARD} [padding:2.8rem] [display:flex] [flex-direction:column] [gap:0.4rem] [min-width:0] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]`}>
      <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{title}</span>
      {value && <b className="[font-weight:500] [font-size:4rem] [line-height:1.1] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:3.4rem]">{value}</b>}
      <div className="[margin-top:2rem] [min-height:12rem] [display:flex] [flex-direction:column] [justify-content:flex-end]">{children}</div>
      <span className="[margin-top:1.4rem] [font-size:max(1.4rem,13px)] [color:#636673]">{note}</span>
    </div>
  );
}

function MiniBars({ months, fmt }: { months: [string, number][]; fmt: (n: number) => string }) {
  const off = useMotionOff();
  const max = Math.max(...months.map(([, n]) => n));
  const min = Math.min(...months.map(([, n]) => n));
  /* rising series with a high floor (collections, accuracy %) start the axis below the lowest bar so the change shows */
  const floor = min / max > 0.6 ? min * 0.8 : 0;
  const short = months.length > 8;
  return (
    <div className="[display:flex] [align-items:flex-end] [gap:0.5rem] [height:12rem]" role="img" aria-label={months.map(([m, n]) => `${m} ${fmt(n)}`).join(', ')}>
      {months.map(([m, n], i) => (
        <div key={m} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.6rem] [height:100%] [min-width:0]">
          {!short && <span className="[font-size:12px] [font-weight:600] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap]" aria-hidden>{fmt(n)}</span>}
          <motion.span className={`[width:100%] [max-width:6rem] [border-radius:0.5rem_0.5rem_0.2rem_0.2rem] ${n === max ? '[background:var(--purple)]' : '[background:#c9bbff]'}`}
            initial={off ? false : { height: 0 }} whileInView={{ height: `${Math.max(6, ((n - floor) / (max - floor)) * (short ? 80 : 62))}%` }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.03 }} />
          <span className="[font-size:12px] [color:#636673]" aria-hidden>{short ? m[0] : m}</span>
        </div>
      ))}
    </div>
  );
}

function TwoBars({ a, b, max, unit, prefix, ends }: { a: number; b: number; max: number; unit: string; prefix: string; ends: [string, string] }) {
  const off = useMotionOff();
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.4rem]">
      {([[ends[0], a, '#d6ccfb'], [ends[1], b, 'var(--purple)']] as [string, number, string][]).map(([l, v, bg], i) => (
        <div key={i} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[height:3.2rem] [border-radius:0.8rem] [background:#f4f1fe] [overflow:hidden]">
            <motion.span className="[display:flex] [align-items:center] [justify-content:flex-end] [height:100%] [padding-right:1rem] [border-radius:0.8rem] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap] [font-variant-numeric:tabular-nums]" style={{ background: bg, color: i ? '#fff' : '#2b1f66' }}
              initial={off ? false : { width: 0 }} whileInView={{ width: `${Math.max(22, Math.min(100, (v / max) * 100))}%` }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: i * 0.15 }}>{prefix}{v}{unit}</motion.span>
          </div>
        </div>
      ))}
    </div>
  );
}

function DotPair({ a, b, ends }: { a: number; b: number; ends: [string, string] }) {
  const Grid = ({ n, label, on }: { n: number; label: string; on: string }) => (
    <div className="[flex:1] [min-width:0] [max-width:16rem]">
      <div className="[display:grid] [grid-template-columns:repeat(10,_1fr)] [gap:0.3rem]" role="img" aria-label={`${label}: ${n} in 100 claims`}>
        {Array.from({ length: 100 }, (_, i) => <i key={i} className="[aspect-ratio:1] [border-radius:50%]" style={{ background: i < n ? on : '#ebe6fb' }} />)}
      </div>
      <span className="[display:block] [margin-top:0.8rem] [font-size:max(1.4rem,13px)] [color:#636673]">{label}: {n} in 100</span>
    </div>
  );
  return <div className="[display:flex] [gap:2.4rem]"><Grid n={a} label={ends[0]} on="#a993ff" /><Grid n={b} label={ends[1]} on="var(--purple)" /></div>;
}

function MixBars({ buckets, before, after, ends }: { buckets: string[]; before: number[]; after: number[]; ends: [string, string] }) {
  const off = useMotionOff();
  const shades = ['#ece6ff', '#d9cffd', '#b5a3ff', '#8a6bff', '#6a41f9', '#4b25d6'];
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
      {([[ends[0], before], [ends[1], after]] as [string, number[]][]).map(([l, vals], k) => (
        <div key={k} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[display:flex] [height:3.2rem] [gap:0.2rem] [border-radius:0.8rem] [overflow:hidden]" role="img" aria-label={`${l}: ${buckets.map((bk, i) => `${bk} ${vals[i]}%`).join(', ')}`}>
            {vals.map((v, i) => <motion.span key={i} style={{ background: shades[i % shades.length] }} initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: v }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: k * 0.15 + i * 0.04 }} />)}
          </div>
        </div>
      ))}
      <ul className="[list-style:none] [margin:0.4rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.4rem]">
        {buckets.map((bk, i) => <li key={bk} className="[display:flex] [align-items:center] [gap:0.5rem] [font-size:12px] [color:#4a4f63]"><i className="[width:1rem] [height:1rem] [border-radius:0.2rem]" style={{ background: shades[i % shades.length] }} aria-hidden />{bk}</li>)}
      </ul>
    </div>
  );
}

/* ---------------- In their words ---------------- */
function Voice({ d }: { d: CaseView }) {
  const q = d.quote;
  return (
    <section id="csf-voice" className={CH} aria-labelledby="csf-voice-t">
      <span className={KICK}>In their words</span>
      <h2 id="csf-voice-t" className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">In their words</h2>
      {q && (
        <figure className={`[margin:0] [display:grid] ${q.img ? '[grid-template-columns:22rem_minmax(0,_1fr)]' : '[grid-template-columns:minmax(0,_1fr)]'} [gap:3.2rem] [align-items:center] [padding:4rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.8rem_2rem]`}>
          {q.img && <img src={q.img} alt={q.alt ?? ''} loading="lazy" className="[width:22rem] [height:22rem] [border-radius:2rem] [object-fit:cover] [object-position:50%_25%]" />}
          <div>
            <Quote size={28} className="[color:var(--purple)]" aria-hidden />
            <blockquote className="[margin-top:1.2rem] [font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.35] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:pretty]">“{q.text}”</blockquote>
            <figcaption className="[margin-top:2.4rem] [display:flex] [align-items:center] [gap:1.4rem]">
              {!q.img && <span aria-hidden className="[flex:none] [display:grid] [place-items:center] [width:5.2rem] [height:5.2rem] [border-radius:50%] [background:var(--grad)] [color:#fff] [font-weight:600] [font-size:max(1.7rem,15px)]">{initials(q.who)}</span>}
              <span><b className="[font-weight:500] [color:var(--ink-2)]">{q.who}</b><span className={`[display:block] ${SMALL}`}>{q.role}</span></span>
            </figcaption>
          </div>
        </figure>
      )}
      {d.team && (
        <div className={q ? '[margin-top:4rem]' : ''}>
          <h3 className="[font-weight:500] [font-size:max(2.6rem,20px)] [color:var(--ink-2)]">The team on this account</h3>
          <p className={`[margin-top:0.8rem] ${SMALL}`}>{d.team.lead}</p>
          <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)]">
            {d.team.people.map(([img, n, role, line]) => (
              <li key={n} className={`${CARD} [display:grid] [grid-template-columns:6.4rem_minmax(0,_1fr)] [gap:1.6rem] [align-items:start] [padding:2rem]`}>
                <img src={img} alt="" loading="lazy" className="[width:6.4rem] [height:6.4rem] [border-radius:50%] [object-fit:cover] [background:#f1edff]" />
                <span><b className="[display:block] [font-weight:500] [color:var(--ink-2)]">{n}</b><span className="[display:block] [font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--purple)]">{role}</span><span className={`[display:block] [margin-top:0.6rem] ${SMALL}`}>{line}</span></span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default CaseStudyDetail;
