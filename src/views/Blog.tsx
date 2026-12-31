'use client';
import { TopicCover } from '../components/TopicCover';
import { Fragment, useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { subscribe } from '../data/lead';
import person1 from '../assets/person-1.webp';
import person2 from '../assets/person-2.webp';
import person3 from '../assets/person-3.webp';
import person4 from '../assets/person-4.webp';
import person5 from '../assets/person-5.webp';
import { motion, AnimatePresence, LayoutGroup, useScroll, useSpring } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, Clock, BookOpen, Lightbulb, TriangleAlert } from 'lucide-react';
import { Button, Eyebrow, Logo, Req, Reveal, SplitWords } from '../components/ui';
import { CTA } from '../sections/Closing';
import { Link, go, u } from '../router';
import { ARTICLES, TOPICS, getArticle, isLive, type Article, type Block } from '../data/insights';
import { ease, vp } from '../motion';
// Perf: pre-blurred copy of fluted-purple.jpg replaces a live backdrop-filter blur on these panels
import fluted from '../assets/fluted-frost.jpg';
import { SceneCover } from '../components/BlogCover';
import { finalDesc, finalTitle } from '../data/seo-final';
import { AUTHORS, authorOf, getAuthor, type Author } from '../data/blog-posts';
import { BlockPart, SideCta, ShareBar, AuthorCard, AuthorAvatar, Newsletter, personFor, sidePersonFor, rt, plainText } from '../components/BlogParts';
import { setJsonLd } from '../data/seo';
import { Search, X, ChevronDown } from 'lucide-react';

const setMeta = (title: string, desc: string) => {
  document.title = finalTitle(`${title} · AffinityCore Billers`);
  let m = document.querySelector('meta[name="description"]');
  if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
  m.setAttribute('content', finalDesc(desc));
};
const live = isLive;

/* ---- Cover style: "headline" (text on image, best for Google Images / social), "split" (title + illustration) or "scene" (illustration). ---- */
type CoverStyle = 'headline' | 'people' | 'split' | 'scene';

/** Headline cover: the article's hook written on a branded image. Built to be the featured / OG image too. */
/* Cutout people for the headline covers (Envato Elements, licensed to "Affinity Core Website"). */
const PEOPLE = [person1, person2, person3, person4, person5];
function HeadlineCover({ a, big, person }: { a: Article; big?: boolean; person?: boolean }) {
  const [lead, accent] = a.hook ?? [a.title, ''];
  const who = PEOPLE[Math.max(0, ARTICLES.findIndex((x) => x.slug === a.slug)) % PEOPLE.length];
  return (
    <div className={String.raw`bh-cover [position:absolute] [inset:0] [display:flex] [flex-direction:column] [justify-content:center] [padding:2.4rem_2.8rem] [overflow:hidden] [isolation:isolate] [color:#fff] [background:radial-gradient(120%_120%_at_100%_0%,_#8a6bff_0%,_#6a41f9_38%,_#3b1cc4_75%,_#22106e_100%)] [@media(max-width:_640px)]:[padding:2rem_2.2rem] [container-type:size] ${big ? String.raw`bh-cover--big [padding:3.2rem]!` : ''} ${person ? 'bh-cover--person' : ''}`}>
      <span className="bh-cover__flute [position:absolute] [z-index:-1] [top:0] [bottom:0] [right:0] [width:46%] [background:repeating-linear-gradient(90deg,_rgba(255,_255,_255,_0.16)_0_0.7rem,_rgba(255,_255,_255,_0.02)_0.7rem_1.8rem)] [-webkit-mask-image:linear-gradient(90deg,_transparent,_#000_45%)] [mask-image:linear-gradient(90deg,_transparent,_#000_45%)] [.bc--headline:hover_&]:[transform:translateX(-1rem)] [.bc--headline:hover_&]:[transition:transform_1.2s_cubic-bezier(.16,1,.3,1)]" aria-hidden />
      <span className="bh-cover__glow [position:absolute] [z-index:-1] [width:70%] [aspect-ratio:1] [right:-18%] [top:-40%] [border-radius:50%] [background:radial-gradient(circle,_rgba(1,_231,_231,_0.35),_transparent_62%)] [filter:blur(1rem)] [.bh-cover--person_&]:[right:-8%] [.bh-cover--person_&]:[top:auto] [.bh-cover--person_&]:[bottom:-30%] [.bh-cover--person_&]:[width:60%] [.bh-cover--person_&]:[background:radial-gradient(circle,_rgba(185,_168,_255,_0.55),_transparent_62%)]" aria-hidden />
      {person && <img className="bh-cover__person [position:absolute] [z-index:0] [right:-1%] [bottom:0] [height:90%] [width:auto] [max-width:48%] [object-fit:contain] [object-position:right_bottom] [filter:saturate(0.92)_contrast(1.03)_drop-shadow(0_1.6rem_3rem_rgba(20,_8,_90,_0.45))] [transition:transform_0.9s_cubic-bezier(.16,1,.3,1)] [pointer-events:none] [.bh-cover--person.bh-cover--big_&]:[height:94%] [.bc--headline:hover_&]:[transform:translateY(-0.6rem)_scale(1.02)]" src={who} alt="" loading="lazy" decoding="async" />}
      <span className="bh-cover__topic [position:absolute] [left:2.8rem] [top:2.2rem] [padding:0.5rem_1.1rem] [border-radius:2rem] [background:rgba(255,_255,_255,_0.16)] [border:1px_solid_rgba(255,_255,_255,_0.28)] [font-family:var(--f-mono)] [font-size:max(1.15rem,11.5px)] [letter-spacing:0.06em] [text-transform:uppercase] [.bh-cover--big_&]:[font-size:max(1.3rem,13px)] [@media(max-width:_640px)]:[left:2.2rem] [@media(max-width:_640px)]:[top:1.8rem] [z-index:1] [.bh-cover--big_&]:[left:3.2rem] [.bh-cover--big_&]:[top:3.2rem]">{a.topic}</span>
      <p className="bh-cover__hook [max-width:86%] [margin-top:1.6rem] [font-weight:600] [font-size:3.4rem] [line-height:1.08] [letter-spacing:-0.1rem] [text-wrap:balance] [&_em]:[font-style:normal] [&_em]:[background:linear-gradient(90deg,_#7ff6f6,_#b9a8ff_55%,_#f0a8ff)] [&_em]:[-webkit-background-clip:text] [&_em]:[background-clip:text]! [&_em]:[color:transparent] [.bh-cover--big_&]:[max-width:90%] [@media(max-width:_640px)]:[font-size:2.8rem] [z-index:1] [position:relative] [.bh-cover--person_&]:[max-width:58%] [.bh-cover--person.bh-cover--big_&]:[max-width:56%] [@media(max-width:_640px)]:[.bh-cover--person_&]:[max-width:60%] [@media(max-width:_640px)]:[.bh-cover--person_&]:[font-size:2.4rem] [.bh-cover--big_&]:[font-size:clamp(2.6rem,_8.4cqi,_6rem)] [.bh-cover--big_&]:[letter-spacing:-0.04em]">{lead}{accent && <> <em>{accent}</em></>}</p>
      <span className="bh-cover__foot [position:absolute] [left:2.8rem] [right:2.8rem] [bottom:2rem] [display:flex] [justify-content:space-between] [align-items:center] [font-family:var(--f-mono)] [font-size:max(1.15rem,11.5px)] [color:rgba(255,_255,_255,_0.75)] [.bh-cover--big_&]:[right:4.8rem] [.bh-cover--big_&]:[font-size:max(1.3rem,13px)] [@media(max-width:_640px)]:[left:2.2rem] [@media(max-width:_640px)]:[right:2.2rem] [@media(max-width:_640px)]:[bottom:1.6rem] [z-index:1] [.bh-cover--person_&]:[right:auto] [.bh-cover--person_&]:[gap:1.6rem] [.bh-cover--person_&>span:last-child]:[padding:0.3rem_0.9rem] [.bh-cover--person_&>span:last-child]:[border-radius:2rem] [.bh-cover--person_&>span:last-child]:[background:rgba(28,_10,_92,_0.55)] [.bh-cover--big_&]:[left:3.2rem] [.bh-cover--big_&]:[bottom:3.2rem] [.bh-cover--person_&>span:last-child]:[-webkit-backdrop-filter:blur(0.6rem)] [.bh-cover--person_&>span:last-child]:[backdrop-filter:blur(0.6rem)]"><Logo light className="bh-cover__logo [width:11rem]! [.bh-cover--big_&]:[width:15rem]!" /><span>{a.read}</span></span>
    </div>
  );
}

