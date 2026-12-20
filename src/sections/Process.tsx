import { motion } from 'motion/react';
import { BadgeDollarSign, CalendarCheck, Check, FileCheck2 } from 'lucide-react';
import { Eyebrow, SplitWords } from '../components/ui';
import { dur, ease, vp } from '../motion';
import fluted from '../assets/fluted-purple.jpg';

const STEPS = [
  { key: 'before', icon: CalendarCheck, title: 'Before the visit', head: 'Catch problems before they start.', items: ['Insurance eligibility verified', 'Prior authorizations secured', 'Provider credentials current'] },
  { key: 'claim', icon: FileCheck2, title: 'From care to claim', head: 'Code it right the first time.', items: ['Documentation reviewed', 'Specialty-certified coding', 'Claim scrubbed before submission'] },
  { key: 'cash', icon: BadgeDollarSign, title: 'Claim to cash', head: 'Get every dollar you earned.', items: ['Payments posted and reconciled', 'Denials appealed and fixed', 'Aged A/R followed up'] },
];

/**
 * How it works (Dec 20 2026, “simple, fluted glass”): three plain white stage cards on the fluted purple glass
 * image (the About and blog CTA texture); a white wash at the top keeps the heading on light glass.
 * Cards rise in once and lift on hover; no loops, so nothing to pause.
 */
export function Process() {
  return (
    <section className="process [margin-top:16rem] [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[margin-top:10rem]" id="process">
      <div className="process__panel [position:relative] [overflow:hidden] [isolation:isolate] [border-radius:4rem] [padding:12rem_8rem_11.2rem] [@media(min-width:_1100px)_and_(max-width:_1599px)]:[padding:10rem_5.6rem] [@media(max-width:_1099px)]:[padding:7.2rem_2.4rem] [@media(max-width:_1099px)]:[border-radius:3.2rem] [@media(max-width:_640px)]:[padding:6.4rem_1.6rem] [@media(max-width:_640px)]:[border-radius:2.4rem]">
        <img className="process__bg [position:absolute] [inset:0] [z-index:-2] [width:100%] [height:100%] [object-fit:cover] [object-position:70%_60%] [@media(max-width:_767px)]:[object-position:80%_70%]" src={fluted} alt="" aria-hidden loading="lazy" decoding="async" />
        <span className="process__wash [position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(180deg,_rgba(255,_255,_255,_0.4),_rgba(255,_255,_255,_0)_45%)] [@media(max-width:_767px)]:[background:linear-gradient(180deg,_rgba(255,_255,_255,_0.55),_rgba(255,_255,_255,_0)_30%)]" aria-hidden />

        <div className="process__head [display:flex] [flex-direction:column] [align-items:center] [gap:1.2rem] [text-align:center] [margin-bottom:6.4rem] [@media(max-width:_1099px)]:[margin-bottom:4rem]">
          <Eyebrow className="[color:var(--purple)]!">/ How it works</Eyebrow>
          <SplitWords className="process__title [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]"
            lines={['Care moves forward.', 'Your revenue should too.']} />
        </div>

        <ol className="process__cards [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [@media(max-width:_1099px)]:[gap:1.6rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.li key={s.key}
                className="process__card [display:flex] [flex-direction:column] [@media(min-width:_641px)_and_(max-width:_1099px)]:[display:grid] [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)_minmax(0,_1fr)] [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-template-rows:auto_1fr] [@media(min-width:_641px)_and_(max-width:_1099px)]:[column-gap:3.2rem] [padding:3.2rem] [border-radius:2.8rem] [background:rgba(255,_255,_255,_0.93)] [box-shadow:0_3rem_7rem_-3.4rem_rgba(40,_20,_120,_0.45)] [transition:box-shadow_0.6s] [@media(hover:_hover)]:[&:hover]:[box-shadow:0_4rem_8rem_-3rem_rgba(40,_20,_120,_0.55)] [@media(max-width:_1099px)]:[padding:2.4rem_2rem]"
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={vp}
                whileHover={{ y: -6, transition: { duration: 0.6, ease: ease.out } }}
                transition={{ duration: dur.md, ease: ease.out, delay: 0.1 + i * 0.12 }}>
                <div className="process__top [display:flex] [align-items:center] [gap:1.4rem]">
                  <span className="process__icon [flex:none] [width:4.8rem] [height:4.8rem] [border-radius:1.4rem] [display:grid] [place-items:center] [background:var(--grad)] [color:#fff] [&_svg]:[width:2.4rem] [&_svg]:[height:2.4rem] [&_svg]:[stroke-width:1.7] [@media(max-width:_1099px)]:[width:44px] [@media(max-width:_1099px)]:[height:44px]"><Icon aria-hidden /></span>
                  <span className="process__stage [font-weight:600] [font-size:max(1.7rem,15px)] [color:var(--purple)]">{s.title}</span>
                </div>
                <h3 className="process__h [@media(min-width:_641px)_and_(max-width:_1099px)]:[margin-bottom:0]! [margin:2.2rem_0_2rem] [font-weight:500] [font-size:2.8rem] [line-height:1.2] [letter-spacing:-0.06rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:2.2rem] [@media(max-width:_1099px)]:[margin:1.8rem_0_1.6rem]">{s.head}</h3>
                <ul className="process__list [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-column:2] [@media(min-width:_641px)_and_(max-width:_1099px)]:[grid-row:1_/_span_2] [@media(min-width:_641px)_and_(max-width:_1099px)]:[align-self:center] [@media(min-width:_641px)_and_(max-width:_1099px)]:[border-top:0]! [@media(min-width:_641px)_and_(max-width:_1099px)]:[padding:0_0_0_3.2rem] [@media(min-width:_641px)_and_(max-width:_1099px)]:[border-left:1px_solid_#efeaff] [display:flex] [flex-direction:column] [gap:1.2rem] [padding-top:2rem] [border-top:1px_solid_#efeaff] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:1.2rem] [&_li]:[font-size:max(1.6rem,15px)] [&_li]:[line-height:1.4] [&_li]:[color:#4a4f63]">
                  {s.items.map((it) => (
                    <li key={it}>
                      <span className="process__tick [flex:none] [width:2.2rem] [height:2.2rem] [min-width:20px] [min-height:20px] [border-radius:50%] [display:grid] [place-items:center] [background:#f1edff] [color:var(--purple)] [&_svg]:[width:1.3rem] [&_svg]:[height:1.3rem]"><Check strokeWidth={3} aria-hidden /></span>
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
