# 009 — Tasks

**Spec:** [spec.md](spec.md) · **Plan:** [plan.md](plan.md)

Work top to bottom. One task = one small, verifiable change. Tick when verified, not when written. Start after 008 is Done (both change `package.json` and `deploy.yml`).

- [x] T1 — Write `scripts/check-seo.mjs` (walk `dist/**/*.html`; for each page: title and description length in code points with entities decoded, H1 count, `<img>` without `alt`, empty-alt count, canonical, duplicate titles and descriptions; table output; exit 1 on a violation); add `"check:seo"` to `package.json` · verify: `npm run build && npm run check:seo` reports the audit's known failures (EN 84 / RU 81 / AR 71 titles, EN 169 / RU 163 descriptions) and exits 1; Astro writes empty alt as a bare `alt`, which the script counts as present and empty *(AC 4)*
- [x] T2 — Shorten the EN, AR and RU titles in `home.ts` (keyword part ≤ 42 characters; TR unchanged) · verify: `check:seo` shows every title ≤ 60 *(AC 1, 5)*
- [x] T3 — Shorten the EN and RU descriptions (TR and AR unchanged) · verify: `check:seo` shows every description ≤ 160 and no duplicates *(AC 1, 5)*
- [x] T4 — Add `alts` (hero, services ×5, guide ×4, contact) to the type and all four language blocks in `home.ts`; each describes what the photo shows, with no district · verify: build succeeds; the built home pages show 17/18 photos with text in all four languages (5 services + 4 guide entries each) *(AC 2, 5)*
- [x] T5 — `Home.astro`: pass `d.alts.*` to those 11 `Photo`s; the reviews background keeps `alt=""` · verify: `read_page` on `/`, `/en/`, `/ar/`, `/ru/` shows alt text in the page's language; `check:seo` empty-alt count = 1 on each home page *(AC 2)*
- [x] T6 — `robots.txt.ts`: build the sitemap URL with `import.meta.env.BASE_URL` · verify: after `npm run build:pages`, `dist/robots.txt` reads `…/cam-sitesi/sitemap-index.xml`; with a plain `npm run build` it reads `/sitemap-index.xml` *(AC 3)*
- [x] T7 — `deploy.yml`: `npm run check:seo` step after `build:pages`, before the upload · verify: valid YAML; after push, the Actions run passes the step *(AC 4)*
- [x] T8 — Preview check: `/cam-sitesi/robots.txt` and its sitemap URL return 200 (checked by serving the `build:pages` output under `/cam-sitesi/` locally; the deployed preview updates on the next push); home pages at 375 and 1440 px in all four languages show no horizontal scroll (the shorter titles don't change the layout) · verify: HTTP 200 both; screenshots *(AC 3)*
- [x] T9 — `specs/seo/audit.md`: mark P1–P4 fixed (date, spec 009) · verify: the table reads fixed for P1–P4
- [x] Final — all acceptance criteria in spec.md ticked; roadmap R0.3 ticked; product.md unchanged (no change in scope); status set to Done