/** Title + illustration: the hook on the left, the article's scene on the right, on the light brand background. */
const ART_W = 33, ART_H = 26; // scene's natural box, rem
function ArtFit({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.5);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const fit = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
      const { width, height } = el.getBoundingClientRect();
      setK(Math.min(1, width / (ART_W * rem), height / (ART_H * rem)));
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="bsp__art [position:relative] [width:100%] [height:100%] [min-height:0]">
      <div className="bsp__art-in [position:absolute] [left:50%] [top:50%] [width:38rem] [height:30rem] [&_.scene]:[padding:2rem]!" style={{ transform: `translate(-50%, -50%) scale(${k})` }}>{children}</div>
    </div>
  );
}
/** Split cover: a fixed brand background (/blog/cover-bg.webp), the editable topic chip, hook and logo on the left
 *  (CMS fields), and the article's uploaded widget image on the right, contained in its column. Without a widget
 *  the animated scene is the fallback. */
export function SplitCover({ a, big, hero, widget }: { a: Article; big?: boolean; hero?: boolean; widget?: string }) {
  const [lead, accent] = a.hook ?? [a.title, ''];
  return (
    <div className={String.raw`bsp [position:absolute] [inset:0] [display:grid] [grid-template-columns:minmax(0,_1.05fr)_minmax(0,_1fr)] [gap:0.8rem] [padding:2.4rem_1.6rem_2.2rem_2.8rem] [container-type:size] [@media(max-width:_640px)]:[padding:2rem_1.2rem_1.8rem_2.2rem] ${big ? String.raw`bsp--big [padding:4rem_3.2rem_3.6rem_4.4rem]!` : ''} ${hero ? 'bsp--hero [@media(min-width:1100px)]:[padding:5.6rem_5.6rem_4.8rem_6.4rem]!' : ''}`}>
      <img className="bsp__bg [position:absolute] [inset:0] [z-index:0] [width:100%] [height:100%] [object-fit:cover] [object-position:right_top]" src={u('/blog/cover-bg.webp')} alt="" loading="lazy" decoding="async" />
      <div className="bsp__text [position:relative] [z-index:1] [display:flex] [flex-direction:column] [justify-content:space-between] [min-width:0]">
        <span className="bsp__topic [align-self:flex-start] [padding:0.5rem_1.1rem] [border-radius:2rem] [background:#fff] [border:1px_solid_#e6defc] [font-family:var(--f-mono)] [font-size:max(1.15rem,11.5px)] [letter-spacing:0.06em] [text-transform:uppercase] [color:var(--purple)] [.bsp--big_&]:[font-size:max(1.3rem,13px)]">{a.topic}</span>
        <p className="bsp__hook [font-weight:600] [font-size:clamp(1.9rem,_6.6cqi,_3.4rem)] [line-height:1.08] [letter-spacing:-0.04em] [color:var(--ink-2)] [text-wrap:balance] [&_em]:[font-style:normal] [&_em]:[background:linear-gradient(90deg,_#6a41f9,_#9b5cff_60%,_#c54bff)] [&_em]:[-webkit-background-clip:text] [&_em]:[background-clip:text]! [&_em]:[color:transparent] [.bsp--big_&]:[font-size:clamp(2.6rem,_5.6cqi,_6rem)] [@media(min-width:1100px)]:[.bsp--hero_&]:[font-size:clamp(4.8rem,_7.4cqi,_10.4rem)]">{lead}{accent && <> <em>{accent}</em></>}</p>
        <span className="bsp__foot [display:flex] [align-items:center] [gap:1.2rem] [font-family:var(--f-mono)] [font-size:max(1.15rem,11.5px)] [color:#646776] [.bsp--big_&]:[font-size:max(1.3rem,13px)]"><Logo className="bsp__logo [width:9.6rem]! [.bsp--big_&]:[width:13rem]!" /></span>
      </div>
      {widget
        ? <span className="bsp__widget [position:relative] [z-index:1] [min-width:0] [min-height:0] [display:grid] [place-items:center]"><img src={widget} alt="" loading="lazy" decoding="async" className="[width:100%] [height:100%] [max-width:34rem] [object-fit:contain] [.bsp--big_&]:[max-width:52rem] [.bsp--big_&]:[max-height:42rem] [@media(min-width:1100px)]:[.bsp--hero_&]:[max-width:82rem] [@media(min-width:1100px)]:[.bsp--hero_&]:[max-height:62rem] [transition:translate_0.6s_cubic-bezier(.16,1,.3,1)] [.bc:hover_&]:[translate:0_-0.6rem]" /></span>
        : <ArtFit>{a.cover && <SceneCover c={a.cover} />}</ArtFit>}
    </div>
  );
}

/** Scene cover: a small, recognizable moment from the practice's day (see components/BlogCover). */
function Cover({ a, big }: { a: Article; big?: boolean }) {
  return (
    <motion.div className={String.raw`bc [position:relative] [isolation:isolate] [overflow:hidden] [aspect-ratio:16_/_9] [border-radius:2.4rem_2.4rem_0_0] [display:flex] [padding:2.4rem] [background:radial-gradient(120%_90%_at_85%_10%,_#ede6ff_0%,_#f6f3ff_45%,_#fbfaff_100%)] [justify-content:center] [align-items:center] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[inset:0] [&::before]:[z-index:-1] [&::before]:[background-image:radial-gradient(rgba(106,_65,_249,_0.12)_1px,_transparent_1.2px)]! [&::before]:[background-size:1.8rem_1.8rem]! [&::before]:[-webkit-mask-image:linear-gradient(180deg,_#000,_transparent_85%)] [&::before]:[mask-image:linear-gradient(180deg,_#000,_transparent_85%)] [&.bc--big.pa-art]:[flex-direction:column] [&.bc--big.pa-art]:[justify-content:center] [&.bc--big.pa-art]:[gap:1.8rem] [&.bc--big.pa-art]:[cursor:default] [&.bc--big.pa-art]:[min-height:56rem] [&.bc--big.pa-art]:[padding:8.4rem_2rem_6.4rem]! [@media(min-width:1024px)]:[&.bc--big.pa-art]:[min-height:60rem] [@media(min-width:1024px)]:[&.bc--big.pa-art]:[padding:9rem_3.2rem_6.8rem]! [&.bc--big.ba]:[position:relative] [&.bc--big.ba]:[overflow:hidden] [&.bc--big.ba]:[min-height:56rem] [&.bc--big.ba]:[background:var(--soft-grain),_var(--soft-bg)]! [&.bc--big.ba]:[cursor:pointer] [&.bc--big.ba]:[isolation:isolate] [@media(max-width:_1099px)]:[&.bc--big.ba]:[min-height:48rem] [@media(max-width:_640px)]:[&.bc--big.ba]:[min-height:40rem] ${big ? String.raw`bc--big [aspect-ratio:auto]! [height:100%] [min-height:34rem] [border-radius:3.2rem_0_0_3.2rem]! [padding:4rem]! [@media(max-width:_1099px)]:[min-height:22rem] [@media(max-width:_1099px)]:[border-radius:3.2rem_3.2rem_0_0]!` : ''} bc--split [padding:0]!`} initial="rest" animate="rest" whileHover="hover">
      {/* Background image (brand background + widget) with the editable topic, hook and logo on top; the animated scene is the fallback */}
      <TopicCover a={a} />
    </motion.div>
  );
}

