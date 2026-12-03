'use client';
/**
 * Child service page folds (v2 template preview).
 *  TeamPicker – "Who it's for": pick a practice size; the billing pod for that size assembles
 *               (careers portraits in purple pills, heads breaking the pill top) and three facts change.
 * Content: data/service-v2/*. Static end state when motion is off.
 */
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Eyebrow, SplitWords } from './ui';
import { ease, spring } from '../motion';
import { useMotionOff } from '../motionPref';
import { CAREERS_HERO } from '../data/careers';
import f0 from '../assets/careers/face-0.webp';
import f1 from '../assets/careers/face-1.webp';
import f2 from '../assets/careers/face-2.webp';
import f3 from '../assets/careers/face-3.webp';

const FACES = [f0, f1, f2, f3];
const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = '[font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.3rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';

type Size = { id: string; label: string; team: number[]; extra: number; title: string; rows: string[][] };
type Pod = { eyebrow: string; lines: string[]; lead: string; sizes: Size[] };
const src = (i: string | { src: string }) => (typeof i === 'string' ? i : i.src);

export function TeamPicker({ d }: { d: Pod }) {
  const [k, setK] = useState(1);
  const off = useMotionOff();
  const s = d.sizes[k];
  return (
    <section className={`tpk ${SEC}`} aria-labelledby="tpk-t">
      <div className="tpk__grid [display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:8rem] [align-items:center] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4.8rem]">
        <div className="tpk__copy [display:flex] [flex-direction:column] [gap:2.4rem]">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <div id="tpk-t"><SplitWords lines={d.lines} className={H2} /></div>
          <p className={`${LEAD} [max-width:48rem]`}>{d.lead}</p>
          <div className="tpk__seg [display:inline-flex] [align-self:flex-start] [flex-wrap:wrap] [gap:0.4rem] [padding:0.5rem] [border-radius:999px] [background:var(--panel)] [border:1px_solid_var(--lav-border)] [margin-top:0.8rem]" role="radiogroup" aria-label="Practice size">
            {d.sizes.map((z, i) => (
              <button key={z.id} type="button" role="radio" aria-checked={i === k} onClick={() => setK(i)}
                className={`[height:4.8rem] [padding-inline:2.2rem] [border-radius:999px] [font-weight:500] [font-size:max(1.6rem,14px)] [white-space:nowrap] [transition:background_0.35s,_color_0.35s,_box-shadow_0.35s] ${i === k ? '[background:var(--purple)] [color:#fff] [box-shadow:0_0.8rem_2rem_-0.6rem_rgba(106,_65,_249,_0.5)]' : '[color:var(--ink-2)] [&:hover]:[color:var(--purple)]'}`}>
                {z.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tpk__card [position:relative] [isolation:isolate] [overflow:hidden] [border-radius:3.2rem] [background:var(--soft-bg)] [padding:5.6rem_4.8rem_4rem] [@media(max-width:_640px)]:[padding:4rem_2rem_2.4rem] [@media(max-width:_640px)]:[border-radius:2.4rem]">
          <span className="[position:absolute] [inset:0] [z-index:-1] [background:var(--soft-grain)] [opacity:0.5]" aria-hidden />
          <p className={`${MONO} [color:var(--purple)]`}>Your billing pod</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3 key={s.id} className="[margin-top:1.2rem] [font-weight:500] [font-size:max(3.2rem,22px)] [letter-spacing:-0.06rem] [color:var(--ink-2)]"
              initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={off ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.4, ease: ease.out }}>{s.title}</motion.h3>
          </AnimatePresence>

          {/* the pod: portraits in purple pills, heads above the pill top (the careers hero device) */}
          <div className="tpk__pod [display:flex] [align-items:flex-end] [gap:1.6rem] [height:17rem] [margin-top:3.2rem] [@media(max-width:_640px)]:[gap:0.8rem] [@media(max-width:_640px)]:[height:12rem]" aria-label={`Team: ${s.team.map((i) => CAREERS_HERO.people[i].role).join(', ')}${s.extra ? ` and ${s.extra} more` : ''}`}>
            <AnimatePresence initial={false}>
              {s.team.map((i, n) => (
                <motion.figure key={i} layout className="[position:relative] [flex:none] [margin:0] [display:flex] [flex-direction:column] [align-items:center] [gap:1rem]"
                  initial={off ? false : { opacity: 0, y: 24, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.9 }} transition={{ ...spring.soft, delay: off ? 0 : n * 0.06 }}>
                  <span className="[position:relative] [display:block] [width:11rem] [height:11rem] [border-radius:999px] [background:var(--grad)] [@media(max-width:_640px)]:[width:7.2rem] [@media(max-width:_640px)]:[height:7.2rem]">
                    <img src={src(FACES[i])} alt="" className="[position:absolute] [left:50%] [bottom:0] [width:118%] [max-width:none] [translate:-50%_0] [clip-path:inset(-200%_0_0_0_round_0_0_999px_999px)]" />
                  </span>
                  <figcaption className="[font-size:max(1.4rem,12px)] [color:var(--ink-2)] [white-space:nowrap] [@media(max-width:_640px)]:[display:none]">{CAREERS_HERO.people[i].role}</figcaption>
                </motion.figure>
              ))}
              {s.extra > 0 && (
                <motion.span key="extra" layout className="[flex:none] [display:grid] [place-items:center] [width:11rem] [height:11rem] [margin-bottom:3rem] [border-radius:999px] [border:2px_dashed_rgba(106,_65,_249,_0.4)] [color:var(--purple)] [font-weight:600] [font-size:2.4rem] [@media(max-width:_640px)]:[width:7.2rem] [@media(max-width:_640px)]:[height:7.2rem] [@media(max-width:_640px)]:[margin-bottom:0] [@media(max-width:_640px)]:[font-size:1.8rem]"
                  initial={off ? false : { opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring.pop}>+{s.extra}</motion.span>
              )}
            </AnimatePresence>
          </div>

          <dl className="tpk__rows [margin-top:3.2rem]">
            {s.rows.map(([k2, v]) => (
              <div key={k2} className="[display:grid] [grid-template-columns:18rem_minmax(0,_1fr)] [gap:1.6rem] [padding:1.6rem_0] [border-top:1px_solid_rgba(106,_65,_249,_0.16)] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:0.4rem]">
                <dt className={`${MONO} [color:#6b6f7c] [padding-top:0.3rem]`}>{k2}</dt>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.dd key={s.id + k2} className="[margin:0] [font-size:max(1.8rem,16px)] [font-weight:500] [color:var(--ink-2)]"
                    initial={off ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={off ? undefined : { opacity: 0, x: -8 }} transition={{ duration: 0.35, ease: ease.out }}>{v}</motion.dd>
                </AnimatePresence>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
