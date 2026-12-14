'use client';
/**
 * Folds for the denial-management preview page (Dec 2026), added from the competitor scan in data/denials-v2.ts:
 * - DenialDecoder  (block `dcd`): pick a reason code, see what the payer means, the three steps we take and the route.
 * - SpecialtyLens  (block `spl`): an editorial index of specialties; the photo card shows what that specialty's
 *   claims get denied for (SpecialtyLite.watch + codes). Auto-advances on touch screens, pauses on interaction.
 * - DenialEngage   (block `dng`): two engagement models and the first 30 days.
 */
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Timer, ShieldCheck, Network, Clock, SearchCheck, CheckCheck, BadgeCheck, TrendingDown, TrendingUp, CalendarCheck, Banknote, ListChecks, Percent, FileSearch, type LucideIcon } from 'lucide-react';
import { Button, Eyebrow, SplitWords, useLive } from './ui';
import { Link, go } from '../router';
import { ease, vp } from '../motion';
import { useMotionOff, isMotionOff } from '../motionPref';
import { DECODER, ENGAGE, SPECIALTY_LENS, PROOF } from '../data/denials-v2';
import type { EngageData } from '../data/service-v2/types';
import { SPECIALTIES } from '../data/specialties';
import { specialtyPhoto } from '../data/sp-photos';
import { Form } from './ClaimXray';
import { tabKeys } from './tabKeys';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [letter-spacing:0.06em] [text-transform:uppercase]';
const clean = (t: string) => t.replace(/\s*\[Confirm with Affinity ?Core\]/g, '').trim();

/* Horizontal scroller on small screens that keeps the active item centred */
function centre(el: HTMLElement | null) {
  const row = el?.parentElement; if (!el || !row || row.scrollWidth <= row.clientWidth) return;
  row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: isMotionOff() ? 'auto' : 'smooth' });
}