export function Card({ a, k, still, dek = true }: { a: Article; k: number; still?: boolean; dek?: boolean }) {
  const on = live(a);
  const enter = still ? {} : { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: vp, transition: { duration: 0.8, ease: ease.out, delay: (k % 3) * 0.08 } };
  return (
    <motion.article className={String.raw`bk [position:relative] [display:flex] [flex-direction:column] [border-radius:2.4rem] [border:1px_solid_#ece8fa] [background:#fff] [overflow:hidden] [cursor:pointer] [transition:transform_0.5s_cubic-bezier(.16,1,.3,1),_box-shadow_0.5s] [&:not(.is-soon):hover]:[transform:translateY(-0.6rem)] [&:not(.is-soon):hover]:[box-shadow:0_2.4rem_6rem_rgba(106,_65,_249,_0.12)] [&.is-soon]:[cursor:default] ${on ? '' : 'is-soon'}`} onClick={() => on && go(`/blog/${a.slug}`)} {...enter}>
      <Cover a={a} />
      <div className="bk__body [@media(max-width:_1099px)]:[font-size:var(--blog-type-body)]! [@media(max-width:_1099px)]:[line-height:1.6] [display:flex] [flex-direction:column] [gap:1.2rem] [padding:2.8rem] [flex:1] [&_h3]:[font-weight:500] [&_h3]:[font-size:var(--blog-type-heading)] [&_h3]:[line-height:1.2] [&_h3]:[letter-spacing:-0.04rem] [&_h3]:[color:var(--ink-2)] [&_p]:[font-size:var(--blog-type-body)] [&_p]:[line-height:1.55] [&_p]:[color:#5b5f72]">
        <small className="bk__meta [font-family:var(--f-mono)] [font-size:var(--blog-type-small)] [text-transform:uppercase] [letter-spacing:0.06em] [color:#636673]">{a.topic} · {a.read}</small>
        <h3>{on ? <Link to={`/blog/${a.slug}/`} onClick={(e) => e.stopPropagation()} className="bk__link [color:inherit] [text-decoration:none] [&:focus-visible]:[outline:none] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&::after]:[border-radius:2.4rem] [&:focus-visible::after]:[box-shadow:0_0_0_3px_var(--purple)]">{a.title}</Link> : a.title}</h3>
        {dek && <p>{a.dek}</p>}
        <span className="bk__by [display:flex] [align-items:center] [gap:1rem] [margin-top:0.4rem] [font-size:var(--blog-type-small)] [color:#6b6f7c]"><AuthorAvatar au={authorOf(a)} size={2.8} />{authorOf(a).name.split(',')[0]}{on && <> · {a.date}</>}</span>
        {on && <span className="cs__more [margin-top:auto] [padding-top:0.4rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:var(--blog-type-body)] [color:var(--purple)] [&_svg]:[transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [.cs\_\_card:hover_&_svg]:[transform:translateX(0.5rem)]">Read article <ArrowRight size={18} /></span>}
      </div>
    </motion.article>
  );
}

/* ---- Pagination: 18 articles per page, numbered pages with previous / next ---- */
const PER_PAGE = 18;
function Pager({ page, pages, total, onPage }: { page: number; pages: number; total: number; onPage: (n: number) => void }) {
  if (!total) return null;
  const from = (page - 1) * PER_PAGE + 1, to = Math.min(page * PER_PAGE, total);
  const btn = String.raw`pg-btn [display:inline-grid] [place-items:center] [min-width:4.8rem] [height:4.8rem] [padding-inline:1.4rem] [border-radius:6rem] [border:1px_solid_#e3def5] [background:#fff] [color:var(--ink-2)] [font-size:var(--blog-type-body)] [font-weight:500] [cursor:pointer] [transition:background_0.3s,_border-color_0.3s,_color_0.3s] [&:hover:not(:disabled)]:[border-color:var(--purple)] [&:hover:not(:disabled)]:[color:var(--purple)] [&:disabled]:[opacity:0.4] [&:disabled]:[cursor:default] [&[aria-current=page]]:[background:var(--grad)] [&[aria-current=page]]:[border-color:transparent] [&[aria-current=page]]:[color:#fff] [@media(max-width:_640px)]:[min-width:44px] [@media(max-width:_640px)]:[height:44px]`;
  return (
    <nav className="bl__pager [display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:2rem] [margin-top:4.8rem] [padding-top:3.2rem] [border-top:1px_solid_#ece8fa] [@media(max-width:_640px)]:[justify-content:center]" aria-label="Blog pages">
      <p className="[font-size:var(--blog-type-body)] [color:#5b5f72]" aria-live="polite">Showing {from}–{to} of {total} articles</p>
      {pages > 1 && (
        <div className="[display:flex] [align-items:center] [gap:0.8rem]">
          <button type="button" className={btn} onClick={() => onPage(page - 1)} disabled={page === 1} aria-label="Previous page"><ChevronLeft size={18} aria-hidden /></button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button key={n} type="button" className={btn} onClick={() => onPage(n)} aria-current={n === page ? 'page' : undefined} aria-label={`Page ${n}`}>{n}</button>
          ))}
          <button type="button" className={btn} onClick={() => onPage(page + 1)} disabled={page === pages} aria-label="Next page"><ChevronRight size={18} aria-hidden /></button>
        </div>
      )}
    </nav>
  );
}


/** One-line topic chips that scroll sideways: wheel and trackpad scroll it, arrows appear at whichever end has more, and the
 *  edges fade only where chips are cut off. */
