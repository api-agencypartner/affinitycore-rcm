'use client';
/* “Why AffinityCore Billers” fold: heading, lead on the right and four reasons in a row. Specialties hub uses WHY_SPECIALTY (default),
   the states hub passes WHY_STATES. */
import { motion } from 'motion/react';
import { UserCheck, ListChecks, MapPin, BarChart3, Landmark, ShieldCheck, Timer, Users, Check, type LucideIcon } from 'lucide-react';
import { Eyebrow, Reveal, SplitWords } from './ui';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import { WHY_SPECIALTY, type WhyFold } from '../data/why-specialty';

const SEC = 'container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:14rem] [@media(max-width:_1099px)]:[padding-top:8rem]';
const H2 = 'h-56 [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]';
const LEAD = '[font-size:max(1.8rem,16px)] [line-height:1.6] [color:#4a4f63]';
const ICONS: Record<string, LucideIcon> = { UserCheck, ListChecks, MapPin, BarChart3, Landmark, ShieldCheck, Timer, Users };

export function WhySpecialty({ data: W = WHY_SPECIALTY }: { data?: WhyFold } = {}) {
  const off = useMotionOff();

  return (
    <section className={`wsb ${SEC}`} id="why-affinitycore" aria-labelledby="wsb-title">
      <div className="wsb__head [display:grid] [grid-template-columns:minmax(0,_1.15fr)_minmax(0,_0.85fr)] [column-gap:8rem] [align-items:end] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[column-gap:5rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[row-gap:2rem]">
        <div className="[display:flex] [flex-direction:column] [gap:1.6rem]">
          <Eyebrow>{W.eyebrow}</Eyebrow>
          <span id="wsb-title"><SplitWords className={H2} lines={W.lines} stagger={0.04} /></span>
        </div>
        <Reveal as="p" className={`wsb__lead ${LEAD} [max-width:60rem] [justify-self:end] [padding-bottom:0.6rem] [@media(max-width:_1099px)]:[justify-self:start] [@media(max-width:_1099px)]:[padding-bottom:0]`}>{W.lead}</Reveal>
      </div>

      <div className="wsb__grid [margin-top:6.4rem] [@media(max-width:_1099px)]:[margin-top:4rem]">
        {/* reasons */}
        <ul className="wsb__reasons [display:grid] [grid-template-columns:repeat(4,_minmax(0,_1fr))] [gap:4rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_1099px)]:[gap:3.2rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_640px)]:[gap:0]">
          {W.reasons.map(([icon, t, d], i) => {
            const Icon = ICONS[icon] ?? Check;
            return (
              <motion.li key={t} initial={off ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, ease: ease.out, delay: i * 0.08 }}
                className="wsb__reason [display:grid] [grid-template-columns:2.4rem_minmax(0,_1fr)] [column-gap:1.6rem] [padding-top:2.4rem] [border-top:1px_solid_#e3def5] [@media(max-width:_640px)]:[padding-block:2.4rem]">
                <Icon aria-hidden className="[width:2.4rem] [height:2.4rem] [color:var(--purple)] [stroke-width:1.7] [margin-top:0.2rem]" />
                <div>
                  <h3 className="[font-size:max(2.2rem,18px)] [font-weight:500] [letter-spacing:-0.03rem] [line-height:1.3] [color:var(--ink-2)]">{t}</h3>
                  <p className="[margin-top:0.6rem] [font-size:max(1.6rem,15px)] [line-height:1.6] [color:#4a4f63]">{d}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
