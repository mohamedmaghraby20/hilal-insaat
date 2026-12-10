# Constitution

The rules every spec, plan and change must respect. A plan names the articles it touches; a change that would break one needs an amendment here first (with the date and reason), approved by the project owner.

**Version 1.1 — 2026-12-10**

## 1. Truthful content

1.1 The site states only facts the business owner has confirmed. Anything else is a placeholder.
1.2 Placeholders live in `src/data/site.ts` or `src/i18n/home.ts`, never hard-coded in a page, and render with `class="ph"` (dashed underline).
1.3 No invented reviews, ratings, client names, certifications or numbers on a public, indexed page. Sample reviews exist only while the site is `noindex`.
1.4 Photos must show the owner's real work once he supplies them. Light AI clean-up (straighten, brighten, sky) is allowed; changing what was built is not.

## 2. SEO first

2.1 One page per service or intent, each aimed at one main search phrase from the keyword research.
2.2 Every page has a unique `<title>` (≤ 60 characters), a unique meta description (≤ 160), exactly one `<h1>`, and a canonical URL.
2.3 Structured data (JSON-LD) is generated from `src/data/` — never typed by hand into a page — and must match the visible content.
2.4 New pages appear in the sitemap automatically; nothing is hidden from crawlers except by the global draft `noindex`.
2.5 FAQ answers are short, factual and stand alone, so search engines and AI assistants can quote them.

## 3. Performance and quality

3.1 Static HTML; client-side JavaScript only where a feature needs it (price box, slider, menu), written as small inline scripts. No frameworks shipped to the browser.
3.2 Every photo goes through the `Photo` component (WebP, responsive sizes, lazy below the fold).
3.3 Fonts are self-hosted. No third-party scripts without a spec that justifies them.
3.4 Target: Lighthouse mobile Performance, SEO, Accessibility and Best Practices ≥ 90 on every page.
3.5 Mobile first: every change is checked at 375px (no horizontal scroll) and 1440px.

## 4. Accessibility

4.1 Text contrast at least 4.5:1 (3:1 for large text). Tap targets at least 44px.
4.2 Real `<a>` and `<button>` elements, labels on every input, `alt` on meaningful images (empty `alt` on decorative ones).
4.3 Motion respects `prefers-reduced-motion`.

## 5. Conversion

5.1 Every screen of the home page offers one clear next step; the primary action is WhatsApp with a pre-filled message in the page's language.
5.2 Phone and WhatsApp are reachable in one tap on mobile (the bottom bar).
5.3 Ads land on the page that matches the ad's topic; new campaign landing pages need a spec.

## 6. Languages

6.1 Turkish is the main language and the full site. English, Arabic and Russian cover the home page unless a spec extends them.
6.2 All home page text lives in `src/i18n/home.ts`; the four language blocks always have the same keys and are changed together.
6.3 Arabic is right-to-left: logical CSS properties only, arrows mirrored, no negative letter-spacing on Arabic text.
6.4 Language versions are linked with `hreflang`.

## 7. Design

7.1 The design system in `DESIGN.md` (repo root) is the reference; new components reuse its tokens, and its token values and the CSS custom properties must match.
7.2 Colours, fonts, radii, spacing and motion come from the tokens in `src/styles/tokens.css`; no one-off hex values. `npm run check:design` must pass (it runs before every deploy).

## 8. Privacy and repository hygiene

8.1 The repo is public. Client files, research and drafts stay in `private/` (gitignored). No secrets, tokens or personal data of customers in git.
8.2 `main` is always deployable: it builds without errors before every push. Deploys happen only through the GitHub Actions workflow.
8.3 Commit messages say what changed and why, and reference the spec (`spec 004`) when there is one.

## 9. Documentation

9.1 `HANDOFF.md` is the project's source of truth. Every piece of work updates it in the same commit (status, history, decisions, open items, date).
9.2 After `HANDOFF.md`, the project report doc is updated so it stays a correct learning record.
9.3 Documents use descriptive section names; features and decisions are referred to by name.

*Amended 2026-12-10: article 9 added.*
*Amended 2026-12-10 (v1.1): 7.2 points to `src/styles/tokens.css` and the token check, because the design-system feature split the stylesheet into tokens, base, layout and components. Approved by the project lead with the go-ahead to build the design-system and SEO-fixes features.*
