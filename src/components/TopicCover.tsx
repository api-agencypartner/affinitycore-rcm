/**
 * Blog topic cover (Dec 2026, direction “Z” from the thumbnails research): purple gradient, topic + hook + logo on
 * the left, then a small story: the topic’s thin icon (the task) streaks to a photo circle (where it ends up) beside
 * a black-and-white team member. Topic presets and per-article photo/person live in data/blog-covers.json, so a CMS
 * entry only needs topic + hook; photo and person are optional overrides.
 *
 * Positions are measured from the signed-off wide cover and scale with the stage width (cqi), so every cover is the
 * same picture at any size. Layouts: card 16:9, wide 16:7 (article hero), og 1200×630 (share image); the icon bar sits between the headline and the person in all three.
 */
import type { CSSProperties } from 'react';
import covers from '../data/blog-covers.json';
import type { Article } from '../data/insights';
import { u } from '../router';
import { Logo } from './ui';

type Layout = 'card' | 'wide' | 'og';
type Topic = { icon: string; photo: string; person: string };
const C = covers as unknown as {
  topics: Record<string, Topic>;
  articles: Record<string, { photo?: string; person?: string }>;
  people: Record<string, [number, number, number, number?]>; // [width / height, face centre x, face width, optional size factor] (x and width as shares of the image width; image starts just above the head)
};

const ICONS: Record<string, string> = {
  receipt: '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
  code: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 12.5-2 2.5 2 2.5"/><path d="m14 12.5 2 2.5-2 2.5"/>',
  filex: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9.5 12.5 5 5"/><path d="m14.5 12.5-5 5"/>',
  steth: '<path d="M11 2v2"/><path d="M5 2v2"/><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"/><path d="M8 15a6 6 0 0 0 12 0v-3"/><circle cx="20" cy="10" r="2"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22"/><path d="M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  clipcheck: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  idcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M16 10h2"/><path d="M16 14h2"/><path d="M6.17 15a3 3 0 0 1 5.66 0"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
};

/** All sizes in cqi (share of the stage width). h = stage height. */
const L: Record<Layout, { h: number; pad: number; tTop: number; tSize: number; hTop: number; hSize: number; hW: number; disc: [number, number, number]; circ: [number, number, number]; head: number; face: number; fw: number; logo: number }> = {
  card: { h: 56.25, pad: 6, tTop: 6, tSize: 2.9, hTop: 11.5, hSize: 5.9, hW: 34, disc: [44, 23, 10], circ: [60, 24.25, 7.5], head: 9, face: 82, fw: 9.2, logo: 14 },
  wide: { h: 43.75, pad: 4, tTop: 4.2, tSize: 1.45, hTop: 7.6, hSize: 4.8, hW: 34, disc: [43.3, 16.6, 10.6], circ: [65, 17.9, 8], head: 7.9, face: 77, fw: 7.7, logo: 11 },
  og: { h: 52.5, pad: 5, tTop: 5, tSize: 2.2, hTop: 9.5, hSize: 5.5, hW: 34, disc: [43, 21, 10], circ: [60, 22.25, 7.5], head: 8, face: 81, fw: 8.8, logo: 12 },
};
const q = (n: number) => `${n}cqi`;

export function coverOf(a: Pick<Article, 'slug' | 'topic'>) {
  const t = C.topics[a.topic] ?? C.topics.Billing;
  const o = C.articles[a.slug] ?? {};
  const person = o.person ?? t.person;
  return { icon: t.icon, photo: o.photo ?? t.photo, person, meta: (C.people[person] ?? [0.5, 0.5, 0.25]) as [number, number, number, number?] };
}

