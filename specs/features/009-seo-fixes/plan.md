# 009 — Plan

**Spec:** [spec.md](spec.md) · **Status:** Draft

## Approach

**P1, P2: titles and descriptions.** All edits go in `src/i18n/home.ts`, all four language blocks in the same commit. `Home.astro` builds the title as `${d.title} | ${d.brand}`, and the brand is still a placeholder (the Russian one, "Название бренда", is 15 characters). So the keyword part gets a budget of **≤ 42 characters**, which leaves room for `| <brand>` up to about 15 characters inside 60.

| Lang | Title (keyword part) | Description |
| --- | --- | --- |
| TR | unchanged (54 with brand) | unchanged (≤ 160) |
| EN | `Glass Balconies & Double Glazing \| Esenyurt` | shortened to about 153: "shower screens", "Istanbul's European side" |
| AR | `شرفات زجاجية وزجاج عازل \| إسنيورت` | unchanged (≤ 160) |
| RU | `Остекление балконов и душевые \| Эсеньюрт` | about 156: "душевые" in place of "душевые кабины" |

These are candidates; the final counts come from `check:seo` on the built pages.

**P3: alt text.** Each language block in `home.ts` gets a new `alts` key with the same shape (article 6.2): `hero`, `services` (5), `guide` (4), `contact`. `Home.astro` passes these to `Photo` instead of `alt=""`.
- The alt text **describes what the photo shows** (e.g. "Katlanır cam balkonlu apartman dairesi"), **without a district**. The photos are stock, so naming a district would be an invented fact (article 1). The audit's "system + district" form waits for the owner's own photos (spec 004 / roadmap R4).
- The reviews background photo stays `alt=""`: it is a decorative backdrop behind text.
- The services switcher photos sit inside an `aria-hidden` container. They get alt text for Google Images; screen readers still skip them, and the row links carry the text.
- The project cards keep their current alt (the item title).

**P4: robots.txt.** In `src/pages/robots.txt.ts`, the sitemap line becomes `new URL(`${import.meta.env.BASE_URL}sitemap-index.xml`, site)`. This is correct on the `/cam-sitesi/` preview and on a root domain.

**`npm run check:seo`.** `scripts/check-seo.mjs` is a Node script with no dependencies. It walks `dist/**/*.html` and prints one table row per page:
- title length (code points, entities decoded)
- description length
- `<h1>` count
- `<img>` without an `alt` attribute
- empty-alt count (information only)
- canonical present

It exits 1 on a violation: title > 60, description > 160, h1 ≠ 1, an `<img>` with no `alt` attribute, no canonical, or a duplicate title or description (article 2.2 asks for unique ones). In `deploy.yml` it runs after `build:pages`, before the upload.

**Alternatives considered**
- An SEO crawler package or Lighthouse CI: a dependency for what about 80 lines of regex over our own predictable HTML can do; Lighthouse stays a manual check at launch (004).
- Failing the check on empty `alt`: it can't tell decorative photos from content photos, so empty alt is reported, not failed.

## Constitution check

| Article | How this plan respects it |
| --- | --- |
| 1 Truthful content | Alt texts describe the stock photos and claim no locations or jobs |
| 2 SEO first | Implements 2.2 (title ≤ 60, description ≤ 160, one H1, canonical, unique) and checks it on every deploy; 2.4 sitemap reachable from robots.txt |
| 3 Performance | No client JS; the check is build-time only |
| 4 Accessibility | 4.2: alt on meaningful images, empty alt on decorative ones |
| 5 Conversion | No change |
| 6 Languages | Four language blocks edited together; Arabic text stays RTL |
| 7 Design | No visual change |
| 8 Privacy / hygiene | The check runs in CI before deploy |

## Files

| File | Change |
| --- | --- |
| `src/i18n/home.ts` | EN/AR/RU titles, EN/RU descriptions, `alts` in the type and in all 4 blocks |
| `src/components/Home.astro` | Pass `d.alts.*` to `Photo` |
| `src/pages/robots.txt.ts` | Base path in the sitemap URL |
| `scripts/check-seo.mjs` | New |
| `package.json` | `check:seo` script |
| `.github/workflows/deploy.yml` | `check:seo` step after the build |
| `specs/seo/audit.md` | Mark P1–P4 fixed |

## Risks

- The real brand name is longer than the budget → `check:seo` runs on every deploy and flags it when the brand arrives (004).
- Machine-quality AR/RU wording → native-speaker check (roadmap R7d).
- `deploy.yml` and `package.json` are also changed by 008 → implement 008 first, then 009 (roadmap order).

## Verification

- `npm run build:pages && npm run check:seo`: every page passes; output pasted in the commit or PR.
- Making one title longer than 60 characters makes the check fail (then reverted).
- On the `/cam-sitesi/` preview, `robots.txt` shows the prefixed sitemap URL, and that URL returns 200.
- In the browser at 375 and 1440 px, `/`, `/en/`, `/ar/`, `/ru/`: images have alt text in the page's language (`read_page`), and there is no horizontal scroll.
