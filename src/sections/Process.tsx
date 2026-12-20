import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { BadgeDollarSign, CalendarCheck, Check, FileCheck2 } from 'lucide-react';
import { Eyebrow, SplitWords } from '../components/ui';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';

const STEPS = [
  { n: '01', icon: CalendarCheck, title: 'Before the visit', head: 'Catch problems before they start.', items: ['Insurance eligibility verified', 'Prior authorizations secured', 'Provider credentials current'] },
  { n: '02', icon: FileCheck2, title: 'From care to claim', head: 'Code it right the first time.', items: ['Documentation reviewed', 'Specialty-certified coding', 'Claim scrubbed before submission'] },
  { n: '03', icon: BadgeDollarSign, title: 'Claim to cash', head: 'Get every dollar you earned.', items: ['Payments posted and reconciled', 'Denials appealed and fixed', 'Aged A/R followed up'] },
];

const CYCLE_MS = 3200;

/**
 * How it works (Dec 20 2026): the claim's journey as one segmented progress bar across three stages.
 * Each stage's segment fills while it is the current stage, earlier segments stay full, so the bar reads
 * left to right like the claim moving from the visit to cash. Hover or focus picks a stage; Pause
 * animations shows every segment full and no current stage.
 */
export function Process() {
  const [hot, setHot] = useState<number | null>(null);
  const [auto, setAuto] = useState(0);
  const [lap, setLap] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const seen = useInView(panel, { amount: 0.35 });
  const motionOff = useMotionOff();
  useEffect(() => {
    if (!seen || hot !== null || motionOff) return;
    const t = window.setTimeout(() => {
      setAuto((a) => { const n = (a + 1) % STEPS.length; if (n === 0) setLap((l) => l + 1); return n; });
    }, CYCLE_MS);
    return () => window.clearTimeout(t);
  }, [seen, hot, motionOff, auto]);
  const active = motionOff ? -1 : hot ?? auto;
  const leave = () => { if (hot !== null) setAuto(hot); setHot(null); };

  return (
    <section className="process [margin-top:16rem] [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[margin-top:10rem]" id="process">
      <div ref={panel} className="process__panel [position:relative] [overflow:hidden] [isolation:isolate] [border-radius:4rem] [padding:12rem_8rem] [display:flex] [flex-direction:column] [align-items:center] [gap:7.2rem] [border:1px_solid_var(--lav-border)] [background:var(--soft-grain),_radial-gradient(60%_70%_at_50%_0%,_rgba(138,_107,_255,_0.16),_transparent_70%),_linear-gradient(180deg,_#f6f3ff_0%,_#fbfaff_100%)] [@media(max-width:_1099px)]:[padding:7.2rem_2.4rem] [@media(max-width:_1099px)]:[gap:4.8rem] [@media(max-width:_1099px)]:[border-radius:3.2rem]">
        <div className="process__head [display:flex] [flex-direction:column] [align-items:center] [gap:1.2rem] [text-align:center]">
          <Eyebrow className="[color:var(--purple)]!">/ How it works</Eyebrow>
          <SplitWords className="process__title [font-weight:500] [font-size:5.6rem] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:3.8rem] [@media(max-width:_640px)]:[font-size:3.2rem]"
            lines={['Care moves forward.', 'Your revenue should too.']} />
        </div>

        <motion.ol className="pjr [width:100%] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:1.6rem] [@media(max-width:_767px)]:[gap:3.2rem]"
          onMouseLeave={leave} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const state = motionOff || i < active ? 'done' : i === active ? 'now' : 'next';
            return (
              <motion.li key={s.n} tabIndex={0} aria-current={state === 'now' ? 'step' : undefined}
                className={String.raw`pjr__step is-${state} [display:flex] [flex-direction:column] [gap:2rem] [outline:none] [&:focus-visible_.pjr\_\_card]:[outline:3px_solid_var(--purple)] [&:focus-visible_.pjr\_\_card]:[outline-offset:3px]`}
                onMouseEnter={() => setHot(i)} onFocus={() => setHot(i)} onBlur={leave}
                variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: ease.out, delay: 0.1 + i * 0.12 } } }}>
                {/* One segment of the claim's progress bar */}
                <span className="pjr__seg [position:relative] [display:block] [height:0.6rem] [border-radius:1rem] [background:#e4ddff] [overflow:hidden]" aria-hidden>
                  <i key={state === 'now' ? `${lap}-${i}-${hot ?? 'a'}` : state}
                    className={String.raw`pjr__fill [position:absolute] [inset:0] [border-radius:inherit] [transform-origin:left_center] [background:var(--grad-x)] [transform:scaleX(0)] [.pjr\_\_step.is-done_&]:[transform:scaleX(1)] [.pjr\_\_step.is-now_&]:[animation:pjr-fill_linear_forwards] [[data-off]_&]:[animation-play-state:paused]`}
                    style={state === 'now' ? { animationDuration: hot !== null ? '0.6s' : `${CYCLE_MS}ms` } : undefined} />
                </span>
                <div className={String.raw`pjr__card [position:relative] [flex:1] [display:flex] [flex-direction:column] [gap:2rem] [padding:3.2rem] [border-radius:2.8rem] [background:#fff] [border:1px_solid_var(--lav-border)] [box-shadow:0_1px_2px_rgba(23,_24,_27,_0.04)] [transition:border-color_0.5s,_box-shadow_0.6s,_transform_0.6s] [transition-timing-function:cubic-bezier(.16,1,.3,1)] [.pjr\_\_step.is-now_&]:[border-color:var(--purple)] [.pjr\_\_step.is-now_&]:[box-shadow:0_2.4rem_6rem_-1.6rem_rgba(106,_65,_249,_0.28)] [.pjr\_\_step.is-now_&]:[transform:translateY(-0.4rem)] [@media(max-width:_1099px)]:[padding:2.4rem_2rem]`}>
                  <div className="pjr__top [display:flex] [align-items:center] [gap:1.4rem]">
                    <span className={String.raw`pjr__icon [flex:none] [width:4.8rem] [height:4.8rem] [border-radius:1.4rem] [display:grid] [place-items:center] [background:#f1edff] [color:var(--purple)] [transition:background_0.5s,_color_0.5s] [&_svg]:[width:2.4rem] [&_svg]:[height:2.4rem] [&_svg]:[stroke-width:1.7] [.pjr\_\_step.is-now_&]:[background:var(--grad)] [.pjr\_\_step.is-now_&]:[color:#fff]`}><Icon aria-hidden /></span>
                    <span className="pjr__title [font-weight:600] [font-size:max(1.7rem,15px)] [color:var(--purple)]">{s.title}</span>
                  </div>
                  <h3 className="pjr__head [font-weight:500] [font-size:2.8rem] [line-height:1.2] [letter-spacing:-0.06rem] [color:var(--ink-2)] [text-wrap:balance] [@media(max-width:_1099px)]:[font-size:2.2rem]">{s.head}</h3>
                  <ul className="pjr__list [display:flex] [flex-direction:column] [gap:1.2rem] [padding-top:2rem] [border-top:1px_solid_#efeaff] [&_li]:[display:flex] [&_li]:[align-items:center] [&_li]:[gap:1.2rem] [&_li]:[font-size:max(1.6rem,15px)] [&_li]:[line-height:1.4] [&_li]:[color:#4a4f63]">
                    {s.items.map((it) => (
                      <li key={it}>
                        <span className={String.raw`pjr__tick [flex:none] [width:2.2rem] [height:2.2rem] [border-radius:50%] [display:grid] [place-items:center] [background:#f1edff] [color:var(--purple)] [transition:background_0.5s,_color_0.5s] [&_svg]:[width:1.3rem] [&_svg]:[height:1.3rem] [.pjr\_\_step.is-now_&]:[background:var(--purple)] [.pjr\_\_step.is-now_&]:[color:#fff] [.pjr\_\_step.is-done_&]:[background:#e4ddff]`}><Check strokeWidth={3} aria-hidden /></span>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
