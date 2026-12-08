// After a build with BASE set, prefix root-relative links written by hand
// (href="/cam-balkon/") with the base path, so the site works in a subfolder
// such as https://user.github.io/repo/. Astro already prefixes its own assets.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const base = (process.env.BASE || '/').replace(/\/$/, '');
if (!base) process.exit(0);
const esc = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const re = new RegExp(`(href|action)="/(?!/|${esc}/)`, 'g');

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});
let n = 0;
for (const file of walk('dist')) {
  const html = readFileSync(file, 'utf8');
  const out = html.replace(re, (_, a) => { n++; return `${a}="${base}/`; });
  if (out !== html) writeFileSync(file, out);
}
console.log(`prefix-base: ${n} links prefixed with ${base}/`);
