'use client';
/* “Why AffinityCore for specialty billing” (specialties hub). Left: four reasons the billing is specialty-specific.
   Right: one claim rule per specialty, worked by a generalist and by us, switched with tabs. Every example is in the
   server HTML (inactive panels are `hidden`), so the copy is indexable. With motion off the panel swaps instantly. */
import { useRef, useState, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { UserCheck, ListChecks, MapPin, BarChart3, X, Check, ArrowRight, type LucideIcon } from 'lucide-react';
import { Eyebrow, Reveal, SplitWords } from './ui';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import { WHY_SPECIALTY as W } from '../data/why-specialty';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const MONO = '[font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase]';
const ICONS: Record<string, LucideIcon> = { UserCheck, ListChecks, MapPin, BarChart3 };

export function WhySpecialty() {
  const off = useMotionOff();
  const [on, setOn] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = W.examples.length;
  const key = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (on + d + n) % n;
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className={`wsb ${SEC}`} id="why-affinitycore" aria-labelledby="wsb-title">
      <div className="wsb__head [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:8rem] [align-items:end] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
          <Eyebrow>{W.eyebrow}</Eyebrow>
          <span id="wsb-title"><SplitWords className={H2} lines={W.lines} stagger={0.04} /></span>
        </div>
        <Reveal as="p" className={`wsb__lead ${LEAD} [max-width:60rem]`}>{W.lead}</Reveal>
      </div>

      <div className="wsb__grid [display:grid] [grid-template-columns:minmax(0,_5fr)_minmax(0,_7fr)] [gap:4rem] [margin-top:6.4rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[margin-top:4rem] [@media(max-width:_1099px)]:[gap:3.2rem]">
        {/* reasons */}
        <ul className="wsb__reasons [display:flex] [flex-direction:column]">
          {W.reasons.map(([icon, t, d], i) => {
            const Icon = ICONS[icon] ?? Check;
            return (
              <motion.li key={t} initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, ease: ease.out, delay: i * 0.08 }}
                className="wsb__reason [display:grid] [grid-template-columns:2.4rem_minmax(0,_1fr)] [column-gap:1.6rem] [padding-block:2.4rem] [border-top:1px_solid_#ece8f7] [&:first-child]:[border-top:0] [&:first-child]:[padding-top:0.4rem]">
                <Icon aria-hidden className="[width:2.4rem] [height:2.4rem] [color:var(--purple)] [stroke-width:1.7] [margin-top:0.2rem]" />
                <div>
                  <h3 className="[font-size:max(2.2rem,18px)] [font-weight:500] [letter-spacing:-0.03rem] [line-height:1.3] [color:var(--ink-2)]">{t}</h3>
                  <p className="[margin-top:0.6rem] [font-size:max(1.6rem,15px)] [line-height:1.6] [color:#4a4f63]">{d}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* same claim, two billers */}
        <Reveal className="wsb__compare [border-radius:3.2rem] [background:var(--panel)] [border:1px_solid_#ece8fa] [padding:3.2rem] [@media(max-width:_1099px)]:[padding:2.4rem] [@media(max-width:_640px)]:[padding:2rem] [@media(max-width:_640px)]:[border-radius:2.4rem]">
          <div className="[display:flex] [justify-content:space-between] [align-items:center] [gap:1.6rem] [flex-wrap:wrap]">
            <p className={`${MONO} [color:#5b5f72]`}>{W.compareTitle}</p>
            <p className={`${MONO} [color:#6b6f7c] [@media(max-width:_640px)]:[display:none]`} aria-hidden>Use ← → to switch</p>
          </div>
          <div role="tablist" aria-label="Specialty examples" onKeyDown={key}
            className="wsb__tabs [display:flex] [gap:0.8rem] [margin-top:1.6rem] [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:[display:none] [@media(max-width:_640px)]:[margin-inline:-2rem] [@media(max-width:_640px)]:[padding-inline:2rem]">
            {W.examples.map((x, i) => (
              <button key={x.specialty} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`wsb-tab-${i}`} aria-controls={`wsb-panel-${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1} onClick={() => setOn(i)}
                className={`[flex:none] [padding:1rem_1.8rem] [border-radius:99rem] [font-size:max(1.6rem,15px)] [white-space:nowrap] [border-width:1px] [border-style:solid] [transition:background_0.3s,_color_0.3s,_border-color_0.3s] ${on === i ? '[background:var(--purple)] [border-color:var(--purple)] [color:#fff]' : '[background:#fff] [border-color:#e3def5] [color:var(--ink-2)] [&:hover]:[border-color:#cbbdfd]'}`}>
                {x.specialty}
              </button>
            ))}
          </div>

          {W.examples.map((x, i) => (
            <div key={x.specialty} role="tabpanel" id={`wsb-panel-${i}`} aria-labelledby={`wsb-tab-${i}`} hidden={on !== i} className="wsb__panel [margin-top:2.4rem]">
              {on === i && (
                <motion.div initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: ease.out }} className="[display:flex] [flex-direction:column] [gap:1.2rem]">
                  <p className="[font-size:max(1.6rem,15px)] [color:#4a4f63]">The rule: <b className="[font-weight:500] [color:var(--ink-2)]">{x.rule}</b></p>
                  <div className="wsb__rows [display:grid] [grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [gap:1.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)]">
                    <div className="wsb__row [display:flex] [flex-direction:column] [gap:1.2rem] [padding:2.4rem] [border-radius:2rem] [background:#fff] [border:1px_solid_#ece8fa]">
                      <span className={`${MONO} [display:inline-flex] [align-items:center] [gap:0.6rem] [align-self:flex-start] [padding:0.4rem_1rem] [border-radius:99rem] [background:#fdecec] [color:#b42318]`}><X size={13} strokeWidth={2.6} aria-hidden />A generalist</span>
                      <p className="[font-size:max(1.7rem,16px)] [line-height:1.55] [color:#4a4f63]">{x.generalist}</p>
                    </div>
                    <div className="wsb__row [display:flex] [flex-direction:column] [gap:1.2rem] [padding:2.4rem] [border-radius:2rem] [background:#fff] [border:1px_solid_#d9cffd] [box-shadow:0_2rem_4rem_-2.4rem_rgba(106,_65,_249,_0.35)]">
                      <span className={`${MONO} [display:inline-flex] [align-items:center] [gap:0.6rem] [align-self:flex-start] [padding:0.4rem_1rem] [border-radius:99rem] [background:#e7f6ee] [color:#0f7a45]`}><Check size={13} strokeWidth={2.6} aria-hidden />AffinityCore</span>
                      <p className="[font-size:max(1.7rem,16px)] [line-height:1.55] [color:var(--ink-2)]">{x.us}</p>
                    </div>
                  </div>
                  <p className="wsb__result [display:flex] [align-items:center] [gap:1rem] [margin-top:0.4rem] [padding:1.6rem_2rem] [border-radius:1.6rem] [background:var(--grad-x)] [color:#fff] [font-size:max(1.8rem,16px)] [font-weight:500]">
                    <ArrowRight size={18} aria-hidden className="[flex:none]" />{x.result}
                  </p>
                </motion.div>
              )}
              {on !== i && (
                <div className="sr-only">
                  <p>The rule: {x.rule}</p><p>A generalist: {x.generalist}</p><p>AffinityCore: {x.us}</p><p>{x.result}</p>
                </div>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
