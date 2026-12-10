// Compare the DESIGN.md tokens with the CSS custom properties in src/styles/tokens.css (spec 008, ADR-0013).
// Tokens come from the official linter's DTCG export (colours, spacing, rounded, typography). Its export has
// no motion section, so motion, and everything if the export fails, is read from the front matter directly.
// In tokens.css a property names the token(s) it implements:  --ink: #0a1a24; /* @token colors.primary */
// Exit 1 when a token has no property, a property names an unknown token, or a value differs.
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const DESIGN = 'DESIGN.md';
const CSS = 'src/styles/tokens.css';
const BIN = 'node_modules/@google/design.md/dist/index.js';
const GROUPS = ['colors', 'typography', 'rounded', 'spacing', 'motion'];

/* ---------- DESIGN.md front matter (small YAML subset: nested maps of scalars) ---------- */
function frontMatter(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) throw new Error('DESIGN.md has no front matter');
  const root = {};
  const stack = [{ indent: -1, obj: root }];
  for (const raw of m[1].split(/\r?\n/)) {
    const line = raw.replace(/\s+#(?=(?:[^"']|"[^"]*"|'[^']*')*$).*$/, ''); // drop trailing comments outside quotes
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const indent = line.search(/\S/);
    const kv = line.trim().match(/^([^:]+):\s*(.*)$/);
    if (!kv) continue;
    while (stack.at(-1).indent >= indent) stack.pop();
    const parent = stack.at(-1).obj;
    const [, key, val] = kv;
    if (val === '') { parent[key] = {}; stack.push({ indent, obj: parent[key] }); }
    else parent[key] = val.replace(/^["'](.*)["']$/, '$1');
  }
  return root;
}
const flatten = (obj, prefix, out = {}) => {
  for (const [k, v] of Object.entries(obj)) {
    const p = `${prefix}.${k}`;
    if (v && typeof v === 'object') flatten(v, p, out); else out[p] = String(v);
  }
  return out;
};

/* ---------- linter export → the same flat "path → value" form ---------- */
function fromExport() {
  if (!existsSync(BIN)) throw new Error(`${BIN} not found (run npm ci)`);
  const j = JSON.parse(execFileSync(process.execPath, [BIN, 'export', '--format', 'dtcg', DESIGN], { encoding: 'utf8' }));
  const dim = (d) => (d && typeof d === 'object' ? `${d.value}${d.unit}` : String(d));
  const col = (v) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(v.hex.slice(i, i + 2), 16));
    return `rgb(${r} ${g} ${b} / ${v.alpha ?? 1})`;
  };
  const out = {};
  const each = (grp, fn) => Object.entries(grp || {}).forEach(([k, v]) => { if (!k.startsWith('$')) fn(k, v.$value); });
  each(j.color, (k, v) => { out[`colors.${k}`] = col(v); });
  each(j.spacing, (k, v) => { out[`spacing.${k}`] = dim(v); });
  each(j.rounded, (k, v) => { out[`rounded.${k}`] = dim(v); });
  each(j.typography, (k, v) => { for (const [f, x] of Object.entries(v)) out[`typography.${k}.${f}`] = dim(x); });
  if (!Object.keys(out).some((p) => p.startsWith('colors.'))) throw new Error('export has no colours');
  return out;
}

/* ---------- normalisation, by the kind of token ---------- */
function colour(s) {
  s = s.trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1).join(',');
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+%?))?\s*\)$/);
  if (m) {
    const a = m[4] === undefined ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return [m[1], m[2], m[3]].map(Number).concat(Math.round(a * 1000) / 1000).join(',');
  }
  return `?${s}`;
}
const time = (s) => { const m = s.trim().match(/^([\d.]+)(ms|s)$/); return m ? `${parseFloat(m[1]) * (m[2] === 's' ? 1000 : 1)}ms` : `?${s}`; };
const nums = (s) => s.trim().toLowerCase().replace(/\s+/g, '').replace(/(^|[(,-])\./g, '$10.').replace(/(\d+\.\d*?)0+(?=\D|$)/g, '$1').replace(/\.(?=\D|$)/g, '');
const family = (s) => s.split(',')[0].trim().replace(/^['"]|['"]$/g, '').replace(/ Variable$/i, '').toLowerCase();
function norm(path, s) {
  if (path.startsWith('colors.')) return colour(s);
  if (path.endsWith('.fontFamily')) return family(s);
  if (path.endsWith('.duration')) return time(s);
  return nums(s);
}

/* ---------- tokens.css annotations ---------- */
function annotations(css) {
  const out = [];
  const re = /--([\w-]+)\s*:\s*([^;]+);\s*\/\*\s*@token\s+([^*]*?)\s*\*\//g;
  for (const m of css.matchAll(re)) {
    const paths = m[3].split('·')[0].split(',').map((p) => p.trim()).filter(Boolean);
    out.push({ prop: `--${m[1]}`, value: m[2].trim(), paths });
  }
  return out;
}

/* ---------- run ---------- */
const md = readFileSync(DESIGN, 'utf8');
const fm = frontMatter(md);
const fromFm = Object.fromEntries(GROUPS.filter((g) => fm[g]).flatMap((g) => Object.entries(flatten(fm[g], g))));
let tokens;
let source;
try {
  // The front matter decides which tokens exist (the export adds defaults such as letterSpacing 0px);
  // the export supplies their resolved values.
  const exported = fromExport();
  tokens = Object.fromEntries(Object.keys(fromFm).map((p) => [p, p in exported ? exported[p] : fromFm[p]]));
  source = 'linter export (+ motion from front matter)';
} catch (e) {
  tokens = fromFm;
  source = `front matter (linter export failed: ${e.message.split('\n')[0]})`;
}

const anns = annotations(readFileSync(CSS, 'utf8'));
const errors = [];
const seen = new Map();
for (const a of anns) for (const p of a.paths) {
  if (seen.has(p)) errors.push(`${p}: implemented twice (${seen.get(p)} and ${a.prop})`);
  seen.set(p, a.prop);
  if (!(p in tokens)) { errors.push(`${a.prop}: names unknown token ${p}`); continue; }
  const want = norm(p, tokens[p]);
  const got = norm(p, a.value);
  if (want !== got) errors.push(`${p}: DESIGN.md has ${tokens[p]}, ${a.prop} is ${a.value}`);
}
for (const p of Object.keys(tokens)) if (!seen.has(p)) errors.push(`${p}: no CSS custom property implements it`);

console.log(`check-design: ${Object.keys(tokens).length} tokens from ${source}; ${anns.length} annotated properties in ${CSS}`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n  ${errors.join('\n  ')}\n\nFix the CSS or DESIGN.md so they agree (ADR-0012).`);
  process.exit(1);
}
console.log('check-design: DESIGN.md and tokens.css agree.');
