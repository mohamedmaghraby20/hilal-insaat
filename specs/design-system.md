# Design system — v2 "Delio grid + glass"

The visual rules for every page. Source of truth for values: the `:root` tokens in `src/styles/global.css`. Chosen 2026-12-09 after comparing two concepts (see ADR-0005).

## Principles

- **Architectural calm:** a 4-column grid with faint vertical hairlines, generous space, square-ish corners. Inspired by Delio (frameless glazing).
- **Glass details, not glass effects everywhere:** frosted panels over photos, a light streak that crosses a photo on hover, a thin aqua marker. Photos stay natural (no colour wash, no edge shading).
- **One accent:** glass aqua for primary actions and markers; everything else is ink, stone and mist.
- **Conversion is always visible:** a primary button on every screen, WhatsApp one tap away.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#f1f2ee` | Page ground (stone) |
| `--mist` | `#dde3e1` | Alternate sections, panels, FAQ items |
| `--card` | `#f8f8f5` | Cards on mist |
| `--ink` | `#0a1a24` | Text, dark sections, dark buttons |
| `--ink-2` / `--ink-3` | `#4f5e66` / `#6b7a82` | Secondary / tertiary text |
| `--aqua` | `#4cc3e6` | Primary button fill, markers, stars |
| `--aqua-ink` | `#06121b` | Text on aqua |
| `--accent` | `#1c6e8f` | Aqua-family text and icons on light ground |
| `--wa` | `#5be08c` | WhatsApp icon only |
| `--ph` | `#b7791f` | Placeholder underline (draft only) |
| `--r` | `3px` | All corners |
| `--wrap` | `1360px` | Max content width (padding 24px) |
| `--font-h` | Inter Tight | Headings, numbers |
| `--font` | Inter (Noto Sans Arabic for `ar`) | Body |

## Type scale

`.h1` clamp(2.6rem → 5rem), line-height 1.02 · `.h2` clamp(2rem → 3rem) · `.h3` 1.3rem · `.statement` clamp(1.7rem → 2.6rem) · body 16px / 1.6 · small labels 12–13px. Headings weight 500, letter-spacing −0.03em (0 for Arabic). Russian H1/H2 one step smaller.

## Layout

- `.g4` — 4-column grid (2 columns ≤ 900px, 1 column ≤ 640px); `.s2` / `.s3` span 2 / 3 columns.
- `.lines` — the page-wide vertical hairlines, aligned to the grid; hidden ≤ 900px.
- Section padding: clamp(80px, 9vw, 120px). Alternate sections use `--mist`; one dark band (`.dark`) per page at most, plus photo bands.

## Components

| Component | Class / file | Notes |
| --- | --- | --- |
| Button | `.btn` + `.btn-accent` (primary), `.btn-wa`, `.btn-line`, `.btn-mist`, `.btn-glass`, `.btn-light` | 48px high, 3px corners, trailing arrow slides on hover |
| Eyebrow | `.eyebrow` | Small label with a 7px aqua square |
| Arrow square | `.sq`, `.sq.line` | 36px square holding an arrow/icon |
| Photo | `Photo.astro`, `.photo` | WebP, zoom + glass streak on hover inside `a`, `.card`, `.zoom` |
| Stepped hero | `.hero2`, `.stepp.st1/st2/st3` | Photo hero with panels stepping up from the bottom; the tallest holds the quick price box |
| Segmented control | `.seg` | System picker in the quick price box |
| Service switcher | `.svc2`, `.svc-row` | Rows on the right, photo crossfade on the left |
| Project slider | `.track`, `.proj`, `.arrows` | Scroll-snap row, 420px cards |
| Price band | `.dark`, `.prices3` | Three columns divided by hairlines |
| Steps | `.steps`, `.step` | Top rule, aqua icon square, numbered |
| Review card | `.reviews2`, `.rev` | Frosted dark glass over a full-width photo |
| FAQ | `Faq.astro`, `.faq-list` | Mist panels, plus icon rotates when open |
| Contact tiles | `.contact2`, `.tile` | Split section: tiles left, photo right |
| Footer wordmark | `.wordmark` | Outlined brand name, very large |
| Mobile bar | `.mbar` | Call · WhatsApp · Get a price, ≤ 768px |
| Placeholder | `.ph` | Dashed orange underline; removed at launch |

## Motion

Hover: image zoom 1.05 over 1.3s, glass streak 1.1s, card lift 6px, arrow slide 4px. Scroll: sections fade up once (`.rv`). Hero photo settles from 1.08 scale on load. All disabled under `prefers-reduced-motion`.

## Don'ts (from the owner's and user's feedback)

Green + light brown together · large rounded corners · flat dark overlays or edge shading on photos · futuristic or "tech product" proportions · more than one accent colour.
