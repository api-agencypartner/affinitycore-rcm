// Build-time composite artwork; category, headline and brand logo are intentionally excluded.
// Uses sharp already installed by Next.js (normal npm ci with optional dependencies).
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const covers = require('../src/data/blog-covers.json');
const { layouts, icons } = require('../src/data/blog-cover-layouts.json');
const sourceDir = path.join(root, 'public', 'blog', 'cover');
const out = path.join(sourceDir, 'artwork');
const widths = { card: 1200, wide: 1920, og: 1200 };

// Read the literal article metadata, without importing browser code or executing article bodies.
function readTopics(file, declaration) {
  const filename = path.join(root, 'src', 'data', file);
  const source = ts.createSourceFile(filename, fs.readFileSync(filename, 'utf8'), ts.ScriptTarget.Latest, true);
  const variable = source.statements.filter(ts.isVariableStatement)
    .flatMap(s => Array.from(s.declarationList.declarations))
    .find(d => ts.isIdentifier(d.name) && d.name.text === declaration);
  if (!variable || !variable.initializer || !ts.isArrayLiteralExpression(variable.initializer)) {
    throw new Error('Expected literal article array: ' + declaration);
  }
  return Object.fromEntries(variable.initializer.elements.map(entry => {
    if (!ts.isObjectLiteralExpression(entry)) throw new Error('Expected article object in ' + declaration);
    const field = name => {
      const prop = entry.properties.find(p => ts.isPropertyAssignment(p) &&
        (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text === name);
      if (!prop || !ts.isStringLiteralLike(prop.initializer)) throw new Error('Missing literal ' + name + ' in ' + declaration);
      return prop.initializer.text;
    };
    return [field('slug'), field('topic')];
  }));
}

const topics = { ...readTopics('blog-posts.ts', 'NEW_FULL'), ...readTopics('blog-imported.ts', 'IMPORTED') };
const artwork = new Map();
for (const topic of Object.values(covers.topics)) artwork.set('topic-' + topic.icon, topic);
for (const [slug, override] of Object.entries(covers.articles)) {
  if (!Object.hasOwn(topics, slug)) throw new Error('Cover override has no article metadata: ' + slug);
  const topic = covers.topics[topics[slug]] || covers.topics.Billing;
  artwork.set('article-' + slug, { ...topic, ...override });
}

// Embedded PNGs make the SVG rasterization self-contained; only the final WebP is published.
const imageCache = new Map();
async function pngData(kind, key) {
  const file = path.join(sourceDir, kind, key + '.webp');
  if (!imageCache.has(file)) {
    imageCache.set(file, sharp(file).png().toBuffer().then(b => 'data:image/png;base64,' + b.toString('base64')));
  }
  return imageCache.get(file);
}

async function render(key, c, layout) {
  const s = layouts[layout];
  if (!covers.people[c.person] || !icons[c.icon]) throw new Error('Invalid artwork assignment: ' + key);
  const [aspect, fx, fwShare, scale = 1] = covers.people[c.person];
  const fw = s.fw * scale, pw = fw / fwShare, ph = pw / aspect;
  const top = s.head + ph >= s.h ? s.head : s.h - ph;
  const faceClear = s.circ[0] + s.circ[2] + 0.8 - fx * pw + 0.7 * fw;
  const left = Math.min(Math.max(s.face - fx * pw, faceClear), 97.5 - pw);
  const [dx, dy, dd] = s.disc, [cx, cy, cd] = s.circ;
  const [person, photo] = await Promise.all([pngData('people', c.person), pngData('photo', c.photo)]);
  const w = widths[layout], h = Math.round(w * s.h / 100);
  const iconSize = dd * .48;
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + w + '" height="' + h + '" viewBox="0 0 100 ' + s.h + '">',
    '<defs>',
    '<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2380"/><stop offset=".55" stop-color="#6a41f9"/><stop offset="1" stop-color="#8a7dff"/></linearGradient>',
    '<linearGradient id="streak"><stop offset="0" stop-color="#fff" stop-opacity=".72"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>',
    '<linearGradient id="disc" x1=".329" y1=".03" x2=".671" y2=".97"><stop offset="0" stop-color="#cdbfff"/><stop offset=".7" stop-color="#6a41f9"/><stop offset="1" stop-color="#3b2a8f"/></linearGradient>',
    '<clipPath id="photoClip"><circle cx="' + (cx + cd / 2) + '" cy="' + (cy + cd / 2) + '" r="' + cd / 2 + '"/></clipPath>',
    '</defs>',
    '<rect width="100" height="' + s.h + '" fill="url(#bg)"/>',
    '<rect x="' + (dx + dd / 2) + '" y="' + dy + '" width="' + (cx + cd / 2 - dx - dd / 2) + '" height="' + dd + '" fill="url(#streak)"/>',
    '<image x="' + left + '" y="' + top + '" width="' + pw + '" height="' + ph + '" preserveAspectRatio="none" xlink:href="' + person + '"/>',
    '<circle cx="' + (dx + dd / 2) + '" cy="' + (dy + dd / 2) + '" r="' + dd / 2 + '" fill="url(#disc)"/>',
    '<svg x="' + (dx + (dd - iconSize) / 2) + '" y="' + (dy + (dd - iconSize) / 2) + '" width="' + iconSize + '" height="' + iconSize + '" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">' + icons[c.icon] + '</svg>',
    '<image x="' + cx + '" y="' + cy + '" width="' + cd + '" height="' + cd + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" xlink:href="' + photo + '"/>',
    '</svg>',
  ].join('');
  const target = path.join(out, layout, key + '.webp');
  await sharp(Buffer.from(svg)).webp({ quality: 88 }).toFile(target);
  const actual = await sharp(target).metadata();
  if (actual.width !== w || actual.height !== h || actual.format !== 'webp') throw new Error('Unexpected artwork output: ' + target);
}

(async () => {
  for (const layout of Object.keys(layouts)) fs.mkdirSync(path.join(out, layout), { recursive: true });
  let count = 0;
  for (const [key, c] of artwork) {
    for (const layout of Object.keys(layouts)) {
      await render(key, c, layout);
      count++;
    }
  }
  console.log('Generated and checked ' + count + ' single-layer blog artwork images.');
})().catch(err => { console.error(err); process.exitCode = 1; });
