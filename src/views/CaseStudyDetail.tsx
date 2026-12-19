'use client';
/**
 * Long case study template, “The claim file” (Dec 20 2026, from the case-studies research: direction A, with the
 * MedCare MSO / athenahealth structure of summary → challenge with impact → what we fixed → results → ongoing).
 * Used by cases with an entry in data/case-detail.ts; others keep the short template.
 *
 * Order: Hero (result headline, practice facts, stats, photo + result chip) → chapter bar (fixed under the top nav from
 * the first scroll, scroll-spy, progress; a dropdown below 1100px) → In short (problem / what we did / result)
 * → the file: sticky facts rail (practice card, services, CTA, share) beside the chapters:
 *   The practice → The challenge (where the money was stuck + problem cards: impact → what we fixed → result)
 *   → One claim, start to finish (before / with us toggle) → How we worked (workstreams + first 90 days)
 *   → The results (one chart per number, recovery by payer, every line in <details>, how we measured)
 *   → What continues (checklist) → In their words (quote + team) → Key takeaways
 * → More case studies → Assessment → FAQ → CTA.
 * Blog blocks reused: steps, checklist, takeaways (BlockPart) and ShareBar. No 01/02 numbering, no mono labels.
 * All figures are illustrative placeholders. BEM block: csf (csx kept on <main> for older scoped rules).
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import {
  ArrowRight, Check, ChevronDown, ChevronLeft, Quote, Users, MapPin, Stethoscope, MonitorSmartphone, Briefcase, CircleAlert, Info,
  Hourglass, FileSearch, ShieldAlert, ShieldCheck, FileCode2, Building2, Banknote, ListFilter, PhoneCall, type LucideIcon,
} from 'lucide-react';
import { Button, SplitWords } from '../components/ui';
import { CTA, FAQ } from '../sections/Closing';
import { Assessment } from '../sections/Assessment';
import { Link } from '../router';
import { CASES, type Case } from '../data/insights';
import type { CaseDetail } from '../data/case-detail';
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

const fact = (d: CaseDetail, k: string) => d.facts.find(([x]) => x === k)?.[1] ?? '';
const fmtK = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(2).replace(/\.?0+$/, '')}M` : `$${n}K`);

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const l = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis;
  if (l) l.scrollTo(el, { offset: -140, duration: 1.1 }); else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
};

export function CaseStudyDetail({ c, d }: { c: Case; d: CaseDetail }) {
  const others = CASES.filter((x) => x.slug !== c.slug).slice(0, 3);
  useEffect(() => {
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Article', headline: `${d.practice}: ${c.title}`, description: d.summary, author: { '@type': 'Organization', name: 'AffinityCore Billers' }, url: `${base}/case-studies/${c.slug}/` },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base + '/' }, { '@type': 'ListItem', position: 2, name: 'Case studies', item: base + '/case-studies/' }, { '@type': 'ListItem', position: 3, name: c.specialty, item: `${base}/case-studies/${c.slug}/` }] },
        { '@type': 'FAQPage', mainEntity: d.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    });
    return () => setJsonLd(null);
  }, [c, d]);

  const toc = useMemo(() => ([
    ['csf-summary', 'Summary'], d.about ? ['csf-practice', 'The practice'] : null, ['csf-challenge', 'The challenge'], d.claim ? ['csf-claim', 'One claim'] : null,
    ['csf-work', 'How we worked'], ['csf-results', 'Results'], d.ongoing ? ['csf-ongoing', 'What continues'] : null, ['csf-voice', 'In their words'],
  ].filter(Boolean) as [string, string][]), [d]);

  return (
    <main className="page csx csf [overflow-x:clip]">
      <Hero c={c} d={d} />
      <ChapterBar toc={toc} title={`${d.practice}`} />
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
          <Challenge c={c} d={d} />
          {d.claim && <OneClaim d={d} />}
          <Work c={c} d={d} />
          <Results c={c} d={d} />
          {d.ongoing && (
            <section id="csf-ongoing" className={CH} aria-labelledby="csf-ongoing-t">
              <span className={KICK}>What continues</span>
              <h2 id="csf-ongoing-t" className={H2S}>The project ended. The work didn’t.</h2>
              <p className={`${LEAD} [margin-top:1.6rem] [margin-bottom:3.2rem] [max-width:70rem]`}>After the 90-day A/R project, the group moved its full revenue cycle to AffinityCore Billers. This is what runs every week now.</p>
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
          <Voice d={d} />
          {d.takeaways && <BlockPart b={{ t: 'takeaways', items: d.takeaways }} />}
        </div>
      </div>
      <section className={`cs ${SEC}`} aria-labelledby="csf-more-t">
        <div className="[display:flex] [justify-content:space-between] [align-items:flex-end] [gap:2rem] [flex-wrap:wrap]">
          <div id="csf-more-t"><SplitWords className={H2} lines={['More results', 'from practices like yours.']} /></div>
          <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.8rem] [min-height:44px] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--purple)]">All case studies <ArrowRight size={18} aria-hidden /></Link>
        </div>
        <div className="cs__grid [display:grid] [margin-top:4rem] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {others.map((x, i) => <CaseCard key={x.slug} c={x} k={i} />)}
        </div>
      </section>
      <Assessment source={`case:${c.slug}`} />
      <FAQ items={d.faqs} lines={['Questions about', 'this case.']} />
      <CTA eyebrow="/ Your practice next" lines={['Want numbers like these?', 'Start with a free baseline.']} />
    </main>
  );
}

/* ---------------- Hero ---------------- */
function Hero({ c, d }: { c: Case; d: CaseDetail }) {
  const off = useMotionOff();
  const h = d.hero;
  const FACTS: [LucideIcon, string][] = [[Users, fact(d, 'Providers')], [MapPin, fact(d, 'Locations')], [Stethoscope, fact(d, 'Specialties')]];
  return (
    <section className="csf__hero [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6.4rem] [align-items:center] [padding:16.4rem_var(--gutter)_4rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:12rem_2rem_2rem] [@media(max-width:_1099px)]:[gap:4rem]">
      <div className="[display:flex] [flex-direction:column] [gap:2.4rem]">
        <nav aria-label="Breadcrumb" className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:#636673]">
          <Link to="/case-studies" className="[display:inline-flex] [align-items:center] [gap:0.4rem] [min-height:44px] [color:var(--purple)] [font-weight:500]"><ChevronLeft size={16} aria-hidden /> Case studies</Link>
          <span aria-hidden>/</span><span>{c.specialty}</span><span aria-hidden>·</span><span>{d.period}</span>
        </nav>
        <SplitWords as="h1" className={H1} lines={h.lines} bold={h.bold} animateNow />
        <motion.p className={`${LEAD} [max-width:60rem]`} initial={off ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.3 }}>{h.sub}</motion.p>
        <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
          {FACTS.map(([I, v]) => <li key={v} className={`[display:flex] [align-items:center] [gap:0.8rem] ${SMALL}`}><I size={17} className="[color:var(--purple)] [flex:none]" aria-hidden />{v}</li>)}
        </ul>
        <ul className="[list-style:none] [margin:0.8rem_0_0] [padding:2.4rem_0_0] [border-top:1px_solid_var(--lav-border)] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
          {h.stats.map(([v, l], i) => (
            <motion.li key={l} className="[display:flex] [flex-direction:column] [gap:0.4rem]" initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.5 + i * 0.08 }}>
              <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.05] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{v}</b>
              <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{l}</span>
            </motion.li>
          ))}
        </ul>
      </div>
      <motion.figure className="[position:relative] [margin:0] [aspect-ratio:1_/_1] [border-radius:2.4rem] [overflow:hidden] [@media(max-width:_1099px)]:[aspect-ratio:4_/_3]"
        initial={off ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
        <img src={h.img} alt={h.alt} fetchPriority="high" className="[width:100%] [height:100%] [object-fit:cover] [object-position:55%_40%]" />
        <motion.div className="[position:absolute] [left:2.4rem] [bottom:2.4rem] [padding:2rem_2.4rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.95)] [box-shadow:0_2rem_5rem_rgba(25,_37,_51,_0.18)] [min-width:26rem] [@media(max-width:_480px)]:[left:1.6rem] [@media(max-width:_480px)]:[bottom:1.6rem] [@media(max-width:_480px)]:[min-width:0]"
          initial={off ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.8 }}>
          <span className="[font-size:max(1.4rem,13px)] [font-weight:500] [color:var(--purple)]">{h.chip[0]}</span>
          <b className="[display:block] [margin-top:0.4rem] [font-weight:500] [font-size:4.4rem] [line-height:1] [letter-spacing:-0.12rem] [color:var(--ink-2)]">{h.chip[1]}</b>
          <span className="[display:block] [margin-top:0.6rem] [font-size:max(1.4rem,13px)] [color:#3d4152]">{h.chip[2]}</span>
          <span className="[display:block] [margin-top:1.4rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb] [overflow:hidden]"><motion.i className="[display:block] [height:100%] [background:var(--grad-x)]" initial={off ? false : { width: 0 }} animate={{ width: '70%' }} transition={{ duration: 1.4, ease: ease.out, delay: 1.1 }} /></span>
        </motion.div>
      </motion.figure>
    </section>
  );
}

