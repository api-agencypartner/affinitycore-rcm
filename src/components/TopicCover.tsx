/**
 * AffinityCore blog covers: one pre-rendered WebP artwork layer, with live
 * category, hook/title and shared brand logo above it. See scripts/blog-artwork.cjs.
 * Card (16:9), article hero (16:7) and share (1200:630) retain their original composition.
 */
import type { CSSProperties } from 'react';
import covers from '../data/blog-covers.json';
import prepared from '../data/blog-prepared.json';
import geometry from '../data/blog-cover-layouts.json';
import type { Article } from '../data/insights';
import { u } from '../router';
import { Logo } from './ui';

type Layout = 'card' | 'wide' | 'og';
type Topic = { icon: string; photo: string; person: string };
const C = covers as unknown as {
  topics: Record<string, Topic>;
  articles: Record<string, { photo?: string; person?: string }>;
  people: Record<string, [number, number, number, number?]>;
};
const L = geometry.layouts;
const q = (n: number) => `${n}cqi`;

export function coverOf(a: Pick<Article, 'slug' | 'topic'>) {
  const t = C.topics[a.topic] ?? C.topics.Billing;
  const o = C.articles[a.slug];
  const person = o?.person ?? t.person;
  return {
    icon: t.icon, photo: o?.photo ?? t.photo, person,
    meta: (C.people[person] ?? [0.5, 0.5, 0.25]) as [number, number, number, number?],
    artworkKey: o ? `article-${a.slug}` : `topic-${t.icon}`,
  };
}

function Stage({ a, layout }: { a: Article; layout: Layout }) {
  const s = L[layout];
  // Prepared covers already include the headline and logo. Keep CMS overrides and share cards editable.
  if (layout !== 'og' && !a.coverArtwork?.[layout] && prepared.includes(a.slug)) {
    return (
      <div className={`tcv__stage tcv--${layout} [position:relative] [width:100%]`} style={{ aspectRatio: `100 / ${s.h}` }}>
        <img alt={`${a.topic} article cover: ${(a.hook ?? [a.title]).filter(Boolean).join(' ')}`} className="tcv__artwork [position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [display:block]" src={u(`/blog/prepared/${layout}/${a.slug}.webp`)} loading="lazy" decoding="async" />
      </div>
    );
  }
  const c = coverOf(a);
  const [lead, accent] = a.hook ?? [a.title, ''];
  // A CMS/editor can replace the complete art layer without flattening the text or logo.
  const artwork = a.coverArtwork?.[layout] ?? `/blog/cover/artwork/${layout}/${c.artworkKey}.webp`;
  const abs: CSSProperties = { position: 'absolute' };
  return (
    <div className={`tcv__stage tcv--${layout} [position:relative] [overflow:hidden] [width:100%] [container-type:inline-size] [color:#fff]`} style={{ aspectRatio: `100 / ${s.h}` }}>
      <img aria-hidden alt="" className="tcv__artwork [position:absolute] [inset:0] [width:100%] [height:100%] [object-fit:cover] [display:block]" src={u(artwork)} loading="lazy" decoding="async" />
      <span className="tcv__topic" style={{ ...abs, left: q(s.pad), top: q(s.tTop), fontSize: q(s.tSize), fontWeight: 500, opacity: 0.8, zIndex: 3 }}>{a.topic}</span>
      <span className="tcv__hook" style={{ ...abs, left: q(s.pad), top: q(s.hTop), width: q(s.hW), fontSize: q(s.hSize), fontWeight: 600, lineHeight: 1.06, letterSpacing: '-0.02em', zIndex: 3, textWrap: 'balance' } as CSSProperties}>
        {lead}{accent && <><br />{accent}</>}
      </span>
      <Logo light className="tcv__logo [&_path]:[fill:#fff]!" />
      <style>{`.tcv--${layout} .tcv__logo{position:absolute;left:${q(s.pad)};bottom:${q(s.pad * 0.9)};width:${q(s.logo)}!important;z-index:3}`}</style>
    </div>
  );
}

/** The artwork and editable overlay use the same geometry at all viewport sizes. */
export function TopicCover({ a, layout = 'card', hero }: { a: Article; layout?: Layout; hero?: boolean }) {
  return (
    <div className="tcv [position:absolute] [inset:0] [display:flex] [align-items:center] [overflow:hidden] [background:#6a41f9]">
      {hero ? (
        <>
          <div className="tcv__w [width:100%] [@media(max-width:_767px)]:[display:none]"><Stage a={a} layout="wide" /></div>
          <div className="tcv__c [width:100%] [@media(min-width:768px)]:[display:none]"><Stage a={a} layout="card" /></div>
        </>
      ) : <div className="[width:100%]"><Stage a={a} layout={layout} /></div>}
    </div>
  );
}
