# Uniminute_new_App

Fresh standalone workspace for Uniminute, created 2026-12-06.

This is a **new, separate workspace** — not the existing Uniminute in App_UIs.
Nothing was copied from that app's code here. No Flutter app has been
scaffolded yet. Connected 2026-12-06 to
[`GeltraxGT/uniminute_New`](https://github.com/GeltraxGT/uniminute_New)
(public, empty when connected) and the workspace folders were pushed
there as the first commit.

## How this differs from the existing Uniminute

| | This workspace | Existing Uniminute |
|---|---|---|
| Location | `~/workspace/Uniminute_new_App/` | `~/workspace/App_UIs/apps/Uniminute/` |
| Pushes to | [`GeltraxGT/uniminute_New`](https://github.com/GeltraxGT/uniminute_New) via `scripts/push-to-github.py` (GitHub API — plain `git push` never works for GT repos) | `GeltraxGT/App_UI` via `App_UIs/scripts/push-to-github.py` |
| Status | Empty workspace, specs only | Screens 1–2 pushed, screen 3 built locally (commit `720bc20`, not pushed yet) |

The other chat (`Parallel_SkillUI-Test`) is still working on completing
that existing App_UIs version — screens 4–21, with micro animations and
mock data. Keep the two separate unless you say to merge them.

## Source of truth

- Web reference repo (read-only, do not change): `~/workspace/Uniminute_Web_Only/`
  — campus food & grocery delivery, Go + templ + HTMX + Tailwind storefront
  in `Lamazon_website/`, HEAD `4776d15`.
- Spec copied here for reference: `specs/spec-uniminute.md` (510 lines,
  21 shopper screens in build order: Home → Stores → Store → Product →
  Search → Collection/Shop → Cart → Order placed → Login/Register →
  Account → Addresses → Settings → Orders → Order detail → Saved →
  Compare → Notifications → Help → Policies → Profile setup → 404).
- Design tokens copied here: `specs/DESIGN.md` — forest `#143E32`,
  lime `#C6EE63`, canvas `#F7F6F0`, surface `#FFFDF8`,
  Inter Tight + Instrument Serif. Service area: Lovely Professional
  University only. Delivery ETA: "12 mins". App version: 1.0.1.

## Layout

- `apps/` — Flutter app(s) that live here (empty for now)
- `docs/` — notes, decisions, QA reports
- `specs/` — specs for new work (spec + DESIGN.md copied in, code not copied)
- `assets/` — reference images / design assets

## Homepage — built 2026-12-06

Fresh Flutter scaffold from scratch in `apps/uniminute/` (not a copy
of the App_UIs screens). Home screen only, inspired frame-by-frame
by the Blinkit video the user sent — full analysis in
`docs/ANIMATION_ANALYSIS.md`.

- Typing search bar (hints cycle per season), rotating Travel Deals
  card (Power Bank / Luggage Scale / Laptop Backpack / Wipes),
  full theme morph on tab tap: All (light sky) → Christmas (dark
  green + gold, swaying ornaments) → Winter (icy blue, falling snow).
- Category grids + product rails per season: plum cakes at Christmas,
  hot cocoa in Winter. 4 generated product photos, 640 px, ~123 KB
  total (`assets/images/`).
- **Lag-free, no video:** every animation is code (timers, tweens,
  one 24-flake CustomPainter). No Lottie, no network images, no new
  dependencies. Verified: `flutter analyze` clean, `flutter test`
  6/6 green, `flutter build web` OK.

## Open question

Next screen after Home — Stores list, or Product detail?
