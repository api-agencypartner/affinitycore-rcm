'use client';
/**
 * Compare – in-house billing vs AffinityCore, two columns side by side (after Ploy's comparison table),
 * with an arrow chip between the column heads. Hovering or focusing a row lifts both sides of it.
 * Below: "How pricing works" as three facts and a quote button. Content: data/compare.ts.
 */
import { motion } from 'motion/react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { useState } from 'react';
import { Button, Eyebrow, SplitWords } from './ui';
import { ease, vp } from '../motion';
import { useMotionOff } from '../motionPref';
import type { RCM_COMPARE } from '../data/compare';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';

export function Compare({ d }: { d: typeof RCM_COMPARE }) {
  const off = useMotionOff();
  const [hot, setHot] = useState<number | null>(null);
  return (
    <section className={`cmpr ${SEC}`} aria-labelledby="cmpr-t">
      <div className="cmpr__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:2.4rem_6rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
        <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
          <Eyebrow>{d.eyebrow}</Eyebrow>
          <div id="cmpr-t"><SplitWords className={H2} lines={d.lines} /></div>
        </div>
        <p className={`${LEAD} [max-width:56rem] [justify-self:end] [@media(max-width:_1099px)]:[justify-self:start]`}>{d.lead}</p>
      </div>

      <div className="cmpr__table [position:relative] [margin-top:5.6rem] [border-radius:2.4rem] [border:1px_solid_#ece8fa] [background:#fff] [overflow:hidden] [box-shadow:0_3rem_8rem_-4rem_rgba(106,_65,_249,_0.18)] [@media(max-width:_1099px)]:[margin-top:4rem]" role="table" aria-label={`${d.sideA} compared with ${d.sideB}`}>
        <div role="row" className="cmpr__cols [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-bottom:1px_solid_#ece8fa]">
          <div role="columnheader" className="[display:flex] [align-items:center] [gap:1.2rem] [padding:2.4rem_3.2rem] [font-weight:500] [font-size:max(1.8rem,15px)] [color:#6b6f7c] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]">
            <span className="[display:grid] [place-items:center] [width:2.6rem] [height:2.6rem] [border-radius:50%] [border:1px_solid_#d6d3e0]" aria-hidden><Minus size={12} /></span>{d.sideA}
          </div>
          <div role="columnheader" className="[display:flex] [align-items:center] [gap:1.2rem] [padding:2.4rem_3.2rem] [font-weight:500] [font-size:max(1.8rem,15px)] [color:var(--ink-2)] [background:var(--panel)] [@media(max-width:_640px)]:[padding:1.8rem_1.6rem]">
            <span className="[display:grid] [place-items:center] [width:2.6rem] [height:2.6rem] [border-radius:50%] [background:var(--purple)] [color:#fff]" aria-hidden><Check size={13} strokeWidth={3} /></span>{d.sideB}
          </div>
        </div>
        <span className="cmpr__arrow [position:absolute] [left:50%] [top:3.7rem] [translate:-50%_-50%] [display:grid] [place-items:center] [width:3.8rem] [height:3.8rem] [border-radius:50%] [background:var(--ink-2)] [color:#fff] [@media(max-width:_640px)]:[top:3rem] [@media(max-width:_640px)]:[width:3rem] [@media(max-width:_640px)]:[height:3rem]" aria-hidden><ArrowRight size={16} /></span>
        {d.rows.map((r, i) => {
          const on = hot === i;
          return (
            <motion.div key={r.topic} role="row" tabIndex={0} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(i)} onBlur={() => setHot(null)}
              className="cmpr__row [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [border-top:1px_solid_#f1eefb] [&:nth-child(3)]:[border-top:0] [outline-offset:-3px]"
              initial={off ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.7, ease: ease.out, delay: i * 0.05 }}>
              <div role="cell" className={`[display:flex] [flex-direction:column] [gap:0.6rem] [padding:2.6rem_3.2rem] [transition:background_0.3s] [@media(max-width:_640px)]:[padding:2rem_1.6rem] ${on ? '[background:#fbfaff]' : ''}`}>
                <span className={`${MONO} [color:#8a8fa0]`}>{r.topic}</span>
                <span className="[font-size:max(1.8rem,15px)] [line-height:1.45] [color:#6b6f7c]">{r.inHouse}</span>
              </div>
              <div role="cell" className={`[display:flex] [flex-direction:column] [gap:0.6rem] [padding:2.6rem_3.2rem] [transition:background_0.3s] [@media(max-width:_640px)]:[padding:2rem_1.6rem] ${on ? '[background:var(--lav)]' : '[background:var(--panel)]'}`}>
                <span className={`${MONO} [color:var(--purple)]`}>{r.topic}</span>
                <span className="[font-size:max(1.8rem,15px)] [line-height:1.45] [font-weight:500] [color:var(--ink-2)]">{r.us}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div className="cmpr__price [display:grid] [grid-template-columns:24rem_repeat(3,_minmax(0,_1fr))_auto] [gap:3.2rem] [align-items:center] [margin-top:2.4rem] [padding:3.2rem] [border-radius:2.4rem] [background:var(--grad-x)] [color:#fff] [@media(max-width:_1399px)]:[grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]"
        initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 0.8, ease: ease.out }}>
        <h3 className="[font-weight:500] [font-size:max(2.8rem,22px)] [line-height:1.15] [letter-spacing:-0.04rem] [@media(max-width:_1399px)]:[grid-column:1/-1]">{d.pricing.title}</h3>
        {d.pricing.points.map(([t, b]) => (
          <div key={t} className="[display:flex] [flex-direction:column] [gap:0.6rem] [padding-left:2rem] [border-left:1px_solid_rgba(255,_255,_255,_0.28)] [@media(max-width:_767px)]:[padding-left:0] [@media(max-width:_767px)]:[border-left:0] [@media(max-width:_767px)]:[padding-top:1.6rem] [@media(max-width:_767px)]:[border-top:1px_solid_rgba(255,_255,_255,_0.28)]">
            <b className="[font-weight:600] [font-size:max(1.8rem,16px)]">{t}</b>
            <span className="[font-size:max(1.6rem,15px)] [line-height:1.5] [color:rgba(255,_255,_255,_0.85)]">{b}</span>
          </div>
        ))}
        <div className="[@media(max-width:_1399px)]:[grid-column:1/-1]"><Button light>{d.pricing.cta}</Button></div>
      </motion.div>
    </section>
  );
}
