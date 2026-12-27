# Rautia Samaj — Logo Usage Guide

**The mark:** "Rising R" — one unbroken stroke draws the R, with the sun
rising over it. Chosen 2026-12-27 from three concepts (B: Three stalks,
C: Samaj ring). Black master: `logo-concepts/concept-a-rising-r.svg`.

## Colours

| Use | Colour | HEX | RGB |
| --- | --- | --- | --- |
| R stroke | Terracotta (the site's `--terra`) | `#B4552D` | 180, 85, 45 |
| Sun dot | Gold (the footer's skyline gold) | `#C9A227` | 201, 162, 39 |
| One-colour | Ink | `#111111` | 17, 17, 17 |
| Reversed | White R, gold sun | `#FFFFFF` | 255, 255, 255 |

## Files

- `public/logo.svg` — colour symbol (terracotta R, gold sun)
- `public/logo-mono.svg` — one-colour ink symbol
- `public/logo-white.svg` — reversed (white R, gold sun, for dark)
- `public/favicon.svg` — colour symbol, the browser tab icon
- `public/apple-touch-icon.png`, `public/android-chrome-192.png`,
  `public/android-chrome-512.png` — app icons on a white tile
- `public/site.webmanifest` — PWA manifest pointing at the app icons
- `src/components/LogoMark.tsx` — the mark as an inline component; the
  R takes `currentColor` (so it inverts with the header), the sun stays gold

## Clear space and size

- Clear space: one sun-dot diameter (14 units) on all sides.
- Minimum size: 24 px on screen; the favicon cut holds at 16 px (the
  sun dot stays readable — tested at 64 / 32 / 16 px, greyscale and reversed).
- Lockup: the mark sits left of the wordmark "Rautia." with a 10 px gap,
  in the header and the footer. No other lockup exists yet.

## Backgrounds

- Light: colour or one-colour ink.
- Dark: reversed (white R, gold sun).
- Never put the colour version on a busy photograph — use the reversed
  version there.

## Misuse

- Don't recolour the sun, don't stretch or squash the mark, don't add
  shadows, outlines or gradients, don't place other elements inside
  the clear space, and don't redraw the R in another typeface.

## Trademark note

No trademark search has been done. Before using the mark commercially,
run a professional clearance search (and a reverse image search).
