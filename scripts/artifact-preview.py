"""Pack selected pages of a Next.js static export (built with NEXT_PUBLIC_BASE='') into a self-contained
artifact folder: relative asset paths, a <base> per page, full-page links between the packed pages,
and every other internal link sent to the live site."""
import os, re, shutil, sys, json
SRC, DST, LIVE = sys.argv[1], sys.argv[2], sys.argv[3]
PAGES = sys.argv[4].split(',')          # first page is also served as the root index.html
SKIP_APP = re.compile(r'^_next/static/chunks/app/(?!layout|page-|_not-found|not-found|' + '|'.join(map(re.escape, PAGES + [p.split('/')[0] for p in PAGES])) + r')')
shutil.rmtree(DST, ignore_errors=True)
files = {}
for root, _, fs in os.walk(os.path.join(SRC, '_next')):
    for f in fs:
        rel = os.path.relpath(os.path.join(root, f), SRC)
        if '/media/' in rel or SKIP_APP.match(rel): continue
        files[rel] = None
pub = {d for d in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, d)) and not d.startswith('_')} - set(PAGES)
# public asset folders that sit inside a page folder (e.g. blog/covers next to blog/index.html)
pub |= {f'{d}/{x}' for d in os.listdir(SRC) if os.path.isdir(os.path.join(SRC, d)) and not d.startswith('_')
        for x in os.listdir(os.path.join(SRC, d)) if os.path.isdir(os.path.join(SRC, d, x)) and not os.path.exists(os.path.join(SRC, d, x, 'index.html'))}
def text(p): return open(os.path.join(SRC, p), encoding='utf-8').read()
# find media and public files referenced by the pages and the kept JS/CSS
blob = ''.join(text(p) for p in files if p.endswith(('.js', '.css'))) + ''.join(text(f'{p}/index.html') for p in PAGES)
media = {'_next/' + m for m in re.findall(r'(static/media/[\w.\-]+)', blob)}
publics = {m for m in re.findall(r'/((?:%s)/[\w./\-]+\.(?:svg|png|webp|jpg|ico|mp4))' % '|'.join(map(re.escape, pub)), blob)}
for f in ['favicon.ico', 'icon.svg', 'apple-touch-icon.png']:
    if os.path.exists(os.path.join(SRC, f)): publics.add(f)
publics = {p for p in publics if os.path.isfile(os.path.join(SRC, p))}
PAGE_RE = '|'.join(map(re.escape, PAGES))
def fix_js(s):
    s = s.replace('.p="/_next/"', '.p="nx/"')
    s = re.sub(r'(["\'`(])/_next/', r'\1nx/', s)
    for d in pub: s = re.sub(r'(["\'`])/(%s)/' % re.escape(d), r'\1\2/', s)
    return s
def fix_css(s): return s.replace('url(/_next/static/media/', 'url(../media/')
NAV = """<script>addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||e.defaultPrevented&&!a.dataset.pv)return;var h=a.getAttribute('href');if(!h||h[0]==='#')return;
if(/^https?:/.test(h)){e.preventDefault();e.stopImmediatePropagation();window.open(h,'_blank')||(location.href=h);return}
if(h[0]==='/'){e.preventDefault();e.stopImmediatePropagation();var m=h.match(/^\\/(%s)\\/?(#.*)?$/);location.href=m?document.baseURI+m[1]+'/index.html'+(m[2]||''):'%s'+h}},true)</script>""" % (PAGE_RE.replace('/', '\\/'), LIVE)
def fix_html(s, base):
    s = s.replace('<head>', f'<head><base href="{base}">' + NAV, 1)
    s = re.sub(r'(\\?["\'(])/_next/', r'\1nx/', s)
    for d in pub: s = re.sub(r'(\\?["\'])/(%s)/' % re.escape(d), r'\1\2/', s)
    s = re.sub(r'href="/(%s)/?"' % PAGE_RE, r'href="\1/index.html"', s)
    return s
os.makedirs(DST)
out = []
def put(rel, data=None, src=None):
    rel = rel.replace('_next/', 'nx/', 1); p = os.path.join(DST, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
    if data is None: shutil.copyfile(src, p)
    else: open(p, 'w', encoding='utf-8').write(data)
    out.append(rel)
for rel in files:
    s = os.path.join(SRC, rel)
    if rel.endswith('.js'): put(rel, fix_js(text(rel)))
    elif rel.endswith('.css'): put(rel, fix_css(text(rel)))
    else: put(rel, src=s)
for m in media: put(m, src=os.path.join(SRC, m))
for p in publics: put(p, src=os.path.join(SRC, p))
for i, pg in enumerate(PAGES):
    h = text(f'{pg}/index.html')
    put(f'{pg}/index.html', fix_html(h, '../' * (pg.count('/') + 1)))
    if i == 0: put('index.html', fix_html(h, './'))
size = sum(os.path.getsize(os.path.join(DST, f)) for f in out)
print(json.dumps({'files': len(out), 'MB': round(size / 1e6, 1)}))
