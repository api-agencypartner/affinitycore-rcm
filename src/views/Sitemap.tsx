'use client';
import { Eyebrow, SplitWords } from '../components/ui';
import { Link } from '../router';
import { PAGE_GROUPS as SITE_GROUPS, type SiteLink } from '../data/sitemap';
import '../styles/pages.css';

/* HTML sitemap: every public page, grouped like the nav. Plain links, no motion beyond the heading. */
const LIST = 'smap__list [display:grid] [grid-template-columns:repeat(auto-fill,_minmax(26rem,_1fr))] [gap:0.4rem_3.2rem] [margin-top:1.6rem] [@media(max-width:_640px)]:[grid-template-columns:minmax(0,_1fr)]';
const A = '[display:inline-flex] [align-items:center] [min-height:44px] [padding:0.4rem_0] [font-size:max(1.7rem,16px)] [line-height:1.4] [color:#4a4f63] [text-decoration:underline] [text-decoration-color:transparent] [text-underline-offset:0.3rem] [transition:color_0.3s,text-decoration-color_0.3s] [&:hover]:[color:var(--purple)] [&:hover]:[text-decoration-color:currentColor]';

const Links = ({ links }: { links: SiteLink[] }) => (
  <ul className={LIST}>{links.map((l) => <li key={l.to}><Link to={l.to} className={A}>{l.label}</Link></li>)}</ul>
);

export function SitemapPage() {
  return (
    <main className="lg page smap">
      <header className="lg-hero container">
        <div className="lg-hero__glow" aria-hidden />
        <Eyebrow>/ Sitemap</Eyebrow>
        <SplitWords as="h1" className="lg-hero__title" lines={['Find any page on the site.']} animateNow />
        <p className="lg-hero__intro">{SITE_GROUPS.reduce((n, g) => n + g.links.length + (g.sub ?? []).reduce((m, x) => m + x.links.length, 0), 0)} pages, grouped the way the menu is. Articles and case studies are listed on the <Link to="/blog" className="[color:var(--purple)] [text-decoration:underline]">blog</Link> and <Link to="/case-studies" className="[color:var(--purple)] [text-decoration:underline]">case studies</Link> pages. Jump to a section:</p>
        <nav aria-label="Sitemap sections" className="smap__jump [display:flex] [flex-wrap:wrap] [gap:0.8rem] [margin-top:0.8rem]">
          {SITE_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="[display:inline-flex] [align-items:center] [min-height:44px] [padding:0_1.6rem] [border-radius:999px] [background:#f4f0ff] [font-size:max(1.5rem,14px)] [font-weight:500] [color:var(--purple)] [transition:background_0.3s] [&:hover]:[background:#ece6ff]">{g.title}</a>
          ))}
        </nav>
      </header>
      <div className="smap__body container [padding:0_var(--gutter)_14rem] [@media(max-width:_1099px)]:[padding:0_2rem_8rem] [display:flex] [flex-direction:column] [gap:6.4rem]">
        {SITE_GROUPS.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`smap-${g.id}`} className="[scroll-margin-top:12rem] [padding-top:4rem] [border-top:1px_solid_var(--lav-border)]">
            <h2 id={`smap-${g.id}`} className="[font-weight:500] [font-size:3.6rem] [line-height:1.1] [letter-spacing:-0.08rem] [color:var(--ink-2)] [@media(max-width:_1099px)]:[font-size:2.8rem]">
              {g.title} <span className="[font-size:max(1.6rem,15px)] [font-weight:400] [color:#636673] [letter-spacing:0]">{g.links.length + (g.sub ?? []).reduce((n, s) => n + s.links.length, 0)}</span>
            </h2>
            <Links links={g.links} />
            {g.sub?.map((s) => (
              <div key={s.title} className="[margin-top:3.2rem]">
                <h3 className="[font-weight:500] [font-size:max(2rem,17px)] [color:var(--ink-2)]">{s.title}</h3>
                <Links links={s.links} />
              </div>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
