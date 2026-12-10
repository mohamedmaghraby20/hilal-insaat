// Check every built page against constitution article 2.2 (spec 009): title ≤ 60 characters,
// meta description ≤ 160, exactly one <h1>, a canonical URL, unique titles and descriptions,
// and an alt attribute on every <img>. Empty alt is allowed (decorative) and only counted.
// Run after a build:  npm run build && npm run check:seo
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = process.argv[2] || 'dist';
const MAX_TITLE = 60;
const MAX_DESC = 160;

if (!existsSync(DIST)) { console.error(`check-seo: ${DIST}/ not found — build first`); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .trim();
const len = (s) => [...s].length; // code points, so Arabic and Cyrillic count as characters
const attr = (tag, name) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
// A bare attribute (Astro writes alt="" as just `alt`) counts as present and empty.
const hasAttr = (tag, name) => new RegExp(`\\s${name}(?=[\\s=/>])`, 'i').test(tag);
const attrValue = (tag, name) => { const m = attr(tag, name); return m ? (m[2] ?? m[3]) : hasAttr(tag, name) ? '' : null; };

const rows = [];
const problems = [];
const titles = new Map();
const descs = new Map();

for (const file of walk(DIST).sort()) {
  const page = '/' + relative(DIST, file).split(sep).join('/').replace(/index\.html$/, '');
  const html = readFileSync(file, 'utf8');
  if (/http-equiv=["']?refresh/i.test(html)) continue; // redirect stubs
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const descTag = html.match(/<meta[^>]+name=["']description["'][^>]*>/i)?.[0];
  const desc = descTag ? decode(attr(descTag, 'content')?.[2] ?? attr(descTag, 'content')?.[3] ?? '') : '';
  const h1 = (html.match(/<h1[\s>]/gi) || []).length;
  const canonical = /<link[^>]+rel=["']canonical["'][^>]*href=/i.test(html) || /<link[^>]+href=[^>]+rel=["']canonical["']/i.test(html);
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const noAlt = imgs.filter((t) => attrValue(t, 'alt') === null).length;
  const emptyAlt = imgs.filter((t) => attrValue(t, 'alt') === '').length;

  const p = [];
  if (!title) p.push('no <title>'); else if (len(title) > MAX_TITLE) p.push(`title ${len(title)} > ${MAX_TITLE}`);
  if (!desc) p.push('no description'); else if (len(desc) > MAX_DESC) p.push(`description ${len(desc)} > ${MAX_DESC}`);
  if (h1 !== 1) p.push(`${h1} <h1>`);
  if (!canonical) p.push('no canonical');
  if (noAlt) p.push(`${noAlt} <img> without alt`);
  problems.push(...p.map((x) => `${page}: ${x}`));
  if (title) titles.set(title, [...(titles.get(title) || []), page]);
  if (desc) descs.set(desc, [...(descs.get(desc) || []), page]);
  rows.push({ page, title: len(title), desc: len(desc), h1, canonical: canonical ? 'yes' : 'NO', imgs: imgs.length, emptyAlt, ok: p.length ? '✗' : '✓' });
}
for (const [t, pages] of titles) if (pages.length > 1) problems.push(`duplicate title on ${pages.join(', ')}: "${t}"`);
for (const [d, pages] of descs) if (pages.length > 1) problems.push(`duplicate description on ${pages.join(', ')}`);

console.table(rows);
if (problems.length) {
  console.error(`check-seo: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-seo: ${rows.length} pages pass (title ≤ ${MAX_TITLE}, description ≤ ${MAX_DESC}, one h1, canonical, alt attribute, unique).`);
