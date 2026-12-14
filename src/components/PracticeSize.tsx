'use client';
/**
 * Practice-size page folds (/small-practices/, /private-practices/, /large-practices/). BEM block prefix: psz.
 *  PszHero      – full-bleed photo in a rounded inset (Function/Hims), copy card bottom-left, stat chips bottom-right
 *  PszSizes     – "In short" answer + the three sizes as cards with cut-out people (Remote/Paraform)
 *  PszRail      – sticky "On this page" list + a billing-lead card, beside the chapters (desktop only)
 *  PszFamiliar  – symptom checklist; three ticks open a CTA
 *  PszChanges   – sticky photo + problem → fix pairs with a stat each
 *  PszServices  – warm neutral panel, service cards, a cut-out breaking the panel top
 *  PszSwitch    – 30/60/90 steps on a line that fills as you scroll
 *  PszVideoCta  – reception loop behind a white card (stops for reduced motion / Pause animations)
 *  PszProof     – phone with the monthly report beside the case and its numbers
 *  PszGuide     – long-form guide; extra paragraphs sit in <details> so all text is in the HTML
 * Content: data/practice-size.ts. Images: assets/ps/.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { icons, ArrowRight, Check, Plus, Phone, ArrowUpRight, type LucideIcon } from 'lucide-react';
import { Button, Eyebrow, Reveal, SplitWords } from './ui';
import { HeroCapture } from './HeroCapture';
import { Link, u } from '../router';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import { SIZES, type PracticeSize } from '../data/practice-size';
import smallHero from '../assets/ps/small-hero.webp';
import privateHero from '../assets/ps/private-hero.webp';
import largeHero from '../assets/ps/large-hero.webp';
import smallReception from '../assets/ps/small-reception.webp';
import privateOwner from '../assets/ps/private-owner.webp';
import largeMeeting from '../assets/ps/large-meeting.webp';
import cutSmall from '../assets/ps/cut-small.webp';
import cutPrivate from '../assets/ps/cut-private.webp';
import cutLarge from '../assets/ps/cut-large.webp';
import cutTablet from '../assets/ps/cut-tablet.webp';
import cutLead from '../assets/ps/cut-lead.webp';
import phoneSmall from '../assets/ps/phone-small.webp';
import phonePrivate from '../assets/ps/phone-private.webp';
import phoneLarge from '../assets/ps/phone-large.webp';
import loop from '../assets/ps/reception-loop.mp4';
import poster from '../assets/ps/reception-poster.webp';
import grain from '../assets/ps/paper-grain.webp';
import clipboard from '../assets/ps/clipboard.webp';

type Img = string | { src: string };
const src = (i: Img) => (typeof i === 'string' ? i : i.src);
const IMG: Record<string, Img> = {
  'small-hero': smallHero, 'private-hero': privateHero, 'large-hero': largeHero,
  'small-reception': smallReception, 'private-owner': privateOwner, 'large-meeting': largeMeeting,
  'cut-small': cutSmall, 'cut-private': cutPrivate, 'cut-large': cutLarge, 'cut-tablet': cutTablet, 'cut-lead': cutLead,
  'phone-small': phoneSmall, 'phone-private': phonePrivate, 'phone-large': phoneLarge,
};
const img = (k: string) => src(IMG[k]);
const SIZE_IMG: Record<string, { src: string; pos: string }> = { small: { src: 'small-hero', pos: '74% 40%' }, private: { src: 'private-hero', pos: '58% 30%' }, large: { src: 'large-hero', pos: '50% 30%' } };

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const H2S = 'h-56 [font-weight:500] [font-size:4.8rem] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';
const WARM = '[background:linear-gradient(180deg,_#f7f6f3,_#efeee9)]';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
export function PszHero({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  const rise = (d: number) => ({ initial: off ? false : { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: ease.out, delay: d } });
  return (
    <section className="psz-hero [padding:max(10.4rem,_11svh)_var(--gutter)_0] [@media(max-width:_1099px)]:[padding:9.6rem_1.2rem_0]">
      <div className="psz-hero__panel [position:relative] [border-radius:3.2rem] [overflow:hidden] [isolation:isolate] [height:min(88svh,_96rem)] [min-height:68rem] [background:#16151d] [display:flex] [align-items:flex-end] [@media(max-width:_1099px)]:[height:auto] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_1099px)]:[flex-direction:column] [@media(max-width:_1099px)]:[align-items:stretch] [@media(max-width:_1099px)]:[border-radius:2.4rem]">
        <motion.img src={img(p.hero.img)} alt={p.hero.alt} fetchPriority="high"
          className="psz-hero__img [position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:-2] [@media(max-width:_1099px)]:[position:relative] [@media(max-width:_1099px)]:[height:44rem] [@media(max-width:_640px)]:[height:30rem]"
          style={{ objectPosition: p.hero.pos }}
          initial={off ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: ease.out }} />
        {/* cinematic scrim: dark from the copy side, a soft floor for the stats */}
        <span className="[position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(90deg,_rgba(14,_13,_24,_0.86)_0%,_rgba(14,_13,_24,_0.6)_34%,_rgba(14,_13,_24,_0.08)_64%,_rgba(14,_13,_24,_0)_100%),_linear-gradient(0deg,_rgba(14,_13,_24,_0.55)_0%,_rgba(14,_13,_24,_0)_32%)] [@media(max-width:_1099px)]:[bottom:auto] [@media(max-width:_1099px)]:[height:44rem] [@media(max-width:_1099px)]:[background:linear-gradient(180deg,_rgba(22,_21,_29,_0)_55%,_#16151d_100%)] [@media(max-width:_640px)]:[height:30rem]" aria-hidden />

        <div className="psz-hero__row [width:100%] [display:flex] [align-items:flex-end] [justify-content:space-between] [gap:4rem] [padding:6.4rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[padding:4.8rem] [@media(max-width:_1099px)]:[flex-direction:column] [@media(max-width:_1099px)]:[align-items:stretch] [@media(max-width:_1099px)]:[padding:0.8rem_2.4rem_3.2rem]">
          <div className="psz-hero__copy [max-width:76rem] [display:flex] [flex-direction:column] [gap:2.2rem] [color:#fff] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[max-width:66rem]">
            <motion.h1 className={`${MONO} [font-size:max(1.4rem,13px)] [font-weight:500] [color:#cdbfff] [&::before]:[content:'/_']`} {...rise(0.2)}>{p.hero.h1}</motion.h1>
            <SplitWords as="p" animateNow delay={0.3} lines={p.hero.lines}
              className="page-title psz-hero__title [font-weight:500] [font-size:7.2rem] [line-height:1.02] [letter-spacing:-0.24rem] [color:#fff] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[font-size:5.6rem] [@media(max-width:_1099px)]:[font-size:4.8rem] [@media(max-width:_640px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[letter-spacing:-0.1rem]" />
            <motion.p className="[font-size:max(1.9rem,16px)] [line-height:1.6] [color:rgba(255,_255,_255,_0.82)] [max-width:58rem]" {...rise(0.6)}>{p.hero.lead}</motion.p>
            <motion.div className="[margin-top:0.8rem]" {...rise(0.75)}><HeroCapture source={`practice-size:${p.slug}`} /></motion.div>
          </div>
          <ul className="psz-hero__stats [list-style:none] [margin:0] [padding:0] [display:flex] [gap:0] [color:#fff] [flex:none] [@media(min-width:_1100px)_and_(max-width:_1399px)]:[display:none] [@media(max-width:_1099px)]:[border-top:1px_solid_rgba(255,_255,_255,_0.22)] [@media(max-width:_1099px)]:[padding-top:2rem]">
            {p.hero.stats.map(([v, l], i) => (
              <motion.li key={l} className="psz-hero__stat [display:flex] [flex-direction:column] [gap:0.4rem] [padding-inline:3.2rem] [border-left:1px_solid_rgba(255,_255,_255,_0.24)] [first:border-left:0] [first:padding-left:0] [width:max-content] [max-width:20rem] [@media(max-width:_1099px)]:[flex:1] [@media(max-width:_1099px)]:[padding-inline:1.6rem]"
                initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.9 + i * 0.12 }}>
                <b className="[white-space:nowrap] [font-weight:500] [font-size:4.4rem] [line-height:1] [letter-spacing:-0.12rem] [font-variant-numeric:tabular-nums] [@media(max-width:_640px)]:[font-size:2.8rem]">{v}</b>
                <span className="[font-size:max(1.4rem,13px)] [line-height:1.35] [color:rgba(255,_255,_255,_0.72)]">{l}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* In short + the three sizes                                          */
/* ------------------------------------------------------------------ */
export function PszSizes({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  return (
    <section className={`psz-sizes ${SEC} [padding-top:10rem]! [@media(max-width:_1099px)]:[padding-top:6.4rem]!`} aria-label="In short">
      <div className="psz-sizes__short [display:grid] [grid-template-columns:24rem_minmax(0,_1fr)] [gap:2.4rem_4.8rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <p className={`${MONO} [color:var(--purple)] [padding-top:1rem]`}>/ In short</p>
        <Reveal as="p" className="psz-sizes__answer [font-weight:500] [font-size:3.2rem] [line-height:1.35] [letter-spacing:-0.06rem] [color:var(--ink-2)] [max-width:120rem] [text-wrap:pretty] [@media(max-width:_1099px)]:[font-size:2.4rem] [@media(max-width:_640px)]:[font-size:2rem]">{p.summary}</Reveal>
      </div>

      <div className="psz-sizes__grid [margin-top:8rem] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2rem] [@media(max-width:_1099px)]:[margin-top:4.8rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]" role="list" aria-label="Practice sizes">
        {SIZES.map((s, i) => {
          const here = s.slug === p.slug;
          return (
            <motion.div key={s.slug} role="listitem" initial={off ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.08 }}>
              <Link to={s.path} aria-current={here ? 'page' : undefined}
                className={`psz-size [position:relative] [display:flex] [flex-direction:column] [justify-content:flex-end] [gap:0.6rem] [height:46rem] [padding:3.2rem] [border-radius:2.4rem] [overflow:hidden] [isolation:isolate] [color:#fff] [@media(max-width:_1099px)]:[height:34rem] [@media(max-width:_640px)]:[padding:2.4rem] ${here ? '[outline:3px_solid_var(--purple)] [outline-offset:0.5rem]' : ''}`}>
                <img src={img(SIZE_IMG[s.slug].src)} alt="" loading="lazy" className="psz-size__img [position:absolute] [inset:0] [z-index:-2] [width:100%] [height:100%] [object-fit:cover] [transition:transform_1.2s_cubic-bezier(.16,1,.3,1)] [.psz-size:hover_&]:[transform:scale(1.04)]" style={{ objectPosition: SIZE_IMG[s.slug].pos }} />
                <span className="[position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(180deg,_rgba(14,_13,_24,_0)_25%,_rgba(14,_13,_24,_0.55)_55%,_rgba(14,_13,_24,_0.92)_100%)]" aria-hidden />
                <span className={`${MONO} [color:#cdbfff]`}>{here ? 'You’re here' : `0${i + 1}`}</span>
                <b className="[font-weight:500] [font-size:3.2rem] [line-height:1.1] [letter-spacing:-0.06rem] [@media(max-width:_640px)]:[font-size:2.6rem]">{s.name}</b>
                <span className="[font-size:max(1.6rem,15px)] [line-height:1.5] [color:rgba(255,_255,_255,_0.8)] [max-width:34rem]">{s.navLine}</span>
                {!here && <span className="[margin-top:0.6rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:#fff] [&_svg]:[transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [.psz-size:hover_&_svg]:[transform:translateX(0.5rem)]">See how we help <ArrowRight size={17} /></span>}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sticky rail                                                         */
/* ------------------------------------------------------------------ */
export const CHAPTERS: [string, string][] = [
  ['familiar', 'Sound familiar?'], ['changes', 'What changes at your size'], ['services', 'Services'], ['switch', 'How the switch works'],
  ['proof', 'Results'], ['guide', 'The guide'], ['pricing', 'Pricing'], ['faq', 'FAQs'],
];

export function PszRail() {
  const [on, setOn] = useState('familiar');
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let cur = CHAPTERS[0][0];
      for (const [id] of CHAPTERS) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) cur = id; }
      setOn(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <aside className="psz-rail [position:sticky] [top:12rem] [display:flex] [flex-direction:column] [gap:2.4rem] [@media(max-width:_1099px)]:[display:none]" aria-label="On this page">
      <nav className="psz-rail__nav">
        <p className={`${MONO} [color:#8a8fa0] [margin-bottom:1.2rem]`}>On this page</p>
        <ol className="[list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [border-left:1px_solid_#e4e0f2]">
          {CHAPTERS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={on === id ? 'true' : undefined}
                className={`psz-rail__link [display:block] [margin-left:-1px] [padding:0.7rem_0_0.7rem_1.6rem] [border-left:2px_solid_transparent] [font-size:max(1.5rem,14px)] [line-height:1.35] [transition:color_0.3s,_border-color_0.3s] [&:hover]:[color:var(--ink-2)] ${on === id ? '[color:var(--purple)]! [border-left-color:var(--purple)] [font-weight:500]' : '[color:#6b6f7c]'}`}>{label}</a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="psz-rail__card [border-radius:2rem] [overflow:hidden] [background:var(--panel)]">
        <div className="[display:flex] [flex-direction:column] [gap:0.8rem] [padding:1.8rem_2rem_2rem]">
          <b className="[font-weight:500] [font-size:max(1.9rem,16px)] [line-height:1.2] [color:var(--ink-2)]">Talk to a billing lead</b>
          <span className="[font-size:max(1.4rem,13px)] [line-height:1.45] [color:#5b5f72]">A real person, in your time zone.</span>
          <a href="#assessment" className="psz-rail__go [margin-top:0.6rem] [align-self:flex-start] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:1rem_1.6rem] [border-radius:999px] [background:var(--purple)] [color:#fff] [font-weight:500] [font-size:max(1.4rem,13px)] [transition:background_0.3s] [&:hover]:[background:#5a33e6]">Free review <ArrowRight size={15} /></a>
          <a href="tel:+12148512698" className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:max(1.4rem,13px)] [color:#4a4f63] [&:hover]:[color:var(--purple)]"><Phone size={14} aria-hidden /> 214-851-2698</a>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Sound familiar? (checklist)                                         */
/* ------------------------------------------------------------------ */
export function PszFamiliar({ p }: { p: PracticeSize }) {
  const [t, setT] = useState<boolean[]>(() => p.symptoms.items.map(() => false));
  const n = t.filter(Boolean).length;
  const off = useMotionOff();
  return (
    <section id="familiar" className="psz-fam [scroll-margin-top:10rem]" aria-labelledby="psz-fam-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ Check yourself</Eyebrow>
        <div id="psz-fam-t"><SplitWords className={H2S} lines={p.symptoms.lines} /></div>
        <p className={LEAD}>{p.symptoms.lead}</p>
      </div>
      <ul className="psz-fam__list [margin-top:4rem] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
        {p.symptoms.items.map((it, i) => (
          <li key={it}>
            <button type="button" aria-pressed={t[i]} onClick={() => setT((v) => v.map((x, j) => (j === i ? !x : x)))}
              className={`psz-fam__item [width:100%] [min-height:8.8rem] [display:flex] [align-items:flex-start] [gap:1.6rem] [padding:2.2rem_2.4rem] [border-radius:1.8rem] [text-align:left] [font-size:max(1.7rem,15px)] [line-height:1.45] [transition:background_0.3s,_border-color_0.3s,_color_0.3s] [border:1px_solid] ${t[i] ? '[background:var(--panel)] [border-color:var(--purple)] [color:var(--ink-2)]' : '[background:#fff] [border-color:#e8e5ef] [color:#4a4f63] [&:hover]:[border-color:#c9bdfb]'}`}>
              <span className={`[flex:none] [display:grid] [place-items:center] [width:2.6rem] [height:2.6rem] [margin-top:0.1rem] [border-radius:0.8rem] [transition:background_0.3s] ${t[i] ? '[background:var(--purple)] [color:#fff]' : '[border:1.5px_solid_#cfcadb]'}`} aria-hidden>{t[i] && <Check size={15} strokeWidth={3} />}</span>
              {it}
            </button>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="psz-fam__out [margin-top:1.6rem]">
        {n >= 3 ? (
          <motion.div className="[display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:2rem] [padding:2.4rem_2.8rem] [border-radius:2rem] [background:var(--ink-2)] [color:#fff]"
            initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: ease.out }}>
            <p className="[font-size:max(1.8rem,16px)] [line-height:1.5] [max-width:64rem]"><b className="[font-weight:600]">{n} of 6.</b> {p.symptoms.hit}</p>
            <Button light>Get my free review</Button>
          </motion.div>
        ) : (
          <p className="[font-size:max(1.5rem,14px)] [color:#8a8fa0]">{n === 0 ? 'Tap the ones that apply.' : `${n} ticked. ${3 - n} more and it’s time to talk.`}</p>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What changes at your size                                           */
/* ------------------------------------------------------------------ */
export function PszChanges({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  return (
    <section id="changes" className="psz-chg [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-chg-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ Built for your size</Eyebrow>
        <div id="psz-chg-t"><SplitWords className={H2S} lines={p.changes.lines} /></div>
        <p className={LEAD}>{p.changes.lead}</p>
      </div>
      <div className="psz-chg__grid [margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:4rem] [align-items:start] [@media(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div className="psz-chg__photo [position:sticky] [top:12rem] [@media(max-width:_1399px)]:[position:static]">
          <img src={img(p.changes.img)} alt={p.changes.alt} loading="lazy" className="[width:100%] [aspect-ratio:4_/_5] [object-fit:cover] [border-radius:2.4rem] [@media(max-width:_1399px)]:[aspect-ratio:16_/_9]" />
        </div>
        <ol className="psz-chg__pairs [list-style:none] [padding:0] [margin:0] [display:flex] [flex-direction:column] [gap:1.6rem]">
          {p.changes.pairs.map((pr, i) => (
            <motion.li key={i} className="psz-pair [border-top:1px_solid_#e6e3ec] [padding-top:0.8rem]"
              initial={off ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: i * 0.06 }}>
              <div className="[display:grid] [grid-template-columns:minmax(0,_1fr)_16rem] [gap:2rem] [padding:2.4rem_3.2rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.4rem_0]">
                <div className="[display:flex] [flex-direction:column] [gap:0.8rem]">
                  <span className={`${MONO} [color:#8a8fa0]`}>0{i + 1} · The problem</span>
                  <p className="[font-size:max(1.7rem,15px)] [line-height:1.55] [color:#5b5f72]">{pr.problem}</p>
                </div>
                <div className="[display:flex] [flex-direction:column] [justify-content:flex-start] [@media(max-width:_640px)]:[flex-direction:row] [@media(max-width:_640px)]:[align-items:baseline] [@media(max-width:_640px)]:[gap:1rem]">
                  <b className="[font-weight:600] [font-size:4rem] [line-height:1] [letter-spacing:-0.1rem] [color:var(--purple)] [font-variant-numeric:tabular-nums]">{pr.stat[0]}</b>
                  <span className="[margin-top:0.6rem] [font-size:max(1.4rem,13px)] [line-height:1.35] [color:#6b6f7c]">{pr.stat[1]}</span>
                </div>
              </div>
              <div className="[display:flex] [gap:1.4rem] [align-items:flex-start] [margin:0_3.2rem_2.8rem] [padding:2rem_2.4rem] [border-radius:1.6rem] [background:var(--panel)] [@media(max-width:_640px)]:[margin:0_0_2.4rem]">
                <span className="[flex:none] [display:grid] [place-items:center] [width:2.8rem] [height:2.8rem] [border-radius:50%] [background:var(--purple)] [color:#fff] [margin-top:0.1rem]" aria-hidden><Check size={15} strokeWidth={3} /></span>
                <p className="[font-size:max(1.7rem,15px)] [line-height:1.55] [color:var(--ink-2)] [font-weight:500]"><span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0_0_0_0)]">What we do: </span>{pr.fix}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */
export function PszServices({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  return (
    <section id="services" className="psz-svc [scroll-margin-top:10rem] [margin-top:14rem] [@media(max-width:_1099px)]:[margin-top:8rem]" aria-labelledby="psz-svc-t">
      <div className={`psz-svc__panel [position:relative] [isolation:isolate] [border-radius:3.2rem] [padding:6.4rem_5.6rem] [overflow:visible] ${WARM} [@media(max-width:_1099px)]:[padding:4rem_2.4rem] [@media(max-width:_1099px)]:[border-radius:2.4rem]`}>
        <span className="[position:absolute] [inset:0] [z-index:-1] [border-radius:inherit] [opacity:0.35] [mix-blend-mode:multiply] [background-size:cover] [background-repeat:no-repeat] [background-position:center]" style={{ backgroundImage: `url(${src(grain)})` }} aria-hidden />
        <div className="[position:relative] [z-index:1] [display:flex] [flex-direction:column] [gap:1.6rem] [max-width:64rem]">
          <Eyebrow>/ What we take off your plate</Eyebrow>
          <div id="psz-svc-t"><SplitWords className={H2S} lines={p.services.lines} /></div>
          <p className={LEAD}>{p.services.lead}</p>
        </div>
        <div className="[position:relative] [margin-top:4.8rem]">
        <ul className="psz-svc__grid [position:relative] [z-index:1] [list-style:none] [padding:0] [margin:0] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_1399px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {p.services.core.map((s, i) => {
            const Icon = (icons as Record<string, LucideIcon>)[s.icon] ?? Check;
            return (
              <motion.li key={s.title} initial={off ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
                <Link to={`/services/${s.slug}`} className="psz-svc__card [height:100%] [display:flex] [flex-direction:column] [gap:1rem] [padding:2.6rem] [border-radius:2rem] [background:#fff] [color:var(--ink-2)] [transition:box-shadow_0.4s,_transform_0.4s] [&:hover]:[box-shadow:0_2rem_4rem_-2.4rem_rgba(25,_37,_51,_0.3)] [&:hover]:[transform:translateY(-0.3rem)]">
                  <span className="[display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:1.2rem] [background:#f1edff] [color:var(--purple)]" aria-hidden><Icon size={21} strokeWidth={1.7} /></span>
                  <b className="[margin-top:0.6rem] [font-weight:500] [font-size:max(2rem,17px)] [line-height:1.25]">{s.title}</b>
                  <span className="[font-size:max(1.6rem,15px)] [line-height:1.5] [color:#5b5f72]">{s.body}</span>
                  <span className="[margin-top:auto] [padding-top:0.8rem] [display:inline-flex] [align-items:center] [gap:0.4rem] [font-size:max(1.5rem,14px)] [font-weight:500] [color:var(--purple)]">Learn more <ArrowUpRight size={15} /></span>
                </Link>
              </motion.li>
            );
          })}
        </ul>
        </div>
        <div className="[position:relative] [z-index:1] [margin-top:2.4rem] [display:flex] [flex-wrap:wrap] [align-items:center] [gap:1rem]">
          <span className={`${MONO} [color:#6b6f7c] [margin-right:0.6rem]`}>Add when you need it</span>
          {p.services.addOns.map(([slug, t]) => (
            <Link key={slug} to={`/services/${slug}`} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.9rem_1.6rem] [border-radius:999px] [background:#fff] [border:1px_solid_#e4e1ea] [font-size:max(1.5rem,14px)] [color:var(--ink-2)] [transition:border-color_0.3s] [&:hover]:[border-color:var(--purple)]"><Plus size={14} aria-hidden /> {t}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How the switch works                                                */
/* ------------------------------------------------------------------ */
export function PszSwitch({ p }: { p: PracticeSize }) {
  const ref = useRef<HTMLOListElement>(null);
  const off = useMotionOff();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section id="switch" className="psz-sw [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-sw-t">
      <div className="[display:grid] [grid-template-columns:minmax(0,_0.8fr)_minmax(0,_1.2fr)] [gap:4.8rem] [align-items:start] [@media(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div className="[position:sticky] [top:12rem] [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1399px)]:[position:static]">
          <Eyebrow>/ Switching</Eyebrow>
          <div id="psz-sw-t"><SplitWords className={H2S} lines={p.switch.lines} /></div>
          <p className={LEAD}>{p.switch.lead}</p>
          <div className="[margin-top:1.6rem]"><Button>Start with a free review</Button></div>
        </div>
        <ol ref={ref} className="psz-sw__steps [list-style:none] [margin:0] [position:relative] [display:flex] [flex-direction:column] [gap:1.2rem] [padding-left:5.6rem] [@media(max-width:_640px)]:[padding-left:4.4rem]">
          <span className="[position:absolute] [left:1.9rem] [top:2.4rem] [bottom:2.4rem] [width:2px] [background:#ece8f4] [@media(max-width:_640px)]:[left:1.3rem]" aria-hidden>
            <motion.span className="[position:absolute] [inset:0] [background:var(--purple)] [transform-origin:top]" style={{ scaleY: off ? 1 : fill }} />
          </span>
          {p.switch.steps.map((s, i) => (
            <li key={s.title} className="psz-sw__step [position:relative] [padding:2.8rem_3.2rem] [border-radius:2.4rem] [background:#fff] [border:1px_solid_#ece8f4] [@media(max-width:_640px)]:[padding:2.4rem_2rem]">
              <span className="[position:absolute] [left:-5.6rem] [top:2.6rem] [display:grid] [place-items:center] [width:4rem] [height:4rem] [border-radius:50%] [background:#fff] [border:2px_solid_var(--purple)] [color:var(--purple)] [font-weight:600] [font-size:max(1.5rem,14px)] [@media(max-width:_640px)]:[left:-4.4rem] [@media(max-width:_640px)]:[width:2.8rem] [@media(max-width:_640px)]:[height:2.8rem]" aria-hidden>{i + 1}</span>
              <span className={`${MONO} [color:var(--purple)]`}>{s.when}</span>
              <h3 className="[margin-top:0.6rem] [font-weight:500] [font-size:max(2.4rem,19px)] [line-height:1.2] [color:var(--ink-2)]">{s.title}</h3>
              <p className="[margin-top:0.8rem] [font-size:max(1.7rem,15px)] [line-height:1.55] [color:#5b5f72]">{s.body}</p>
              <span className="[margin-top:1.6rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:var(--panel)] [font-size:max(1.4rem,13px)] [color:var(--ink-2)]"><Check size={13} strokeWidth={3} className="[color:var(--purple)]" aria-hidden /> {s.out}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Video CTA                                                           */
/* ------------------------------------------------------------------ */
export function PszVideoCta({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => { const el = v.current; if (!el) return; if (off) el.pause(); else el.play().catch(() => {}); }, [off]);
  return (
    <section className="psz-vcta [position:relative] [isolation:isolate] [margin-top:14rem] [border-radius:3.2rem] [overflow:hidden] [min-height:56rem] [display:flex] [align-items:flex-end] [padding:4rem] [@media(max-width:_1099px)]:[margin-top:8rem] [@media(max-width:_1099px)]:[border-radius:2.4rem] [@media(max-width:_1099px)]:[padding:1.6rem] [@media(max-width:_1099px)]:[min-height:48rem]" aria-labelledby="psz-vcta-t">
      <video ref={v} className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:-1]" src={src(loop)} poster={src(poster)} muted loop playsInline autoPlay={!off} preload="metadata" aria-hidden />
      <div className="psz-vcta__card [max-width:60rem] [padding:4rem] [border-radius:2.4rem] [background:rgba(255,_255,_255,_0.94)] [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]">
        <span className={`${MONO} [color:var(--purple)]`}>/ Free, no contract</span>
        <h2 id="psz-vcta-t" className="[font-weight:500] [font-size:3.6rem] [line-height:1.1] [letter-spacing:-0.08rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_640px)]:[font-size:2.8rem]">{p.midCta.title}</h2>
        <p className={LEAD}>{p.midCta.body}</p>
        <div className="[margin-top:0.8rem]"><Button>Send us a month of claims</Button></div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Proof                                                               */
/* ------------------------------------------------------------------ */
export function PszProof({ p }: { p: PracticeSize }) {
  const off = useMotionOff();
  return (
    <section id="proof" className="psz-proof [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-proof-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ Results</Eyebrow>
        <div id="psz-proof-t"><SplitWords className={H2S} lines={p.proof.lines} /></div>
      </div>
      <div className="psz-proof__grid [margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:2rem] [@media(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)]">
        <motion.div className="psz-proof__phone [border-radius:2.4rem] [overflow:hidden] [min-height:44rem] [@media(max-width:_1399px)]:[min-height:0] [@media(max-width:_1399px)]:[aspect-ratio:4_/_3]"
          initial={off ? false : { opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={vp} transition={{ duration: 1, ease: ease.out }}>
          <img src={img(p.proof.img)} alt={p.proof.alt} loading="lazy" className="[width:100%] [height:100%] [object-fit:cover]" />
        </motion.div>
        <div className="psz-proof__case [display:flex] [flex-direction:column] [gap:2.4rem] [padding:4rem] [border-radius:2.4rem] [background:var(--panel)] [@media(max-width:_640px)]:[padding:2.8rem_2.4rem]">
          <div>
            <b className="[display:block] [font-weight:500] [font-size:max(2.6rem,20px)] [color:var(--ink-2)]">{p.proof.name}</b>
            <span className={`${MONO} [color:#6b6f7c]`}>{p.proof.kind}</span>
          </div>
          <p className={LEAD}>{p.proof.story}</p>
          <ul className="[display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_480px)]:[grid-template-columns:minmax(0,_1fr)]">
            {p.proof.metrics.map(([v, l]) => (
              <li key={l} className="[padding:2rem] [border-radius:1.6rem] [background:#fff] [display:flex] [flex-direction:column] [gap:0.4rem]">
                <b className="[font-weight:600] [font-size:3.4rem] [line-height:1.05] [letter-spacing:-0.08rem] [color:var(--purple)] [font-variant-numeric:tabular-nums]">{v}</b>
                <span className="[font-size:max(1.4rem,13px)] [line-height:1.35] [color:#5b5f72]">{l}</span>
              </li>
            ))}
          </ul>
          <figure className="[margin-top:auto] [padding-top:2.4rem] [border-top:1px_solid_#e4e0f2]">
            <blockquote className="[font-size:max(2rem,17px)] [line-height:1.45] [color:var(--ink-2)] [font-weight:500]">“{p.proof.quote}”</blockquote>
            <figcaption className="[margin-top:1rem] [font-size:max(1.5rem,14px)] [color:#6b6f7c]">{p.proof.who}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Guide                                                               */
/* ------------------------------------------------------------------ */
export function PszGuide({ p }: { p: PracticeSize }) {
  return (
    <section id="guide" className="psz-guide [scroll-margin-top:10rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]" aria-labelledby="psz-guide-t">
      <div className="[display:flex] [flex-direction:column] [gap:1.6rem] [max-width:80rem]">
        <Eyebrow>/ The guide</Eyebrow>
        <div id="psz-guide-t"><SplitWords className={H2S} lines={p.guide.lines} /></div>
        <p className={LEAD}>{p.guide.lead}</p>
      </div>
      <div className="psz-guide__wrap [margin-top:4.8rem] [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_0.62fr)] [gap:4.8rem] [align-items:start] [@media(max-width:_1399px)]:[grid-template-columns:minmax(0,_1fr)]">
      <div className="psz-guide__body [display:flex] [flex-direction:column] [border-top:1px_solid_#e8e5ef]">
        {p.guide.sections.map((s, i) => (
          <article key={s.h} className="psz-guide__sec [display:grid] [grid-template-columns:6rem_minmax(0,_1fr)] [gap:2.4rem] [padding:3.2rem_0] [border-bottom:1px_solid_#e8e5ef] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:0.8rem]">
            <span className={`${MONO} [color:var(--purple)] [padding-top:0.6rem]`}>{String(i + 1).padStart(2, '0')}</span>
            <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
              <h3 className="[font-weight:500] [font-size:max(2.6rem,20px)] [line-height:1.2] [letter-spacing:-0.04rem] [color:var(--ink-2)]">{s.h}</h3>
              {s.p.map((t) => <p key={t} className={`${LEAD} [max-width:72ch]`}>{t}</p>)}
              {s.more && (
                <details className="psz-guide__more [group] [max-width:72ch]">
                  <summary className="[list-style:none] [cursor:pointer] [display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)] [&::-webkit-details-marker]:[display:none] [&:hover]:[text-decoration:underline] [text-underline-offset:0.3em]">
                    <Plus size={15} className="[transition:transform_0.3s] [.psz-guide\_\_more[open]_&]:[transform:rotate(45deg)]" aria-hidden /> <span className="[.psz-guide\_\_more[open]_&]:[display:none]">Read more</span><span className="[display:none] [.psz-guide\_\_more[open]_&]:[display:inline]">Show less</span>
                  </summary>
                  {s.more.map((t) => <p key={t} className={`${LEAD} [margin-top:1.2rem]`}>{t}</p>)}
                </details>
              )}
            </div>
          </article>
        ))}
      </div>
      <figure className="psz-guide__clip [position:sticky] [top:12rem] [margin:0] [border-radius:2.4rem] [overflow:hidden] [background:#f2f2f0] [@media(max-width:_1399px)]:[position:static] [@media(max-width:_1399px)]:[max-width:56rem]">
        <img src={src(clipboard)} alt="Checklist: seven questions to ask any billing company before you sign" loading="lazy" className="[width:100%] [height:auto] [display:block]" />
      </figure>
      </div>
    </section>
  );
}

export { SEC, H2, u };
