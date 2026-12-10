---
version: alpha
name: Grid + Glass
description: Calm architectural grid with glass details for a local glazing company. Light stone ground, blue-black ink, one glass-aqua accent, square-ish corners. Photos of real work are the hero; WhatsApp is always one tap away.
colors:
  primary: "#0A1A24"          # ink — text, dark sections, dark buttons
  on-primary: "#FFFFFF"
  secondary: "#4F5E66"        # ink-2 — secondary text
  tertiary: "#4CC3E6"         # aqua — primary actions, markers, stars
  on-tertiary: "#06121B"      # aqua-ink — text on aqua
  neutral: "#F1F2EE"          # bg — stone page ground
  ink-3: "#6B7A82"            # tertiary text, captions
  mist: "#DDE3E1"             # alternate sections, panels
  card: "#F8F8F5"             # cards on mist
  paper: "#FFFFFF"
  accent-text: "#1C6E8F"      # aqua family, dark enough for text and icons on light ground
  whatsapp: "#5BE08C"         # WhatsApp icon tint only
  placeholder: "#B7791F"      # draft placeholder underline (removed at launch)
  line: "rgb(10 26 36 / 0.12)"
  line-soft: "rgb(10 26 36 / 0.08)"
  dark-text: "#E6EEF2"        # body text on ink sections
  glass-dark: "rgb(10 26 36 / 0.42)"
  glass-light: "rgb(255 255 255 / 0.14)"
typography:
  display:
    fontFamily: Inter Tight
    fontSize: 5rem            # fluid: clamp(2.6rem, 5.6vw, 5rem)
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: -0.035em
  headline:
    fontFamily: Inter Tight
    fontSize: 3rem            # fluid: clamp(2rem, 3.4vw, 3rem)
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: -0.03em
  statement:
    fontFamily: Inter Tight
    fontSize: 2.6rem          # fluid: clamp(1.7rem, 3vw, 2.6rem)
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: -0.03em
  title:
    fontFamily: Inter Tight
    fontSize: 1.3rem
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: -0.02em
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: Inter
    fontSize: 1.1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Inter
    fontSize: 12.5px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.01em
  button:
    fontFamily: Inter
    fontSize: 14.5px
    fontWeight: 600
    lineHeight: 1
rounded:
  sm: 3px                     # everything: buttons, cards, photos, inputs
  md: 4px                     # segmented control track
spacing:
  page-pad: 24px
  wrap: 1360px
  header: 64px
  section: 120px              # fluid: clamp(80px, 9vw, 120px)
  section-tight: 88px         # fluid: clamp(56px, 7vw, 88px)
  card-pad: 24px
  control: 48px               # button and input height
  control-sm: 42px
  icon-square: 36px
motion:
  hover:
    duration: 400ms
    timingFunction: cubic-bezier(.22, 1, .36, 1)
  card-lift:
    duration: 500ms
    timingFunction: cubic-bezier(.22, 1, .36, 1)
  photo-zoom:
    duration: 1300ms
    timingFunction: cubic-bezier(.22, 1, .36, 1)
  glass-streak:
    duration: 1100ms
    timingFunction: cubic-bezier(.22, 1, .36, 1)
  reveal:
    duration: 900ms
    timingFunction: cubic-bezier(.22, 1, .36, 1)
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    height: "{spacing.control}"
  button-whatsapp:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    iconColor: "{colors.whatsapp}"
    rounded: "{rounded.sm}"
    height: "{spacing.control}"
  button-line:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    borderColor: "{colors.line}"
    rounded: "{rounded.sm}"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.sm}"
    padding: "{spacing.card-pad}"
  review-card:
    backgroundColor: "{colors.glass-dark}"
    textColor: "{colors.dark-text}"
    rounded: "{rounded.sm}"
  eyebrow:
    typography: "{typography.label}"
    textColor: "{colors.secondary}"
    markerColor: "{colors.tertiary}"
---

# DESIGN.md — Grid + Glass

The design system of this site. **Humans and AI agents read this before changing anything visual.** The YAML tokens above are the normative values; the CSS custom properties in `src/styles/tokens.css` must equal them, and `npm run check:design` fails the deploy when they don't (ADR-0012, ADR-0013). Format: [DESIGN.md by Google Labs](https://github.com/google-labs-code/design.md). Decision history: ADR-0005, ADR-0011, ADR-0012 in `specs/decisions/`.

## Overview

A site for a local glass company (cam balkon, ısıcam, duşakabin) in Istanbul, for homeowners who arrive from Google or an ad on their phone. It should feel **clear, calm and trustworthy, like an architect's portfolio, not a tech product**: a faint 4-column grid of hairlines, generous space, square-ish corners, real photos of finished work. Glass shows up as *details* — frosted panels over photos, a light streak crossing a photo on hover, a thin aqua marker — never as heavy effects everywhere. Every screen offers a next step (WhatsApp, call, price).

Audience: Turkish homeowners first, plus Arabic, Russian and English speakers on the home pages. Arabic is right-to-left.

## Colors

One accent, everything else neutral.