function Stage({ a, layout }: { a: Article; layout: Layout }) {
  const s = L[layout];
  const c = coverOf(a);
  const [lead, accent] = a.hook ?? [a.title, ''];
  // Every face is the same width; the figure stands on the bottom edge (anything below is cut by the frame) and
  // never runs past the right edge.
  const [aspect, fx, fwShare, scale = 1] = c.meta;
  const fw = s.fw * scale; // a person shot from further away gets a size factor so they read as large as the rest
  const pw = fw / fwShare, ph = pw / aspect;
  const top = s.head + ph >= s.h ? s.head : s.h - ph;
  // keep the face clear of the circle photo and leave a small margin on the right so nothing touches the edge
  const faceClear = s.circ[0] + s.circ[2] + 0.8 - fx * pw + 0.7 * fw;
  const left = Math.min(Math.max(s.face - fx * pw, faceClear), 97.5 - pw);
  const [dx, dy, dd] = s.disc, [cx, cy, cd] = s.circ;
  const abs: CSSProperties = { position: 'absolute' };
  return (
    <div className={`tcv__stage tcv--${layout} [position:relative] [overflow:hidden] [width:100%] [container-type:inline-size] [color:#fff]`} style={{ aspectRatio: `100 / ${s.h}` }}>
      <span className="tcv__topic" style={{ ...abs, left: q(s.pad), top: q(s.tTop), fontSize: q(s.tSize), fontWeight: 500, opacity: 0.8, zIndex: 3 }}>{a.topic}</span>
      <span className="tcv__hook" style={{ ...abs, left: q(s.pad), top: q(s.hTop), width: q(s.hW), fontSize: q(s.hSize), fontWeight: 600, lineHeight: 1.06, letterSpacing: '-0.02em', zIndex: 3, textWrap: 'balance' } as CSSProperties}>
        {lead}{accent && <><br />{accent}</>}
      </span>
      <span aria-hidden className="tcv__streak" style={{ ...abs, left: q(dx + dd / 2), top: q(dy), width: q(cx + cd / 2 - dx - dd / 2), height: q(dd), background: 'linear-gradient(90deg, rgba(255,255,255,.72), rgba(255,255,255,0))', zIndex: 1 }} />
      <span aria-hidden className="tcv__icon" style={{ ...abs, left: q(dx), top: q(dy), width: q(dd), height: q(dd), borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'linear-gradient(160deg,#cdbfff,#6a41f9 70%,#3b2a8f)', zIndex: 3 }}>
        <svg viewBox="0 0 24 24" style={{ width: '48%', height: '48%', fill: 'none', stroke: '#fff', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }} dangerouslySetInnerHTML={{ __html: ICONS[c.icon] ?? ICONS.receipt }} />
      </span>
      <span aria-hidden className="tcv__photo" style={{ ...abs, left: q(cx), top: q(cy), width: q(cd), height: q(cd), borderRadius: '50%', backgroundImage: `url(${u(`/blog/cover/photo/${c.photo}.webp`)})`, backgroundSize: 'cover', backgroundPosition: 'center', zIndex: 3 }} />
      <img aria-hidden alt="" className="tcv__person" src={u(`/blog/cover/people/${c.person}.webp`)} loading="lazy" decoding="async"
        style={{ ...abs, top: q(top), left: q(left), width: q(pw), height: 'auto', maxWidth: 'none', zIndex: 2 }} />
      <Logo light className="tcv__logo [&_path]:[fill:#fff]!" />
      <style>{`.tcv--${layout} .tcv__logo{position:absolute;left:${q(s.pad)};bottom:${q(s.pad * 0.9)};width:${q(s.logo)}!important;z-index:3}`}</style>
    </div>
  );
}

/**
 * Fills its (positioned) parent with the gradient and centres a fixed-ratio stage in it.
 * `hero` shows the wide layout from 768px and the card layout below; `og` is for share images.
 */
export function TopicCover({ a, layout = 'card', hero }: { a: Article; layout?: Layout; hero?: boolean }) {
  return (
    <div className="tcv [position:absolute] [inset:0] [display:flex] [align-items:center] [overflow:hidden] [background:linear-gradient(180deg,#2e2380_0%,#6a41f9_55%,#8a7dff_100%)]">
      {hero ? (
        <>
          <div className="tcv__w [width:100%] [@media(max-width:_767px)]:[display:none]"><Stage a={a} layout="wide" /></div>
          <div className="tcv__c [width:100%] [@media(min-width:768px)]:[display:none]"><Stage a={a} layout="card" /></div>
        </>
      ) : <div className="[width:100%]"><Stage a={a} layout={layout} /></div>}
    </div>
  );
}
