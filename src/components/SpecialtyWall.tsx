/* Specialties hub hero (preview at /specialties-2/): a wall of every specialty we bill.
   Three columns of photo cards drift slowly in opposite directions, so the breadth of the list is the point,
   not any one rulebook (that lives on each specialty page). Hover or focus pauses the wall; each card opens
   its page. Reduced motion / Pause animations shows a still wall. Loops pause off screen via Shell's [data-off]. */
import { ArrowUpRight } from 'lucide-react';
import { Link } from '../router';
import { GROUPS, SPECIALTIES, type SpecialtyLite } from '../data/specialties';
import { specialtyPhoto } from '../data/sp-photos';
import { useMotionOff } from '../motionPref';

const PER_COL = 7;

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
      <img src={s.photo} alt={`${s.name} practice`} loading="lazy" decoding="async"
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

/* Note: no transformed ancestor between this and the hero section, or the absolute wall sizes to that ancestor while it animates. */
export function SpecialtyWall() {
  const off = useMotionOff();
  return (
    <div className="spw [position:absolute] [top:0] [bottom:0] [right:0] [left:calc(52%_-_10rem)] [@media(max-width:_1099px)]:[overflow:hidden] [@media(max-width:_1099px)]:[position:relative] [@media(max-width:_1099px)]:[inset:auto] [@media(max-width:_1099px)]:[height:63rem]">
      {/* the wall: tilted a touch so it reads as a field of practices, not a gallery grid */}
      <div className="spw__cols [position:absolute] [inset:-14%_-6%_-14%_2%] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[inset:-14%_-4%] [gap:1.6rem] [rotate:-6deg] [&:hover_.spw\_\_track]:[animation-play-state:paused] [&:focus-within_.spw\_\_track]:[animation-play-state:paused] [@media(max-width:_1099px)]:[gap:1rem]">
        {COLS.map((col, c) => (
          <div key={c} className="spw__col [overflow:hidden] [min-width:0] [@media(max-width:_640px)]:[&:nth-child(3)]:[display:none]" style={{ marginTop: c === 1 ? '-14%' : 0 }}>
            <div className={`spw__track [display:flex] [flex-direction:column] [gap:1.6rem] [@media(max-width:_1099px)]:[gap:1rem] ${off ? '' : c === 1 ? '[animation:spw-down_64s_linear_infinite]' : '[animation:spw-up_56s_linear_infinite]'}`}
              style={c === 2 && !off ? { animationDuration: '72s' } : undefined}>
              {[false, true].map((copy) => col.map((s) => <Card key={`${s.slug}${copy ? '-b' : ''}`} s={s} copy={copy} />))}
            </div>
          </div>
        ))}
      </div>
      {/* linear fades top and bottom (no blur) so the columns melt into the page */}
      <span className="spw__fade [position:absolute] [inset:0_0_auto_0] [height:22%] [pointer-events:none] [background:linear-gradient(180deg,_#fff_0%,_rgba(255,_255,_255,_0.85)_30%,_rgba(255,_255,_255,_0)_100%)]" aria-hidden />
      <span className="spw__fade [position:absolute] [inset:auto_0_0_0] [height:28%] [pointer-events:none] [background:linear-gradient(0deg,_#fff_0%,_rgba(255,_255,_255,_0.85)_30%,_rgba(255,_255,_255,_0)_100%)]" aria-hidden />

    </div>
  );
}
