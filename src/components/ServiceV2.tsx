'use client';
/**
 * Service page template v2 (Dec 2026): the service-specific folds, driven by one `ServiceV2` entry.
 * - ServiceHeroV2 (block `svh`): topic H1 in the breadcrumb, headline, answer-first opening, capture, trust row,
 *   two licensed photos stacked right with three glass widgets (live card, ring, bars).
 * - DocReader (block `sdr`): the signature fold. A paper document on the left (remittance, enrollment tracker,
 *   superbill, clinical note, aging board…) whose lines are tabs; the right panel reads the picked line in plain
 *   words, with three steps and the route. Every panel is in the server HTML (inactive ones display:none).
 * Loops stop on useMotionOff() (end state shown) and pause off screen via useLive.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, animate, AnimatePresence } from 'motion/react';
import { ChevronLeft, Check, Phone, BadgeCheck, FileText, Stethoscope, Send, Receipt, ClipboardCheck, Search, Video, Layers, ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { Eyebrow, SplitWords, useLive } from './ui';
import { HeroCapture } from './HeroCapture';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import type { ServiceV2, LiveCard, RingCard, BarsCard, DocData, LiveIcon } from '../data/service-v2/types';
import hipaa from '../assets/hipaa-badge.png';
import { tabKeys } from './tabKeys';

const PAYERS = ['Medicare', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Blue Cross', 'Humana'];
const MONO = '[font-family:var(--f-mono)] [text-transform:uppercase] [letter-spacing:0.06em]';
const GLASS = String.raw`[isolation:isolate] [overflow:hidden] [border-radius:2.4rem] [background:linear-gradient(135deg,rgba(255,255,255,.8),rgba(255,255,255,.6))] [backdrop-filter:blur(2.4rem)_saturate(170%)] [-webkit-backdrop-filter:blur(2.4rem)_saturate(170%)] [border:1px_solid_rgba(255,255,255,.6)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.85),inset_0_-1px_0_rgba(255,255,255,.18),0_3rem_6rem_-2.4rem_rgba(30,20,90,.45)] [color:var(--ink-2)] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:-1] [&::before]:[pointer-events:none] [&::before]:[background:radial-gradient(120%_80%_at_0%_0%,rgba(255,255,255,.55),transparent_55%),radial-gradient(90%_70%_at_100%_100%,rgba(138,107,255,.16),transparent_60%)]`;
const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const up = (d: number) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, ease: ease.out, delay: d } });
const ICONS: Record<LiveIcon, typeof Phone> = { phone: Phone, badge: BadgeCheck, file: FileText, stethoscope: Stethoscope, send: Send, receipt: Receipt, clipboard: ClipboardCheck, search: Search, video: Video, layers: Layers };

function useTick(live: boolean, off: boolean, every: number, n: number, end: number) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (off) { setT(end); return; }
    if (!live) return;
    const id = window.setInterval(() => setT((v) => (v + 1) % n), every);
    return () => window.clearInterval(id);
  }, [live, off, every, n, end]);
  return t;
}
function useCount(to: number, delay: number, dur = 1.8) {
  const off = useMotionOff();
  const [v, setV] = useState(off ? to : 0);
  useEffect(() => {
    if (off) { setV(to); return; }
    const c = animate(0, to, { duration: dur, ease: ease.out, delay, onUpdate: (x) => setV(x) });
    return () => c.stop();
  }, [off, to, delay, dur]);
  return v;
}

/* ---------- hero widgets ---------- */
function Live({ c }: { c: LiveCard }) {
  const ref = useRef<HTMLDivElement>(null);
  const live = useLive(ref); const off = useMotionOff();
  const t = useTick(live, off, 1000, 14, 9);
  const done = t >= 6;
  const Ic = ICONS[c.icon];
  const secs = 12 * 60 + 41 + t;
  const clock = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
  const pct = done ? 100 : 18 + t * 12;
  return (
    <motion.div aria-hidden ref={ref} className={`svh__live [position:absolute] [left:2.4rem] [top:2.4rem] [width:min(46rem,_calc(100%_-_4.8rem))] [padding:2.2rem_2.4rem] ${GLASS}`} {...up(1.1)}>
      <div className="[display:flex] [align-items:center] [gap:1.4rem]">
        <span className="[flex:none] [width:4.4rem] [height:4.4rem] [border-radius:1.4rem] [display:grid] [place-items:center] [color:#fff] [background:linear-gradient(145deg,#9a7dff,#5b33f0)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.4),0_0.8rem_2rem_-0.6rem_rgba(90,50,240,.7)]"><Ic size={19} /></span>
        <span className="[flex:1] [min-width:0]">
          <b className="[display:block] [font-weight:500] [font-size:max(1.7rem,15px)] [letter-spacing:-0.02rem] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{c.title}</b>
          <span className="[display:flex] [align-items:center] [gap:0.6rem] [margin-top:0.3rem] [font-size:max(1.4rem,13px)] [color:#3d4152]"><i className="[width:0.7rem] [height:0.7rem] [border-radius:50%] [background:#2bc48a] [box-shadow:0_0_0_0.3rem_rgba(43,196,138,.18)]" />{c.live}</span>
        </span>
        <b className="[font-weight:500] [font-size:max(2rem,16px)] [font-variant-numeric:tabular-nums] [letter-spacing:-0.02rem] [white-space:nowrap]">{c.meter === 'wave' ? clock : (c.right ?? `${pct}%`)}</b>
      </div>
      {c.meter === 'wave' ? (
        <span className="[display:flex] [align-items:center] [gap:0.35rem] [height:3.2rem] [margin-top:1.8rem]" aria-hidden>
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} className="[display:block] [flex:1] [border-radius:1rem] [background:linear-gradient(180deg,#c3b4ff,#6a41f9)] [transition:height_0.45s_cubic-bezier(.16,1,.3,1)]"
              style={{ height: `${22 + ((i * 37 + t * 23) % 78)}%`, opacity: 0.45 + ((i * 13) % 10) / 18 }} />
          ))}
        </span>
      ) : (
        <span className="[display:block] [height:1rem] [margin-top:2rem] [margin-bottom:1rem] [border-radius:99rem] [background:rgba(106,65,249,.14)] [overflow:hidden]" aria-hidden>
          <span className="[display:block] [height:100%] [border-radius:99rem] [background:linear-gradient(90deg,#9a7dff,#5b33f0)] [transition:width_0.8s_cubic-bezier(.16,1,.3,1)]" style={{ width: `${pct}%` }} />
        </span>
      )}
      <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1rem] [margin-top:1.8rem] [padding-top:1.6rem] [border-top:1px_solid_rgba(25,37,51,.08)] [font-size:max(1.5rem,14px)]">
        <span className="[color:#3d4152] [min-width:0] [line-height:1.35]">{c.foot}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={done ? 'y' : 'n'} initial={off ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}
            className={`[display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.5rem_1.1rem] [border-radius:99rem] [font-weight:500] [white-space:nowrap] ${done ? '[background:var(--purple)] [color:#fff]' : '[background:#efeaff] [color:#4a24d6]'}`}>
            {done ? <><Check size={13} strokeWidth={3} />{c.done}</> : c.pending}
          </motion.span>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Ring({ c, id }: { c: RingCard; id: string }) {
  const v = Math.round(useCount(c.value, 1.3));
  const C = 2 * Math.PI * 34;
  return (
    <motion.div aria-hidden className={`svh__ring [position:absolute] [left:2.4rem] [top:2.4rem] [width:min(42rem,_calc(100%_-_4.8rem))] [padding:2.2rem_2.4rem] ${GLASS}`} {...up(1.25)}>
      <div className="[display:flex] [align-items:center] [gap:2rem] [@media(max-width:_480px)]:[gap:1.4rem]">
        <span className="[position:relative] [flex:none] [width:9.6rem] [height:9.6rem]">
          <svg viewBox="0 0 80 80" className="[width:100%] [height:100%] [transform:rotate(-90deg)]" aria-hidden>
            <defs><linearGradient id={`ring-${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c3b4ff" /><stop offset="1" stopColor="#6a41f9" /></linearGradient></defs>
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(106,65,249,.12)" strokeWidth="7" />
            <circle cx="40" cy="40" r="34" fill="none" stroke={`url(#ring-${id})`} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${(C * v) / 100} ${C}`} />
          </svg>
          <b className="[position:absolute] [inset:0] [display:grid] [place-items:center] [font-weight:500] [font-size:2.6rem] [letter-spacing:-0.06rem] [font-variant-numeric:tabular-nums]">{v}%</b>
        </span>
        <span className="[min-width:0]">
          <b className="[display:block] [font-weight:500] [font-size:max(1.8rem,15px)] [line-height:1.25] [letter-spacing:-0.02rem]">{c.label}</b>
          <span className="[display:inline-flex] [align-items:center] [gap:0.4rem] [margin-top:1rem] [padding:0.4rem_1rem] [border-radius:99rem] [background:#efeaff] [color:#4a24d6] [font-size:max(1.4rem,13px)] [font-weight:500] [white-space:nowrap] [@media(max-width:_480px)]:[white-space:normal]">{c.delta}</span>
        </span>
      </div>
    </motion.div>
  );
}

const WEEKS = [0.42, 0.58, 0.5, 0.74, 0.66, 0.9];
function Bars({ c }: { c: BarsCard }) {
  const v = useCount(c.value, 1.5, 2);
  const off = useMotionOff();
  return (
    <motion.div aria-hidden className={`svh__bars [position:absolute] [right:2.4rem] [bottom:2.4rem] [width:min(30rem,_calc(100%_-_4.8rem))] [padding:2.2rem_2.4rem] ${GLASS} [@media(max-width:_640px)]:[display:none]`} {...up(1.4)}>
      <span className="[display:block] [font-size:max(1.5rem,14px)] [color:#3d4152]">{c.label}</span>
      <b className="[display:block] [margin-top:0.6rem] [font-weight:500] [font-size:4rem] [line-height:1] [letter-spacing:-0.1rem] [font-variant-numeric:tabular-nums]">{c.prefix ?? ''}{Math.round(v).toLocaleString('en-US')}{c.suffix ?? ''}</b>
      <span className="[display:flex] [align-items:flex-end] [gap:0.6rem] [height:5.6rem] [margin-top:2rem]" aria-hidden>
        {WEEKS.map((h, i) => (
          <motion.i key={i} className={`[display:block] [flex:1] [border-radius:0.6rem] ${i === WEEKS.length - 1 ? '[background:linear-gradient(180deg,#4f28ea,#3412b8)]' : '[background:#6f52ec]'}`}
            style={{ height: `${h * 100}%`, transformOrigin: 'bottom' }}
            initial={off ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: 1, ease: ease.out, delay: 1.6 + i * 0.08 }} />
        ))}
      </span>
    </motion.div>
  );
}

function Crumbs({ current }: { current: ReactNode }) {
  return (
    <motion.nav className={`svh__crumbs [display:flex] [flex-wrap:wrap] [align-items:center] [gap:1rem] ${MONO} [font-size:max(1.4rem,14px)] [color:#636673] [&_a]:[display:inline-flex] [&_a]:[align-items:center] [&_a]:[gap:0.4rem] [&_a]:[color:var(--purple)]`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} aria-label="Breadcrumb">
      <Link to="/services"><ChevronLeft size={16} /> Services</Link><span>/</span>{current}
    </motion.nav>
  );
}

/* ================================================================== */
/* Hero                                                                */
/* ================================================================== */
export function ServiceHeroV2({ v, source }: { v: ServiceV2; source: string }) {
  const h = v.hero;
  const off = useMotionOff();
  const stackRef = useRef<HTMLDivElement>(null);
  const live = useLive(stackRef);
  const zoom = `[animation:jy-drift_22s_ease-in-out_infinite_alternate] ${live ? '' : '[animation-play-state:paused]'}`;
  return (
    <section className="svh [padding:13.2rem_var(--gutter)_0] [@media(max-width:_1099px)]:[padding-top:11rem]">
      <div className="svh__grid [display:grid] [grid-template-columns:minmax(0,_0.95fr)_minmax(0,_1.05fr)] [gap:7.2rem] [align-items:stretch] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="svh__copy [display:flex] [flex-direction:column] [justify-content:center]">
          <Crumbs current={<h1 className="svh__h1 [font:inherit] [color:inherit] [margin:0]">{v.seo.h1}</h1>} />
          <p className="svh__title [margin-top:3.2rem] [font-weight:500] [font-size:6.4rem] [line-height:1.04] [letter-spacing:-0.2rem] [color:var(--ink-3)] [text-wrap:balance] [@media(max-width:_1099px)]:[margin-top:2.8rem] [@media(max-width:_1099px)]:[font-size:4.4rem] [@media(max-width:_640px)]:[font-size:4rem]">
            <motion.span className="[display:block]" {...up(0.3)}>{h.lines[0]}</motion.span>
            <motion.span className="[display:block] [color:var(--purple)]" {...up(0.42)}>{h.lines[1]}</motion.span>
          </p>
          <motion.p className="svh__sub [margin-top:2.4rem] [font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63] [max-width:56rem]" {...up(0.6)}>{v.seo.opening}</motion.p>
          <motion.div className="svh__cta dha [margin-top:3.2rem]" {...up(0.75)}><HeroCapture source={source} /></motion.div>
          <motion.div className="svh__trust [display:grid] [grid-template-columns:minmax(0,_1fr)_auto] [align-items:center] [gap:3.2rem] [margin-top:4rem] [padding-top:3.2rem] [border-top:1px_solid_#ece8f8] [max-width:640px] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:2.4rem]" {...up(0.9)}>
            <ul className="[list-style:none] [display:flex] [flex-direction:column] [gap:1.2rem]">
              {h.bullets.map((b) => (
                <li key={b} className="[display:flex] [align-items:center] [gap:1.2rem] [font-size:max(1.7rem,15px)] [color:var(--ink-2)]"><span className="[width:2.2rem] [height:2.2rem] [border-radius:50%] [display:grid] [place-items:center] [flex:none] [background:var(--purple)] [color:#fff]"><Check size={12} strokeWidth={3} /></span>{b}</li>
              ))}
            </ul>
            <div className="[display:flex] [align-items:center] [gap:1.2rem] [padding-left:2.4rem] [border-left:1px_solid_#ece8f8] [@media(max-width:_640px)]:[padding-left:0] [@media(max-width:_640px)]:[border-left:0]">
              <img src={hipaa} alt="" className="[flex:none] [width:6.4rem] [height:6.4rem] [border-radius:50%] [object-fit:contain] [background:#fff] [box-shadow:0_0_0_1px_#ebe7f7,0_0.8rem_2.4rem_rgba(40,20,120,.08)]" />
              <span className="[display:flex] [flex-direction:column] [gap:0.3rem]">
                <b className="[font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--ink-2)] [white-space:nowrap]">HIPAA compliant</b>
                <span className="[font-size:max(1.4rem,13px)] [color:#4a4f63] [white-space:nowrap]">BAA with every client</span>
              </span>
            </div>
          </motion.div>
        </div>
        <motion.div ref={stackRef} className="svh__stack [display:grid] [grid-template-rows:minmax(0,_1fr)_minmax(0,_1fr)] [gap:1.2rem] [height:clamp(60rem,_calc(100svh_-_20rem),_76rem)] [@media(max-width:_1099px)]:[height:auto] [@media(max-width:_1099px)]:[grid-template-rows:none] [@media(max-width:_1099px)]:[grid-auto-rows:38rem] [@media(max-width:_640px)]:[grid-auto-rows:34rem]"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.2 }}>
          {[h.top, h.bottom].map((ph, k) => (
            <div key={k} className="svh__tile [position:relative] [overflow:hidden] [border-radius:3.2rem] [background:#ece9f6] [isolation:isolate]">
              <img src={ph.src} alt={ph.alt} className={`[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:-1] ${off ? '' : zoom}`} style={{ objectPosition: ph.pos ?? '50% 50%' }} />
              {k === 0 ? <Live c={h.live} /> : <><Ring c={h.ring} id={v.slug} /><Bars c={h.bars} /></>}
              {k === 0 && <p className="sr-only">{`Illustrative example: ${h.live.title}, ${h.live.done}. ${h.ring.label}: ${h.ring.value}% (${h.ring.delta}). ${h.bars.label}: ${h.bars.prefix ?? ''}${h.bars.value.toLocaleString('en-US')}${h.bars.suffix ?? ''}.`}</p>}
            </div>
          ))}
        </motion.div>
      </div>
      <motion.div className="svh__payers [display:flex] [align-items:center] [gap:4.8rem] [margin-top:4.8rem] [white-space:nowrap] [overflow:hidden] [mask-image:linear-gradient(90deg,#000_85%,transparent)] [@media(max-width:_1099px)]:[gap:2.8rem] [@media(max-width:_1099px)]:[margin-top:3.2rem]" {...up(1.2)} aria-label="Payers we work with">
        <span className={`${MONO} [font-size:max(1.2rem,12px)] [color:#5f6373]`}>Every major payer</span>
        {PAYERS.map((p) => <span key={p} className="[font-weight:600] [font-size:max(1.9rem,15px)] [letter-spacing:-0.04rem] [color:#3d4152] [opacity:0.8]">{p}</span>)}
      </motion.div>
    </section>
  );
}