/* ---------------- Chapter bar: fixed under the top nav from the first scroll ---------------- */
function ChapterBar({ toc, title }: { toc: [string, string][]; title: string }) {
  const off = useMotionOff();
  const [on, setOn] = useState(false);
  const [top, setTop] = useState(96);
  const [active, setActive] = useState(toc[0][0]);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  const raf = useRef(0);
  useEffect(() => {
    const tick = () => {
      raf.current = 0;
      const y = window.scrollY;
      setOn(y > 160 && !!document.getElementById(toc[0][0]) && (document.getElementById('assessment')?.getBoundingClientRect().top ?? 1e9) > 120);
      // sit just below the top nav while it shows; take its place when it hides on scroll-down
      const nav = document.querySelector('.nav-wrap')?.getBoundingClientRect();
      setTop(Math.max(12, nav ? nav.bottom + 10 : 12));
      const line = window.innerHeight * 0.35;
      let cur = toc[0][0];
      for (const [id] of toc) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < line) cur = id; }
      setActive(cur);
    };
    const onScroll = () => { if (!raf.current) raf.current = requestAnimationFrame(tick); };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // the nav slides in and out with a transition: keep following it for a moment after each scroll
    const iv = window.setInterval(onScroll, 120);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); window.clearInterval(iv); if (raf.current) cancelAnimationFrame(raf.current); };
  }, [toc]);
  useEffect(() => { if (!on) setOpen(false); }, [on]);
  const label = toc.find(([id]) => id === active)?.[1] ?? '';
  return (
    <AnimatePresence>
      {on && (
        <motion.nav aria-label="On this page" className="csf__bar [position:fixed] [z-index:45] [left:calc(var(--gutter)_-_3.2rem)] [right:calc(var(--gutter)_-_3.2rem)] [@media(max-width:_1099px)]:[left:1rem] [@media(max-width:_1099px)]:[right:1rem]"
          style={{ top, transition: off ? undefined : 'top 0.35s cubic-bezier(.16,1,.3,1)' }}
          initial={off ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4, ease: ease.out }}>
          <div className="[position:relative] [display:flex] [align-items:center] [gap:2.4rem] [min-height:6.4rem] [padding:0.8rem_0.8rem_0.8rem_2.4rem] [border-radius:999px] [background:rgba(255,_255,_255,_0.96)] [border:1px_solid_var(--lav-border)] [box-shadow:0_1.2rem_3.2rem_rgba(25,_37,_51,_0.1)] [overflow:hidden] [@media(max-width:_1099px)]:[border-radius:2rem] [@media(max-width:_1099px)]:[padding:0.6rem_0.6rem_0.6rem_1.6rem]">
            <b className="[flex:none] [font-weight:500] [font-size:max(1.6rem,14px)] [color:var(--ink-2)] [white-space:nowrap] [@media(max-width:_1399px)]:[display:none]">{title}</b>
            <ul className="[list-style:none] [margin:0] [padding:0] [display:flex] [gap:0.4rem] [flex:1] [min-width:0] [@media(max-width:_1099px)]:[display:none]">
              {toc.map(([id, t]) => (
                <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id); }} aria-current={active === id ? 'location' : undefined}
                  className={`[display:inline-flex] [align-items:center] [min-height:44px] [padding:0_1.4rem] [border-radius:999px] [font-size:max(1.5rem,13px)] [white-space:nowrap] [transition:background_0.3s,color_0.3s] ${active === id ? '[background:#f1edff] [color:var(--purple)] [font-weight:600]' : '[color:#4a4f63] [&:hover]:[color:var(--purple)]'}`}>{t}</a></li>
              ))}
            </ul>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="csf-bar-list"
              className="[display:none] [flex:1] [min-width:0] [min-height:44px] [align-items:center] [justify-content:space-between] [gap:1rem] [border:0] [background:none] [font:inherit] [cursor:pointer] [text-align:left] [@media(max-width:_1099px)]:[display:flex]">
              <span className="[min-width:0]"><span className="[display:block] [font-size:12px] [color:#636673]">On this page</span><b className="[display:block] [font-weight:600] [font-size:max(1.6rem,15px)] [color:var(--ink-2)] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{label}</b></span>
              <ChevronDown size={18} className={`[flex:none] [color:var(--purple)] [transition:rotate_0.3s] ${open ? '[rotate:180deg]' : ''}`} aria-hidden />
            </button>
            <div className="[flex:none] [@media(max-width:_480px)]:[display:none]"><Button>Get a free baseline</Button></div>
            <motion.span aria-hidden className="[position:absolute] [left:0] [right:0] [bottom:0] [height:0.3rem] [background:var(--grad-x)] [transform-origin:0_50%]" style={{ scaleX: prog }} />
          </div>
          <AnimatePresence>
            {open && (
              <motion.ul id="csf-bar-list" className="[list-style:none] [margin:0.8rem_0_0] [padding:0.8rem] [border-radius:2rem] [background:#fff] [border:1px_solid_var(--lav-border)] [box-shadow:0_1.6rem_4rem_rgba(25,_37,_51,_0.14)]"
                initial={off ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {toc.map(([id, t]) => (
                  <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); setOpen(false); scrollToId(id); }} aria-current={active === id ? 'location' : undefined}
                    className={`[display:flex] [align-items:center] [justify-content:space-between] [min-height:48px] [padding:0_1.6rem] [border-radius:1.2rem] [font-size:max(1.7rem,15px)] ${active === id ? '[background:#f1edff] [color:var(--purple)] [font-weight:600]' : '[color:var(--ink-2)]'}`}>{t}{active === id && <Check size={16} aria-hidden />}</a></li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

/* ---------------- In short ---------------- */
function Brief({ d }: { d: CaseDetail }) {
  const brief = d.brief ?? [d.challenge.lead, d.approach.lead, d.summary];
  return (
    <section id="csf-summary" className={`csf__brief ${SEC} [padding-top:6rem]! ${CH}`} aria-labelledby="csf-summary-t">
      <h2 id="csf-summary-t" className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">Summary</h2>
      <ol className="[list-style:none] [margin:0] [padding:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        {(['The problem', 'What we did', 'The result'] as const).map((t, i) => (
          <li key={t} className="[padding:3.2rem] [border-left:1px_solid_var(--lav-border)] first:[border-left:0] [@media(max-width:_1099px)]:[border-left:0] [@media(max-width:_1099px)]:[border-top:1px_solid_var(--lav-border)] [@media(max-width:_1099px)]:first:[border-top:0] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
            <h3 className={`[font-weight:600] [font-size:max(1.7rem,15px)] ${i === 2 ? '[color:var(--purple)]' : '[color:var(--ink-2)]'}`}>{t}</h3>
            <p className="[margin-top:0.8rem] [font-size:max(2rem,17px)] [line-height:1.45] [color:var(--ink-2)] [text-wrap:pretty]">{brief[i]}</p>
          </li>
        ))}
      </ol>
      <p className={`${LEAD} [margin-top:3.2rem] [max-width:110rem]`}>{d.summary}</p>
    </section>
  );
}