function ChipScroller({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [end, setEnd] = useState({ l: false, r: false });
  useEffect(() => {
    const el = box.current?.firstElementChild as HTMLElement | null; if (!el) return;
    const upd = () => setEnd({ l: el.scrollLeft > 4, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
    const wheel = (e: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const max = el.scrollWidth - el.clientWidth;
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max)) return; // let the page scroll at the ends
      e.preventDefault(); el.scrollLeft += e.deltaY;
    };
    upd(); el.addEventListener('scroll', upd, { passive: true }); el.addEventListener('wheel', wheel, { passive: false });
    const ro = new ResizeObserver(upd); ro.observe(el);
    return () => { el.removeEventListener('scroll', upd); el.removeEventListener('wheel', wheel); ro.disconnect(); };
  }, []);
  const nudge = (d: number) => { const el = box.current?.firstElementChild as HTMLElement | null; el?.scrollBy({ left: d * el.clientWidth * 0.7, behavior: 'smooth' }); };
  const mask = `linear-gradient(90deg, ${end.l ? 'transparent, #000 6rem' : '#000, #000'}, ${end.r ? '#000 calc(100% - 6rem), transparent' : '#000'})`;
  const arrow = 'bl__arrow [position:absolute] [top:50%] [translate:0_-50%] [z-index:2] [display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:50%] [background:#fff] [border:1px_solid_#e3def5] [color:var(--purple)] [box-shadow:0_0.6rem_1.6rem_rgba(106,_65,_249,_0.14)] [cursor:pointer] [transition:border-color_0.3s] [&:hover]:[border-color:var(--purple)] [@media(max-width:_640px)]:[display:none]';
  return (
    <div className="bl__scroll [position:relative] [min-width:0]">
      <div ref={box} style={{ WebkitMaskImage: mask, maskImage: mask }}>{children}</div>
      {end.l && <button type="button" className={`${arrow} [left:-0.8rem]`} onClick={() => nudge(-1)} aria-label="Scroll topics left"><ChevronLeft size={18} aria-hidden /></button>}
      {end.r && <button type="button" className={`${arrow} [right:-0.8rem]`} onClick={() => nudge(1)} aria-label="Scroll topics right"><ChevronRight size={18} aria-hidden /></button>}
    </div>
  );
}

export function BlogHub() {
  const [t, setT] = useState<string>('All');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const gridTop = useRef<HTMLDivElement>(null);
  const feat = ARTICLES[0];
  const needle = q.trim().toLowerCase();
  const rest = ARTICLES.slice(1).filter((a) => (t === 'All' || a.topic === t)
    && (!needle || `${a.title} ${a.dek} ${a.topic}`.toLowerCase().includes(needle)));
  const pages = Math.max(1, Math.ceil(rest.length / PER_PAGE));
  const cur = Math.min(page, pages);
  const shown = rest.slice((cur - 1) * PER_PAGE, cur * PER_PAGE);
  // ?page=2 in the address, so a page can be shared or bookmarked
  useEffect(() => { const n = Number(new URLSearchParams(window.location.search).get('page')); if (n > 1) setPage(n); }, []);
  const goPage = (n: number) => {
    setPage(n);
    const url = new URL(window.location.href); if (n > 1) url.searchParams.set('page', String(n)); else url.searchParams.delete('page');
    window.history.replaceState(null, '', url);
    gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  useEffect(() => setMeta('Medical Billing Blog', 'Plain-English guides on prior auth, coding, denials, credentialing and A/R for medical practices.'), []);
  return (
    <main className="blog-type page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <section className="bh container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [display:grid] [grid-template-columns:minmax(0,_0.9fr)_minmax(0,_1.1fr)] [gap:6rem] [align-items:center] [padding-top:14rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[padding-top:12rem] [@media(max-width:_1099px)]:[gap:4rem]">
        <div className="bh__copy [display:flex] [flex-direction:column] [gap:2.8rem]">
          <motion.p className="eyebrow [font-family:var(--f-mono)] [font-size:var(--blog-type-body)] [line-height:1.4] [text-transform:uppercase] [color:var(--ink)] [letter-spacing:0.02em] [.hero\_\_copy_&]:[margin-bottom:1.2rem] [.stmac\_\_intro_&]:[grid-column:1_/_-1]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: ease.out, delay: 0.2 }}>/ Blog</motion.p>
          <SplitWords as="h1" className="page-title [font-weight:500] [font-size:var(--blog-type-display)] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]" animateNow delay={0.3} stagger={0.05} lines={['Billing, explained', 'in plain English.']} bold={['English.']} />
          <motion.p className="page-sub [font-size:var(--blog-type-body)] [line-height:1.6] [color:#4a4f63] [max-width:56rem] [.ab-hero\_\_copy_&]:[max-width:64rem]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.75 }}>
            Rule changes, coding traps and denial fixes, written by the people who work them every day. Short, sourced, and useful at the front desk.
          </motion.p>
        </div>
        <motion.article className="[position:relative] bf [display:grid] [grid-template-columns:minmax(0,_1.55fr)_minmax(0,_1fr)] [align-items:center] [border-radius:3.2rem] [border:1px_solid_#ece8fa] [background:#fff] [overflow:hidden] [cursor:pointer] [box-shadow:0_3rem_8rem_-2rem_rgba(57,_28,_160,_0.16)] [transition:transform_0.6s_cubic-bezier(.16,1,.3,1)] [&:hover]:[transform:translateY(-0.6rem)] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)]" onClick={() => go(`/blog/${feat.slug}`)} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: ease.out, delay: 0.4 }}>
          {(
            <div className="bf__img [position:relative] [overflow:hidden] [background:#f8f6ff] [align-self:stretch] [&::before]:[content:''] [&::before]:[display:block] [&::before]:[padding-top:56.25%]">
              {/* Background image + the editable topic, hook and logo on top (taller feature background on desktop) */}
              <TopicCover a={feat} />
            </div>
          )}
          <div className="bf__body [@media(max-width:_1099px)]:[font-size:var(--blog-type-body)]! [@media(max-width:_1099px)]:[line-height:1.6] [display:flex] [flex-direction:column] [gap:1rem] [padding:2.4rem_2.8rem] [&_h2]:[font-weight:500] [&_h2]:[font-size:var(--blog-type-heading)] [&_h2]:[display:-webkit-box] [&_h2]:[-webkit-box-orient:vertical] [&_h2]:[-webkit-line-clamp:3] [&_h2]:[overflow:hidden] [&_p]:[display:-webkit-box] [&_p]:[-webkit-box-orient:vertical] [&_p]:[-webkit-line-clamp:3] [&_p]:[overflow:hidden] [@media(max-width:_1599px)]:[&_p]:[-webkit-line-clamp:2] [@media(max-width:_1599px)]:[&_h2]:[font-size:var(--blog-type-heading)] [@media(max-width:_1099px)]:[&_p]:[-webkit-line-clamp:unset] [&_h2]:[line-height:1.15] [&_h2]:[letter-spacing:-0.06rem] [&_h2]:[color:var(--ink-2)] [&_p]:[font-size:var(--blog-type-body)] [&_p]:[line-height:1.55] [&_p]:[color:#5b5f72] [@media(max-width:_1099px)]:[padding:2.8rem] [@media(max-width:_1099px)]:[&_h2]:[font-size:var(--blog-type-heading)]">
            <small className="bk__meta [font-family:var(--f-mono)] [font-size:var(--blog-type-small)] [text-transform:uppercase] [letter-spacing:0.06em] [color:#636673]"><span className="bf__new [display:inline-block] [margin-right:0.6rem] [padding:0.3rem_0.8rem] [border-radius:2rem] [color:#fff] [background:var(--grad)] [border-color:transparent]">Latest</span> {feat.topic} · {feat.date} · {feat.read}</small>
            <h2><Link to={`/blog/${feat.slug}/`} onClick={(e) => e.stopPropagation()} className="bk__link [color:inherit] [text-decoration:none] [&:focus-visible]:[outline:none] [&::after]:[content:''] [&::after]:[position:absolute] [&::after]:[inset:0] [&:focus-visible::after]:[box-shadow:0_0_0_3px_var(--purple)]">{feat.title}</Link></h2>
            <p>{feat.dek}</p>
            <span className="cs__more [margin-top:auto] [padding-top:1.2rem] [display:inline-flex] [align-items:center] [gap:0.6rem] [font-weight:500] [font-size:var(--blog-type-body)] [color:var(--purple)] [&_svg]:[transition:transform_0.4s_cubic-bezier(.16,1,.3,1)] [.cs\_\_card:hover_&_svg]:[transform:translateX(0.5rem)]">Read article <ArrowRight size={18} /></span>
          </div>
        </motion.article>
      </section>

      <section ref={gridTop} className="bl container [scroll-margin-top:12rem] [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:12rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
        <div className="bl__head [display:flex] [flex-direction:column] [gap:2.4rem]">
          <div className="[display:flex] [flex-wrap:wrap] [align-items:flex-end] [justify-content:space-between] [gap:2.4rem]">
            <div className="[display:flex] [flex-direction:column] [gap:1.2rem]">
              <Eyebrow>/ All articles</Eyebrow>
              <h2 className="h-56 [font-weight:500] [font-size:var(--blog-type-display)] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]">Find what you need.</h2>
            </div>
            <label className="bl__search [position:relative] [display:flex] [align-items:center] [flex:0_1_38rem] [min-width:28rem] [@media(max-width:_767px)]:[flex:1_1_100%] [@media(max-width:_767px)]:[min-width:0]">
              <span className="[position:absolute] [width:1px] [height:1px] [overflow:hidden] [clip:rect(0_0_0_0)]">Search articles</span>
              <Search size={18} className="[position:absolute] [left:2rem] [color:#8a8d9c] [pointer-events:none]" aria-hidden />
              <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search articles" className="[width:100%] [padding:1.5rem_4.8rem_1.5rem_5rem] [border-radius:999px] [border:1px_solid_#e3def5] [background:#fff] [font:inherit] [font-size:var(--blog-type-body)] [color:var(--ink-2)] [outline:0] [&:focus]:[border-color:var(--purple)] [&:focus]:[box-shadow:0_0_0_0.4rem_rgba(106,_65,_249,_0.15)] [&::-webkit-search-cancel-button]:[display:none]" />
              {q && <button type="button" onClick={() => setQ('')} aria-label="Clear search" className="[position:absolute] [right:1.4rem] [display:grid] [place-items:center] [width:2.8rem] [height:2.8rem] [border-radius:50%] [border:0] [background:#f1edff] [color:var(--purple)] [cursor:pointer]"><X size={14} /></button>}
            </label>
          </div>
          <div className="bl__bar [min-width:0]">
          <LayoutGroup>
            <ChipScroller>
            <div className="need__chips bl__chips [display:flex] [flex-wrap:nowrap] [gap:1.2rem] [overflow-x:auto] [overscroll-behavior-x:contain] [scroll-snap-type:x_proximity] [padding:0.4rem] [margin:-0.4rem] [scrollbar-width:none] [&::-webkit-scrollbar]:[display:none] [&>button]:[flex:none] [&>button]:[scroll-snap-align:start]" role="tablist" aria-label="Topics">
              {TOPICS.map((x) => (
                <button key={x} role="tab" aria-selected={t === x} onClickCapture={() => goPage(1)} className={String.raw`need__chip [position:relative] [padding:1.4rem_2.4rem] [border-radius:6rem] [border:1px_solid_#e3def5] [font-size:var(--blog-type-body)] [color:var(--ink-2)] [isolation:isolate] [transition:color_0.35s_0.08s,_border-color_0.35s] [&>span:not(.need\_\_pill)]:[position:relative] [&>span:not(.need\_\_pill)]:[z-index:1] [&.is-on]:[color:#fff] [&.is-on]:[border-color:var(--purple)] [&:focus-visible]:[outline:2px_solid_var(--purple)] [&:focus-visible]:[outline-offset:3px]! [@media(max-width:_1099px)]:[.xi\_\_chips_&]:[flex:0_0_auto] [@media(max-width:_1099px)]:[.xi\_\_chips_&]:[white-space:nowrap] [@media(max-width:_1099px)]:[.xi\_\_chips_&]:[font-size:var(--blog-type-body)] [@media(max-width:_1099px)]:[.xi\_\_chips_&]:[padding:1.2rem_2rem] ${t === x ? String.raw`is-on [.assess\_\_steps_span&]:[color:var(--navy)] [.assess\_\_steps_span&_b]:[background:var(--purple)] [.assess\_\_steps_span&_b]:[border-color:var(--purple)] [.assess\_\_steps_span&_b]:[color:#fff] [.assess\_\_steps_i&::after]:[transform:scaleX(1)] [.cx-read\_\_n_i&]:[width:2.4rem] [.cx-read\_\_n_i&]:[background:var(--purple)] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[background:#fff] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[color:var(--purple)] [@media(max-width:_1099px)]:[.hw2\_\_tabs_button&]:[box-shadow:0_0.4rem_1.2rem_rgba(106,_65,_249,_0.14)] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[background:#fff] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[color:var(--purple)] [@media(max-width:_1099px)]:[.jyt\_\_tabs_button&]:[box-shadow:0_0.4rem_1.2rem_rgba(106,_65,_249,_0.14)] [.sg\_\_toc_button&]:[color:var(--purple)] [.sg\_\_toc_button&]:[border-left-color:var(--purple)] [.pg\_\_toc_button&]:[color:#fff] [.pg\_\_toc_button&_small]:[color:rgba(255,_255,_255,_0.7)] [.pg\_\_dots_i&]:[width:2.4rem] [.pg\_\_dots_i&]:[background:var(--purple)] [.stfd\_\_tabs_button&]:[color:#fff] [.se\_\_dots_i&]:[width:6.4rem] [.sw-anes\_\_bar_i&]:[background:var(--grad)] [.sw-body_circle&]:[fill:var(--purple)] [.sw-vial\_\_body_i&]:[background:var(--grad)] [.sw-vial\_\_body_i&_small]:[color:#fff] [.sw-wound\_\_grid_i&]:[background:#c9b8ff] [.sw-wound\_\_grid_i&]:[border-color:transparent] [.sw-cal_i&]:[background:var(--purple)] [.sw-cal_i&]:[color:#fff] [.sw-wells_i&]:[background:#e2d9ff] [.sw-wells_i&]:[border-color:#c9b8ff] [.sw-shot_i&]:[background:var(--purple)] [.sw-shot_i&]:[border-color:var(--purple)] [.lf\_\_seg_button&]:[color:#fff] [.tc\_\_why_li&]:[opacity:1] [.sl\_\_tabs_button&]:[color:#fff] [.ar\_\_toc_a&]:[color:var(--ink-2)] [.ct-needs_button&]:[color:#fff] [.wa\_\_zones_li&]:[background:var(--grad)] [.wa\_\_zones_li&]:[border-color:transparent] [.wa\_\_zones_li&_small]:[color:#fff] [.wa\_\_zones_li&_b]:[color:#fff] [.wa\_\_zones_li&_em]:[color:#fff] [.se\_\_dots_i&]:[background:var(--purple)] [.ct-needs_button&]:[background:var(--grad)] [.ct-needs_button&]:[border-color:transparent] [.sc-cal_i&]:[background:var(--purple)] [.sc-cal_i&]:[color:#fff] [.ccp_button&]:[background:var(--purple)] [.ccp_button&]:[color:#fff] [.pa-art\_\_seg_button&]:[background:var(--grad)] [.pa-art\_\_seg_button&]:[color:#fff] [.pa-art\_\_steps_li&]:[background:var(--purple)] [.pa-art\_\_steps_li&]:[border-color:var(--purple)] [.pa-art\_\_steps_li&]:[color:#fff] [.ab-orbit\_\_rings_line&]:[stroke:var(--purple)] [.ab-orbit\_\_rings_line&]:[stroke-width:2]` : ''}`} onClick={() => setT(x)}>
                  {t === x && <motion.span layoutId="bl-pill" className="need__pill [position:absolute] [inset:-1px] [border-radius:6rem] [z-index:0] [background:var(--grad)]" transition={{ type: 'spring', stiffness: 260, damping: 32 }} />}
                  <span>{x}</span>
                </button>
              ))}
            </div>
            </ChipScroller>
          </LayoutGroup>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={t + cur} className={String.raw`bl__grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:3.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.2, ease: 'easeIn' } }}>
            {shown.length ? shown.map((a, k) => <Card key={a.slug} a={a} k={k} still={t !== 'All' || cur > 1} />) : <p className="bl__none [grid-column:1_/_-1] [font-size:var(--blog-type-body)] [color:#6b6f7c] [padding:4rem_0]">No articles match. Try another word or clear the filters.</p>}
          </motion.div>
        </AnimatePresence>
        <Pager page={cur} pages={pages} total={rest.length} onPage={goPage} />
      </section>

      <Newsletter source="blog" latest={ARTICLES.filter(live)} />

      <CTA eyebrow="/ Rather talk it through?" lines={['Ask a billing specialist.', 'Free, no obligation.']} />
    </main>
  );
}

/* ================= Article ================= */
/** Article body typography; also used by the design-system pages. */
export const AR_BODY = "ar__body [font-size:var(--blog-type-body)] [line-height:1.7] [color:#2c2f40] [&>*+*]:[margin-top:2.4rem] [&_h2]:[margin-top:5.6rem] [&_h2]:[font-weight:500] [&_h2]:[font-size:var(--blog-type-heading)] [&_h2]:[line-height:1.2] [&_h2]:[letter-spacing:-0.06rem] [&_h2]:[color:var(--ink-2)] [&_h2]:[scroll-margin-top:12rem] [&_ul]:[padding-left:2.4rem] [&_ul]:[list-style:none] [&_ul_li]:[position:relative] [&_ul_li]:[padding-left:0.8rem] [&_ul_li+li]:[margin-top:1rem] [&_ul_li::before]:[content:''] [&_ul_li::before]:[position:absolute] [&_ul_li::before]:[left:-1.6rem] [&_ul_li::before]:[top:1.2rem] [&_ul_li::before]:[width:0.8rem] [&_ul_li::before]:[height:0.8rem] [&_ul_li::before]:[border-radius:50%] [&_ul_li::before]:[background:var(--purple)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-body)]";

function Callout({ b }: { b: Extract<Block, { t: 'callout' }> }) {
  const warn = b.tone === 'warning';
  const Ico = warn ? TriangleAlert : Lightbulb;
  return (
    <aside className={`ar__callout ar__callout--${b.tone} [display:grid] [grid-template-columns:4.4rem_minmax(0,_1fr)] [gap:1.8rem] [padding:2.8rem_3.2rem] [border-radius:2rem] ${warn ? '[background:#fff] [border:1.5px_solid_var(--ink-2)]' : '[background:#f1edff]'} [@media(max-width:_640px)]:[padding:2.4rem_2rem]`}>
      <span className={`[display:grid] [place-items:center] [width:4.4rem] [height:4.4rem] [border-radius:1.2rem] ${warn ? '[background:var(--ink-2)]' : '[background:var(--purple)]'} [color:#fff]`} aria-hidden><Ico size={20} /></span>
      <div><b className="[display:block] [font-weight:600] [font-size:var(--blog-type-body)] [color:var(--ink-2)]">{warn ? 'Watch out: ' : 'Tip: '}{b.title}</b><p className="[margin-top:0.6rem] [font-size:var(--blog-type-body)] [line-height:1.6]">{rt(b.text)}</p></div>
    </aside>
  );
}

export function Body({ b }: { b: Block }) {
  switch (b.t) {
    case 'p': return <p>{rt(b.text)}</p>;
    case 'h2': return <h2 id={b.id}>{b.text}</h2>;
    case 'list': return <ul>{b.items.map((x, i) => <li key={i}>{rt(x)}</li>)}</ul>;
    case 'callout': return b.tone === 'tip' || b.tone === 'warning' ? <Callout b={b} /> : <aside className="ar__callout [padding:2.8rem_3.2rem] [border-radius:2rem] [background:var(--panel)] [border-left:4px_solid_var(--purple)] [&_b]:[display:block] [&_b]:[font-weight:600] [&_b]:[font-size:var(--blog-type-body)] [&_b]:[color:var(--purple)] [&_p]:[margin-top:0.6rem] [&_p]:[font-size:var(--blog-type-body)]"><b>{b.title}</b><p>{rt(b.text)}</p></aside>;
    case 'stat': return <figure className="ar__stat [display:grid] [grid-template-columns:auto_1fr] [gap:3.2rem] [align-items:center] [padding:3.2rem_0] [border-top:1px_solid_#ece8f7] [border-bottom:1px_solid_#ece8f7] [&_b]:[font-weight:500] [&_b]:[font-size:var(--blog-type-display)] [&_b]:[line-height:0.9] [&_b]:[letter-spacing:-0.5rem] [&_b]:[color:var(--purple)] [&_figcaption]:[font-size:var(--blog-type-heading)] [&_figcaption]:[line-height:1.35] [&_figcaption]:[color:var(--ink-2)] [&_small]:[display:block] [&_small]:[margin-top:1rem] [&_small]:[font-family:var(--f-mono)] [&_small]:[font-size:var(--blog-type-small)] [&_small]:[color:#636673] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:1.2rem] [@media(max-width:_1099px)]:[&_b]:[font-size:var(--blog-type-display)]"><b>{b.value}</b><figcaption>{rt(b.text)}<small>{b.source}</small></figcaption></figure>;
    case 'timeline': return (
      <ol className="ar__tl [list-style:none] [position:relative] [padding-left:3.2rem] [&::before]:[content:''] [&::before]:[position:absolute] [&::before]:[left:0.7rem] [&::before]:[top:0.8rem] [&::before]:[bottom:0.8rem] [&::before]:[width:2px] [&::before]:[background:linear-gradient(#b7a3ff,_var(--purple))] [&_li]:[position:relative] [&_li+li]:[margin-top:2rem] [&_li::before]:[content:''] [&_li::before]:[position:absolute] [&_li::before]:[left:-3.2rem] [&_li::before]:[top:0.6rem] [&_li::before]:[width:1.6rem] [&_li::before]:[height:1.6rem] [&_li::before]:[border-radius:50%] [&_li::before]:[background:#fff] [&_li::before]:[border:3px_solid_var(--purple)] [&_time]:[font-family:var(--f-mono)] [&_time]:[font-size:var(--blog-type-small)] [&_time]:[text-transform:uppercase] [&_time]:[letter-spacing:0.04em] [&_time]:[color:var(--purple)] [&_p]:[margin-top:0.4rem]">{b.items.map(([d, x], i) => (
        <motion.li key={d} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.6, ease: ease.out, delay: i * 0.08 }}>
          <time>{d}</time><p>{rt(x)}</p>
        </motion.li>
      ))}</ol>
    );
    case 'table': return (
      <div className="ar__table [overflow-x:auto] [border-radius:1.6rem] [border:1px_solid_#ece8f7] [&_table]:[width:100%] [&_table]:[border-collapse:collapse] [&_table]:[font-size:var(--blog-type-body)] [&_th]:[text-align:left] [&_th]:[padding:1.4rem_2rem] [&_th]:[background:var(--panel)] [&_th]:[font-family:var(--f-mono)] [&_th]:[font-weight:400] [&_th]:[font-size:var(--blog-type-small)] [&_th]:[text-transform:uppercase] [&_th]:[letter-spacing:0.04em] [&_th]:[color:#6b6f7c] [&_td]:[padding:1.6rem_2rem] [&_td]:[border-top:1px_solid_#ece8f7] [&_td]:[vertical-align:top] [&_td:first-child]:[font-weight:600] [&_td:first-child]:[color:var(--ink-2)] [&_td:first-child]:[min-width:14rem] [&_td_a]:[color:var(--purple)] [&_td_a]:[text-decoration:underline]"><table>{b.caption && <caption className="[caption-side:bottom] [padding:1.2rem_2rem] [text-align:left] [font-size:var(--blog-type-small)] [color:#6b6f7c]">{b.caption}</caption>}<thead><tr>{b.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
        <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, i) => <td key={i}>{rt(c)}</td>)}</tr>)}</tbody></table></div>
    );
    default: return <BlockPart b={b} />;
  }
}