/* ================================================================== */
/* Signature fold: document reader                                     */
/* ================================================================== */
export function DocReader({ d }: { d: DocData }) {
  const [i, setI] = useState(0);
  const off = useMotionOff();
  const cols = [...d.doc.cols.map((c) => c.w), '11rem'].join('_');
  const colsSm = [...d.doc.cols.filter((c) => !c.hideSm).map((c) => c.w), '9rem'].join('_');
  const grid = { gridTemplateColumns: cols.replace(/_/g, ' ') } as const;
  const panel = (r: DocData['doc']['rows'][number]) => (
    <>
      <div className="[display:flex] [align-items:center] [gap:1.2rem] [flex-wrap:wrap]">
        <span className={`${MONO} [padding:0.6rem_1.2rem] [border-radius:0.8rem] [background:var(--purple)] [color:#fff] [font-size:max(1.4rem,13px)]`}>{r.tag}</span>
        <span className={`${MONO} [font-size:max(1.3rem,12px)] [color:var(--purple)]`}>{r.kind}</span>
      </div>
      <p className="[margin-top:2.4rem] [font-weight:500] [font-size:4rem] [line-height:1.15] [letter-spacing:-0.1rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3rem]">“{r.quote}”</p>
      <ol className="[list-style:none] [position:relative] [margin-top:3.6rem] [display:flex] [flex-direction:column] [gap:2rem] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[left:1.5rem] [&::before]:[top:1.6rem] [&::before]:[bottom:1.6rem] [&::before]:[width:2px] [&::before]:[background:#ddd4ff]">
        {r.fix.map((f, k) => (
          <li key={f} className="[position:relative] [display:flex] [align-items:center] [gap:1.6rem] [font-size:max(1.8rem,16px)] [line-height:1.4] [color:var(--ink-2)]">
            <span className="[flex:none] [display:grid] [place-items:center] [width:3.2rem] [height:3.2rem] [border-radius:50%] [background:#fff] [border:2px_solid_var(--purple)] [color:var(--purple)] [font-size:max(1.3rem,12px)] [font-weight:600]">{k + 1}</span>{f}
          </li>
        ))}
      </ol>
      <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [flex-wrap:wrap] [margin-top:3.6rem] [padding-top:2.4rem] [border-top:1px_solid_#e3ddf6]">
        <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">{r.route[0]}: <b className="[font-weight:500] [color:var(--ink-2)]">{r.route[1]}</b></span>
        {r.stake && <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">{r.stake[0]}: <b className="[font-weight:500] [color:var(--purple)]">{r.stake[1]}</b></span>}
        {r.rel && <Link to={r.rel[1]} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)]">{r.rel[0]} <ArrowUpRight size={15} /></Link>}
      </div>
    </>
  );
  const rowCls = `sdr__row ${MONO} [position:relative] [width:100%] [display:grid] [gap:1.2rem] [align-items:center] [padding:1.3rem_1.2rem] [border-radius:1rem] [text-align:left] [font-size:max(1.4rem,12px)] [letter-spacing:0.02em]! [text-transform:none]! [border-top:1px_dashed_#e6e1f2] [transition:background_0.3s,_color_0.3s] [&:focus-visible]:[outline:2px_solid_var(--purple)]`;
  const smHide = (k: number) => (d.doc.cols[k]?.hideSm ? '[@media(max-width:_640px)]:[display:none]' : '');
  return (
    <section className={`sdr ${SEC}`} id="how-we-work">
      <style>{`@media (max-width: 640px){.sdr__g{grid-template-columns:${colsSm.replace(/_/g, ' ')}!important}}`}</style>
      <div className="sdr__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:56rem]`}>{d.lead}</p>
      </div>
      <ol tabIndex={0} aria-label="How it works, step by step" className="sdr__steps [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:0.4rem] [&:focus-visible]:[border-radius:1rem] [list-style:none] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.6rem] [margin-top:5.6rem] [@media(max-width:_1099px)]:[display:flex] [@media(max-width:_1099px)]:[overflow-x:auto] [@media(max-width:_1099px)]:[margin:4rem_-2rem_0] [@media(max-width:_1099px)]:[padding:0_2rem] [@media(max-width:_1099px)]:[scrollbar-width:none] [@media(max-width:_1099px)]:[&::-webkit-scrollbar]:[display:none]">
        {d.steps.map(([t, b], k) => (
          <li key={t} className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding-top:2rem] [border-top:2px_solid_#e6dfff] [@media(max-width:_1099px)]:[flex:0_0_20rem]">
            <span className={`${MONO} [font-size:max(1.2rem,12px)] [color:var(--purple)]`}>{String(k + 1).padStart(2, '0')}</span>
            <b className="[font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{t}</b>
            <span className="[font-size:max(1.6rem,15px)] [line-height:1.45] [color:#4a4f63]">{b}</span>
          </li>
        ))}
      </ol>
      <div className="sdr__desk [position:relative] [margin-top:4rem] [padding:6rem] [border-radius:3.2rem] [background:var(--panel)] [border:1px_solid_#efebfb] [display:grid] [grid-template-columns:minmax(0,_1.05fr)_minmax(0,_0.95fr)] [gap:4.8rem] [align-items:center] [overflow:hidden] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:2.4rem_1.6rem] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <div className="sdr__paper [position:relative] [background:#fff] [border-radius:1.6rem] [padding:3.2rem_3.2rem_2.4rem] [box-shadow:0_4rem_10rem_-3rem_rgba(57,28,160,.28),0_0.6rem_1.6rem_rgba(57,28,160,.06)] [rotate:-1.2deg] [@media(max-width:_1099px)]:[rotate:none] [@media(max-width:_1099px)]:[padding:2rem_1.4rem_1.6rem]">
          <div className="[display:flex] [align-items:flex-start] [justify-content:space-between] [gap:1.6rem] [padding-bottom:2rem] [border-bottom:2px_solid_var(--ink-2)]">
            <div>
              <b className="[display:block] [font-weight:600] [font-size:max(2rem,16px)] [color:var(--ink-2)]">{d.doc.title}</b>
              <span className={`${MONO} [display:block] [margin-top:0.6rem] [font-size:max(1.2rem,11px)] [color:#5f6373]`}>{d.doc.meta}</span>
            </div>
            {d.doc.side && <span className={`${MONO} [font-size:max(1.2rem,11px)] [color:#5f6373] [text-align:right] [white-space:pre-line] [@media(max-width:_640px)]:[display:none]`}>{d.doc.side}</span>}
          </div>
          <div className={`sdr__g ${MONO} [display:grid] [gap:1.2rem] [padding:1.4rem_1.2rem_1rem] [font-size:max(1.1rem,10px)] [color:#5f6373]`} style={grid} aria-hidden>
            {d.doc.cols.map((c, k) => <span key={c.label} className={`${c.right ? '[text-align:right]' : ''} ${smHide(k)}`}>{c.label}</span>)}
            <span className="[text-align:right]">{d.doc.tagLabel}</span>
          </div>
          <ul className="[list-style:none]" role="tablist" aria-label={d.doc.title}>
            {d.doc.rows.map((r, k) => {
              const on = k === i;
              return (
                <li key={r.tag + k} role="presentation">
                  <button type="button" role="tab" id={`sdr-tab-${k}`} aria-selected={on} aria-controls="sdr-panel" tabIndex={on ? 0 : -1} onKeyDown={tabKeys(d.doc.rows.length, i, setI)} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
                    className={`sdr__g ${rowCls} ${on ? '[background:#f1ecff] [color:var(--ink-2)] [border-top-color:transparent]' : '[color:#4a4f63] [&:hover]:[background:#faf9ff]'}`} style={grid}>
                    {r.cells.map((c, j) => (
                      <span key={j} className={`[min-width:0] ${j === 1 ? '[font-family:var(--f-sans)] [letter-spacing:0] [line-height:1.3]' : '[white-space:nowrap]'} ${d.doc.cols[j]?.right ? '[text-align:right]' : ''} ${smHide(j)}`}>{c}</span>
                    ))}
                    <span className="[justify-self:end]"><span className={`[display:inline-block] [padding:0.4rem_0.9rem] [border-radius:0.6rem] [font-weight:500] [white-space:nowrap] [transition:background_0.3s,_color_0.3s] ${on ? '[background:var(--purple)] [color:#fff]' : '[background:#f3f1f9] [color:var(--ink-2)]'}`}>{r.tag}</span></span>
                  </button>
                </li>
              );
            })}
          </ul>
          {d.doc.foot && (
            <div className={`${MONO} [display:flex] [justify-content:space-between] [gap:1.6rem] [margin-top:1rem] [padding:1.6rem_1.2rem_0] [border-top:2px_solid_var(--ink-2)] [font-size:max(1.3rem,12px)] [color:var(--ink-2)]`}>
              <span>{d.doc.foot[0]}</span><span>{d.doc.foot[1]}</span>
            </div>
          )}
        </div>
        <div id="sdr-panel" role="tabpanel" aria-labelledby={`sdr-tab-${i}`} tabIndex={0} className="sdr__read [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:0.8rem] [&:focus-visible]:[border-radius:1.2rem] [min-height:46rem] [@media(max-width:_1099px)]:[min-height:0]">
          {d.doc.rows.map((r, k) => k === i ? (
            <motion.div key={r.tag + k} initial={off ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: ease.out }}>{panel(r)}</motion.div>
          ) : (
            <div key={r.tag + k} className="[display:none]">{panel(r)}</div>
          ))}
        </div>
      </div>
      <p className="sdr__note [margin-top:2rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">{d.note}</p>
    </section>
  );
}
