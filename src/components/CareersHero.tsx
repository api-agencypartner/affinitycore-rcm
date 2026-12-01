/* Careers hero: the headline is the hero. Cut-out portraits of the team sit inside it, fading out at
   the shoulders, each with a real role from the open roles beside them (after Webflow's and Intercom's
   careers pages). Words rise in on load, people lift in, tags follow. With reduced motion /
   Pause animations everything renders in its end state. Portraits: Envato, licensed by Ali. */
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import { CAREERS_HERO } from '../data/careers';
import f0 from '../assets/careers/face-0.webp';
import f1 from '../assets/careers/face-1.webp';
import f2 from '../assets/careers/face-2.webp';
import f3 from '../assets/careers/face-3.webp';

const FACES = [f0, f1, f2, f3];

type Token = string | number; // a word, or the index of a face pill
/* line by line: words and face pills in reading order */
const LINES: Token[][] = [
  [0, 'Do', 'the', 'work'],
  ['that', 'gets', 'doctors', 1],
  [2, 'paid.', 3],
];
/* role tags sit outside the headline, beside the pill at the start or end of its line */
const SIDE = ['left', 'right', 'left', 'right'] as const;

function Pill({ i, at, off }: { i: number; at: number; off: boolean }) {
  const p = CAREERS_HERO.people[i];
  const tagLeft = SIDE[i] === 'left';
  return (
    <span className="chf__pill [position:relative] [display:inline-block] [vertical-align:-0.06em] [width:1.42em] [height:0.8em] [margin-inline:0.06em] [@media(max-width:_640px)]:[width:1.3em] [@media(max-width:_640px)]:[height:0.74em]">
      {/* the person, set into the line, fading out at the shoulders */}
      <span aria-hidden className="[position:absolute] [inset:-0.6em_0_0] [mask-image:linear-gradient(to_bottom,_#000_72%,_transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,_#000_72%,_transparent_100%)]">
        <motion.img src={FACES[i]} alt="" decoding="async" className="[position:absolute] [left:50%] [bottom:0] [width:84%] [height:auto] [max-width:none] [translate:-50%_0]"
          initial={off ? false : { y: '30%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} transition={{ duration: 1, ease: ease.out, delay: at }} />
      </span>
      {/* role tag */}
      <motion.span className={`chf__tag [position:absolute] [z-index:2] [top:50%] [translate:0_-50%] ${tagLeft ? '[right:calc(100%_+_0.3em)]' : '[left:calc(100%_+_0.3em)]'} [display:inline-flex] [align-items:center] [gap:0.7rem] [padding:0.6rem_1.2rem] [border-radius:999px] [background:#fff] [border:1px_solid_var(--lav-border)] [box-shadow:0_1rem_2.4rem_-1rem_rgba(60,_30,_170,_0.35)] [font-family:var(--f-mono)] [font-size:max(1.2rem,11px)] [font-weight:400] [line-height:1] [letter-spacing:0.05em] [text-transform:uppercase] [color:var(--ink-2)] [white-space:nowrap] [@media(max-width:_1099px)]:[display:none]`}
        initial={off ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: ease.out, delay: at + 0.6 }}>
        <i className="[width:0.6rem] [height:0.6rem] [border-radius:50%] [background:var(--purple)]" />{p.role}
      </motion.span>
    </span>
  );
}

export function CareersHero({ openRoles }: { openRoles: number }) {
  const off = useMotionOff();
  let t = 0.25; // running delay through the headline
  return (
    <section className="chf container [position:relative] [isolation:isolate] [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:17rem] [padding-bottom:4rem] [@media(max-width:_1099px)]:[padding-top:13rem] [display:flex] [flex-direction:column] [align-items:center] [text-align:center]">
      {/* soft lavender light and a faint dot grid behind the headline */}
      <span aria-hidden className="[position:absolute] [inset:0_0_-10%] [z-index:-1] [background:radial-gradient(60%_55%_at_50%_45%,_rgba(138,_107,_255,_0.14),_transparent_70%)]" />
      <span aria-hidden className="[position:absolute] [inset:6rem_0_0] [z-index:-1] [background-image:radial-gradient(rgba(106,_65,_249,_0.18)_1px,_transparent_1.2px)] [background-size:2.4rem_2.4rem] [mask-image:radial-gradient(55%_60%_at_50%_45%,_#000,_transparent_75%)] [-webkit-mask-image:radial-gradient(55%_60%_at_50%_45%,_#000,_transparent_75%)]" />

      <motion.p className="[font-family:var(--f-mono)] [font-size:max(1.6rem,15px)] [text-transform:uppercase] [letter-spacing:0.02em] [color:var(--ink)]"
        initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.1 }}>/ Careers at AffinityCore</motion.p>

      <h1 className="chf__h [margin-top:3.2rem] [font-weight:500] [font-size:11.2rem] [line-height:1.02] [letter-spacing:-0.4rem] [color:var(--ink-3)] [@media(max-width:_1599px)]:[font-size:10rem] [@media(max-width:_1099px)]:[font-size:7.6rem] [@media(max-width:_1099px)]:[letter-spacing:-0.24rem] [@media(max-width:_640px)]:[font-size:4.6rem] [@media(max-width:_640px)]:[letter-spacing:-0.14rem]">
        <span className="sr-only">Do the work that gets doctors paid.</span>
        <span aria-hidden className="[display:flex] [flex-direction:column] [align-items:center] [gap:0.1em]">
          {LINES.map((line, li) => (
            <span key={li} className="[display:block] [white-space:nowrap]">
              {line.map((tok, k) => {
                if (typeof tok === 'number') { const at = t; t += 0.18; return <Pill key={k} i={tok} at={at} off={off} />; }
                const at = t; t += 0.07;
                return (
                  <span key={k} className="[display:inline-block] [overflow:hidden] [vertical-align:bottom] [padding-bottom:0.08em] [margin-bottom:-0.08em]">
                    <motion.span className={`[display:inline-block] ${tok === 'paid.' ? '[color:var(--purple)]' : ''}`} initial={off ? false : { y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 0.9, ease: ease.out, delay: at }}>{tok}&nbsp;</motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </span>
      </h1>

      <motion.p className="[margin-top:4rem] [max-width:64rem] [font-size:max(2rem,16px)] [line-height:1.55] [color:#4a4f63]"
        initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: t + 0.3 }}>{CAREERS_HERO.lead}</motion.p>

      <motion.div className="[margin-top:3.6rem] [display:flex] [align-items:center] [gap:4rem] [@media(max-width:_640px)]:[gap:2.4rem_2rem] [flex-wrap:wrap] [justify-content:center]"
        initial={off ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: t + 0.45 }}>
        <p className="[text-align:right] [@media(max-width:_640px)]:[text-align:center] [&_b]:[display:block] [&_b]:[font-weight:500] [&_b]:[font-size:max(2.4rem,18px)] [&_b]:[color:var(--ink-2)] [&_small]:[display:block] [&_small]:[font-size:max(1.4rem,13px)] [&_small]:[color:#5b5f72]"><b>{CAREERS_HERO.stats[0][0]}</b><small>{CAREERS_HERO.stats[0][1]}</small></p>
        <a href="#roles" className="chf__cta [@media(max-width:_640px)]:[order:-1] [@media(max-width:_640px)]:[margin-inline:calc(50%_-_14rem)] [display:inline-flex] [align-items:center] [gap:1rem] [height:5.6rem] [padding-inline:3.2rem] [border-radius:999px] [background:var(--grad-x)] [color:#fff] [font-weight:500] [font-size:max(1.8rem,16px)] [transition:transform_0.4s_cubic-bezier(.16,1,.3,1),_box-shadow_0.4s] [&:hover]:[transform:translateY(-0.2rem)] [&:hover]:[box-shadow:0_1.6rem_3.2rem_-1.2rem_rgba(106,_65,_249,_0.6)] [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px]">See {openRoles} open roles <ArrowRight size={18} aria-hidden /></a>
        <p className="[text-align:left] [@media(max-width:_640px)]:[text-align:center] [&_b]:[display:block] [&_b]:[font-weight:500] [&_b]:[font-size:max(2.4rem,18px)] [&_b]:[color:var(--ink-2)] [&_small]:[display:block] [&_small]:[font-size:max(1.4rem,13px)] [&_small]:[color:#5b5f72]"><b>{CAREERS_HERO.stats[1][0]}</b><small>{CAREERS_HERO.stats[1][1]}</small></p>
      </motion.div>
    </section>
  );
}