/* ---------------- Facts rail ---------------- */
function Rail({ c, d }: { c: Case; d: CaseDetail }) {
  const used = c.services.map((s) => SERVICES.find((x) => x.slug === s)).filter(Boolean) as typeof SERVICES;
  const ROWS: [LucideIcon, string][] = [[Users, 'Providers'], [MapPin, 'Locations'], [MonitorSmartphone, 'EHR'], [Briefcase, 'Engagement']];
  return (
    <aside className="csf__rail [position:sticky] [top:15rem] [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1099px)]:[position:static]" aria-label="Practice facts">
      <div className={`${CARD} [padding:2.8rem] [@media(max-width:_640px)]:[padding:2.4rem_2rem]`}>
        <b className="[display:block] [font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{d.practice}</b>
        <span className={`[display:block] [margin-top:0.2rem] ${SMALL} [color:#636673]`}>{fact(d, 'Type')}, name changed</span>
        <dl className="[margin:2rem_0_0] [display:flex] [flex-direction:column] [gap:1.4rem] [@media(min-width:_641px)_and_(max-width:_1099px)]:[display:grid] [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
          {ROWS.map(([I, k]) => (
            <div key={k} className="[display:grid] [grid-template-columns:2rem_minmax(0,_1fr)] [gap:1rem]">
              <I size={17} className="[margin-top:0.3rem] [color:var(--purple)]" aria-hidden />
              <div><dt className="[font-size:max(1.4rem,13px)] [color:#636673]">{k}</dt><dd className="[margin:0.2rem_0_0] [font-size:max(1.6rem,15px)] [line-height:1.4] [color:var(--ink-2)]">{fact(d, k)}</dd></div>
            </div>
          ))}
        </dl>
        <div className="[margin-top:2.4rem] [padding-top:2rem] [border-top:1px_solid_var(--lav-border)]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">Services used</span>
          <ul className="[list-style:none] [margin:1rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem]">
            {used.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`} className="[display:inline-flex] [align-items:center] [min-height:40px] [padding:0_1.4rem] [white-space:nowrap] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)] [transition:border-color_0.3s] [&:hover]:[border-color:var(--purple)]">{s.name}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [padding:0_0.4rem]">
        <Button block>Get a free baseline</Button>
        <ShareBar a={{ slug: c.slug, title: c.title }} path={`/case-studies/${c.slug}/`} label="Share this case" />
      </div>
    </aside>
  );
}

/* ---------------- The challenge ---------------- */
function Challenge({ c, d }: { c: Case; d: CaseDetail }) {
  const off = useMotionOff();
  const ch = d.chapters ?? c.challenge.map((p, i) => ({ problem: p, impact: [], fix: c.did[i]?.title ?? '', fixed: [c.did[i]?.body ?? ''], result: '' }));
  return (
    <section id="csf-challenge" className={CH} aria-labelledby="csf-challenge-t">
      <span className={KICK}>The challenge</span>
      <h2 id="csf-challenge-t" className={H2S}>{d.challenge.lines.join(' ')}</h2>
      <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.challenge.lead}</p>
      <StuckBar d={d} />
      <ul className="[list-style:none] [margin:1.2rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.2rem]">
        {ch.map((x, i) => (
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
              <b className="[display:block] [margin-top:0.8rem] [font-weight:500] [font-size:max(2rem,17px)] [line-height:1.35] [color:var(--ink-2)]">{x.fix}</b>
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

function StuckBar({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const ch = d.challenge;
  const total = ch.stuck.parts.reduce((s, [, n]) => s + n, 0);
  const shades = ['#6a41f9', '#8a6bff', '#a993ff', '#c6b8ff', '#ddd4ff'];
  return (
    <div className="[margin-top:4rem] [padding:2.8rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]">
      <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">Where the {ch.stuck.total} was stuck</b>
      <div className="[margin-top:2rem] [display:flex] [height:4.8rem] [border-radius:1.2rem] [overflow:hidden] [gap:0.3rem]" role="img" aria-label={ch.stuck.parts.map(([l, n]) => `${l} $${n}K`).join(', ')}>
        {ch.stuck.parts.map(([l, n], i) => (
          <motion.span key={l} className="[display:grid] [place-items:center] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap] [overflow:hidden] [font-variant-numeric:tabular-nums]" style={{ background: shades[i], color: i > 2 ? '#2b1f66' : '#fff' }}
            initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: n }} viewport={vp} transition={{ duration: 1.1, ease: ease.out, delay: i * 0.06 }}>${n}K</motion.span>
        ))}
      </div>
      <ul className="[list-style:none] [margin:1.6rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:1rem_2.4rem]">
        {ch.stuck.parts.map(([l, n], i) => <li key={l} className="[display:flex] [align-items:center] [gap:0.8rem] [font-size:max(1.5rem,14px)] [color:var(--ink-2)]"><i className="[width:1.2rem] [height:1.2rem] [border-radius:0.3rem]" style={{ background: shades[i] }} aria-hidden />{l} <span className="[color:#636673]">{Math.round((n / total) * 100)}%</span></li>)}
      </ul>
    </div>
  );
}

/* ---------------- One claim, start to finish ---------------- */
function OneClaim({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const cl = d.claim!;
  const [after, setAfter] = useState(false);
  const ev = after ? cl.after : cl.before;
  const maxDay = 120;
  return (
    <section id="csf-claim" className={CH} aria-labelledby="csf-claim-t">
      <span className={KICK}>One claim, start to finish</span>
      <h2 id="csf-claim-t" className={H2S}>The same claim, before and after.</h2>
      <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>A typical claim from the aged A/R, followed day by day. Switch to see what happens to the same kind of claim now.</p>
      <div className={`${CARD} [margin-top:4rem] [padding:3.2rem] [@media(max-width:_640px)]:[padding:2.4rem_1.8rem]`}>
        <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:center] [gap:1.6rem]">
          <span className="[display:inline-flex] [align-items:center] [gap:1rem] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)]"><span className="[display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><FileSearch size={18} aria-hidden /></span>{cl.title}</span>
          <div role="group" aria-label="Which version" className="[display:flex] [gap:0.4rem] [padding:0.4rem] [border-radius:999px] [border:1px_solid_var(--lav-border)] [background:var(--panel)]">
            {[['Before', false], ['With AffinityCore Billers', true]].map(([l, v]) => (
              <button key={String(l)} type="button" aria-pressed={after === v} onClick={() => setAfter(v as boolean)}
                className={`[min-height:44px] [padding:0_1.6rem] [border:0] [border-radius:999px] [cursor:pointer] [font:inherit] [font-size:max(1.4rem,13px)] [white-space:nowrap] [transition:background_0.3s,color_0.3s] ${after === v ? '[background:var(--purple)] [color:#fff]' : '[background:transparent] [color:#4a4f63]'}`}>{l as string}</button>
            ))}
          </div>
        </div>
        {/* day ruler */}
        <div className="[position:relative] [margin-top:4.8rem] [height:0.6rem] [border-radius:999px] [background:#ebe6fb]" aria-hidden>
          <motion.span className="[position:absolute] [left:0] [top:0] [bottom:0] [border-radius:999px]" style={{ background: after ? 'var(--grad-x)' : '#b5a3ff' }}
            animate={{ width: `${(ev[ev.length - 1][0] / maxDay) * 100}%` }} transition={{ duration: off ? 0 : 0.8, ease: ease.out }} />
          {ev.map(([day]) => <motion.span key={`${after}-${day}`} className="[position:absolute] [top:50%] [width:1.6rem] [height:1.6rem] [margin:-0.8rem_0_0_-0.8rem] [border-radius:50%] [background:#fff] [border:0.3rem_solid_var(--purple)]" style={{ left: `${(day / maxDay) * 100}%` }} initial={off ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.4, delay: off ? 0 : 0.2 }} />)}
        </div>
        <div className="[display:flex] [justify-content:space-between] [margin-top:1rem] [font-size:12px] [color:#636673]" aria-hidden><span>Day 0</span><span>Day 60</span><span>Day 120</span></div>
        <ol className="[list-style:none] [margin:3.2rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(auto-fit,_minmax(16rem,_1fr))] [gap:1.2rem]" aria-live="polite">
          {ev.map(([day, t], i) => (
            <motion.li key={`${after}-${day}`} className={`[padding:1.8rem] [border-radius:1.6rem] ${i === ev.length - 1 ? (after ? '[background:var(--grad)] [color:#fff]' : '[background:#f4f1fe] [color:var(--ink-2)] [border:1px_dashed_#b5a3ff]') : '[background:var(--panel)] [color:var(--ink-2)]'}`}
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
function Work({ c, d }: { c: Case; d: CaseDetail }) {
  const off = useMotionOff();
  return (
    <section id="csf-work" className={CH} aria-labelledby="csf-work-t">
      <span className={KICK}>How we worked</span>
      <h2 id="csf-work-t" className={H2S}>{d.approach.lines.join(' ')}</h2>
      <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.approach.lead}</p>
      <ul className="[list-style:none] [margin:4rem_0_0] [padding:0] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
        {d.approach.streams.map(([icon, t, b, out], i) => (
          <motion.li key={t} className={`${CARD} [padding:2.4rem] [display:flex] [flex-direction:column] [gap:1rem]`}
            initial={off ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: (i % 2) * 0.06 }}>
            <div className="[display:flex] [align-items:center] [gap:1.2rem]">
              <span className="[flex:none] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]"><Ico name={icon} size={18} /></span>
              <b className="[font-weight:500] [font-size:max(1.9rem,17px)] [color:var(--ink-2)]">{t}</b>
            </div>
            <p className={SMALL}>{b}</p>
            <span className="[margin-top:auto] [align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:var(--panel)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><Check size={13} strokeWidth={3} className="[color:var(--purple)]" aria-hidden /> {out}</span>
          </motion.li>
        ))}
      </ul>
      <div className="[margin-top:6.4rem]">
        <h3 className="[font-weight:500] [font-size:max(2.6rem,20px)] [color:var(--ink-2)] [margin-bottom:3.2rem]">The first 90 days</h3>
        <BlockPart b={{ t: 'steps', items: c.timeline.map((x) => [/^day/i.test(x.label) ? x.label : `Day ${x.day}: ${x.label}`, x.body] as [string, string]) }} />
      </div>
    </section>
  );
}

/* ---------------- Results ---------------- */
function Results({ c, d }: { c: Case; d: CaseDetail }) {
  const total = d.recovery.months.reduce((s, [, n]) => s + n, 0);
  return (
    <section id="csf-results" className={CH} aria-labelledby="csf-results-t">
      <span className={KICK}>The results</span>
      <h2 id="csf-results-t" className={H2S}>Four numbers, each with its proof.</h2>
      <p className={`${LEAD} [margin-top:1.6rem] [max-width:70rem]`}>{d.results.lead}</p>
      <div className="[margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
        <ResultCard title="Aged A/R recovered" value={fmtK(total)} note="Recovered each month, January to December"><MiniBars months={d.recovery.months} /></ResultCard>
        <ResultCard title="Days in A/R" value={`${c.before.ar} → ${c.after.ar}`} note="Average days from claim to payment"><TwoBars a={c.before.ar} b={c.after.ar} max={65} unit=" days" /></ResultCard>
        <ResultCard title="Denial rate" value={`${c.before.denial}% → ${c.after.denial}%`} note="Each dot is one claim in 100"><DotPair a={c.before.denial} b={c.after.denial} /></ResultCard>
        <ResultCard title="A/R over 90 days" value={`${d.aging.before[3] + d.aging.before[4]}% → ${d.aging.after[3] + d.aging.after[4]}%`} note="Share of open A/R by age, in days"><AgingMini d={d} /></ResultCard>
      </div>
      {d.payers && <Payers d={d} />}
      <details className="csf__table [margin-top:1.2rem] [border-radius:2.4rem] [border:1px_solid_var(--lav-border)] [overflow:hidden] [&[open]_summary_svg]:[rotate:90deg]">
        <summary className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [min-height:6.4rem] [padding:0_2.8rem] [cursor:pointer] [list-style:none] [font-weight:500] [font-size:max(1.8rem,16px)] [color:var(--ink-2)] [&::-webkit-details-marker]:[display:none] [@media(max-width:_640px)]:[padding:0_2rem]">See every line, January against December <ArrowRight size={18} className="[flex:none] [color:var(--purple)] [transition:rotate_0.3s]" aria-hidden /></summary>
        <div className="[overflow-x:auto] [border-top:1px_solid_var(--lav-border)]">
          <table className="[width:100%] [min-width:52rem] [border-collapse:collapse] [font-size:max(1.6rem,15px)] [font-variant-numeric:tabular-nums]">
            <thead className="[background:var(--panel)]"><tr>{['Metric', 'January', 'December', 'Change'].map((t) => <th key={t} scope="col" className="[text-align:left] [font-weight:500] [color:#636673] [padding:1.6rem_2.8rem]">{t}</th>)}</tr></thead>
            <tbody>{d.results.rows.map(([m, b, a, ch]) => (
              <tr key={m} className="[border-top:1px_solid_var(--lav-border)]"><th scope="row" className="[text-align:left] [font-weight:500] [color:var(--ink-2)] [padding:1.6rem_2.8rem]">{m}</th><td className="[padding:1.6rem_2.8rem] [color:#636673]">{b}</td><td className="[padding:1.6rem_2.8rem] [font-weight:600] [color:var(--ink-2)]">{a}</td><td className="[padding:1.6rem_2.8rem] [color:var(--purple)] [font-weight:500]">{ch}</td></tr>
            ))}</tbody>
          </table>
        </div>
      </details>
      {d.method && (
        <aside className="[margin-top:1.2rem] [display:grid] [grid-template-columns:4rem_minmax(0,_1fr)] [gap:1.6rem] [padding:2.4rem_2.8rem] [border-radius:2rem] [background:var(--panel)] [border-left:4px_solid_var(--purple)] [@media(max-width:_640px)]:[padding:2rem]" aria-label="How we measured">
          <span className="[display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:1.2rem] [background:#fff] [color:var(--purple)]"><Info size={18} aria-hidden /></span>
          <div><b className="[display:block] [font-weight:600] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]">How we measured</b><p className={`[margin-top:0.6rem] ${SMALL}`}>{d.method}</p></div>
        </aside>
      )}
    </section>
  );
}

function Payers({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const rows = d.payers!;
  const max = Math.max(...rows.map(([, n]) => n));
  return (
    <div className={`${CARD} [margin-top:1.2rem] [padding:3.2rem] [@media(max-width:_640px)]:[padding:2.4rem_1.8rem]`}>
      <div className="[display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:baseline] [gap:1rem]">
        <b className="[font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)]">Recovered by payer</b>
        <span className="[font-size:max(1.4rem,13px)] [color:#636673]">Days in A/R, January → December</span>
      </div>
      <ul className="[list-style:none] [margin:2.4rem_0_0] [padding:0] [display:flex] [flex-direction:column] [gap:1.4rem]">
        {rows.map(([name, n, b, a], i) => (
          <li key={name} className="[display:grid] [grid-template-columns:18rem_minmax(0,_1fr)_10rem] [align-items:center] [gap:1.6rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)_auto] [@media(max-width:_640px)]:[gap:0.6rem_1.2rem]">
            <span className="[font-size:max(1.5rem,14px)] [color:var(--ink-2)]">{name}</span>
            <span className="[height:3.2rem] [border-radius:0.8rem] [background:#f4f1fe] [overflow:hidden] [@media(max-width:_640px)]:[grid-column:1_/_-1] [@media(max-width:_640px)]:[order:3]">
              <motion.span className="[display:flex] [align-items:center] [height:100%] [padding-left:1rem] [border-radius:0.8rem] [background:var(--grad-x)] [color:#fff] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap]"
                initial={off ? false : { width: 0 }} whileInView={{ width: `${Math.max(14, (n / max) * 100)}%` }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: i * 0.05 }}>${n}K</motion.span>
            </span>
            <span className="[justify-self:end] [font-size:max(1.4rem,13px)] [color:#4a4f63] [font-variant-numeric:tabular-nums] [white-space:nowrap]">{b} → <b className="[font-weight:600] [color:var(--ink-2)]">{a}</b></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ResultCard({ title, value, note, children }: { title: string; value: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`${CARD} [padding:2.8rem] [display:flex] [flex-direction:column] [gap:0.4rem] [@media(max-width:_640px)]:[padding:2.2rem_1.8rem]`}>
      <span className="[font-size:max(1.5rem,14px)] [color:#636673]">{title}</span>
      <b className="[font-weight:500] [font-size:4rem] [line-height:1.1] [letter-spacing:-0.1rem] [color:var(--ink-2)] [font-variant-numeric:tabular-nums]">{value}</b>
      <div className="[margin-top:2rem] [min-height:12rem] [display:flex] [flex-direction:column] [justify-content:flex-end]">{children}</div>
      <span className="[margin-top:1.4rem] [font-size:max(1.4rem,13px)] [color:#636673]">{note}</span>
    </div>
  );
}

function MiniBars({ months }: { months: [string, number][] }) {
  const off = useMotionOff();
  const max = Math.max(...months.map(([, n]) => n));
  return (
    <div className="[display:flex] [align-items:flex-end] [gap:0.5rem] [height:12rem]" role="img" aria-label={months.map(([m, n]) => `${m} $${n}K`).join(', ')}>
      {months.map(([m, n], i) => (
        <div key={m} className="[flex:1] [display:flex] [flex-direction:column] [align-items:center] [justify-content:flex-end] [gap:0.6rem] [height:100%]">
          <motion.span className={`[width:100%] [border-radius:0.5rem_0.5rem_0.2rem_0.2rem] ${n === max ? '[background:var(--purple)]' : '[background:#c9bbff]'}`}
            initial={off ? false : { height: 0 }} whileInView={{ height: `${(n / max) * 80}%` }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.03 }} />
          <span className="[font-size:12px] [color:#636673]" aria-hidden>{m[0]}</span>
        </div>
      ))}
    </div>
  );
}

function TwoBars({ a, b, max, unit }: { a: number; b: number; max: number; unit: string }) {
  const off = useMotionOff();
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.4rem]">
      {([['January', a, '#d6ccfb'], ['December', b, 'var(--purple)']] as [string, number, string][]).map(([l, v, bg], i) => (
        <div key={l} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[height:3.2rem] [border-radius:0.8rem] [background:#f4f1fe] [overflow:hidden]">
            <motion.span className="[display:flex] [align-items:center] [justify-content:flex-end] [height:100%] [padding-right:1rem] [border-radius:0.8rem] [font-size:max(1.4rem,13px)] [font-weight:600] [white-space:nowrap]" style={{ background: bg, color: i ? '#fff' : '#2b1f66' }}
              initial={off ? false : { width: 0 }} whileInView={{ width: `${(v / max) * 100}%` }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: i * 0.15 }}>{v}{unit}</motion.span>
          </div>
        </div>
      ))}
    </div>
  );
}

function DotPair({ a, b }: { a: number; b: number }) {
  const Grid = ({ n, label, on }: { n: number; label: string; on: string }) => (
    <div className="[flex:1] [min-width:0] [max-width:16rem]">
      <div className="[display:grid] [grid-template-columns:repeat(10,_1fr)] [gap:0.3rem]" role="img" aria-label={`${label}: ${n} denied claims in 100`}>
        {Array.from({ length: 100 }, (_, i) => <i key={i} className="[aspect-ratio:1] [border-radius:50%]" style={{ background: i < n ? on : '#ebe6fb' }} />)}
      </div>
      <span className="[display:block] [margin-top:0.8rem] [font-size:max(1.4rem,13px)] [color:#636673]">{label}: {n} in 100</span>
    </div>
  );
  return <div className="[display:flex] [gap:2.4rem]"><Grid n={a} label="January" on="#a993ff" /><Grid n={b} label="December" on="var(--purple)" /></div>;
}

function AgingMini({ d }: { d: CaseDetail }) {
  const off = useMotionOff();
  const a = d.aging;
  const shades = ['#ece6ff', '#d9cffd', '#b5a3ff', '#8a6bff', '#6a41f9'];
  return (
    <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
      {([['January', a.before], ['December', a.after]] as [string, number[]][]).map(([l, vals], k) => (
        <div key={l} className="[display:grid] [grid-template-columns:9rem_minmax(0,_1fr)] [align-items:center] [gap:1.2rem]">
          <span className="[font-size:max(1.4rem,13px)] [color:#636673]">{l}</span>
          <div className="[display:flex] [height:3.2rem] [gap:0.2rem] [border-radius:0.8rem] [overflow:hidden]" role="img" aria-label={`${l}: ${a.buckets.map((bk, i) => `${bk} days ${vals[i]}%`).join(', ')}`}>
            {vals.map((v, i) => <motion.span key={i} style={{ background: shades[i] }} initial={off ? false : { flexGrow: 0.001 }} whileInView={{ flexGrow: v }} viewport={vp} transition={{ duration: 1, ease: ease.out, delay: k * 0.15 + i * 0.04 }} />)}
          </div>
        </div>
      ))}
      <ul className="[list-style:none] [margin:0.4rem_0_0] [padding:0] [display:flex] [flex-wrap:wrap] [gap:0.6rem_1.4rem]">
        {a.buckets.map((bk, i) => <li key={bk} className="[display:flex] [align-items:center] [gap:0.5rem] [font-size:12px] [color:#4a4f63]"><i className="[width:1rem] [height:1rem] [border-radius:0.2rem]" style={{ background: shades[i] }} aria-hidden />{bk}</li>)}
      </ul>
    </div>
  );
}

/* ---------------- In their words ---------------- */
function Voice({ d }: { d: CaseDetail }) {
  return (
    <section id="csf-voice" className={CH} aria-labelledby="csf-voice-t">
      <span className={KICK}>In their words</span>
      <h2 id="csf-voice-t" className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip-path:inset(50%)]">In their words</h2>
      <figure className="[margin:0] [display:grid] [grid-template-columns:22rem_minmax(0,_1fr)] [gap:3.2rem] [align-items:center] [padding:4rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.8rem_2rem]">
        <img src={d.quote.img} alt={d.quote.alt} loading="lazy" className="[width:22rem] [height:22rem] [border-radius:2rem] [object-fit:cover] [object-position:50%_25%]" />
        <div>
          <Quote size={28} className="[color:var(--purple)]" aria-hidden />
          <blockquote className="[margin-top:1.2rem] [font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.35] [letter-spacing:-0.04rem] [color:var(--ink-2)] [text-wrap:pretty]">“{d.quote.text}”</blockquote>
          <figcaption className="[margin-top:2rem]"><b className="[font-weight:500] [color:var(--ink-2)]">{d.quote.who}</b><span className={`[display:block] ${SMALL}`}>{d.quote.role}</span></figcaption>
        </div>
      </figure>
      <div className="[margin-top:4rem]">
        <h3 className="[font-weight:500] [font-size:max(2.6rem,20px)] [color:var(--ink-2)]">{d.team.lines.join(' ')}</h3>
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
    </section>
  );
}

export default CaseStudyDetail;
