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
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Button, Eyebrow, SplitWords, useLive } from './ui';
import { Link, go } from '../router';
import { ease, vp } from '../motion';
import { useMotionOff, isMotionOff } from '../motionPref';
import { DECODER, ENGAGE, SPECIALTY_LENS } from '../data/denials-v2';
import { SPECIALTIES } from '../data/specialties';
import { specialtyPhoto } from '../data/sp-photos';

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
  return (
    <section className={`dcd ${SEC}`} id="denials-we-work">
      <div className="dcd__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:56rem]`}>{d.lead}</p>
      </div>
      <div className="dcd__body [display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:2.4rem] [margin-top:6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[margin-top:4rem]">
        <div className="dcd__list [display:flex] [flex-direction:column] [gap:0.4rem] [@media(max-width:_1099px)]:[flex-direction:row] [@media(max-width:_1099px)]:[overflow-x:auto] [@media(max-width:_1099px)]:[gap:0.8rem] [@media(max-width:_1099px)]:[margin-inline:-2rem] [@media(max-width:_1099px)]:[padding:0.4rem_2rem] [@media(max-width:_1099px)]:[scrollbar-width:none] [@media(max-width:_1099px)]:[&::-webkit-scrollbar]:[display:none]" role="tablist" aria-label="Denial reason codes">
          {d.rows.map((r, k) => (
            <button key={r.code} type="button" role="tab" aria-selected={k === i} aria-controls="dcd-panel"
              onClick={(e) => { setI(k); centre(e.currentTarget); }}
              className={`dcd__code [position:relative] [display:grid] [grid-template-columns:11rem_minmax(0,_1fr)_auto] [align-items:center] [gap:1.6rem] [padding:1.8rem_2rem] [border-radius:1.6rem] [text-align:left] [transition:background_0.35s,_color_0.35s] [&:focus-visible]:[outline:2px_solid_var(--purple)] [&:focus-visible]:[outline-offset:2px] [@media(max-width:_1099px)]:[flex:0_0_auto] [@media(max-width:_1099px)]:[grid-template-columns:auto] [@media(max-width:_1099px)]:[gap:0.2rem] [@media(max-width:_1099px)]:[padding:1.2rem_1.8rem] [@media(max-width:_1099px)]:[border:1px_solid_#e6e1f7] ${k === i ? '[background:var(--ink-2)] [color:#fff] [@media(max-width:_1099px)]:[border-color:var(--ink-2)]' : '[background:transparent] [color:var(--ink-2)] [&:hover]:[background:var(--panel)]'}`}>
              <b className={`${MONO} [font-weight:500] [font-size:max(1.7rem,15px)] [letter-spacing:0.02em] ${k === i ? '[color:#cbbdff]' : '[color:var(--purple)]'}`}>{r.code}</b>
              <span className="[font-size:max(1.8rem,15px)] [white-space:nowrap]">{r.label}</span>
              <ArrowRight size={18} aria-hidden className={`[transition:opacity_0.3s,_transform_0.3s] [@media(max-width:_1099px)]:[display:none] ${k === i ? '[opacity:1]' : '[opacity:0] [transform:translateX(-0.6rem)]'}`} />
            </button>
          ))}
        </div>
        <div id="dcd-panel" role="tabpanel" aria-live="polite" className="dcd__panel [position:relative] [overflow:hidden] [border-radius:3.2rem] [background:var(--navy)] [color:#fff] [padding:4.8rem] [min-height:52rem] [isolation:isolate] [@media(max-width:_1099px)]:[padding:3.2rem_2.4rem] [@media(max-width:_1099px)]:[min-height:0] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[right:-16rem] [&::before]:[top:-16rem] [&::before]:[width:52rem] [&::before]:[height:52rem] [&::before]:[border-radius:50%] [&::before]:[z-index:-1] [&::before]:[background:radial-gradient(circle,rgba(138,107,255,.45),transparent_65%)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={row.code} initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={off ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: ease.out }}
              className="[display:flex] [flex-direction:column] [height:100%]">
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem] [flex-wrap:wrap]">
                <span className={`${MONO} [font-size:max(1.3rem,12px)] [color:#b9a8ff]`}>{row.kind}</span>
                <span className="[padding:0.8rem_1.4rem] [border-radius:99rem] [background:rgba(255,255,255,.1)] [border:1px_solid_rgba(255,255,255,.18)] [font-size:max(1.4rem,13px)]">{row.route}</span>
              </div>
              <b className={`${MONO} [display:block] [margin-top:2.4rem] [font-weight:400] [font-size:8.8rem] [line-height:1] [letter-spacing:-0.02em] [@media(max-width:_640px)]:[font-size:5.6rem]`}>{row.code}</b>
              <p className="[margin-top:2rem] [font-size:max(2.4rem,18px)] [line-height:1.35] [color:#fff] [max-width:52rem]">{row.means}</p>
              <ol className="[list-style:none] [margin-top:auto] [padding-top:4rem] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
                {row.fix.map((f, k) => (
                  <li key={f} className="[padding:2rem] [border-radius:1.8rem] [background:rgba(255,255,255,.07)] [border:1px_solid_rgba(255,255,255,.12)] [font-size:max(1.6rem,15px)] [line-height:1.45] [color:rgba(255,255,255,.9)]">
                    <span className="[display:grid] [place-items:center] [width:2.8rem] [height:2.8rem] [margin-bottom:1.4rem] [border-radius:50%] [background:var(--purple)] [font-size:max(1.3rem,12px)] [font-weight:600]">{k + 1}</span>{f}
                  </li>
                ))}
              </ol>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <p className="dcd__note [margin-top:2rem] [font-size:max(1.4rem,13px)] [color:#6b6f7c]">{d.note}</p>
    </section>
  );
}

