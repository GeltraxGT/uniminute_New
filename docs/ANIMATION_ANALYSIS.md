# Blinkit video — animation analysis (21.5 s, 576×1280)

Source: user screen recording + 3 stills, 2026-12-06.
Analysed frame-by-frame (1 fps extract in /tmp/blinkit-frames, not committed).

## What actually moves

| # | Animation | Where in video | How it works in our Flutter build |
|---|---|---|---|
| 1 | Search placeholder **typing** | 0:00 "houseparty" → "magazine" → "christmas tree" → "soup" → "moisturiser" → "stationery"; frames catch it mid-word ("christm") | `TypingSearchBar`: 55 ms/char timer, hold, fast wipe, next hint. Hints change per season. One timer, rebuilds only the Text. |
| 2 | Rotating deal card | 0:00 Power Bank ₹2,999→₹1,299, 0:01 Luggage Scale ₹499→₹296, 0:03 Laptop Backpack ₹2,100→₹999, 0:05 Disinfectant Wipes ₹149→₹136 | `RotatingDealCard`: 2.6 s timer, `AnimatedSwitcher` 300 ms fade, discount badge scale-pop, dot indicators. |
| 3 | **Full theme morph** on tab tap | 0:06 All (light sky) → Christmas (dark green + gold + red), 0:10 → Winter (icy blue). Header, banner, tiles, rails all change at once | `AnimatedContainer` 600 ms colour lerp on the whole page + tab underline slide + banner crossfade. No reload. |
| 4 | Christmas ornaments sway | Christmas banner: holly + baubles hang from the gold CHRISTMAS title | `_SwayingOrnament`: slow rotation ±0.09 rad, 2 s reverse-repeat, phase-shifted per ornament. Never a full spin. |
| 5 | Winter snowfall | Winter banner: snowman, "GET READY FOR WINTERS" | `_SnowPainter`: 24 dots, one CustomPainter, `RepaintBoundary`. Controller runs only in Winter. |
| 6 | Discount pills slide in | "Minimum 30% OFF" / "Up to 60% / 70% OFF" pills sit half-on the tile top edge | `_DiscountPill`: `SlideTransition` from Offset(0,-1), 350 ms, dark "Up to" + yellow "% OFF" split. |
| 7 | Category tiles stagger in | Grid changes on every tab tap | `TweenAnimationBuilder` per tile, 80 ms stagger, fade + 12 px slide-up. |
| 8 | Delivery time + surge | 15 min → 18 min at 0:16, surge notice slides in: "Place an order above ₹499 to avoid surge charge" | Surge pill pulses (1.2 s fade loop, tap to toggle); surge notice slides in above the header when on. Uniminute ETA is a constant 12 min (spec). |
| 9 | Product rail hearts | Plum cake / cocoa cards have heart icons top-right | Heart pops scale 1 → 1.35 → 1 on tap (`AnimationController` 220 ms, per card). |
| 10 | Coupon strip | ₹250 OFF ₹1999 / ₹550 OFF horizontal pills; SBI "Minimum 5% OFF" strip below the grid | Horizontal `ListView`, static pills — no animation needed, kept cheap. |
| 11 | Bottom nav | Home (yellow, selected) / Order Again / Categories / Print / purple "district" pill | Selected icon scales 1.15×, label bolds; right pill is Uniminute forest + lime "Stores". |

## Products shown, mapped per season

- **All / Travel Sale:** Power Bank, Luggage Weighing Scale, Laptop Backpack (photo: `backpack.jpg`), Disinfectant Wipes; tiles Luggage & Accessories, Fashion Basics, Backpacks, Munchies; rail Frequently bought.
- **Christmas:** Secret Santa Gifts, Trees & Santa Caps, Ornaments & Wreaths, Kids Toys & Games, Plum Cakes & Chocolates (photo: `plum_cake.jpg`), Christmas Party; rail Traditional holiday plum cakes.
- **Winter:** Winter Wear (photo: `winter_jacket.jpg`), Body Care, Lip & Eye Care, Cough & Cold, Heaters & Geysers, Chikki & Gajak; rail Hot coffee and cocoa (photo: `hot_cocoa.jpg`).

## Lag-free rules (why no video)

- **No video files at all.** The video the user sent is 6 MB for 21 s; a video background would cost that on every app start. Every "motion" above is code: timers, tweens, one CustomPainter.
- **Images: 4 local JPGs, 640 px, ~123 KB total** (was 5.7 MB as PNGs). `cacheWidth: 320` on every `Image.asset`.
- **One ticker per animated widget, disposed on unmount.** Snow runs only in Winter, sway only at Christmas.
- **Rails are `ListView.builder` with `cacheExtent: 400`** — only visible cards are built.
- **No Lottie / Rive / network images / GIFs.** No new dependencies were added.
- Season auto-detects by date (Dec = Christmas, Jan–Feb = Winter, else All); tabs override it.
