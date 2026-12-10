# CLAUDE.md — cam-sitesi

Website for a glass company (cam balkon, ısıcam, duşakabin, cam korkuluk) in Esenyurt, Istanbul. Astro static site, Turkish first, EN/AR/RU home pages, deployed to GitHub Pages. Main goal: local Google ranking and turning visitors (from search and the owner's Google Ads) into WhatsApp messages and calls.

## How we work: spec-driven development

**No feature work without a spec.** Every change that adds or changes behaviour, content structure or design follows this loop:

1. **Specify** — `/spec <idea>` writes `specs/features/NNN-slug/spec.md`: the problem, user stories, acceptance criteria, out of scope. *What and why*, no code. Status: `Draft`.
2. **Clarify and approve** — open questions are answered by the user; the user sets status to `Approved`.
3. **Plan** — `/plan NNN` writes `plan.md`: how it will be built, files touched, risks, which constitution rules apply.
4. **Tasks** — `/tasks NNN` writes `tasks.md`: small, ordered, checkable steps, each with how to verify it.
5. **Implement** — `/implement NNN` works through `tasks.md` one task at a time, ticks each box, verifies, commits.
6. **Close** — status `Done`; update `specs/product.md` if the site's scope changed; record any lasting decision as an ADR in `specs/decisions/`.

## End-of-work rule (always)

At the end of **every** piece of work — feature, fix, decision or project change — before the final commit:

1. Update `HANDOFF.md` (the project's source of truth): Current Status, Project History row, Decisions Log, Open Items, *Last updated* date. Same commit as the work.
2. Tick the matching tasks in `specs/roadmap.md` and answers in `specs/client-inputs.md`.
3. Update the project report doc "Glass Company Website — Project Report & SEO Learning Guide" (https://claude.ai/artifact/2VyyJE3oFaPzBC8R3HrV6v) with what changed and anything worth learning from it.

Work is not done until these are updated. Use descriptive section names in documents; refer to features and decisions by name, not by number alone.

Exempt (no spec needed): typo fixes, dependency bumps, content swaps that replace a placeholder with the owner's real data, and fixes that restore behaviour a spec already describes. Say so in the commit message.

At the start of a session, read `HANDOFF.md`, then check `specs/roadmap.md` for the next unticked task. Before writing code, read: `specs/constitution.md` (rules that always apply), the feature's spec/plan/tasks, and `DESIGN.md` for anything visual. If the code and a spec disagree, stop and ask which one is right; never silently change a spec to match the code.

## Commands

```sh
npm run dev          # http://localhost:4321 (preview config "dev" in .claude/launch.json)
npm run build        # production build at domain root
npm run build:pages  # build under /cam-sitesi/ (what CI deploys)
npm run check:design # lint DESIGN.md + its tokens must equal src/styles/tokens.css (runs in CI)
npm run check:seo    # after a build: title/description length, one h1, canonical, alt on every page (runs in CI)
```

There is no test suite. Verification = `npm run build` succeeds + the page checked in the browser preview at 1440px and 375px (no horizontal scroll) + the specific acceptance criteria of the spec.

## Where things are

- `DESIGN.md` — the design system (tokens in front matter + rules); CSS values must match it
- `specs/roadmap.md` — what to do next, in order; `specs/client-inputs.md` — what is waiting on the owner
- `specs/seo/` — SEO audit and the ranking playbook (official sources)
- `specs/` — also constitution, product spec, feature specs, decision records (ADRs)
- `src/data/site.ts` — every business fact and all placeholder content; `src/i18n/home.ts` — home page text in tr/en/ar/ru
- `src/components/Home.astro` — the home page for all languages; `src/layouts/Layout.astro` — head, header, footer
- `src/styles/` — `tokens.css` (design tokens, each tagged with its DESIGN.md token), `base.css`, `layout.css`, `components.css`; `global.css` only imports them in that order. `npm run check:design` must pass
- `private/` — gitignored client files, research and design drafts. **Never commit, quote publicly, or move it into the repo.**

## Hard rules (details in specs/constitution.md)

- Never invent facts about the business. Unconfirmed content is a placeholder with `class="ph"` and lives in `site.ts` / `home.ts`.
- Sample reviews are placeholders only; they must never ship to a public, indexed site.
- Keep `noindex` on until the launch spec says otherwise.
- The four home page languages stay in step: a change to one language's text is made in all four.
- Arabic is right-to-left: use logical CSS properties (`padding-inline-start`, not `padding-left`).
- Commit messages end with the Co-Authored-By line given in the session; never commit `private/`, `.env` or `node_modules`.
