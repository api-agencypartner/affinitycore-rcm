/* Careers hero: the headline is the hero. Portraits of the team sit inside it as purple pills, each person
   rising out of their pill, head breaking the top edge (after Webflow's and Intercom's careers pages). Words rise
   in on load, pills grow, people lift in. With reduced motion / Pause animations everything renders in its end
   state. Portraits: Envato, licensed by Ali. */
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

function Pill({ i, at, off }: { i: number; at: number; off: boolean }) {
  return (
    <span className="chf__pill [position:relative] [display:inline-block] [vertical-align:-0.06em] [width:1.42em] [height:0.8em] [margin-inline:0.06em] [@media(max-width:_640px)]:[width:1.3em] [@media(max-width:_640px)]:[height:0.74em]">
      {/* purple pill */}
      <motion.span aria-hidden className="[position:absolute] [inset:0] [border-radius:999px] [background:radial-gradient(120%_120%_at_50%_0%,_#b9a5ff_0%,_#8a6bff_45%,_#6a41f9_100%)] [box-shadow:inset_0_-0.08em_0.2em_rgba(40,_15,_140,_0.35)]"
        initial={off ? false : { scale: 0.3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, ease: ease.out, delay: at }} />
      {/* the person rises out of the pill: clipped at the bottom and sides only, so the head can break the top edge */}
      <span aria-hidden className="[position:absolute] [inset:0] [clip-path:inset(-200%_0_0_0_round_0_0_0.4em_0.4em)]">
        <motion.img src={FACES[i]} alt="AffinityCore Billers team member" decoding="async" className="[position:absolute] [left:50%] [bottom:0] [width:78%] [height:auto] [max-width:none] [translate:-50%_0]"
          initial={off ? false : { y: '60%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} transition={{ duration: 1, ease: ease.out, delay: at + 0.25 }} />
      </span>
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
        initial={off ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.1 }}>/ Careers at AffinityCore Billers</motion.p>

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
