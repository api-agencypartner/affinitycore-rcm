/**
 * "Every major payer" strip under the service heroes. Desktop: one row (label + names).
 * Phones (≤767): label on top, names below as a slow auto-scrolling marquee; with Pause animations /
 * reduced motion the names simply wrap instead.
 */
import { motion } from 'motion/react';
import { useMotionOff } from '../motionPref';

const PAYERS = ['Medicare', 'Aetna', 'Cigna', 'UnitedHealthcare', 'Blue Cross', 'Humana'];
const NAME = '[font-weight:600] [font-size:max(1.9rem,15px)] [letter-spacing:-0.04rem] [color:#3d4152] [opacity:0.8]';

export function PayerStrip({ className = '', anim, label = 'Payers we work with' }: { className?: string; anim?: object; label?: string }) {
  const off = useMotionOff();
  const names = (hidden?: boolean) => (
    <span className="pys__set [display:inline-flex] [gap:4.8rem] [@media(max-width:_1099px)]:[gap:2.8rem] [@media(max-width:_767px)]:[padding-right:2.8rem]" aria-hidden={hidden || undefined}>
      {PAYERS.map((p) => <span key={p} className={NAME}>{p}</span>)}
    </span>
  );
  return (
    <motion.div className={`pys [display:flex] [align-items:center] [gap:4.8rem] [margin-top:3.6rem] [white-space:nowrap] [overflow:hidden] [mask-image:linear-gradient(90deg,#000_85%,transparent)] [@media(max-width:_1099px)]:[gap:2.8rem] [@media(max-width:_1099px)]:[margin-top:3.2rem] [@media(max-width:_767px)]:[flex-direction:column] [@media(max-width:_767px)]:[align-items:flex-start] [@media(max-width:_767px)]:[gap:1.2rem] [@media(max-width:_767px)]:[mask-image:none] ${className}`} {...anim} role="group" aria-label={label}>
      <span className="[font-family:var(--f-mono)] [text-transform:uppercase] [letter-spacing:0.06em] [font-size:max(1.2rem,12px)] [color:#5f6373]">Every major payer</span>
      <span className="pys__win [display:contents] [@media(max-width:_767px)]:[display:block] [@media(max-width:_767px)]:[width:100%] [@media(max-width:_767px)]:[overflow:hidden] [@media(max-width:_767px)]:[mask-image:linear-gradient(90deg,transparent,#000_6%,#000_90%,transparent)]">
      <span className={`pys__track [display:inline-flex] ${off ? '[@media(max-width:_767px)]:[flex-wrap:wrap] [@media(max-width:_767px)]:[white-space:normal]' : '[@media(max-width:_767px)]:[animation:payer-marquee_22s_linear_infinite]'}`}>
        {names()}
        <span className={off ? '[display:none]' : '[display:none] [@media(max-width:_767px)]:[display:inline-flex]'}>{names(true)}</span>
      </span>
      </span>
    </motion.div>
  );
}
