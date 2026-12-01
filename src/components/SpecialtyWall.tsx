/* Specialties hub hero (preview at /specialties-2/): a wall of every specialty we bill.
   Three columns of photo cards drift slowly in opposite directions, so the breadth of the list is the point,
   not any one rulebook (that lives on each specialty page). Hover or focus pauses the wall; each card opens
   its page. Reduced motion / Pause animations shows a still wall. Loops pause off screen via Shell's [data-off]. */
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { CountUp } from './ui';
import { GROUPS, SPECIALTIES, type SpecialtyLite } from '../data/specialties';
import { specialtyPhoto } from '../data/sp-photos';
import { useMotionOff } from '../motionPref';

const PER_COL = 7;
/** soft edges on all four sides so the wall melts into the hero */
const FADE = 'linear-gradient(180deg, transparent 0%, #000 16%, #000 84%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)';

/** Round-robin across groups so each column mixes primary care, surgery, labs, behavioral… */
function pickCards(): (SpecialtyLite & { photo: string })[] {
  const byGroup = GROUPS.map((g) => SPECIALTIES.filter((s) => s.group === g && s.page && specialtyPhoto(s.slug)));
  const out: (SpecialtyLite & { photo: string })[] = [];
  for (let r = 0; out.length < PER_COL * 3; r++) {
    let added = false;
    for (const list of byGroup) {
      const s = list[r];
      if (s && out.length < PER_COL * 3) { out.push({ ...s, photo: specialtyPhoto(s.slug)! }); added = true; }
    }
    if (!added) break;
  }
  return out;
}
const CARDS = pickCards();
const COLS = [0, 1, 2].map((c) => CARDS.filter((_, i) => i % 3 === c));

function Card({ s, copy }: { s: (typeof CARDS)[number]; copy: boolean }) {
  return (
    <Link to={`/specialties/${s.slug}`} tabIndex={copy ? -1 : undefined} aria-hidden={copy || undefined}
      className="spw__card [position:relative] [display:block] [aspect-ratio:4_/_5] [border-radius:2rem] [overflow:hidden] [isolation:isolate] [color:#fff] [box-shadow:0_1.6rem_4rem_-2rem_rgba(40,_20,_120,_0.45)] [&:focus-visible]:[outline:3px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px] [@media(max-width:_1099px)]:[border-radius:1.6rem]">
      <img src={s.photo} alt="" loading="lazy" decoding="async"
        className="[position:absolute] [inset:0] [z-index:-2] [width:100%] [height:100%] [object-fit:cover] [transition:scale_1s_cubic-bezier(.16,1,.3,1)] [.spw\_\_card:hover_&]:[scale:1.06]" />
      <span className="[position:absolute] [inset:0] [z-index:-1] [background:linear-gradient(180deg,_rgba(20,_11,_48,_0)_35%,_rgba(20,_11,_48,_0.82)_100%)]" aria-hidden />
      <span className="[position:absolute] [left:1.6rem] [right:1.6rem] [bottom:1.4rem] [display:flex] [flex-direction:column] [gap:0.4rem]">
        <small className="[font-family:var(--f-mono)] [font-size:max(1.05rem,10px)] [letter-spacing:0.06em] [text-transform:uppercase] [color:rgba(255,_255,_255,_0.78)] [white-space:nowrap] [overflow:hidden] [text-overflow:ellipsis]">{s.group}</small>
        <b className="[display:flex] [align-items:flex-end] [justify-content:space-between] [gap:0.8rem] [font-weight:500] [font-size:max(1.8rem,14px)] [line-height:1.2] [letter-spacing:-0.02rem]">
          {s.name}
          <ArrowUpRight aria-hidden className="[flex:0_0_auto] [width:1.8rem] [height:1.8rem] [opacity:0] [translate:-0.4rem_0.4rem] [transition:opacity_0.3s,_translate_0.4s_cubic-bezier(.16,1,.3,1)] [.spw\_\_card:hover_&]:[opacity:1] [.spw\_\_card:hover_&]:[translate:0_0]" />
        </b>
      </span>
    </Link>
  );
}

