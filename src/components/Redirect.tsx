'use client';
import { useEffect } from 'react';
import { u } from '../router';

/** Static-export redirect for an old URL: meta refresh for crawlers and no-JS, location.replace for everyone else, plus a plain link. */
export function Redirect({ to, label }: { to: string; label: string }) {
  const href = u(to.endsWith("/") ? to : `${to}/`);
  useEffect(() => { window.location.replace(href); }, [href]);
  return (
    <main className="container [padding:20rem_2rem] [text-align:center]">
      <meta httpEquiv="refresh" content={`0; url=${href}`} />
      <h1 className="[font-weight:500] [font-size:3.2rem] [color:var(--ink-2)]">This page has moved</h1>
      <p className="[margin-top:1.6rem] [font-size:max(1.8rem,16px)] [color:#4a4f63]"><a href={href} className="[color:var(--purple)] [text-decoration:underline]">Go to {label}</a></p>
    </main>
  );
}
