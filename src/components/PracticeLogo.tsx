/**
 * Practice logos for the case studies (Dec 20 2026). The practices are invented until real clients approve their
 * stories, so each gets a simple mark drawn here plus its name set as a wordmark. One colour only (currentColor):
 * white on photos, ink or purple on white. Data: `LOGOS` in data/case-hub.ts.
 */
import type { ReactNode } from 'react';

export type LogoMark = 'lake' | 'heart' | 'star' | 'flower' | 'hills';

const MARKS: Record<LogoMark, ReactNode> = {
  /* three waves inside a circle */
  lake: (<><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M8 17c4-3 8 3 12 0s8-3 12 0M8 23c4-3 8 3 12 0s8-3 12 0M11 29c3-2 6 2 9 0s6-2 9 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></>),
  /* a heart sitting on a horizon line */
  heart: (<><path d="M20 31S7 23.5 7 14.8C7 10.5 10.3 7.5 14 7.5c2.6 0 4.7 1.4 6 3.5 1.3-2.1 3.4-3.5 6-3.5 3.7 0 7 3 7 7.3C33 23.5 20 31 20 31z" fill="currentColor" /><path d="M3 35.5h34" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></>),
  /* a star in a rounded square, with a cut-out cross */
  star: (<><rect x="4" y="4" width="32" height="32" rx="9" fill="none" stroke="currentColor" strokeWidth="2.6" /><path d="M20 9.5l3 6.9 7.5.7-5.7 5 1.7 7.4L20 25.6l-6.5 3.9 1.7-7.4-5.7-5 7.5-.7z" fill="currentColor" /></>),
  /* a bluebonnet: stacked petals on a stem */
  flower: (<><path d="M20 37V20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /><ellipse cx="20" cy="7.5" rx="4" ry="4.5" fill="currentColor" /><ellipse cx="14" cy="13.5" rx="4" ry="4.2" fill="currentColor" /><ellipse cx="26" cy="13.5" rx="4" ry="4.2" fill="currentColor" /><ellipse cx="20" cy="17.5" rx="4" ry="4" fill="currentColor" /><path d="M20 30c-4-1-7-4-8-8 4 1 7 4 8 8zM20 27c3-1 6-3.5 7-7-3.5 1-6 3.5-7 7z" fill="currentColor" /></>),
  /* two hills and a sun */
  hills: (<><circle cx="28" cy="11" r="4.5" fill="currentColor" /><path d="M2 34c5-9 10-13 15-13s8 4 11 8c2.5-3 5-4.5 8-4.5 1.3 0 2.4.4 3.5 1V34z" fill="currentColor" /></>),
};

export function PracticeLogo({ mark, name, sub, size = 'md', className = '' }: { mark: LogoMark; name: string; sub?: string; size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }) {
  const s = { sm: ['2.6rem', 'max(1.5rem,13px)', 'max(1.1rem,10px)'], md: ['3.4rem', 'max(1.9rem,15px)', 'max(1.2rem,11px)'], lg: ['4.4rem', 'max(2.4rem,18px)', 'max(1.4rem,12px)'], xl: ['6rem', 'max(3.2rem,22px)', 'max(1.6rem,13px)'] }[size];
  return (
    <span className={`plogo [display:inline-flex] [align-items:center] [gap:1rem] [line-height:1] ${className}`} aria-label={sub ? `${name} ${sub}` : name} role="img">
      <svg viewBox="0 0 40 40" style={{ width: s[0], height: s[0], flex: 'none' }} aria-hidden>{MARKS[mark]}</svg>
      <span className="[display:flex] [flex-direction:column] [gap:0.3rem]" aria-hidden>
        <b className="[font-weight:700] [letter-spacing:-0.02em] [white-space:nowrap]" style={{ fontSize: s[1] }}>{name}</b>
        {sub && <span className="[font-weight:500] [letter-spacing:0.08em] [text-transform:uppercase] [white-space:nowrap] [opacity:0.85]" style={{ fontSize: s[2] }}>{sub}</span>}
      </span>
    </span>
  );
}

/** the bare mark, for large decorative use (thumbnail backgrounds) */
export function PracticeMark({ mark, className = '' }: { mark: LogoMark; className?: string }) {
  return <svg viewBox="0 0 40 40" className={className} aria-hidden>{MARKS[mark]}</svg>;
}
