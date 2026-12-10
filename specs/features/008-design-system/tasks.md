# 008 — Tasks

**Spec:** [spec.md](spec.md) · **Plan:** [plan.md](plan.md)

Work top to bottom. One task = one small, verifiable change. Tick when verified, not when written.

- [x] T1 — Baseline: build, record the built CSS size (bytes, raw and gzip), and take screenshots of `/`, `/ar/` and `/cam-balkon/` at 1440 and 375 px (as a computed-style fingerprint of every element, which is stricter than comparing pictures) · verify: numbers and 6 screenshots saved; noted in the T1 commit message or a scratch note
- [x] T2 — Split `global.css` into `tokens.css`, `base.css`, `layout.css`, `components.css`, rules moved verbatim in the same cascade order; `global.css` = font imports + the four imports in that order · verify: `npm run build` succeeds; a computed-style fingerprint of every element (and `::before`/`::after`) on those pages is identical to the T1 baseline; the sorted rule lines match the old file; screenshots match T1 at 1440/375, TR and AR *(AC 1, 4)*
- [x] T3 — Grep `src/` for "v2" labels and remove any left · verify: `grep -ri "v2" src/styles src/components src/layouts` finds no label *(AC 1)*
- [x] T4 — Add a token-path annotation to every existing property in `tokens.css` (`/* colors.primary */` …) · verify: every existing property carries an annotation; build output unchanged (comments stripped)
- [x] T5 — Add the missing token properties (on-primary, dark-text, glass-*, `--r-md`, spacing, typography size/weight/line-height/tracking, motion durations), annotated · verify: each DESIGN.md front-matter token path appears in exactly one annotation (manual count against DESIGN.md) *(AC 2)*
- [x] T6 — Swap raw values for the new properties only where the value is exactly the same (`.dark` text, `clamp()` maxima, button and control heights, transition durations, `.seg` radius …) · verify: computed-style fingerprint of 8 pages × 2 widths identical to the baseline; CSS size ≤ baseline + 2 KB raw (36 522 → 37 859 bytes, +1 337; gzip 8 661 → 9 005) *(AC 4, 5)*
- [x] T7 — Install `@google/design.md` as a devDependency at an exact version; add `"lint:design": "designmd lint DESIGN.md"`; fix any lint **errors** in DESIGN.md (warnings listed, not fixed unless trivial) · verify: `npm run lint:design` exits 0 on Windows; `package-lock.json` updated
- [x] T8 — Write `scripts/check-design.mjs`: read the `designmd export --format dtcg` output; parse the `tokens.css` annotations; normalise values; report missing, unknown or different tokens; exit 1 on any. The export has no motion section and adds default letterSpacing values, so the front matter decides which tokens exist and supplies motion; the export supplies the resolved values; the front matter is the full fallback · verify: passes on the current files *(AC 2, 3)*
- [x] T9 — `"check:design": "npm run lint:design && node scripts/check-design.mjs"` · verify: change one hex in `tokens.css` → fails, naming the token; delete one property → fails as missing; revert → passes *(AC 3)*
- [x] T10 — `deploy.yml`: `npm run check:design` step after `npm ci`, before `build:pages` · verify: the YAML is valid (indentation checked); after push, the Actions run shows the step passing before the build *(AC 3)*
- [ ] T11 — Constitution 7.2 amendment → `src/styles/tokens.css` (v1.1, dated, with the reason); **wait for the user's approval** before committing it · verify: the user approves the text in chat
- [ ] T12 — Update the style-location references in `CLAUDE.md`, `README.md`, `HANDOFF.md` and the DESIGN.md intro · verify: `grep -r "global.css"` matches only the entry file and history (ADRs)
- [ ] T13 — Final checks: `npm run build` and `npm run build:pages` succeed; screenshots at 1440/375, TR and AR, match T1 with no horizontal scroll at 375; CSS size compared with the baseline · verify: every point passes *(AC 4, 5)*
- [ ] Final — all acceptance criteria in spec.md ticked; ADR-0013 status set as the user decided; roadmap R0.2 ticked; product.md unchanged (no change in scope); status set to Done
