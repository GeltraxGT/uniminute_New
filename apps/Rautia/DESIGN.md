# DESIGN.md — Rautia

> **2026-12-27 — the public site was restyled to the Oui Will language**
> (monochrome, pinned hero, serif section titles, text-link CTAs,
> word-by-word lead reveals, black footer). The hero first used a
> tunnel of rings, then the village illustration as a full-bleed
> background. The warm-paper / Liquid Glass world below now describes
> the **admin portal only**, which kept it.
> Public-site rules live in the `.site-oui` block of `src/index.css`.
> SEO (same day, per the claude-seo skill): canonical + Open Graph +
> Twitter cards + JSON-LD in `index.html`, `robots.txt`, `sitemap.xml`,
> `llms.txt`, per-language meta descriptions. The canonical/OG URLs
> point at `geltrax69.github.io/Rautiasamaj/` — Pages must be turned on
> for that repo before they resolve. The logo lives in
> `logo-concepts/` (checkpoint, not shipped yet — the kit is built
> after the user picks a direction).
> Odisha touch (same day): a hand-drawn skyline of the state's temples
> and monuments in gold line art across the top of the black footer
> (`src/components/OdishaSkyline.tsx`, original drawing, no asset
> copied) — Jagannath shikhara with its flag and chakra, the Rajarani
> temple, the Dhauli stupa, the Mukteswara torana arch, the Konark
> wheel (24 spokes) and the Lingaraj temple, under the sun, birds and
> the waves. v2 refined the linework (two stroke weights, truer
> silhouettes). The sun turns slowly; the rest is still.
> Story text (same day): History, Lives, Beliefs and Needs were
> rewritten from the Wikipedia article "Rautia" on the owner's word;
> the earlier owner-supplied text (tribal militia, "lesser Rajput",
> festivals, missionary framing) was discarded. The facts strip is
> Wikipedia-only too. The hero standfirst now follows the article's
> introduction. The full article stays in the "From Wikipedia" section.
> Language switch (same day): changing language replays a short
> GSAP-style fade-and-rise (power3.out easing, transform + opacity
> only, no new dependency); the active language's underline slides in.
> Logo (same day): concept A "Rising R" was chosen. Kit in
> `public/logo*.svg`, `public/favicon.svg`, app-icon PNGs and
> `public/site.webmanifest`; the mark sits in the header and footer
> via `src/components/LogoMark.tsx`; usage guide in
> `logo-concepts/brand-guidelines.md`. Colours: terracotta `#B4552D`
> (the site's `--terra`) for the R, gold `#C9A227` for the sun.

World: warm paper seen through Apple Liquid Glass. A community record,
read in daylight — the ground is paper (#F7F3EA), the ink is warm black,
and the accents are terracotta (#B4552D), deep green (#2E4B3A) and a gold
hairline (#B98F2E). Glass is the pinned aesthetic for this redesign:
translucent panels with hairline light borders and soft depth, frosted
sticky bars, glass pills and buttons — the warm paper always showing
through. Restraint in chrome, warmth in the type.

## Tokens

- Surfaces: paper `#F7F3EA`, paper-deep `#EFE8D7`, raised `#FFFDF7`
- Text: ink `#1E1A14`, body `#3B352A`, muted `#6F675A`, faint `#8A8172`
- Lines: `#DDD3BF`, strong `#C9BC9D`
- Accents: terracotta `#B4552D` (action), green `#2E4B3A` (meetings),
  gold `#B98F2E` (rules, markers), gold-soft `#E8D9AC` (selection)
- Glass: `--glass-bg` 62% paper, `--glass-bg-strong` 80% paper,
  `--glass-border` white 0.65, `--glass-edge` ink 10% ring,
  `--glass-blur` 18px + saturate 1.4, `--glass-shadow` 0 8px 32px ink 10%
- Radius: 14px (content), 20px (glass panels), 999px (pills/buttons).
  Elevation: hairline light border + soft shadow, never a halo.
- Type: Fraunces 600/700 display (self-hosted via @fontsource), Inter
  400/600/700 body. Display clamp(2.6rem, 6vw, 4.1rem); H2
  clamp(1.75rem, 3.4vw, 2.25rem); body 1rem/1.7, measure 68ch.

## Rules (Impeccable craft floor)

- No eyebrow kickers above headings; the heading carries its own weight.
- No identical icon+heading+text card grids; festivals and prayer
  points are quiet hairline lists, meetings are a feature block plus a
  ruled past list. Facts are one continuous glass panel with hairline
  dividers, not four tiles. No glass-on-glass nesting: admin meeting
  rows are opaque ruled rows inside the glass panel.
- No gradient text, no hard offset shadows. Glass is the material, not
  decoration: text on glass keeps ≥ 4.5:1 (gold-soft countdown labels,
  darkened `#8A6D1F` section numbers, muted footer note).
- Icons are drawn SVG, one 1.7 stroke weight. No emoji, no glyphs.
- Contrast: body text ≥ 4.5:1 on paper and on glass.
- Motion: one authored moment per surface — sections fade and lift 14px
  once on entry; the hero image settles from 1.06 scale; buttons press
  to 0.97; toast slides/fades in 260ms. `prefers-reduced-motion` freezes
  all of it, and `prefers-reduced-transparency` falls back to opaque
  paper.
- States covered: hover, focus-visible, disabled, empty (no meetings /
  no media), error (wrong passcode, failed upload), loading (uploading).
- Browser surfaces themed: selection in gold-soft, focus rings in
  terracotta, tabular numerals on the countdown.

## Layout

- Max width 1080px, 20px gutters. Hero is a two-column grid (copy /
  illustration) collapsing to one column under 860px; facts are a
  four-column ruled strip collapsing to two, then one.
- Admin is Operate mode: stat row, tab bar, ruled rows, one form at a
  time. Nothing decorative competes with the task.