/* ================================================================== */
/* Specialty lens                                                      */
/* ================================================================== */
export function SpecialtyLens() {
  const d = SPECIALTY_LENS;
  const list = d.featured.map((slug) => SPECIALTIES.find((s) => s.slug === slug)).filter((s): s is NonNullable<typeof s> => !!s);
  const total = SPECIALTIES.length;
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const live = useLive(ref);
  const off = useMotionOff();
  // Auto-advance every 4s until the visitor picks one (touch screens can't hover)
  useEffect(() => {
    if (!live || held) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % list.length), 4000);
    return () => window.clearInterval(id);
  }, [live, held, list.length]);
  const s = list[i];
  const pick = (k: number, el?: HTMLElement | null) => { setI(k); setHeld(true); centre(el ?? null); };
  return (
    <section ref={ref} className={`spl ${SEC}`}>
      <div className="spl__grid [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:8rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]">
        <div className="spl__copy [display:flex] [flex-direction:column] [gap:2rem] [min-width:0]">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <SplitWords className={H2} lines={d.lines} />
          <p className={`${LEAD} [max-width:52rem]`}>{d.lead}</p>
          <ul className="spl__list [list-style:none] [margin-top:2rem] [border-top:1px_solid_#ece8f8] [@media(max-width:_1099px)]:[display:flex] [@media(max-width:_1099px)]:[overflow-x:auto] [@media(max-width:_1099px)]:[gap:0.8rem] [@media(max-width:_1099px)]:[border-top:0] [@media(max-width:_1099px)]:[margin:0.8rem_-2rem_0] [@media(max-width:_1099px)]:[padding:0.4rem_2rem] [@media(max-width:_1099px)]:[scrollbar-width:none] [@media(max-width:_1099px)]:[&::-webkit-scrollbar]:[display:none]" role="tablist" aria-label="Specialties">
            {list.map((x, k) => (
              <li key={x.slug} className="[@media(max-width:_1099px)]:[flex:0_0_auto]" role="presentation">
                <button type="button" role="tab" aria-selected={k === i} onClick={(e) => pick(k, e.currentTarget.parentElement)} onMouseEnter={() => { setI(k); setHeld(true); }}
                  className={`spl__item [width:100%] [display:flex] [align-items:center] [gap:2rem] [padding:1.6rem_0] [border-bottom:1px_solid_#ece8f8] [text-align:left] [transition:color_0.3s,_padding_0.4s_cubic-bezier(.16,1,.3,1)] [&:focus-visible]:[outline:2px_solid_var(--purple)] [@media(max-width:_1099px)]:[padding:1.1rem_1.8rem] [@media(max-width:_1099px)]:[border:1px_solid_#e6e1f7] [@media(max-width:_1099px)]:[border-radius:99rem] [@media(max-width:_1099px)]:[white-space:nowrap] [@media(max-width:_1099px)]:[gap:0] ${k === i ? '[color:var(--purple)] [padding-left:1.2rem] [@media(max-width:_1099px)]:[background:var(--ink-2)] [@media(max-width:_1099px)]:[color:#fff] [@media(max-width:_1099px)]:[border-color:var(--ink-2)]' : '[color:var(--ink-2)]'}`}>
                  <span className={`${MONO} [font-size:max(1.2rem,12px)] [color:#9a98ab] [width:3rem] [@media(max-width:_1099px)]:[display:none]`}>{String(k + 1).padStart(2, '0')}</span>
                  <span className="[flex:1] [font-weight:500] [font-size:max(2.8rem,16px)] [letter-spacing:-0.04rem] [@media(max-width:_1099px)]:[font-size:15px] [@media(max-width:_1099px)]:[font-weight:400]">{x.name}</span>
                  <ArrowRight size={20} aria-hidden className={`[transition:opacity_0.3s] [@media(max-width:_1099px)]:[display:none] ${k === i ? '[opacity:1]' : '[opacity:0]'}`} />
                </button>
              </li>
            ))}
          </ul>
          <Link to="/specialties" className="spl__all [display:inline-flex] [align-items:center] [gap:0.8rem] [margin-top:1.2rem] [font-weight:500] [font-size:max(1.7rem,15px)] [color:var(--purple)] [@media(max-width:_1099px)]:[display:none]">All {total} specialties <ArrowUpRight size={16} /></Link>
        </div>
        <div className="spl__stage [position:relative] [height:68rem] [border-radius:3.2rem] [overflow:hidden] [background:#e9e5f6] [isolation:isolate] [@media(max-width:_1099px)]:[height:56rem] [@media(max-width:_640px)]:[height:52rem]">
          <AnimatePresence initial={false}>
            <motion.img key={s.slug} src={specialtyPhoto(s.slug)} alt="" aria-hidden
              className="[position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [z-index:-1]"
              initial={off ? false : { opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: ease.out }} />
          </AnimatePresence>
          <div className="[position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(180deg,rgba(17,22,69,0)_35%,rgba(17,22,69,.55))]" aria-hidden />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.slug} className="spl__card [position:absolute] [left:2.4rem] [right:2.4rem] [bottom:2.4rem] [padding:2.8rem] [border-radius:2.4rem] [color:#fff] [background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.08))] [backdrop-filter:blur(2rem)_saturate(160%)] [-webkit-backdrop-filter:blur(2rem)_saturate(160%)] [border:1px_solid_rgba(255,255,255,.35)] [box-shadow:inset_0_1px_0_rgba(255,255,255,.45),0_3rem_6rem_-2rem_rgba(10,5,40,.5)] [@media(max-width:_640px)]:[padding:2rem] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[right:1.2rem] [@media(max-width:_640px)]:[bottom:1.2rem]"
              initial={off ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={off ? undefined : { opacity: 0, y: 8 }} transition={{ duration: 0.45, ease: ease.out }}>
              <div className="[display:flex] [align-items:center] [justify-content:space-between] [gap:1.6rem]">
                <b className="[font-weight:500] [font-size:max(2.8rem,20px)] [letter-spacing:-0.04rem]">{s.name}</b>
                <button type="button" onClick={() => go(`/specialties/${s.slug}`)} aria-label={`${s.name} billing`} className="[flex:none] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [color:var(--purple)] [transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [&:hover]:[transform:rotate(-45deg)]"><ArrowRight size={18} /></button>
              </div>
              <p className="[margin-top:1.2rem] [font-size:max(1.7rem,15px)] [line-height:1.5] [color:rgba(255,255,255,.92)] [max-width:56rem]">{s.watch}</p>
              <div className="[display:flex] [flex-wrap:wrap] [gap:0.8rem] [margin-top:2rem]">
                {s.codes.map(([c, t]) => (
                  <span key={c} className="[display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.7rem_1.2rem] [border-radius:99rem] [background:rgba(255,255,255,.14)] [border:1px_solid_rgba(255,255,255,.22)] [font-size:max(1.4rem,13px)]"><b className={`${MONO} [font-weight:500]`}>{c}</b><span className="[opacity:0.85] [@media(max-width:_480px)]:[display:none]">{t}</span></span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/* Engagement models + first 30 days                                   */
/* ================================================================== */
export function DenialEngage() {
  const d = ENGAGE;
  return (
    <section className={`dng ${SEC}`}>
      <div className="dng__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:2rem]"><Eyebrow>{d.eyebrow}</Eyebrow><SplitWords className={H2} lines={d.lines} /></div>
        <p className={`${LEAD} [max-width:52rem]`}>{d.lead}</p>
      </div>
      <div className="dng__models [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:6rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[margin-top:4rem]">
        {d.models.map((m, k) => (
          <motion.div key={m.tag} className={`dng__card [position:relative] [display:flex] [flex-direction:column] [gap:1.6rem] [padding:4rem] [border-radius:3.2rem] [overflow:hidden] [isolation:isolate] [@media(max-width:_1099px)]:[padding:2.8rem_2.4rem] ${m.featured ? '[background:var(--grad)] [color:#fff] [box-shadow:0_3rem_8rem_-3rem_rgba(80,40,220,.5)]' : '[background:var(--panel)] [border:1px_solid_#ece8f8] [color:var(--ink-2)]'}`}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.9, ease: ease.out, delay: k * 0.1 }}>
            <span className={`${MONO} [font-size:max(1.3rem,12px)] ${m.featured ? '[color:rgba(255,255,255,.8)]' : '[color:var(--purple)]'}`}>{m.tag}</span>
            <b className="[font-weight:500] [font-size:3.6rem] [line-height:1.1] [letter-spacing:-0.08rem] [@media(max-width:_1099px)]:[font-size:2.8rem]">{m.title}</b>
            <p className={`[font-size:max(1.7rem,15px)] [line-height:1.55] [max-width:48rem] ${m.featured ? '[color:rgba(255,255,255,.88)]' : '[color:#4a4f63]'}`}>{m.body}</p>
            <ul className="[list-style:none] [display:flex] [flex-direction:column] [gap:1.2rem] [margin-top:0.8rem]">
              {m.points.map((p) => (
                <li key={p} className="[display:flex] [align-items:center] [gap:1.2rem] [font-size:max(1.7rem,15px)]"><span className={`[flex:none] [width:2.4rem] [height:2.4rem] [border-radius:50%] [display:grid] [place-items:center] ${m.featured ? '[background:#fff] [color:var(--purple)]' : '[background:var(--ink-2)] [color:#fff]'}`}><Check size={13} strokeWidth={3} /></span>{clean(p)}</li>
              ))}
            </ul>
            <div className="[margin-top:auto] [padding-top:2.4rem]">{m.featured ? <Button light to={m.to}>{m.cta}</Button> : <Button>{m.cta}</Button>}</div>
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
