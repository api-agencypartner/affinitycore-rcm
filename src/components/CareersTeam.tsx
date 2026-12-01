/* Careers hero visual: three teammates cut out on a soft purple arch, with the perks they get floating
   around them. No box: the arch fades into the page and the figures fade out at the bottom.
   Chips bob and the ring turns with CSS loops (paused off screen by Shell's [data-off]); with
   reduced motion / Pause animations everything is still. Photo: Envato, licensed by Ali. */
import { motion } from 'motion/react';
import { BookOpen, GraduationCap, Laptop, TrendingUp } from 'lucide-react';
import { ease } from '../motion';
import { useMotionOff } from '../motionPref';
import team from '../assets/careers-team.webp';

const CHIPS = [
  { icon: GraduationCap, t: 'Certification support', s: 'CPC and CCS exams', pos: 'left-[-2%] top-[30%]', d: 0 },
  { icon: BookOpen, t: 'Training from day one', s: 'Shadow before you own', pos: 'right-[-3%] top-[22%]', d: 1.1 },
  { icon: Laptop, t: 'Hybrid and remote', s: 'Plano or anywhere in the U.S.', pos: 'left-[4%] bottom-[16%]', d: 2.2 },
  { icon: TrendingUp, t: 'Real growth paths', s: 'Specialist → lead → manager', pos: 'right-[2%] bottom-[22%]', d: 0.6 },
];

export function CareersTeam() {
  const off = useMotionOff();
  return (
    <div className="crt [position:relative] [aspect-ratio:1_/_0.92] [width:100%] [isolation:isolate] [@media(max-width:_640px)]:[aspect-ratio:1_/_1.02]" aria-label="Three AffinityCore teammates, with the perks of working here" role="img">
      {/* arch + glow */}
      <span aria-hidden className="crt__arch [position:absolute] [left:8%] [right:8%] [top:6%] [bottom:0] [z-index:-3] [border-radius:999px_999px_0_0] [background:radial-gradient(90%_70%_at_50%_30%,_#b9a5ff_0%,_#8a6bff_45%,_#6a41f9_100%)] [opacity:0.9] [mask-image:linear-gradient(180deg,_#000_62%,_transparent_98%)] [-webkit-mask-image:linear-gradient(180deg,_#000_62%,_transparent_98%)]" />
      <span aria-hidden className="crt__glow [position:absolute] [left:-6%] [right:-6%] [top:-4%] [height:70%] [z-index:-4] [background:radial-gradient(50%_50%_at_50%_50%,_rgba(138,_107,_255,_0.28),_transparent_70%)]" />
      {/* turning dashed ring */}
      <span aria-hidden className={`crt__ring [position:absolute] [left:2%] [right:2%] [top:0] [aspect-ratio:1] [z-index:-2] [border-radius:50%] [border:1.5px_dashed_rgba(106,_65,_249,_0.35)] ${off ? '' : '[animation:crt-spin_60s_linear_infinite]'}`} />
      {/* sparkles */}
      {[['12%', '14%', 0], ['86%', '10%', 0.8], ['92%', '58%', 1.6], ['6%', '62%', 2.4]].map(([l, t, dl], i) => (
        <i key={i} aria-hidden className={`[position:absolute] [z-index:-1] [width:0.9rem] [height:0.9rem] [border-radius:50%] [background:var(--purple-2)] [box-shadow:0_0_1.2rem_var(--purple-2)] ${off ? '[opacity:0.6]' : '[animation:crt-twinkle_3.2s_ease-in-out_infinite]'}`} style={{ left: l as string, top: t as string, animationDelay: `${dl}s` }} />
      ))}

      {/* the team */}
      <motion.img src={team} alt="" aria-hidden width={1400} height={930} decoding="async"
        className="crt__team [position:absolute] [left:0] [right:0] [bottom:0] [width:100%] [height:auto] [z-index:0] [mask-image:linear-gradient(180deg,_#000_72%,_transparent_100%)] [-webkit-mask-image:linear-gradient(180deg,_#000_72%,_transparent_100%)]"
        initial={off ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: ease.out, delay: 0.5 }} />

      {/* hiring pill */}
      <motion.span className="crt__hiring [position:absolute] [left:50%] [top:3%] [translate:-50%_0] [z-index:2] [display:inline-flex] [align-items:center] [gap:0.8rem] [padding:0.8rem_1.6rem] [border-radius:999px] [background:#fff] [box-shadow:0_1rem_3rem_-1rem_rgba(60,_30,_170,_0.35)] [font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase] [color:var(--ink-2)] [white-space:nowrap]"
        initial={off ? false : { opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 1.1 }}>
        <i className="[position:relative] [width:0.8rem] [height:0.8rem] [border-radius:50%] [background:var(--purple)]">{!off && <i className="[position:absolute] [inset:0] [border-radius:50%] [background:var(--purple)] [animation:pring_1.6s_ease-out_infinite]" />}</i>
        We’re hiring
      </motion.span>

      {/* perks floating around the team */}
      {CHIPS.map(({ icon: Icon, t, s, pos, d }, i) => (
        <motion.div key={t} className={`crt__chip [position:absolute] ${pos} [z-index:1] [@media(max-width:_640px)]:[display:none]`}
          initial={off ? false : { opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, ease: ease.out, delay: 1.2 + i * 0.15 }}>
          <span className={`[display:flex] [align-items:center] [gap:1.2rem] [padding:1.2rem_1.6rem_1.2rem_1.2rem] [border-radius:1.6rem] [background:rgba(255,_255,_255,_0.94)] [border:1px_solid_rgba(255,_255,_255,_0.9)] [box-shadow:0_1.6rem_4rem_-1.6rem_rgba(60,_30,_170,_0.45)] ${off ? '' : '[animation:crt-bob_6s_ease-in-out_infinite]'}`} style={{ animationDelay: `${d}s` }}>
            <span className="[display:grid] [place-items:center] [width:3.6rem] [height:3.6rem] [border-radius:1rem] [background:var(--grad)] [color:#fff] [&_svg]:[width:1.8rem] [&_svg]:[height:1.8rem]"><Icon aria-hidden /></span>
            <span className="[display:flex] [flex-direction:column] [gap:0.2rem] [white-space:nowrap]">
              <b className="[font-weight:500] [font-size:max(1.5rem,13px)] [color:var(--ink-2)]">{t}</b>
              <small className="[font-size:max(1.25rem,12px)] [color:#5b5f72]">{s}</small>
            </span>
          </span>
        </motion.div>
      ))}
    </div>
  );
}