- **Ink (`primary`, #0A1A24):** a blue-black for text, the dark price band, dark buttons. Never pure black.
- **Stone (`neutral`, #F1F2EE):** the page ground — warmer and softer than white, makes photos glow.
- **Mist (#DDE3E1)** for alternate sections and panels; **Card (#F8F8F5)** for cards on mist.
- **Glass aqua (`tertiary`, #4CC3E6):** the only accent — primary button fill, eyebrow squares, stars, focus ring. Text on aqua is `on-tertiary`. For aqua-coloured *text or icons* on light ground use `accent-text` (#1C6E8F) for contrast.
- **WhatsApp green (#5BE08C)** only tints the WhatsApp icon. Never a background, never a second accent.
- **Placeholder (#B7791F)** only for the dashed underline on unconfirmed content (`.ph`); disappears at launch.

Contrast: body text ink on stone and mist passes WCAG AA; `ink-3` is for captions ≥ 12px only.

## Typography

**Inter Tight** for headings and numbers, **Inter** for body; **Noto Sans Arabic** replaces both for `lang="ar"`. All self-hosted (no Google Fonts requests). Headings weight 500, tight tracking (−0.03em; 0 for Arabic). Large sizes are fluid with `clamp()` — the token is the maximum. Russian H1/H2 are one step smaller because the words are longer. Body text stays 16px on phones (no zoom on inputs).

## Layout

- Max width `wrap` 1360px, side padding 24px.
- **4-column grid** (`.g4`, spans `.s2` `.s3`) → 2 columns ≤ 900px → 1 column ≤ 640px.
- **Hairlines** (`.lines`): page-wide vertical lines aligned to the grid columns; hidden ≤ 900px.
- Sections: `section` spacing, alternating stone / mist; at most one dark (ink) band per page plus photo bands.
- Must work at **375px with no horizontal scroll** and at 1440px. Use logical properties (`padding-inline-start`, `inset-inline-end`) so Arabic mirrors automatically.

## Elevation & Depth

Flat. Depth comes from **layering on photos**, not shadows: frosted glass panels (`backdrop-filter: blur(16–18px) saturate(1.4)`) with a 1px light border. The only shadow is the 1px one on the selected segment of the segmented control. Photos have **no colour wash, no vignette, no edge shading**; a dark gradient only behind text that sits on a photo.

## Shapes

`rounded.sm` 3px on everything: buttons, cards, photos, inputs, icon squares. The segmented-control track is 4px. No pills, no large radii, no circles except star icons.

## Motion & Micro-interaction

Slow and smooth, one easing (`cubic-bezier(.22, 1, .36, 1)`):
- Photo zoom to 1.05 on hover (1.3s) with a **glass streak** crossing the photo (1.1s) — the signature effect.
- Cards lift 6px; arrows slide 3–4px; nav links get an underline that grows from the start edge.
- Sections fade up once when scrolled into view (`.rv`); hero photo settles from 1.08 on load.
- Everything off under `prefers-reduced-motion`. No motion that delays reading or tapping.

## Voice & Content Strategy

Short, concrete, local. Speak like a trusted usta, not an agency: "Keşfe gelen ekip, montajı yapan ekiptir." Name districts and systems ("Katlanır cam balkon · Beylikdüzü"). Prices labelled as starting prices. **Never invent facts**: anything unconfirmed is a placeholder with `.ph`, stored in `src/data/site.ts` or `src/i18n/home.ts`. Buttons are verbs: "WhatsApp'tan yaz", "Fiyat al", "Ara". The four home page languages change together.

## Components

| Component | Class / file | Rule |
| --- | --- | --- |
| Button | `.btn` + `.btn-accent` (primary), `.btn-wa`, `.btn-line`, `.btn-mist`, `.btn-glass`, `.btn-light`, `.btn-sm` | 48px high (42 small); trailing arrow slides on hover; one primary per view |
| Eyebrow | `.eyebrow` | Small label above a heading with a 7px aqua square |
| Icon square | `.sq`, `.sq.line` | 36px square holding an arrow or icon |
| Photo | `Photo.astro`, `.photo` | Always through the component (WebP, sizes, lazy); zoom + streak inside `a`, `.card`, `.zoom` |
| Stepped hero | `.hero2`, `.stepp.st1/st2/st3` | Full photo; panels step up from the bottom; the tallest holds the quick price box |
| Segmented control | `.seg` | System picker (Katlanır / Sürme / Giyotin) |
| Service switcher | `.svc2`, `.svc-row` | Rows on the right; hover crossfades the photo on the left |
| Project slider | `.track`, `.proj`, `.arrows` | Scroll-snap row of 420px cards, district + system |
| Price band | `.dark`, `.prices3` | Three columns split by hairlines on ink |
| Steps | `.steps`, `.step` | Numbered, top rule, aqua icon square |
| Review card | `.reviews2`, `.rev` | Frosted dark glass over a full-width photo; real reviews only at launch |
| FAQ | `Faq.astro`, `.faq-list` | Mist panels; plus icon rotates when open; feeds FAQPage data |
| Contact tiles | `.contact2`, `.tile` | Tiles left, photo right |
| Footer wordmark | `.wordmark` | Outlined brand name, very large |
| Mobile bar | `.mbar` | Ara · WhatsApp · Fiyat al, fixed at the bottom ≤ 768px |
| Placeholder | `.ph` | Dashed amber underline; none left at launch |

New components reuse these tokens and classes. Add a row here when one is added.

## Do's and Don'ts

**Do**
- Let the owner's real photos lead; crop to 4:3 or 16:9, straighten verticals.
- Keep one primary action per screen and WhatsApp reachable from everywhere.
- Use tokens (`var(--…)`), never raw hex in components.
- Check 375px and 1440px, Turkish and Arabic, before calling a visual change done.

**Don't** (from the owner's and the project lead's feedback)
- Green together with light brown.
- Large rounded corners or pill buttons.
- Flat dark overlays, vignettes or edge shading on photos.
- Futuristic or "tech product / booking site" proportions.
- More than one accent colour; WhatsApp green as a background.
- Tailwind or a UI kit (ADR-0011); physical `left`/`right` properties (breaks Arabic).
