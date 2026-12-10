# 008 — Plan

**Spec:** [spec.md](spec.md) · **Status:** Draft

## Approach

**Split the stylesheet.** `src/styles/global.css` is cut into four files:

| File | Holds |
| --- | --- |
| `tokens.css` | `:root` custom properties and the `:lang(ar)` font overrides |
| `base.css` | reset and element styles, type helpers (`.h1` … `.prose`), `.ph`, focus, `.sr-only`, `.skip`, reveal and reduced motion |
| `layout.css` | `.wrap`, `.section`, `.lines`, `.g4`, header, footer, mobile bar, responsive grid rules, RTL and Russian overrides |
| `components.css` | everything in the DESIGN.md component table (buttons, photo, hero, seg, services, slider, prices, steps, reviews, FAQ, tiles, CTA band, page hero, forms …) |

`global.css` stays as the entry point: the three font `@import`s, then the four files in this order. That way `Layout.astro` doesn't change, and Vite still produces one bundle. Rules move **verbatim and in their original cascade order**. Where a `@media` block mixes layout and component rules, it is split only if no two conflicting selectors change order; otherwise the whole block stays in `layout.css`.

**Tokens and the link to DESIGN.md.** The short property names used everywhere (`--ink`, `--aqua`, `--bg` …) stay. Each property gets a trailing comment naming the DESIGN.md token path(s) it implements:

```css
--ink: #0a1a24;   /* colors.primary */
--ease: cubic-bezier(.22, 1, .36, 1);   /* motion.hover.timingFunction, motion.card-lift.timingFunction, … */
```

The build strips comments, so this mapping costs no bytes, and it sits right next to the value it describes. The tokens that have no property today get one: `--on-primary`, `--dark-text`, `--glass-dark`, `--glass-light`, `--r-md`, `--section`, `--section-tight`, `--card-pad`, `--control`, `--control-sm`, `--icon-sq`, size/weight/line-height/tracking for each typography token, and the motion durations. A new property replaces a raw value only where the raw value is **exactly the same**, so computed styles do not change. Fluid sizes take the token as the `clamp()` maximum, as DESIGN.md says: `.h1 { font-size: clamp(2.6rem, 5.6vw, var(--display-size)) }`.

**The check.** `npm run check:design` runs `designmd lint DESIGN.md && node scripts/check-design.mjs`.
- The official linter (`@google/design.md`, ADR-0013) validates DESIGN.md itself and fails on errors such as broken `{token}` references.
- `check-design.mjs` runs `designmd export --format dtcg DESIGN.md` to get the resolved token values; the linter does the YAML parsing. It then reads the annotations in `tokens.css`.
- It fails with a readable list when a token has no property, an annotation names an unknown token, or the values differ.
- Values are normalised before comparing: lower case, leading zero, spaces in `rgb()`, `.4s` = `400ms`, and for fonts the first family with ` Variable` removed.
- Fallback: if the dtcg export turns out to be unusable, the script reads the front matter with a small parser for flat YAML maps (recorded in ADR-0013).

**CI.** `.github/workflows/deploy.yml` gets an `npm run check:design` step after `npm ci` and before `build:pages`, so drift stops a deploy.

**Alternatives considered**
- Our own parser, no dependency: the user chose the official linter. It is kept only as the fallback.
- Renaming every property to `--color-primary` style: churn in every file, and larger CSS.
- Alias properties (`--ink: var(--color-primary)`): doubles the declarations, about +1.5 KB.
- Generating `tokens.css` with `export --format css-tailwind`: it outputs a Tailwind `@theme` block, against ADR-0011.

## Constitution check

| Article | How this plan respects it |
| --- | --- |
| 1 Truthful content | No content changes |
| 2 SEO first | Page HTML is unchanged |
| 3 Performance | Still one CSS bundle and no client JS; growth ≤ 2 KB raw, as the amended spec allows |
| 4 Accessibility | Colours and contrast unchanged; the linter's `contrast-ratio` warnings are reviewed |
| 5 Conversion | No change |
| 6 Languages | `:lang(ar)`, `[dir='rtl']` and `:lang(ru)` rules move intact; logical properties are kept |
| 7 Design | Delivers 7.1. **7.2 needs an amendment**: it names "the top of `src/styles/global.css`"; the new text points to `src/styles/tokens.css` (constitution v1.1, dated, with the reason) |
| 8 Privacy / hygiene | No secrets; CI fails before deploy on drift, so `main` stays deployable |

## Files

| File | Change |
| --- | --- |
| `src/styles/tokens.css`, `base.css`, `layout.css`, `components.css` | New: the split, plus annotations and new token properties |
| `src/styles/global.css` | Becomes font imports + the four imports |
| `scripts/check-design.mjs` | New compare script |
| `package.json`, `package-lock.json` | `check:design` script; `@google/design.md` devDependency, exact version |
| `.github/workflows/deploy.yml` | `check:design` step before the build |
| `specs/constitution.md` | 7.2 amendment, v1.1 |
| `CLAUDE.md`, `README.md`, `HANDOFF.md`, `DESIGN.md` (intro line) | Point to `src/styles/tokens.css` and the four files |

## Risks

- The split changes cascade order → screenshot diff before/after at 1440 and 375 px, TR and AR.
- The alpha linter changes its CLI or output → exact version pin and the YAML fallback.
- `npx @google/design.md` misbehaves on Windows (its README warns about this) → the npm script calls the `designmd` bin directly.
- Lint warnings such as `orphaned-tokens` (e.g. `whatsapp`, which no component uses) → warnings don't fail the run; they're listed in the commit or PR.

## Verification

- Before any change: baseline screenshots of `/`, `/ar/` and `/cam-balkon/` at 1440 and 375 px, plus the size of the built CSS.
- After: the same screenshots match; no horizontal scroll at 375 px.
- `npm run check:design` passes; a deliberate one-character change to a hex value in `tokens.css` makes it fail (then reverted).
- A grep finds no `v2` label in `src/`.
- Built CSS size ≤ baseline + 2 KB.
- `npm run build` and `npm run build:pages` succeed.