/** “Table of contents”: a numbered index card inside the article column, placed before the opening paragraphs. */
function Toc({ items }: { items: { id: string; text: string }[] }) {
  return (
    <nav className="ar__index [margin:0_0_4.8rem]! [padding:3.2rem_3.6rem] [border-radius:2.4rem] [background:#fff] [border:1px_solid_#ece8f7] [box-shadow:0_0.2rem_0.6rem_rgba(23,_24,_27,_0.04),_0_2.4rem_6rem_-1.2rem_rgba(70,_40,_180,_0.18)] [@media(max-width:_640px)]:[padding:2.4rem_2rem]" aria-label="Table of contents">
      <p className="[margin:0_0_1.6rem]! [font-size:var(--blog-type-body)]! [font-weight:600] [color:var(--ink-2)]">Table of contents</p>
      <ol style={{ '--rows': Math.ceil(items.length / 2) } as CSSProperties} className="[list-style:none] [margin:0]! [padding:0]! [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [grid-template-rows:repeat(var(--rows),_auto)] [grid-auto-flow:column] [column-gap:3.2rem] [row-gap:0.2rem] [@media(max-width:_767px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_767px)]:[grid-template-rows:none] [@media(max-width:_767px)]:[grid-auto-flow:row] [&>li]:[margin:0]! [&>li]:[padding:0]! [&>li::before]:[display:none]!">
        {items.map((t, n) => (
          <li key={t.id} className="[display:flex]">
            <a href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', `#${t.id}`); }}
              className="[flex:1] [display:flex] [align-items:flex-start] [gap:1rem] [padding:0.9rem_0] [font-size:var(--blog-type-body)] [line-height:1.4] [color:#4a4f63] [text-decoration:none]! [border-bottom:1px_solid_#ece8f7] [transition:color_0.3s] [&:hover]:[color:var(--purple)] [&>b]:[flex:none] [&>b]:[min-width:2.4rem] [&>b]:[font-weight:600] [&>b]:[color:var(--purple)] [&>b]:[font-variant-numeric:tabular-nums]">
              <b>{n + 1}.</b>{t.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Both rows share the same outer edges and gutters. The cover spans five tracks and the rail spans three.
const ARTICLE_GRID = "[display:grid] [margin-inline:auto] [width:calc(100%_-_2_*_var(--gutter))] [max-width:max(140rem,_1120px)] [grid-template-columns:repeat(12,_minmax(0,_1fr))] [gap:4rem] [@media(max-width:_1099px)]:[width:calc(100%_-_4rem)] [@media(max-width:_1099px)]:[max-width:80rem] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:3.2rem]";

export function ArticlePage({ slug, body }: { slug: string; body?: Block[] }) {
  const a0 = getArticle(slug)!;
  const a = body ? { ...a0, body } : a0;
  const { scrollYProgress } = useScroll();
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });
  const blocks = a.body ?? [];
  const firstHeading = blocks.findIndex((b) => b.t === 'h2');
  const summaryIndex = blocks.findIndex((b, i) =>
    (firstHeading < 0 || i < firstHeading) && b.t === 'quote' &&
    /^Quick (?:answer|summary):\s*/i.test(b.text));
  const summaryId = 'quick-summary';
  const headings = blocks.filter((b): b is Extract<Block, { t: 'h2' }> => b.t === 'h2');
  const hasSummary = summaryIndex >= 0 && !headings.some((h) => h.id === summaryId);
  const introEnd = firstHeading < 0 ? blocks.length : firstHeading;
  const introId = 'article-introduction';
  const hasIntro = introEnd > 0 && !headings.some((h) => h.id === introId);
  const toc = [
    ...(hasIntro ? [{ id: introId, text: hasSummary ? 'Introduction & Quick Summary' : 'Introduction' }] : []),
    ...headings,
  ];
  const [act, setAct] = useState(toc[0]?.id);
  const bodyRef = useRef<HTMLDivElement>(null);
  const au = authorOf(a);
  useEffect(() => setMeta(a.title, a.dek), [a]);
  useEffect(() => {
    const base = 'https://rcm.affinitycore.co';
    const faq = (a.body ?? []).flatMap((b) => (b.t === 'faq' ? b.items : []));
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'BlogPosting', headline: a.title, description: a.dek, ...(a.iso ? { datePublished: a.iso, dateModified: a.iso } : {}), image: a.widget ? base + '/blog/og/' + a.slug + '.webp' : undefined,
          author: { '@type': 'Organization', name: au.name, url: base + '/blog/author/' + au.slug + '/' }, publisher: { '@type': 'Organization', name: 'AffinityCore Billers', url: base }, mainEntityOfPage: base + '/blog/' + a.slug + '/' },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Blog', item: base + '/blog/' }, { '@type': 'ListItem', position: 2, name: a.title, item: base + '/blog/' + a.slug + '/' }] },
        ...(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plainText(ans) } })) }] : []),
      ],
    });
    return () => setJsonLd(null);
  }, [a, au]);
  useEffect(() => {
    const els = toc.map((t) => document.getElementById(t.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) setAct(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
    els.forEach((e) => io.observe(e)); return () => io.disconnect();
  }, [slug]); // eslint-disable-line react-hooks/exhaustive-deps
  // Same topic first, then the newest published articles.
  const more = [...ARTICLES.filter((x) => x.slug !== slug && live(x) && x.topic === a.topic), ...ARTICLES.filter((x) => x.slug !== slug && live(x) && x.topic !== a.topic)].slice(0, 3);
  return (
    <main className="blog-type page [overflow-x:clip] [@media(max-width:_640px)]:[&:has(.mbar)]:[padding-bottom:7.2rem]">
      <motion.div className="ar__prog [will-change:transform] [position:fixed] [left:0] [right:0] [top:0] [height:0.4rem] [z-index:60] [background:linear-gradient(90deg,_#b7a3ff,_var(--purple))] [transform-origin:left]" style={{ scaleX: prog }} aria-hidden />
      <header className={`ar__head ${ARTICLE_GRID} [padding-top:16rem] [align-items:center] [@media(max-width:_1099px)]:[padding-top:12rem]`}>
        <div className="ar__intro [@media(min-width:_1100px)]:[grid-column:span_7] [display:flex] [flex-direction:column] [gap:2.4rem]">
          <motion.nav className="crumbs [display:flex] [align-items:center] [gap:1rem] [font-family:var(--f-mono)] [font-size:var(--blog-type-small)] [text-transform:uppercase] [letter-spacing:0.04em] [color:#636673] [&_a]:[display:inline-flex] [&_a]:[align-items:center] [&_a]:[gap:0.4rem] [&_a]:[color:var(--purple)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} aria-label="Breadcrumb">
            <Link to="/blog"><ChevronLeft size={16} /> Blog</Link><span>/</span><span>{a.topic}</span>
          </motion.nav>
          <SplitWords as="h1" className="page-title ar__title [text-wrap:balance] [overflow-wrap:anywhere] [&_.split-mask]:[max-width:100%] [font-weight:500] [line-height:1.06] [letter-spacing:-0.18rem] [color:var(--ink-3)] [font-size:var(--blog-type-display)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]" animateNow delay={0.3} stagger={0.03} lines={[a.title]} />
          <motion.p className="page-sub ar__dek [line-height:1.6] [color:#4a4f63] [max-width:80rem] [font-size:var(--blog-type-body)] [.ab-hero\_\_copy_&]:[max-width:64rem]" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: ease.out, delay: 0.6 }}>{a.dek}</motion.p>
          <motion.div className="ar__by [display:flex] [flex-wrap:wrap] [align-items:center] [justify-content:space-between] [gap:2rem] [padding-top:2.4rem] [border-top:1px_solid_#ece8f7]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            <Link to={`/blog/author/${au.slug}`} className="[display:flex] [@media(min-width:_640px)]:[flex:1_1_30rem] [align-items:center] [gap:1.4rem]">
              <AuthorAvatar au={au} size={5.2} />
              <span className="[display:flex] [flex-direction:column] [gap:0.2rem]">
                <b className="[text-wrap:balance] [font-weight:600] [font-size:var(--blog-type-body)] [color:var(--ink-2)]">{au.name}</b>
                <span className="[display:inline-flex] [align-items:center] [gap:0.6rem] [font-size:var(--blog-type-small)] [color:#6b6f7c]">{live(a) && <>{a.date} · </>}<Clock size={13} aria-hidden /> {a.read}</span>
              </span>
            </Link>
            <div className="[@media(min-width:_1100px)]:[display:none]">
              <ShareBar a={a} />
            </div>
          </motion.div>
        </div>
        <figure className="ar__hero [@media(min-width:_1100px)]:[grid-column:span_5] [position:relative] [margin:0] [width:100%] [max-width:80rem] [aspect-ratio:16_/_9] [border-radius:2.4rem] [overflow:hidden] [background:#f8f6ff] [@media(max-width:_767px)]:[border-radius:2rem]">
          <TopicCover a={a} />
        </figure>
      </header>
      <div className={`ar__wrap ${ARTICLE_GRID} [margin-top:4.8rem] [padding-top:4.8rem] [@media(max-width:_1099px)]:[margin-top:3.2rem] [@media(max-width:_1099px)]:[padding-top:3.2rem]`}>
        <article className={`${AR_BODY} [@media(min-width:_1100px)]:[grid-column:span_9]`} ref={bodyRef}>
          {toc.length > 0 && <Toc items={toc} />}
          {blocks.map((b, i) => (
            <Fragment key={i}>
              {hasIntro && i === 0 && <h2 id={introId} className="[margin-top:0]! [margin-bottom:2.4rem]">Introduction</h2>}
              {hasSummary && i === summaryIndex && b.t === 'quote' ? (
                <div id={summaryId} className="[scroll-margin-top:12rem]">
                  <Body b={{ ...b, text: b.text.replace(/^Quick (?:answer|summary):\s*/i, ''), who: 'Quick Answer' }} />
                </div>
              ) : <Body b={b} />}
            </Fragment>
          ))}
          {a.sources && (
            <section className="ar__src [margin-top:5.6rem]! [padding:3.2rem] [border-radius:2.4rem] [border:1px_solid_#ece8f7] [background:#fff]" aria-labelledby="ar-src-t">
              <h2 id="ar-src-t" className="[margin:0]! [display:flex] [align-items:center] [gap:1rem] [font-size:var(--blog-type-heading)]! [scroll-margin-top:12rem]"><BookOpen size={20} className="[color:var(--purple)]" aria-hidden /> Sources</h2>
              <ol className="[list-style:none] [margin:2rem_0_0] [padding:0]! [display:flex] [flex-direction:column] [counter-reset:src]">
                {a.sources.map(([t, href], i) => (
                  <li key={t} className="[display:grid] [grid-template-columns:3.2rem_minmax(0,_1fr)] [gap:1.2rem] [align-items:baseline] [padding:1.2rem_0] [margin:0]! [border-top:1px_solid_#f1eef9] [font-size:var(--blog-type-body)] [line-height:1.5] [&::before]:[display:none]!">
                    <span className="[display:grid] [place-items:center] [width:2.8rem] [height:2.8rem] [border-radius:50%] [background:#f1edff] [color:var(--purple)] [font-size:var(--blog-type-small)] [font-weight:600]">{i + 1}</span>
                    {href ? <a href={href} target="_blank" rel="noopener noreferrer" className="[color:var(--ink-2)] [text-decoration:underline] [text-decoration-color:#cfc3fb] [text-underline-offset:0.3rem] [&:hover]:[color:var(--purple)]">{t} <ExternalLink size={13} className="[display:inline] [vertical-align:-0.1rem] [color:var(--purple)]" aria-hidden /></a> : <span className="[color:var(--ink-2)]">{t}</span>}
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="ar__end [margin-top:4.8rem]! [display:flex] [flex-wrap:wrap] [justify-content:space-between] [align-items:center] [gap:1.6rem] [padding:2rem_0] [border-top:1px_solid_#ece8f7] [border-bottom:1px_solid_#ece8f7]">
            <span className="[font-weight:500] [font-size:var(--blog-type-body)] [color:var(--ink-2)]">Found this useful? Share it with your team.</span>
            <ShareBar a={a} label="" />
          </div>
          <AuthorCard au={au} count={ARTICLES.filter((x) => authorOf(x).slug === au.slug).length} />
        </article>
        <aside className="ar__side [@media(min-width:_1100px)]:[grid-column:span_3] [position:sticky] [top:12rem] [align-self:start] [@media(max-width:_1099px)]:[display:none]" aria-label="Assessment and sharing">
          <SideCta person={sidePersonFor(a.slug)} />
          <div className="ar__share [margin-top:2.4rem] [text-align:center] [&_.bshare]:[justify-content:center] [&_.bshare>span:first-child]:[flex-basis:100%] [&_.bshare>span:first-child]:[margin:0_0_0.4rem]">
            <ShareBar a={a} label="Share this article" />
          </div>
        </aside>
      </div>
      <section className="bl container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:12rem] [@media(max-width:_1099px)]:[padding-top:8rem]">
        <div className="bl__head [display:flex] [flex-direction:column] [gap:2.4rem]"><Eyebrow>/ Keep reading</Eyebrow></div>
        <div className="bl__grid [@media(max-width:_767px)]:[&:not(.is-all)>:nth-child(n+4)]:[display:none] [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:3.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">{more.map((m, k) => <Card key={m.slug} a={m} k={k} />)}</div>
      </section>
      <Newsletter source={`blog:${a.slug}`} latest={ARTICLES.filter((x) => live(x) && x.slug !== a.slug)} />
      <CTA eyebrow="/ Rather hand it off?" lines={['We’ll handle the paperwork.', 'You handle the patients.']} />
    </main>
  );
}

/* ================= Author ================= */
export function AuthorPage({ slug }: { slug: string }) {
  const au = getAuthor(slug) as Author;
  const posts = ARTICLES.filter((a) => authorOf(a).slug === au.slug);
  const published = posts.filter(live);
  const topics = [...new Set(posts.map((a) => a.topic))];
  useEffect(() => setMeta(`${au.name.split(",")[0]}: articles and guides`, `${au.role}. ${au.short}`), [au]);
  useEffect(() => {
    const base = 'https://rcm.affinitycore.co';
    setJsonLd({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Organization', name: au.name, description: au.bio.join(' '), parentOrganization: { '@type': 'Organization', name: 'AffinityCore Billers', url: base } }, url: `${base}/blog/author/${au.slug}/` });
    return () => setJsonLd(null);
  }, [au]);
  return (
    <main className="blog-type page [overflow-x:clip]">
      <section className="bau container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:16rem] [@media(max-width:_1099px)]:[padding-top:12rem]">
        <nav className="crumbs [display:flex] [align-items:center] [gap:1rem] [font-size:var(--blog-type-small)] [color:#636673] [&_a]:[display:inline-flex] [&_a]:[align-items:center] [&_a]:[gap:0.4rem] [&_a]:[color:var(--purple)]" aria-label="Breadcrumb">
          <Link to="/blog"><ChevronLeft size={16} /> Blog</Link><span>/</span><span>Authors</span>
        </nav>
        <div className="[margin-top:3.2rem] [display:grid] [grid-template-columns:minmax(0,_1.2fr)_minmax(0,_0.8fr)] [gap:6rem] [align-items:start] [@media(max-width:_1099px)]:[grid-template-columns:minmax(0,_1fr)] [@media(max-width:_1099px)]:[gap:4rem]">
          <div className="[display:flex] [flex-direction:column] [gap:2.4rem]">
            <div className="[display:flex] [align-items:center] [gap:2.4rem] [@media(max-width:_640px)]:[flex-direction:column] [@media(max-width:_640px)]:[align-items:flex-start]">
              <AuthorAvatar au={au} size={12} />
              <div>
                <h1 className="page-title [font-weight:500] [font-size:var(--blog-type-display)] [line-height:1.06] [letter-spacing:-0.14rem] [color:var(--ink-3)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]">{au.name}</h1>
                <p className="[margin-top:0.8rem] [font-size:var(--blog-type-body)] [color:var(--purple)] [font-weight:500]">{au.role}{au.credentials ? ` · ${au.credentials}` : ''}</p>
              </div>
            </div>
            {au.bio.map((t) => <p key={t} className="[font-size:var(--blog-type-body)] [line-height:1.65] [color:#4a4f63] [max-width:76rem]">{t}</p>)}
            <div className="[display:flex] [flex-wrap:wrap] [gap:0.8rem]">
              {au.expertise.map((x) => <span key={x} className="[padding:0.8rem_1.6rem] [border-radius:999px] [background:#f1edff] [border:1px_solid_#e0d7ff] [font-size:var(--blog-type-small)] [font-weight:500] [color:var(--purple)]">{x}</span>)}
            </div>
          </div>
          <aside className="[padding:3.2rem] [border-radius:2.4rem] [background:var(--panel)] [border:1px_solid_#ece8f7] [display:grid] [grid-template-columns:repeat(2,_minmax(0,_1fr))] [gap:2.4rem]" aria-label="At a glance">
            {[[String(posts.length), 'articles and guides'], [String(published.length), 'published so far'], [String(topics.length), 'topics covered'], ['Monthly', 'review of every article']].map(([v, l]) => (
              <div key={l}><b className="[display:block] [font-weight:500] [font-size:var(--blog-type-display)] [line-height:1] [letter-spacing:-0.1rem] [color:var(--ink-2)]">{v}</b><span className="[display:block] [margin-top:0.6rem] [font-size:var(--blog-type-small)] [color:#6b6f7c]">{l}</span></div>
            ))}
            <p className="[grid-column:1/-1] [padding-top:2rem] [border-top:1px_solid_#e6dfff] [font-size:var(--blog-type-small)] [line-height:1.55] [color:#4a4f63]">Every article is checked against its sources before it’s published, and updated when a rule changes.</p>
          </aside>
        </div>
      </section>
      <section className="bl container [padding-inline:var(--gutter)] [@media(max-width:_1099px)]:[padding-inline:2rem] [padding-top:10rem] [@media(max-width:_1099px)]:[padding-top:7rem]">
        <div className="bl__head [display:flex] [flex-direction:column] [gap:1.2rem]"><Eyebrow>/ Articles</Eyebrow>
          <h2 className="h-56 [font-weight:500] [font-size:var(--blog-type-display)] [line-height:1.06] [letter-spacing:-0.12rem] [color:var(--ink-2)] [@media(max-width:_1099px)]:[font-size:var(--blog-type-display)]">Written by the {au.name.split(',')[0]}.</h2>
        </div>
        <div className="bl__grid [display:grid] [grid-template-columns:repeat(3,_minmax(0,_1fr))] [gap:2.4rem] [margin-top:3.2rem] [@media(max-width:_1099px)]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]">
          {[...published, ...posts.filter((x) => !live(x))].map((a, k) => <Card key={a.slug} a={a} k={k} />)}
        </div>
      </section>
      <Newsletter source={`author:${au.slug}`} latest={ARTICLES.filter(live)} />
      <CTA eyebrow="/ Rather talk it through?" lines={['Ask a billing specialist.', 'Free, no obligation.']} />
    </main>
  );
}