export function SpecialtyWall() {
  const off = useMotionOff();
  return (
    <div className="spw [position:relative] [height:min(76rem,_calc(100svh_-_12rem))] [min-height:60rem] [@media(max-width:_1099px)]:[height:52rem] [@media(max-width:_1099px)]:[min-height:0]">
      {/* the wall: tilted a touch so it reads as a field of practices, not a gallery grid */}
      <div style={{ WebkitMaskImage: FADE, maskImage: FADE, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }} className="spw__cols [position:absolute] [inset:-12%_-3%] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[inset:-14%_-4%] [gap:1.6rem] [rotate:-6deg] [&:hover_.spw\_\_track]:[animation-play-state:paused] [&:focus-within_.spw\_\_track]:[animation-play-state:paused] [@media(max-width:_1099px)]:[gap:1rem]">
        {COLS.map((col, c) => (
          <div key={c} className="spw__col [overflow:hidden] [min-width:0] [@media(max-width:_640px)]:[&:nth-child(3)]:[display:none]" style={{ marginTop: c === 1 ? '-14%' : 0 }}>
            <div className={`spw__track [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1099px)]:[gap:1rem] ${off ? '' : c === 1 ? '[animation:spw-down_64s_linear_infinite]' : '[animation:spw-up_56s_linear_infinite]'}`}
              style={c === 2 && !off ? { animationDuration: '72s' } : undefined}>
              {[false, true].map((copy) => col.map((s) => <Card key={`${s.slug}${copy ? '-b' : ''}`} s={s} copy={copy} />))}
            </div>
          </div>
        ))}
      </div>

      {/* the claim: how wide the list is */}
      <div className="spw__stat [position:absolute] [left:12%] [right:12%] [bottom:9%] [@media(max-width:_1099px)]:[left:4%] [@media(max-width:_1099px)]:[right:4%] [display:flex] [align-items:center] [justify-content:space-between] [gap:2.4rem] [padding:2.2rem_2.8rem] [border-radius:2.4rem] [background:linear-gradient(135deg,_rgba(255,_255,_255,_0.72),_rgba(255,_255,_255,_0.46))] [backdrop-filter:blur(22px)_saturate(1.5)] [-webkit-backdrop-filter:blur(22px)_saturate(1.5)] [border:1px_solid_rgba(255,_255,_255,_0.75)] [box-shadow:inset_0_1px_0_rgba(255,_255,_255,_0.9),_0_2.4rem_6rem_-2.4rem_rgba(60,_30,_170,_0.45)] [@media(max-width:_640px)]:[left:1.2rem] [@media(max-width:_640px)]:[right:1.2rem] [@media(max-width:_640px)]:[bottom:1.2rem] [@media(max-width:_640px)]:[padding:1.6rem_1.8rem] [@media(max-width:_640px)]:[gap:1.2rem]">
        <span className="[display:flex] [align-items:baseline] [gap:1.2rem]">
          <CountUp className="[font-weight:600] [font-size:5.6rem] [line-height:1] [letter-spacing:-0.14rem] [color:var(--purple)] [font-variant-numeric:tabular-nums] [@media(max-width:_640px)]:[font-size:4rem]" value={SPECIALTIES.length} duration={1.6} />
          <span className="[font-size:max(1.8rem,15px)] [line-height:1.3] [color:var(--ink-2)] [font-weight:500]">specialties,<br />one billing team</span>
        </span>
        <span className="[display:flex] [flex-direction:column] [align-items:flex-end] [gap:0.4rem] [text-align:right] [font-family:var(--f-mono)] [font-size:max(1.2rem,12px)] [letter-spacing:0.06em] [text-transform:uppercase] [color:#5b5f72] [@media(max-width:_640px)]:[display:none]">
          <span><b className="[color:var(--ink-2)] [font-weight:500]">{GROUPS.length}</b> groups</span>
          <span>US-based team</span>
        </span>
      </div>
    </div>
  );
}