/* ================================================================== */
/* Denial decoder                                                      */
/* ================================================================== */
export function DenialDecoder() {
  const d = DECODER;
  const [i, setI] = useState(0);
  const row = d.rows[i];
  const off = useMotionOff();
  const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
  const billed = d.rows.reduce((a, r) => a + r.line[2], 0), paid = d.rows.reduce((a, r) => a + r.line[3], 0);
  return (
    <section className={`dcd ${SEC}`} id="denials-we-work">
      <div className="dcd__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:56rem]`}>{d.lead}</p>
      </div>
      <ol aria-label="How we work a denial, step by step" className="dcd__steps [list-style:none] [display:grid] [grid-template-columns:repeat(5,_minmax(0,_1fr))] [gap:1.6rem] [margin-top:5.6rem] [@media(max-width:_1099px)]:[margin-top:4rem] [@media(max-width:_1099px)]:[gap:2.4rem_1.6rem] [@media(max-width:_767px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))]">
        {d.steps.map(([t, b], k) => (
          <li key={t} className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding-top:2rem] [border-top:2px_solid_#e6dfff]">
            <b className="[font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{t}</b>
            <span className="[font-size:max(1.6rem,15px)] [line-height:1.45] [color:#4a4f63]">{b}</span>
          </li>
        ))}
      </ol>
      <div className="dcd__desk [position:relative] [margin-top:4rem] [padding:6rem] [border-radius:3.2rem] [background:var(--panel)] [border:1px_solid_#efebfb] [display:grid] [grid-template-columns:minmax(0,_1.05fr)_minmax(0,_0.95fr)] [gap:4.8rem] [align-items:center] [overflow:hidden] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding:2.4rem_1.6rem] [@media(max-width:_1099px)]:[gap:3.2rem] [@media(max-width:_1099px)]:[margin-top:4rem]">
        {/* The remittance: paper, mono, one line per denial */}
        <div className="dcd__era [position:relative] [background:#fff] [border-radius:1.6rem] [padding:3.2rem_3.2rem_2.4rem] [box-shadow:0_4rem_10rem_-3rem_rgba(57,28,160,.28),0_0.6rem_1.6rem_rgba(57,28,160,.06)] [rotate:-1.2deg] [@media(max-width:_1099px)]:[rotate:none] [@media(max-width:_1099px)]:[padding:2rem_1.4rem_1.6rem]">
          <div className="[display:flex] [align-items:flex-start] [justify-content:space-between] [gap:1.6rem] [padding-bottom:2rem] [border-bottom:2px_solid_var(--ink-2)]">
            <div>
              <b className="[display:block] [font-weight:600] [font-size:max(2rem,16px)] [color:var(--ink-2)]">Remittance advice</b>
              <span className={`${MONO} [display:block] [margin-top:0.6rem] [font-size:max(1.2rem,11px)] [color:#5f6373]`}>Payer: Aetna · ERA 835 · Check 004418</span>
            </div>
            <span className={`${MONO} [font-size:max(1.2rem,11px)] [color:#5f6373] [text-align:right] [@media(max-width:_640px)]:[display:none]`}>Sample Cardiology Group<br />NPI 1234567893</span>
          </div>
          <div className={`${MONO} [display:grid] [grid-template-columns:8rem_minmax(0,_1fr)_9rem_9rem_10rem] [gap:1.2rem] [padding:1.4rem_1.2rem_1rem] [font-size:max(1.1rem,10px)] [color:#5f6373] [@media(max-width:_640px)]:[grid-template-columns:6.4rem_minmax(0,_1fr)_8.4rem] [@media(max-width:_640px)]:[&>:nth-child(3)]:[display:none] [@media(max-width:_640px)]:[&>:nth-child(4)]:[display:none]`} aria-hidden>
            <span>CPT</span><span>Service</span><span className="[text-align:right]">Billed</span><span className="[text-align:right]">Paid</span><span className="[text-align:right]">Adj. code</span>
          </div>
          <ul className="[list-style:none]" role="tablist" aria-label="Denied lines on the remittance">
            {d.rows.map((r, k) => {
              const on = k === i;
              return (
                <li key={r.code} role="presentation">
                  <button type="button" role="tab" id={`dcd-tab-${k}`} aria-selected={on} aria-controls="dcd-panel" tabIndex={on ? 0 : -1} onKeyDown={tabKeys(d.rows.length, i, setI)} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
                    className={`dcd__line ${MONO} [position:relative] [width:100%] [display:grid] [grid-template-columns:8rem_minmax(0,_1fr)_9rem_9rem_10rem] [gap:1.2rem] [align-items:center] [padding:1.3rem_1.2rem] [border-radius:1rem] [text-align:left] [font-size:max(1.4rem,12px)] [letter-spacing:0.02em]! [text-transform:none]! [border-top:1px_dashed_#e6e1f2] [transition:background_0.3s,_color_0.3s] [&:focus-visible]:[outline:2px_solid_var(--purple)] [@media(max-width:_640px)]:[grid-template-columns:6.4rem_minmax(0,_1fr)_8.4rem] [@media(max-width:_640px)]:[&>:nth-child(3)]:[display:none] [@media(max-width:_640px)]:[&>:nth-child(4)]:[display:none] ${on ? '[background:#f1ecff] [color:var(--ink-2)] [border-top-color:transparent]' : '[color:#4a4f63] [&:hover]:[background:#faf9ff]'}`}>
                      <span>{r.line[0]}</span>
                      <span className="[font-family:var(--f-sans)] [letter-spacing:0] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis] [@media(max-width:_640px)]:[white-space:normal] [@media(max-width:_640px)]:[overflow:visible] [@media(max-width:_640px)]:[line-height:1.3]">{r.line[1]}</span>
                      <span className="[text-align:right]">{usd(r.line[2])}</span>
                      <span className={`[text-align:right] ${r.line[3] === 0 ? '[color:#a8263f]' : ''}`}>{usd(r.line[3])}</span>
                      <span className="[justify-self:end]"><span className={`[display:inline-block] [padding:0.4rem_0.9rem] [border-radius:0.6rem] [font-weight:500] [white-space:nowrap] [transition:background_0.3s,_color_0.3s] ${on ? '[background:var(--purple)] [color:#fff]' : '[background:#f3f1f9] [color:var(--ink-2)]'}`}>{r.code}</span></span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className={`${MONO} [display:flex] [justify-content:space-between] [gap:1.6rem] [margin-top:1rem] [padding:1.6rem_1.2rem_0] [border-top:2px_solid_var(--ink-2)] [font-size:max(1.3rem,12px)] [color:var(--ink-2)]`}>
            <span>Total billed {usd(billed)}</span><span>Paid {usd(paid)}</span>
          </div>
        </div>

        {/* The translation */}
        <div id="dcd-panel" role="tabpanel" aria-labelledby={`dcd-tab-${i}`} tabIndex={0} className="dcd__read [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:0.8rem] [&:focus-visible]:[border-radius:1.2rem] [min-height:46rem] [@media(max-width:_1099px)]:[min-height:0]">
          {d.rows.map((r, k) => k === i ? (
            <motion.div key={r.code} id={`dcd-${k}`} initial={off ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45, ease: ease.out }}>
              <div className="[display:flex] [align-items:center] [gap:1.2rem] [flex-wrap:wrap]">
                <span className={`${MONO} [padding:0.6rem_1.2rem] [border-radius:0.8rem] [background:var(--purple)] [color:#fff] [font-size:max(1.4rem,13px)]`}>{r.code}</span>
                <span className={`${MONO} [font-size:max(1.3rem,12px)] [color:var(--purple)]`}>{r.kind}</span>
              </div>
              <p className="[margin-top:2.4rem] [font-weight:500] [font-size:4rem] [line-height:1.15] [letter-spacing:-0.1rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3rem]">“{r.means}”</p>
              <ol className="[list-style:none] [position:relative] [margin-top:3.6rem] [display:flex] [flex-direction:column] [gap:2rem] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[left:1.5rem] [&::before]:[top:1.6rem] [&::before]:[bottom:1.6rem] [&::before]:[width:2px] [&::before]:[background:#ddd4ff]">
                {r.fix.map((f, k) => (
                  <li key={f} className="[position:relative] [display:flex] [align-items:center] [gap:1.6rem] [font-size:max(1.8rem,16px)] [line-height:1.4] [color:var(--ink-2)]">
                    <span className="[flex:none] [display:grid] [place-items:center] [width:3.2rem] [height:3.2rem] [border-radius:50%] [background:#fff] [border:2px_solid_var(--purple)] [color:var(--purple)] [font-size:max(1.3rem,12px)] [font-weight:600]"><Check size={14} strokeWidth={3} aria-hidden /></span>{f}
                  </li>
                ))}
              </ol>
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [flex-wrap:wrap] [margin-top:3.6rem] [padding-top:2.4rem] [border-top:1px_solid_#e3ddf6]">
                <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">Route: <b className="[font-weight:500] [color:var(--ink-2)]">{r.route}</b></span>
                <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">At stake: <b className="[font-weight:500] [color:var(--purple)]">{usd(r.line[2] - r.line[3])}</b></span>
                {r.rel && <Link to={r.rel[1]} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)]">{r.rel[0]} <ArrowUpRight size={15} /></Link>}
              </div>
            </motion.div>
          ) : (
            <div key={r.code} id={`dcd-${k}`} className="[display:none]">
              <div className="[display:flex] [align-items:center] [gap:1.2rem] [flex-wrap:wrap]">
                <span className={`${MONO} [padding:0.6rem_1.2rem] [border-radius:0.8rem] [background:var(--purple)] [color:#fff] [font-size:max(1.4rem,13px)]`}>{r.code}</span>
                <span className={`${MONO} [font-size:max(1.3rem,12px)] [color:var(--purple)]`}>{r.kind}</span>
              </div>
              <p className="[margin-top:2.4rem] [font-weight:500] [font-size:4rem] [line-height:1.15] [letter-spacing:-0.1rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3rem]">“{r.means}”</p>
              <ol className="[list-style:none] [position:relative] [margin-top:3.6rem] [display:flex] [flex-direction:column] [gap:2rem] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[left:1.5rem] [&::before]:[top:1.6rem] [&::before]:[bottom:1.6rem] [&::before]:[width:2px] [&::before]:[background:#ddd4ff]">
                {r.fix.map((f, k) => (
                  <li key={f} className="[position:relative] [display:flex] [align-items:center] [gap:1.6rem] [font-size:max(1.8rem,16px)] [line-height:1.4] [color:var(--ink-2)]">
                    <span className="[flex:none] [display:grid] [place-items:center] [width:3.2rem] [height:3.2rem] [border-radius:50%] [background:#fff] [border:2px_solid_var(--purple)] [color:var(--purple)] [font-size:max(1.3rem,12px)] [font-weight:600]"><Check size={14} strokeWidth={3} aria-hidden /></span>{f}
                  </li>
                ))}
              </ol>
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [flex-wrap:wrap] [margin-top:3.6rem] [padding-top:2.4rem] [border-top:1px_solid_#e3ddf6]">
                <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">Route: <b className="[font-weight:500] [color:var(--ink-2)]">{r.route}</b></span>
                <span className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">At stake: <b className="[font-weight:500] [color:var(--purple)]">{usd(r.line[2] - r.line[3])}</b></span>
                {r.rel && <Link to={r.rel[1]} className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:max(1.6rem,15px)] [color:var(--purple)]">{r.rel[0]} <ArrowUpRight size={15} /></Link>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Specialty lens                                                      */
/* ================================================================== */
export function SpecialtyLens({ copy, featured }: { copy?: { eyebrow: string; lines: string[]; lead: string }; featured?: string[] }) {
  const d = { ...SPECIALTY_LENS, ...(copy ?? {}), ...(featured ? { featured } : {}) };
  const list = d.featured.map((slug) => SPECIALTIES.find((s) => s.slug === slug)).filter((s): s is NonNullable<typeof s> => !!s);
  const total = SPECIALTIES.length;
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  /* WCAG 2.2.2: the rotation stops while the pointer or keyboard focus is in the fold, and with Pause animations / reduced motion */
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const live = useLive(ref);
  const off = useMotionOff();
  // Auto-advance every 4s until the visitor picks one (touch screens can't hover)
  useEffect(() => {
    if (!live || held || off || paused) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % list.length), 4000);
    return () => window.clearInterval(id);
  }, [live, held, off, paused, list.length]);
  const s = list[i];
  const pick = (k: number, el?: HTMLElement | null) => { setI(k); setHeld(true); centre(el ?? null); };
  return (
    <section ref={ref} className={`spl ${SEC}`} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false); }}>
      <div className="spl__grid [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:8rem] [align-items:stretch] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <div className="spl__copy [display:flex] [flex-direction:column] [gap:1.6rem] [min-width:0]">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SplitWords className={H2} lines={d.lines} />
          <p className={`${LEAD} [max-width:52rem]`}>{d.lead}</p>
          <ul className="spl__list [list-style:none] [margin-top:2rem] [border-top:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[mask-image:linear-gradient(90deg,#000_82%,transparent)] [@media(max-width:_1099px)]:[-webkit-mask-image:linear-gradient(90deg,#000_82%,transparent)] [@media(max-width:_1099px)]:[display:flex] [@media(max-width:_1099px)]:[overflow-x:auto] [@media(max-width:_1099px)]:[gap:0.8rem] [@media(max-width:_1099px)]:[border-top:0] [@media(max-width:_1099px)]:[margin:0.8rem_-2rem_0] [@media(max-width:_1099px)]:[padding:0.4rem_2rem] [@media(max-width:_1099px)]:[scrollbar-width:none] [@media(max-width:_1099px)]:[&::-webkit-scrollbar]:[display:none]" role="tablist" aria-label="Specialties">
            {list.map((x, k) => (
              <li key={x.slug} className="[@media(max-width:_1099px)]:[flex:0_0_auto]" role="presentation">
                <button type="button" role="tab" id={`spl-tab-${k}`} aria-selected={k === i} aria-controls="spl-panel" tabIndex={k === i ? 0 : -1} onKeyDown={tabKeys(list.length, i, (n) => pick(n))} onClick={(e) => pick(k, e.currentTarget.parentElement)} onMouseEnter={() => { setI(k); setHeld(true); }}
                  className={`spl__item [width:100%] [display:flex] [align-items:center] [gap:2rem] [padding:1.05rem_0] [border-bottom:1px_solid_#ece8f8] [text-align:left] [transition:color_0.3s,_padding_0.4s_cubic-bezier(.16,1,.3,1)] [&:focus-visible]:[outline:2px_solid_var(--purple)] [@media(max-width:_1099px)]:[padding:1.1rem_1.8rem] [@media(max-width:_1099px)]:[border:1px_solid_#e6e1f7] [@media(max-width:_1099px)]:[border-radius:99rem] [@media(max-width:_1099px)]:[white-space:nowrap] [@media(max-width:_1099px)]:[gap:0] ${k === i ? '[color:var(--purple)] [padding-left:1.2rem] [@media(max-width:_1099px)]:[background:var(--purple)] [@media(max-width:_1099px)]:[color:#fff] [@media(max-width:_1099px)]:[border-color:var(--purple)]' : '[color:var(--ink-2)]'}`}>
                  <span className="[flex:1] [font-weight:500] [font-size:max(2.4rem,16px)] [letter-spacing:-0.04rem] [@media(max-width:_1099px)]:[font-size:15px] [@media(max-width:_1099px)]:[font-weight:400]">{x.name}</span>
                  <ArrowRight size={20} aria-hidden className={`[transition:opacity_0.3s] [@media(max-width:_1099px)]:[display:none] ${k === i ? '[opacity:1]' : '[opacity:0]'}`} />
                </button>
              </li>
            ))}
          </ul>
          <Link to="/specialties" className="spl__all [display:inline-flex] [align-items:center] [gap:0.8rem] [margin-top:1.2rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)] [@media(max-width:_1099px)]:[display:none]">All {total} specialties <ArrowUpRight size={16} /></Link>
        </div>
        <div id="spl-panel" role="tabpanel" aria-labelledby={`spl-tab-${i}`} className="spl__stage [position:relative] [min-height:48rem] [height:100%] [border-radius:3.2rem] [overflow:hidden] [background:#e9e5f6] [isolation:isolate] [@media(max-width:_1099px)]:[height:56rem] [@media(max-width:_1099px)]:[min-height:0] [@media(max-width:_640px)]:[height:52rem]">
          <AnimatePresence initial={false}>
            <motion.img key={s.slug} src={specialtyPhoto(s.slug)} alt={`${s.name} practice`}
              className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:-1]"
              initial={off ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: ease.out }} />
          </AnimatePresence>
          <div className="[position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(180deg,rgba(17,22,69,0)_35%,rgba(17,22,69,.55))]" aria-hidden />
          {list.map((x, k) => k === i ? (
            <motion.div key={x.slug} className="spl__card [position:absolute] [left:2.4rem] [right:2.4rem] [bottom:2.4rem] [padding:2.8rem] [border-radius:2.4rem] [color:#fff] [background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.08))] [backdrop-filter:blur(2rem)_saturate(160%)] [-webkit-backdrop-filter:blur(2rem)_saturate(160%)] [border:1px_solid_rgba(255,255,255,.35)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.45),0_3rem_6rem_-2rem_rgba(10,5,40,.5)] [@media(max-width:_640px)]:[padding:2rem] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[right:1.2rem] [@media(max-width:_640px)]:[bottom:1.2rem]"
              initial={off ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: ease.out }}>
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem]">
                <b className="[font-weight:500] [font-size:max(2.8rem,20px)] [letter-spacing:-0.04rem]">{x.name}</b>
                <button type="button" onClick={() => go(`/specialties/${x.slug}`)} aria-label={`${x.name} billing services`} className="[flex:none] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [color:var(--purple)] [transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [&:hover]:[transform:rotate(-45deg)]"><ArrowRight size={18} /></button>
              </div>
              <p className="[margin-top:1.2rem] [font-size:max(1.7rem,15px)] [line-height:1.5] [color:rgba(255,255,255,.92)] [max-width:56rem]">{x.watch}</p>
              <div className="[display:flex] [flex-wrap:wrap] [gap:0.8rem] [margin-top:2rem]">
                {x.codes.map(([c, t]) => (
                  <span key={c} className="[display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.7rem_1.2rem] [border-radius:99rem] [background:rgba(255,255,255,.14)] [border:1px_solid_rgba(255,255,255,.22)] [font-size:max(1.4rem,13px)]"><b className={`${MONO} [font-weight:500]`}>{c}</b><span className="[opacity:0.85] [@media(max-width:_480px)]:[display:none]">{t}</span></span>
                ))}
              </div>
            </motion.div>
          ) : (
            <div key={x.slug} className="[display:none]">
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem]">
                <b className="[font-weight:500] [font-size:max(2.8rem,20px)] [letter-spacing:-0.04rem]">{x.name}</b>
                <button type="button" onClick={() => go(`/specialties/${x.slug}`)} aria-label={`${x.name} billing services`} className="[flex:none] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [color:var(--purple)] [transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [&:hover]:[transform:rotate(-45deg)]"><ArrowRight size={18} /></button>
              </div>
              <p className="[margin-top:1.2rem] [font-size:max(1.7rem,15px)] [line-height:1.5] [color:rgba(255,255,255,.92)] [max-width:56rem]">{x.watch}</p>
              <div className="[display:flex] [flex-wrap:wrap] [gap:0.8rem] [margin-top:2rem]">
                {x.codes.map(([c, t]) => (
                  <span key={c} className="[display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.7rem_1.2rem] [border-radius:99rem] [background:rgba(255,255,255,.14)] [border:1px_solid_rgba(255,255,255,.22)] [font-size:max(1.4rem,13px)]"><b className={`${MONO} [font-weight:500]`}>{c}</b><span className="[opacity:0.85] [@media(max-width:_480px)]:[display:none]">{t}</span></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Engagement models + first 30 days                                   */
/* ================================================================== */
export function DenialEngage({ data }: { data?: EngageData }) {
  const d = (data ?? { ...ENGAGE, queue: { title: 'Denial queue', sort: 'By deadline', rows: QUEUE.map(([c, p, a, n]) => [c, `${p} · ${a}`, `${n}d left`] as [string, string, string]) } }) as EngageData;
  return (
    <section className={`dng ${SEC}`}>
      <div className="dng__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:52rem]`}>{d.lead}</p>
      </div>
      <div className="dng__models [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:6rem] [@media(max-width:_1439px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[margin-top:4rem]">
        {d.models.map((m, k) => (
          <motion.div key={m.tag} className={`dng__card [position:relative] [display:grid] [grid-template-columns:minmax(0,_1.15fr)_minmax(0,_0.85fr)] [column-gap:2.4rem] [padding:4rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[row-gap:3.2rem] [border-radius:3.2rem] [overflow:hidden] [isolation:isolate] [@media(max-width:_1099px)]:[padding:2.8rem_2.4rem] ${m.featured ? '[background:var(--grad)] [color:#fff] [box-shadow:0_3rem_8rem_-3rem_rgba(80,40,220,.5)]' : '[background:var(--panel)] [border:1px_solid_#ece8f8] [color:var(--ink-2)]'}`}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out, delay: k * 0.1 }}>
            <div className="dng__text [position:relative] [z-index:1] [display:flex] [flex-direction:column] [gap:1.6rem] [min-width:0]">
            <span className={`${MONO} [font-size:max(1.3rem,12px)] ${m.featured ? '[color:rgba(255,255,255,.8)]' : '[color:var(--purple)]'}`}>{m.tag}</span>
            <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.1] [letter-spacing:-0.08rem] [@media(max-width:_1099px)]:[font-size:2.8rem]">{m.title}</b>
            <p className={`[font-size:max(1.7rem,15px)] [line-height:1.55] [max-width:48rem] ${m.featured ? '[color:rgba(255,255,255,.88)]' : '[color:#4a4f63]'}`}>{m.body}</p>
            <ul className="[list-style:none] [display:flex] [flex-direction:column] [gap:1.2rem] [margin-top:0.8rem]">
              {m.points.map((p) => (
                <li key={p} className="[display:flex] [align-items:center] [gap:1.2rem] [font-size:max(1.7rem,15px)]"><span className={`[flex:none] [width:2.4rem] [height:2.4rem] [border-radius:50%] [display:grid] [place-items:center] ${m.featured ? '[background:#fff] [color:var(--purple)]' : '[background:var(--purple)] [color:#fff]'}`}><Check size={13} strokeWidth={3} /></span>{clean(p)}</li>
              ))}
            </ul>
            <div className="[margin-top:auto] [padding-top:2.4rem]">{m.featured ? <Button light to={m.to}>{m.cta}</Button> : <Button>{m.cta}</Button>}</div>
            </div>
            <div className="dng__art [position:relative] [align-self:end] [margin:0_-4rem_-4rem_0] [min-width:0] [@media(max-width:_1099px)]:[margin:0_-2.4rem_-2.8rem_0]" aria-hidden>{k === 0 ? <QueueArt q={d.queue} /> : <ClaimArt />}</div>
          </motion.div>
        ))}
      </div>
      <div className="dng__steps [margin-top:6rem] [@media(max-width:_1099px)]:[margin-top:4.8rem]">
        <p className="[font-weight:500] [font-size:2.8rem] [letter-spacing:-0.06rem] [color:var(--ink-2)] [@media(max-width:_1099px)]:[font-size:2.4rem]">{d.stepsTitle}</p>
        <ol className="[list-style:none] [position:relative] [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:3.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {d.steps.map(([when, title, body], k) => (
            <motion.li key={title} className="[display:flex] [flex-direction:column] [gap:1rem] [padding-top:2.4rem] [border-top:2px_solid_#e6dfff]"
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: k * 0.1 }}>
              <span className={`${MONO} [font-size:max(1.3rem,12px)] [color:var(--purple)]`}>{when}</span>
              <b className="[font-weight:500] [font-size:max(2.2rem,18px)] [color:var(--ink-2)]">{title}</b>
              <span className="[font-size:max(1.6rem,15px)] [line-height:1.5] [color:#4a4f63]">{body}</span>
            </motion.li>
          ))}
        </ol>
        <p className="[margin-top:2.4rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">{clean(d.note)}</p>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Proof band: three results, right above the testimonials             */
/* ================================================================== */
const PROOF_ICONS: Record<string, LucideIcon> = { timer: Timer, shield: ShieldCheck, network: Network, clock: Clock, found: SearchCheck, clean: CheckCheck, badge: BadgeCheck, down: TrendingDown, up: TrendingUp, calendar: CalendarCheck, money: Banknote, list: ListChecks, percent: Percent, audit: FileSearch };
export function DenialProof({ proof = PROOF }: { proof?: { stats: [string, string][]; note: string; icons?: string[] } }) {
  const icons = proof.icons ?? ['down', 'money', 'timer'];
  return (
    <section className={`dpr ${SEC} [padding-top:5.6rem]! [@media(max-width:_1099px)]:[padding-top:4rem]!`} aria-label="Results">
      <div className="dpr__band [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [border:1px_solid_#ece8f8] [border-radius:3.2rem] [overflow:hidden] [@media(max-width:_767px)]:[border-radius:2.4rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
        {proof.stats.map(([v, l], k) => (
          <motion.div key={v} className={`[display:flex] [flex-direction:column] [gap:1.2rem] [padding:4.8rem_4rem] [@media(max-width:_1099px)]:[padding:3.2rem_2rem] [@media(max-width:_767px)]:[display:grid] [@media(max-width:_767px)]:[grid-template-columns:auto_minmax(0,_1fr)] [@media(max-width:_767px)]:[column-gap:1.8rem] [@media(max-width:_767px)]:[row-gap:0.6rem] [@media(max-width:_767px)]:[align-items:start] [@media(max-width:_767px)]:[padding:2.4rem_2rem] ${k ? '[border-left:1px_solid_#ece8f8] [@media(max-width:_767px)]:[border-left:0] [@media(max-width:_767px)]:[border-top:1px_solid_#ece8f8]' : ''}`}
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out, delay: k * 0.1 }}>
            {(() => { const Ic = PROOF_ICONS[icons[k]] ?? Check; return <span className="dpr__icon [display:grid] [place-items:center] [width:5.2rem] [height:5.2rem] [border-radius:1.6rem] [margin-bottom:1.2rem] [@media(max-width:_767px)]:[grid-row:span_2] [@media(max-width:_767px)]:[margin-bottom:0] [@media(max-width:_767px)]:[align-self:start] [@media(max-width:_767px)]:[margin-top:0.4rem] [color:#fff] [background:linear-gradient(145deg,#9a7dff,#5b33f0)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.4),0_0.8rem_2rem_-0.6rem_rgba(90,50,240,.6)] [@media(max-width:_1099px)]:[width:4.4rem] [@media(max-width:_1099px)]:[height:4.4rem]" aria-hidden><Ic size={22} strokeWidth={1.8} /></span>; })()}
            <b className="[font-weight:500] [font-size:7.2rem] [line-height:1] [letter-spacing:-0.2rem] [color:var(--purple)] [@media(max-width:_1099px)]:[font-size:5.2rem]">{v}</b>
            <span className="dpr__label [font-size:max(1.8rem,16px)] [line-height:1.45] [color:var(--ink-2)] [@media(min-width:_1280px)]:[white-space:nowrap]">{clean(l)}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* Static artifacts for the two engagement cards */
const QUEUE: [string, string, string, number][] = [['CO-197', 'Aetna', '$1,240', 9], ['CO-50', 'BCBS', '$1,050', 16], ['CO-29', 'Cigna', '$310', 28], ['CO-97', 'UHC', '$210', 41]];
function QueueArt({ q }: { q: EngageData['queue'] }) {
  return (
    <div className="dng__queue [border-radius:1.8rem_0_3.2rem_0] [background:#fff] [border:1px_solid_#ece8f8] [border-right:0] [border-bottom:0] [padding:2.4rem_2.4rem_2.8rem] [box-shadow:0_3rem_6rem_-3rem_rgba(57,28,160,.3)]">
      <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.2rem]">
        <b className="[font-weight:500] [font-size:max(1.6rem,14px)] [color:var(--ink-2)]">{q.title}</b>
        <span className={`${MONO} [font-size:max(1.1rem,10px)] [color:#5f6373]`}>{q.sort}</span>
      </div>
      <ul className="[list-style:none] [margin-top:1.6rem] [display:flex] [flex-direction:column] [gap:0.8rem]">
        {q.rows.map(([c, label, right], k) => (
          <li key={c + label} className={`[display:grid] [grid-template-columns:auto_minmax(0,_1fr)_auto] [align-items:center] [gap:1.2rem] [padding:1.2rem_1.4rem] [border-radius:1.2rem] ${k === 0 ? '[background:#f1ecff]' : '[background:#faf9ff]'}`}>
            <span className={`${MONO} [padding:0.4rem_0.8rem] [border-radius:0.6rem] [font-size:max(1.1rem,10px)] ${k === 0 ? '[background:var(--purple)] [color:#fff]' : '[background:#fff] [color:var(--ink-2)] [box-shadow:inset_0_0_0_1px_#e6e1f2]'}`}>{c}</span>
            <span className="[min-width:0] [font-size:max(1.4rem,13px)] [color:var(--ink-2)] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{label}</span>
            <span className={`${MONO} [font-size:max(1.1rem,10px)] ${k === 0 ? '[color:var(--purple)]' : '[color:#5f6373]'}`}>{right}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
/* The full CMS-1500 (same form as the Services hub x-ray): its left two-thirds scaled to the card, cropped by the card corner */
function ClaimArt() {
  const box = useRef<HTMLDivElement>(null), form = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const fit = () => { const b = box.current, f = form.current; if (b && f && f.offsetWidth) setK(b.clientWidth / (f.offsetWidth * 0.64)); };
    fit(); const ro = new ResizeObserver(fit); if (box.current) ro.observe(box.current); return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="dng__claim [position:relative] [height:34rem] [overflow:hidden] [border-radius:1.8rem_0_3.2rem_0] [background:#fffdfa] [box-shadow:0_3rem_6rem_-2rem_rgba(20,10,80,.45)] [@media(max-width:_1099px)]:[height:30rem] [@media(max-width:_640px)]:[height:24rem]">
      <div ref={form} className="[position:absolute] [left:0] [top:0] [width:92rem] [transform-origin:0_0] [pointer-events:none]" style={{ transform: `scale(${k})` }}>
        <Form active="" typed />
      </div>
      <span className={`${MONO} [position:absolute] [right:1.2rem] [bottom:1.2rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [padding:0.6rem_1.2rem] [border-radius:99rem] [background:var(--purple)] [color:#fff] [font-size:max(1.1rem,10px)] [box-shadow:0_0.8rem_2rem_-0.6rem_rgba(80,40,220,.6)]`}><Check size={11} strokeWidth={3.4} />Scrubbed · ready</span>
    </div>
  );
}
