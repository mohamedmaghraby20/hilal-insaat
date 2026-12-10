# ADR-0013 — Official DESIGN.md linter for the token check

**Status:** Accepted
**Date:** 2026-12-10

## Context

Spec 008 requires a check that the tokens in `DESIGN.md` (ADR-0012) and the CSS custom properties can't drift apart. Google Labs publishes `@google/design.md`, a CLI that lints a DESIGN.md file (broken references, contrast of component pairs, section order, unknown keys) and exports its tokens (DTCG, Tailwind). It is at version **alpha**, and it cannot compare tokens with a CSS file.

## Decision

- Add `@google/design.md` as a **devDependency pinned to an exact version**.
- `npm run check:design` runs `designmd lint DESIGN.md` (fails on errors).
- It then runs `scripts/check-design.mjs`, which takes the linter's `export --format dtcg` output and compares each token with the matching custom property in `src/styles/tokens.css`. A trailing comment on each property names its token path.
- The check runs in the deploy workflow before the build.
- The front matter decides which tokens exist: the export adds defaults that DESIGN.md does not define (e.g. `letterSpacing: 0px` on body text) and has no motion section. So the script reads the front matter for the list of tokens and for motion, and takes the resolved values of everything else from the export.
- If the export fails or breaks, the script falls back to the front matter for every value (flat YAML maps only).

## Alternatives considered

- **Our own parser only, no dependency.** Smaller, but no linting of DESIGN.md itself; the user preferred the official tool.
- **Style Dictionary with a `tokens.json` source.** Too much build machinery for one website (see ADR-0012).
- **Generate the CSS from the linter (`css-tailwind`).** Outputs Tailwind `@theme`, against ADR-0011.

## Notes from implementation (2026-12-10)

Version 0.5.0. Lint on today's DESIGN.md: 0 errors, 12 warnings (non-standard component sub-tokens `iconColor`/`borderColor`/`markerColor`, the transparent `button-line` contrast pair, colours no component references). Warnings don't fail the check.

## Consequences

- Development only: nothing ships to the browser.
- DESIGN.md is linted on every deploy, and so are its references and contrast warnings.
- Alpha risk: an upgrade can change the CLI. Upgrades are deliberate (the version is pinned), and the fallback keeps the check working.
- On Windows the `designmd` bin is used, not `npx @google/design.md` (a known problem in its README).
