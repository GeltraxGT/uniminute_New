# Uniminute — Flutter rebuild spec (shopper flow)

Source: `~/workspace/Uniminute_Web_Only/` (Go + templ + HTMX + Tailwind storefront, `Lamazon_website/`).
Read-only study — nothing was changed in the repo. All strings below are copied verbatim
from `templates/pages/*.templ`, `templates/components/`, `layouts/`, `site/site.go`,
`tailwind.config.js`, `DESIGN.md`, `shop/*.go`, and the backend seed
(`backend/seed.go`, `backend/seed_food.go`).

Target: phone-first Flutter, 390×844, Material widgets, mock data for now, a few generated
images later. One screen per push (see §6).

## Conventions used in this spec

- **Route** = the web route the Flutter screen replaces. Breadcrumbs are web-only — do NOT draw them.
- **Copy** in quotes is verbatim from the templates. Everything else is paraphrase.
- **(INVENTED)** marks anything not in the repo — do not present it as real data.
- Money: `₹` prefix, Indian grouping (₹1,20,000), paise omitted when whole (`Money()` in `shop/storefront.go`).
- Delivery ETA is a constant everywhere: **"12 mins"** (`shop.DeliveryETA`).
- Order reference: `UM-` + 8 chars, base32 alphabet `23456789ABCDEFGHJKLMNPQRSTUVWXYZ`, hash-derived — mock refs must look like `UM-7K2Q9X4R`, never sequential.
- App version: **1.0.1** (`tpl.AppVersion`).
- Service area: **Lovely Professional University** only (`ServiceableCities`; aliases: lpu, LPU Phagwara).

---

## 1. Screen inventory — shopper flow, in build order

### 1. Home — `GET /` (also `/?tab=<dept>`, `/?browse=1`)

Purpose: the storefront front door — discover campaigns, departments, nearby stores, saved items, products.

Sections top → bottom (phone):
1. **Service header** (forest gradient card, season ground): logo + wordmark "Uniminute"; delivery address row — "Choose delivery location" (guest) or "Home · <line>" / "Deliver to <address line>" with map-pin icon + chevron-down. Tap → address picker / `/addresses`.
2. **Search launch** (raised surface pill, search icon, arrow-up-right): placeholder cycles season hints, default "Search products, shops and more". Tap → `/search`.
3. **Department strip** (horizontal scroll, snap): "All" first (layout-grid icon), then one 74px tile per department — 54px disc (artwork photo, or store icon if none), 11px label on two lines. Selected tile = season-accent disc + tactile shadow + semibold strong label. Tap → `/?tab=<dept>` (department view) or `/shop?tab=<dept>`.
4. **Campaign deck** (auto-advance 6s, 12s for video; arrows + dots): one banner per campaign. Banner: tag pill (campaign category uppercased, or "THE LOCAL EDIT" fallback), title (editorial serif), subtitle, CTA pill (46px, white gradient). Fallback banner when no campaigns: title = department headline, subtitle "A considered edit from stores in your area.", CTA "Explore the edit". Tap → campaign target (collection/search/store). **Correction 2026-12-03 (comparison vs web `app.css` `.banner`): the banner is 260px tall on a phone, not 16:9 — an earlier draft of this spec said "16:9" and was wrong; the web stylesheet governs.**
5. **"Around you" shelf**: heading "Around you", subtitle "Fresh picks with a real saving". Horizontal rail of product cards.
6. **Per-department category sections** (only when tab = All; first 8 categories): each has a heading = the *department* name + a category tile grid (3 columns on phone, tiles aspect 0.73, artwork + name, e.g. "Men's outfit"). **Correction 2026-12-03 (comparison vs web `home.templ` `categorySection`): the web shows category tiles, NOT product rails — an earlier draft of this spec said "product rail" and was wrong; the web template governs.**
7. **"Stores near you" rail**: heading "Stores near you", subtitle "Local storefronts, one tap away". 260×116 cards: 84px image, name 16px semibold, tagline (muted), third line = map-pin + "Local delivery" (11.5px semibold, strong). If closed: the *tagline* line is replaced by "Closed today · back tomorrow" and "Local delivery" stays below. **Correction 2026-12-03 (comparison vs web `storeRail`): an earlier draft said "timer + 12 mins" on the third line — wrong; the web template governs.** Tap → `/store/{name}`.
8. **"Saved for later" shelf**: heading "Saved for later", subtitle "Your shortlist is waiting". Product rail (only when the user has saved items).
9. **"Discover local favourites"** (All tab) / **"Explore <dept>"** (department tab): product grid, 12 per page, "Show N more" button. Heading is editorial serif.
10. **Closing panel** (forest): "Local stores. Good things, close by." + lime back-to-top button ("Back to top").
- Empty state: "Nothing in <scope> yet" / "No shops open yet", button "Open your store" → `/seller`.
- Department headlines (cycle by atlas index, `DepartmentHeadline()`): "A little delight, close by." · "A fresher kind of everyday." · "Small upgrades, beautifully useful." · "Something thoughtful, waiting nearby." · "Your everyday feel-good edit." · "Make home feel more like home." · "A little play goes a long way." · "Snack, sip, repeat."

### 2. Stores list — `GET /stores` (also `?tab=<dept>`)

Purpose: browse every store, optionally filtered by department.
- ScreenHeader: "Stores near you" (or "<tab> stores").
- One surface row per store: 76px image, name 15px bold, tagline 2 lines muted, timer + "12 mins" ETA or "Closed today · back tomorrow", chevron-right. Tap → `/store/{name}`.
- Empty: "No stores in this category yet."

### 3. Store detail — `GET /store/{name}`

Purpose: one storefront — browse its menu/products, search inside it.
- Back button (top-left disc).
- Cover image: 160px tall, 24px radius, object-contain.
- Store name, 38px editorial serif. Tagline, 16px muted.
- If closed: amber banner "Closed today. Browse the menu and come back tomorrow to order."
- Chips: "Local delivery" (truck icon), "Online or cash" (wallet icon).
- Heading "Menu" (Food tab) or "Products" + "(N)".
- In-shop search field: "Search in <store>". Typing filters the sections live.
- Category links: "All items" + each section with count ("Thalis (4)") — desktop nav only (`hidden lg:flex`); on a phone the categories live ONLY in the Menu sheet. **Correction 2026-12-03 (comparison vs web `stores.templ`): an earlier draft of this spec listed category links as a phone screen element and the Flutter build showed them as an inline chip row — wrong; the web nav is hidden on phones and the sheet is the only phone category nav.**
- One section per category: section title + product grid (2-col).
- Empty search: "No matching items" / "Try a different item name or clear your search to browse this shop." / "Clear search" button.
- Floating "Menu" button (phone only, bottom-right): opens a category sheet with "Close".

### 4. Product detail — `GET /p/{id}`

Purpose: the buy decision — gallery, price, options, quantity, reviews, price comparison.
- Mobile top bar (forest): back button, search field "Search Uniminute", cart icon with count.
- Store link "Visit <store>" + review summary: "4.5 ★ (N)" or "No reviews yet".
- Product name, 16px semibold.
- Gallery: swipeable photos (max 480px tall), dots + prev/next arrows when >1 photo, discount disc on photo ("% off", 56px forest circle), heart top-right.
- Price row: total 28px editorial serif, struck "M.R.P. ₹X", peach badge "% OFF", "You save ₹X" (strong).
- Unit line: "From ₹X" (when options) or "N × ₹X each" (when quantity > 1).
- Availability line (strong): "Store closed today · opens again tomorrow" / "Availability confirmed at checkout" / "Currently out of stock" / "<N> available".
- Quantity stepper: minus (surface, greys at 1), count, plus (lime, greys at stock cap). At qty 1, minus becomes a red bin (removes).
- Option pickers: chips for choice options; colour swatches for colour options. **Nothing preselected** — Add button reads "Choose <option>" until all required options are picked.
- "About this product" (29px serif): description 16px/1.6 muted, max 65ch.
- "Customer reviews": stars + name + date ("2 Jan 2006") + text. Empty: "No written reviews yet. Reviews from completed orders will appear here."
- "Local vendors": "Compared with ₹X at <store>", "Compare all" → `/compare/{id}`. Vendor rows with price.
- Fixed bottom Buy Bar: "Add to Cart" (secondary) + "Buy Now" (primary; "Closed today" when closed). Buy Now adds, then goes to cart.

### 5. Search — `GET /search` (also `?q=`, `?tab=`)

Purpose: find products/shops by name, scoped to a department when set.
- Back button + rounded search field (floating label "Search products, shops" or "Search in <tab>", clear X when typed, autofocus when empty). Live results 250ms after typing stops.
- "In <tab>" chip with X to drop the scope.
- No query — hint board:
  - "Shop by department": department rows with icon discs.
  - "Shop by category" / "Browse <tab>": 78px circular faces (category photo).
  - "Popular right now" / "On offer right now": picks product grid.
- Results: "N result(s) for \"<q>\"" + sort dropdown (Best match / Price: low to high / Price: high to low / Biggest discount) + product grid.
- No results: "No products found" / "Try a different name or browse all departments." / "Browse all products" → `/search`.

### 6. Collection / Shop — `GET /shop` (also `?tab=`, `?category=`, `?sort=`, `?page=`, `?q=`); `GET /c/{name}` redirects to `/search?q={name}`

Purpose: the full catalogue for one department/category, with filters, sort, pagination.
- Toolbar: Sort dropdown (Relevance / Price: low to high / Price: high to low / Name A–Z) + "N products" count.
- Filters: category list ("All" + categories, selected = lime/50). Desktop = sticky sidebar; phone = bottom sheet opened by a "Filter" button, "Apply" to close.
- Product grid, 2 columns, 48 per page.
- Pagination: numbered circles, current = forest. (Phone: prefer "Show more" infinite-style — web uses numbered pages; decide at build.)
- Empty: "Nothing in <name> yet" / "Check back soon — new items are added regularly." or "Nothing here yet" / "No products match your filters. Try a different category or search." + "Browse all" → `/shop`.

### 7. Cart — `GET /cart`

Purpose: review the basket, pick address + payment, place the order. **There is no separate
checkout page** — `GET /checkout` redirects to `/cart`; checkout IS this screen's summary panel.
- ScreenHeader "My Cart".
- Empty: "Your cart is empty" / "Find something you love from stores near you." / "Start shopping" → `/`.
- "N item(s)" heading.
- Cart rows: 88px photo, store (12px muted), name 16px semibold (3 lines), chosen options (strong, "Name: Value · …"), struck MRP + peach "% OFF" badge if discounted, line total 20px; divider; "₹X each" + qty controls (minus → red bin at qty 1 to remove, plus lime, capped at stock).
- "Deliver to" card: name, "Line, City Pincode", phone; "Add address" → `/addresses/new` or "Change" → `/addresses`.
- "Order Summary" card: "Sub Total (N items)", delivery + extra charges (delivery row note "Arrives in about 12 mins"), divider, "Total" 27px editorial serif.
- Payment method: radio "Razorpay — Pay online" (default) / "Cash on Delivery — Pay on arrival".
- CTA button: "Continue with Razorpay · ₹<total>" (or "Placing your order…" while busy) / "Sign in to place order" → `/login?next=/cart` when signed out. Disabled with no address or short stock: "1 item is short on stock. Lower its quantity or remove it to place your order."
- Checkout error banner: "Your order was not placed" + message.
- Trimmed-stock toast: "Only some of \"<name>\" is left — we reduced it to what the shop has."

### 8. Checkout — Order placed confirmation — `GET /orders/placed?ids=...`

Purpose: confirm the order, show live status, collect push permission.
- Lime tick circle (80px) — or red alert circle + "Payment Issue" / "Try again later." when payment incomplete.
- "Your order is placed" / "Order placed successfully. This page updates automatically when the store or rider moves it forward."
- "Get live order updates" card: "We send order updates by email. Connect this device for store acceptance, rider pickup, and delivery notifications." + button "Turn on push notifications" / text "Push notifications are connected."
- Total card: payment label ("Cash on Delivery · due at the door" / "Razorpay · paid online") in colour, total 30px editorial serif, receiver address, clock + "Arriving in about 12 mins".
- One card per order (a multi-shop basket splits): "Order UM-…", "N × <item>", options, store, payment label, status + 4-step track, delivery code (24px, wide tracking) when live.
- "Track order" → `/orders/{id}`. "Continue shopping" → `/`.
- Polls every 5s while not delivered/rejected.

### 9. Login / Register — `GET /login` (+ `?next=`); `GET /register` redirects to `/login`

Purpose: sign in or create the account. **One flow — "Log in or sign up"**; there is no separate register screen.
- Backdrop: drifting product-photo marquee (3 rows of 104px tiles, pausable, still under reduced motion).
- Logo 96px. Tagline "Local choice. Global experience." Button "Browse the shop" → `/?browse=1`.
- Card "Log in or sign up" (or "Reset your password"):
  - Step email: "Email address", field "Enter email address", button "Continue".
  - Step code: "Verification code", field "Enter the 6-digit code", button "Verify code", "Resend code" / "Resend code in Ns". Also "Use password instead" (if the account has a password) and "Use a different email".
  - Step password: "Password", field "Enter password", button "Sign in". Links "Forgot password?" and "Email me a code instead".
  - Step reset: "Reset code" + "New password" ("At least 8 characters"), button "Set password and sign in", link "Back to password".
- Footer: "By continuing, you agree to our" / "Read our" + "Terms and Conditions" → `/policy/terms`, "Privacy Policy" → `/policy/privacy`.

### 10. Account — `GET /account`

Purpose: identity hub + shortcuts + latest order.
- Back button. ID chip (grey `#EDEDEA`) + role chips ("Seller" green `#DCEBD2` / "Buyer" blue `#E3ECF6`).
- Phone. Avatar 92px circle (or user icon). Name 24px extrabold ("Your account" when signed out). Email, or "Log in to view your complete profile" + "Continue" button → `/login?next=/account`.
- Tiles: "Your orders" → `/orders`, "Need help?" → `/help`.
- Latest-order expandable card: "Latest order · UM-…", status, "N × <item>", store, payment label, status track (or rejection/payment notice), "Open order".
- Menu card "Settings" → `/settings`.
- Section "Your information": "Order history (N)" → `/orders`, "Address book" → `/addresses`, "Saved items" → `/saved`, "Notifications · N new" / "Notifications" → `/notifications`.
- Section "Other information": "Share the app" (copies app link, toast "App link copied"), "About us" (dialog, title "Uniminute"), "Sell on Uniminute" / "Your store" → `/seller`.
- "Log out" — confirm dialog: "Log out?" / "You will need your email to sign back in. Your cart stays on this device." / "Log out".
- Footer: "Uniminute" + "Version 1.0.1". Bottom nav: Account selected.

### 11. Addresses — `GET /addresses`, `/addresses/new`, `/addresses/{id}/edit`

Purpose: manage delivery addresses; the form is part of this screen.
- List: ScreenHeader "Delivery addresses". One white card per address: icon by label (house / briefcase / map-pin), title "Home" / "Office" / "Other", default card ringed in text colour + chip "DELIVERING HERE", summary "Name · Phone · Line, City Pincode". Tap = set default. Pencil → edit, trash → delete with confirm "Delete address?\n\n<full address>".
- Empty: map-pin-off icon + "No saved addresses".
- Sticky "Add new address" button → `/addresses/new`.
- Form ("Add delivery address" / "Edit delivery address"): Full name; Mobile number (10-digit Indian, regex `[6-9][0-9]{9}`, +91 allowed); "Hostel and room, or block and shop"; "Save as" chips Home / Office / Other.
- Serviceability banner: green `#E8F5E9` "We deliver here" / "Porters reach this area in about 12 mins." OR red `#FDECEA` "Not available in your location" / "We do not deliver to <city> yet. We currently serve <cities>."
- "Where we deliver" city chips (Lovely Professional University).
- "Save address" button, disabled until complete. Errors one at a time: "Enter the recipient name." / "Enter a valid 10-digit Indian mobile number." / "Enter the hostel and room, or block and shop." / "We do not deliver to <city> yet."

### 12. Settings — `GET /settings`

Purpose: notifications, account links, preferences, about.
- ScreenHeader "Settings". Uppercase 11px section labels over white 20px-radius cards.
- NOTIFICATIONS: toggles Push notifications / Email offers / Order updates (save on flip); link "View notifications" → `/notifications`.
- ACCOUNT: "Saved addresses" → `/addresses`; "Online payments" ("Available at checkout") → `/cart`.
- PREFERENCES: "Language" ("English", no link); "Currency" ("INR (₹)", no link).
- ABOUT: "Privacy policy" → `/policy/privacy`; "Terms of service" → `/policy/terms`; "App version" (value 1.0.1, no link).

### 13. Orders — `GET /orders`

Purpose: order history list.
- ScreenHeader "Order history".
- Empty: package icon + "No orders yet".
- One white 20px card per order → `/orders/{id}`: "Order No. UM-…" + status chip (colour by stage: delivered `#1D4939`, rejected/payment-issue `#B93643`, picked/on-the-way `#2F6FED`, waiting/accepted `#E07B00`; chip bg = colour at 12% alpha); "N × <item>"; options; "<store> · <N min/hr/days ago>"; payment label; receiver address; rejection reason ("The shop said: <reason>" or "Cancelled by customer"); if live, delivery-code box ("Give this code to the rider", 26px, tracking 8px); divider; "Total" + ₹ price 18px.
- If delivered: "You reviewed this order" with stars, or "★ Rate this order" (lime/50 pill) → detail review form.
- Status labels: "Waiting for store acceptance" · "Accepted — being prepared" · "On the way" · "Delivered" · "Not accepted" · "Cancelled" · "Payment issue".
- Payment labels: "Razorpay · paid online" · "Razorpay · payment incomplete" · "Cash on Delivery · due at the door".

### 14. Order detail — `GET /orders/{id}`

Purpose: track one order, cancel it, review it after delivery.
- ScreenHeader "Order UM-…".
- Status panel: heading = status label; "Arriving in about 12 mins" while live; 4-step track Placed → Accepted → On the way → Delivered (icons receipt / chef-hat / bike / circle-check; done steps forest).
- OR payment-issue panel: "Payment issue" / "Your Razorpay payment was not completed, so the shop cannot accept this order yet. You have not been marked as paid." + "Try Razorpay again" → `/cart`, "Pay on Delivery" button.
- OR rejection notice: "You cancelled this order. Nothing was charged." / "The shop could not take this order." / "…: <reason>".
- Delivery-code card (while live): "Your delivery code", code 30px wide-tracked, "Read it out only when your order is actually handed to you. It is how the rider proves the delivery happened."
- "What you ordered" card: item, options, store, "N item(s)", divider, "Total paid online" / "Payment not completed" / "Total due on delivery" + display price 26px editorial serif, payment label.
- "Delivering to" card: address, or "No address recorded for this order."
- "Refresh status" button.
- "Cancel order" button + "You can cancel until the shop accepts it." — only while stage = received and not paid. Confirm dialog "Cancel this order?" with item/store/amount + "The shop has not accepted it yet, so nothing has been prepared. This cannot be undone." / "Keep order" / "Cancel order". If paid: instead "Need to cancel? Contact support with payment ID <id> so the refund can be tracked."
- If delivered, review form: "How was it?" / "Your review" ("Thanks! You can change it any time." / "Your stars help other shoppers, the shop and the rider."), "The product" stars + optional text, "The delivery" stars + optional text (only if a rider carried it), button "Submit review" / "Update review".
- Status re-reads every 20s.

### 15. Saved — `GET /saved`

Purpose: the wishlist.
- Header back disc + "Wishlist". (Note: bottom-nav label is "Saved", page title is "Wishlist".)
- Saved products in catalogue order, as product grid (quick-add for food/grocery).
- Empty: heart icon + "Nothing saved yet" / "Tap the heart on a product to keep it here." / "Explore products" → `/`.
- Bottom nav: Saved selected.

### 16. Compare — `GET /compare/{id}`

Purpose: same product at different stores, cheapest first.
- Header back disc + "Compare Prices".
- If comparison group (≥2 products): "Other <Group>" ("Same job, side by side. Cheapest first."), highlights checklist, rivals table (title, store, price, group attributes, derived values e.g. ₹/unit; winner bold in strong).
- Product header: 72px image, name 16px bold, category.
- Saving banner (if saving > 0, green `#E8F5E9`): "Save ₹<saving> by buying from <cheapest store>".
- "N local vendors" — vendor cards cheapest first: 42px store icon, name, "BEST PRICE" chip on cheapest, distance + time, price, "Add from <store>" button (cheapest = forest button, others = canvas button). Cheapest card ringed in strong.
- ⚠️ **Do NOT copy the template's distance/time arithmetic** (`1.2 + i*0.8 km`, `10 + i*4 mins`) — it is placeholder math, not real data (violates DESIGN.md truthfulness rules). Use real values or omit.

### 17. Notifications — `GET /notifications`

Purpose: order updates + review requests. **Real notification history is NOT implemented in the API yet** (README) — the honest screen is the empty state; the list below is the layout for when history exists.
- ScreenHeader "Notifications".
- Permission card by state:
  - default: "Turn on order updates" / "Your browser will ask for permission so we can tell you when a shop accepts your order and when the rider is on the way." + "Allow notifications".
  - granted: "Order notifications are on" / "We will tell you when the shop accepts or rejects an order, when a rider picks it up, and when delivery is complete."
  - denied (amber): "Notifications are blocked" / "Allow them for this site in your browser settings (the lock icon next to the address bar), then reload this page."
- Empty: bell-off icon + "No notifications yet" / "Order updates and review requests will show up here."
- List rows: lime/40 icon disc (star icon if title contains "review", else bell), title bold, unread = lime/18 bg + dot, body 3 lines, "N min/hr/days ago". Tap → target or `/account`.

### 18. Help — `GET /help`

Purpose: support contact, FAQs, policies.
- ScreenHeader "Help & Support".
- "Support information" card ("View published contact details") → `/policy/contact`.
- "Frequently asked" (5 FAQs, expandable in place):
  1. "Where is my order?" — "Your order appears on the order screen as soon as the store accepts it. You can track its progress from the Orders tab, and we email you when the rider picks it up."
  2. "How do I cancel an order?" — "You can cancel an order before the store accepts it, from the order screen. Once a store has accepted an order, you will need to call the store directly."
  3. "When do I get my refund?" — "Refunds are processed within 5–7 business days to the original payment method. Cash on delivery orders do not need a refund."
  4. "Can I change my delivery address?" — "You can change your delivery address for orders that have not been accepted yet. Once a store accepts your order, the address is locked in."
  5. "Why do prices differ between shops?" — "Each store sets its own price, so the same product can cost differently at different stores. We show you the cheapest option first, so you always get the best deal."
- "Policies" list (title + chevron → `/policy/{slug}`).
- Footer "Uniminute · 1.0.1".

### 19. Policies — `GET /policies`, `GET /policy/{slug}`

Purpose: legal/support documents.
- List: ScreenHeader "Policies". Rows by slug with icons: privacy → shield-check, shipping → truck, refunds → receipt, contact → mail, default → file-text. Slugs: `terms`, `privacy`, `shipping`, `refunds`, `contact`.
- Detail: ScreenHeader = policy title. "Last updated <2 January 2006>" if published. Body blocks: lines starting "## " are headings (15px extrabold); other paragraphs 13.5px/1.55 in `#3A3A3A`; list lines preserved.
- ⚠️ Policy bodies in the repo are **placeholders** (README B4 — publishing blocked until filled). Flutter mock bodies must be marked **(INVENTED)**.

### 20. Profile setup — `GET /profile/setup`

Purpose: first-run onboarding — build the user's "Uniminute card" in 5 steps.
- Header: brand "Uniminute" + "A little about you." Progress "Step N of 5" / "Ready to go", percent = 20% per step.
- Live preview card "YOUR UNIMINUTE CARD": front — "Uniminute", name or "Your name, right here.", email, phone, avatar 112px, interest label (default "Everyday shopper"), address or "Your neighbourhood. Your favourites." Back (shown on password step): "Just between us." / "•••• ••••" / "Your password never appears on your card." Note under card: "A little more you, with every step."
- Step 1 "Make it yours." / "Pick a world you love. Then choose a face for your card." — interest groups (17, §5) + avatar options ("This one's you?" / "N to choose from").
- Step 2 "What should we call you?" — Full name.
- Step 3 Mobile number — +91 prefix, 10 digits. "Enter 10 digits. +91 is added automatically for delivery updates and calls from your rider."
- Step 4 Password Optional — "At least 8 characters", "Or skip this. You can always sign in with an email code." If the account already has a password: "You already have a password. Keep going to add your address." Button "Skip for now" when empty.
- Step 5 Delivery address — "Hostel and room, or block and shop", city shown, Save as Home/Office/Other.
- Buttons: Back / "Continue" / "Create my card" / "Saving…".
- Success: avatar + check, "100% YOU.", "Your card is ready.", "Your profile is saved. Your neighbourhood is waiting.", "Start shopping" → next URL.

### 21. 404 / status — `GET /*` (unmatched)

Purpose: full-page error state (same pattern reused for other full-page states).
- Centred card: icon, title, message, action button. NotFound: "Page not found" / "That page doesn't exist. Maybe it moved, or the link is wrong." / "Go home" → `/`.

---

## 2. Phase 2 — name only, do NOT spec in detail

- **Seller** — `/seller` dashboard (`seller.templ`, 496 lines); `/seller/store` store form; `/seller/products/new` and `/seller/products/{id}` product form (`seller-product.templ`, 339 lines).
- **Delivery / rider** — `/delivery` dashboard + login/logout, pick/deliver (`delivery.templ`, 282 lines).
- **Admin** — `/admin` dashboard (1,607 lines); `/admin/{rest...}`; `/admin/login`, `/admin/logout`, `/admin/export`; `/admin/banners/new`, `/admin/banners/{id}`; `/admin/policies/{slug}`; `/admin/stores/{owner}/photos`; `/admin/editors`, `/admin/reports`, `/admin/security` (`admin-editors.templ`, `admin-reports.templ`, `admin-security.templ`).
- **Availability toggle** — daily ON/OFF availability, auto back ON at midnight IST (`availability.templ`, 25 lines; used by seller + rider dashboards).

---

## 3. Design tokens — verbatim

### Colours (`tailwind.config.js` — "lifted verbatim from the Flutter app")
| Token | Hex | Role |
|---|---|---|
| text | `#17221D` | primary text |
| muted | `#66716A` | secondary text |
| strong | `#1D4939` | emphasis / success green |
| track | `#E1E5DD` | dividers, borders |
| canvas | `#F7F6F0` | app background |
| surface | `#FFFDF8` | cards, sheets |
| forest | `#143E32` | primary brand, dark surfaces |
| lime | `#C6EE63` | accent / CTA highlight |
| peach | `#F58268` | discount badge, cart count badge |
| danger | `#B93643` | errors, out of stock |
| warning | `#9A5B12` | low stock, closed |
| price-old | `#8A8A8A` | struck MRP |
| img-ground | `#F0F1EB` | image placeholders |
| skeleton-a | `#F0F0E9` | skeleton start |
| skeleton-b | `#E5E8DF` | skeleton end |
| wash-strong | `#0D2119` | shadow ink |

Campaign palettes (background / action / action-foreground): Forest/Lime `#143E32` / `#C6EE63` / `#143E32`; Teal/Reef `#0E3B45` / `#7FE3D4`; Ink/Mist `#263244` / `#C8DBEE`; Indigo/Iris `#2A2160` / `#C3B6FF`; Berry/Blush `#5B1D3D` / `#F7B7D2`; Marigold/Maroon `#7A1F12` / `#F2B441` / `#4A1008`; Saffron/Amber `#7A2E12` / `#FFC46B` / `#4A1B08`; Cacao/Peach `#4A3029` / `#F7A38E`. Unknown colours fall back to forest.

### Typography
- **Inter Tight** — functional face (all UI text, buttons, prices in UI).
- **Instrument Serif** — editorial display face, regular weight, negative tracking: campaign titles, section headings, product names, store introductions, brand wordmark, large feature prices/totals.
- Type scale (tailwind, px / line-height / tracking / weight): title 22/28/-0.7/600; section 19/24/-0.6/600; title-small 16/20/-0.2/600; body 14.5/18/0.3; body-muted same in muted; label 14/18/0.15/600; small 12.5/16/0.2; price 17/21/-0.2/700; price-mrp 12.5/16; card-name 13/16.5/0.05/500; card-store 11/14/0.2; card-note 11.5/15/700; strip-label 11/1.15/0.1; header-addr 13.5/18/0.2; search-launch 15/0.2.
- Section headings 29–39px serif; campaign display up to 64px; supporting copy ≥15px; product descriptions 16px, ≤65ch measure.

### Spacing / radius / motion
- Gutters: 16 phone / 24 tablet / 32 desktop. Section gaps 44px phone. Max shell 1400, navbar 960, readable 620.
- Radii: 16 default, 12 small, 18 featured, 9 badge, 14 tile.
- Breakpoints: sm 480, md 700, lg 1024, xl 1200.
- Buttons min-height 46px; touch targets 48px; icon actions 40–44px circles; dividers 1px track.
- Shadows (ink `#0D2119`): surface `0 1px 2px rgba(13,33,25,.05), 0 8px 20px rgba(13,33,25,.08)`; raised `0 2px 4px rgba(13,33,25,.06), 0 12px 24px rgba(13,33,25,.10)`; tactile `0 1px 2px rgba(13,33,25,.05), 0 2px 8px rgba(13,33,25,.08)`; badge `0 2px 4px rgba(13,33,25,.1)`.

### Shared components (`components/ui/ui.templ`)
- **ActionButton**: 46px-min pill, rounded-full, tactile shadow, top-left highlight gradient. Primary = forest gradient, white text. Secondary = surface gradient, strong text.
- **TactileButton**: circular control, surface ground unless bg given, tactile shadow, sizes 38/40/44.
- **EmptyState**: icon + title + message + action button.
- **Stars**: ★ display; **StarInput**: tappable stars.
- **ScreenHeader**: back button + centred 17px bold title + 46px balance slot.
- Toast region + confirm/processing dialogs are global.

### Header / search / category strip / campaign patterns
- **Service header** (phone): forest gradient card with logo + "Uniminute" wordmark and the delivery-address row (map-pin + chevron). Desktop top bar (sticky forest bar with wordmark, delivery place, search, 4 destinations) is web-only — skip in Flutter.
- **Search launch**: raised surface pill; search icon left, arrow-up-right right; placeholder cycles season hints.
- **Department strip**: 74px tiles, 54px artwork disc, 11px label; selected = season-accent disc + tactile shadow.
- **Campaign deck**: 16:9 banner, auto-advance 6s (12s video), arrows + dots; tag pill, serif title, subtitle, 46px CTA pill.
- **Product card**: image above a fixed 112px meta block — name 13px/500 (1 line), price 17px/700 ₹, struck M.R.P. + lime "N% OFF" badge when discounted; stock note only for exceptions ("Store closed today" warning / "Out of stock" danger / "Only N left" warning, threshold ≤5). Heart = 27px disc in a 44px target (filled = red heart). Quick-add = 34px lime disc in a 44px target, only on products with no options; tick for 1.4s after add; grey when out of stock / store closed. Whole card links to `/p/{id}`.
- **Product grid**: 2 columns on phones; home loads 12 per step ("Show N more").
- **Bottom nav** (phone, floating): 72px tall, max 960px, surface card, raised shadow, 12px clear of edges. Destinations: Home / Cart (peach count badge) / Saved — or "My store" if the user has a store — / Account. Selected = 64×32 pill in season accent at 74%. Non-tab screens light Home.

---

## 4. Navigation map — shopper journey

```
Splash? (none in web — web lands on Home)
Home ─┬─ search launch ───────────────► Search ──► Product ──► Compare ──► (Add from store) ──► Cart
      ├─ department tile ─────────────► Home?tab=<dept>  (or Shop?tab=<dept>)
      ├─ campaign banner ─────────────► Shop / Search / Store (campaign target)
      ├─ "Around you" / category shelf / "Discover local favourites" card ──► Product
      ├─ "Stores near you" card ──────► Store ──┬─ product card ──► Product
      │                                         └─ in-shop search / category ──► (same page, filtered)
      ├─ "Saved for later" card ──────► Product
      ├─ "Show N more" ───────────────► (same page, more products)
      └─ bottom nav: Home | Cart | Saved | Account

Stores list ──► Store (as above)

Product ─┬─ "Visit <store>" ──► Store
         ├─ heart ──► Saved (adds)
         ├─ quick-add / "Add to Cart" ──► (stays; cart badge +1)
         ├─ "Buy Now" ──► Cart
         └─ "Compare all" ──► Compare ──► "Add from <store>" ──► Cart

Cart ─┬─ "Add address" / "Change" ──► Addresses
      ├─ "Sign in to place order" ──► Login?next=/cart ──► (back to Cart)
      └─ place order ──► Order placed (/orders/placed) ──► "Track order" ──► Order detail
                                                        └─ "Continue shopping" ──► Home

Login ─┬─ email → code → (signed in) ──► next URL (default /)
       ├─ email → password ──► next URL
       └─ "Forgot password?" ──► reset code → new password → (signed in) ──► next URL
       └─ "Browse the shop" ──► Home?browse=1

Account ─┬─ "Your orders" ──► Orders ──► Order detail
         ├─ latest order card ──► Order detail
         ├─ "Need help?" ──► Help
         ├─ Settings ──► Settings ─┬─ "Saved addresses" ──► Addresses
         │                         ├─ "Online payments" ──► Cart
         │                         └─ "View notifications" ──► Notifications
         ├─ "Order history (N)" ──► Orders
         ├─ "Address book" ──► Addresses
         ├─ "Saved items" ──► Saved
         ├─ "Notifications" ──► Notifications
         ├─ "Share the app" ──► (copies link, toast)
         ├─ "About us" ──► (dialog)
         ├─ "Sell on Uniminute" / "Your store" ──► Seller (Phase 2)
         └─ "Log out" ──► (confirm) ──► Login

Addresses ─┬─ tap card ──► (set default)
           ├─ pencil ──► Address form (edit)
           ├─ trash ──► (confirm delete)
           └─ "Add new address" ──► Address form (new) ──► (save) ──► Addresses

Order detail ─┬─ "Refresh status" ──► (reload)
              ├─ "Cancel order" ──► (confirm) ──► (cancelled state)
              ├─ "Try Razorpay again" / "Pay on Delivery" ──► Cart
              └─ delivered: review form ──► (submit/update review)

Saved ──► Product (tap card) / quick-add ──► Cart
Help ─┬─ "Support information" ──► Policy detail (/policy/contact)
      └─ "Policies" row ──► Policy detail (/policy/<slug>)
Policies list ──► Policy detail
Profile setup (after first login, when profile incomplete) ──► Step 1→5 ──► "Start shopping" ──► next URL
```

---

## 5. Mock data needed per screen

### Real seed data (use verbatim — `backend/seed.go`, `backend/seed_food.go`)

**Catalogue products (8):**

| ID | Name | Category | Tab | Price ₹ | Store | Notes |
|---|---|---|---|---|---|---|
| p1 | Brown Denim Jacket | Men's outfit | All | 1799 | Velora Store | "Washed denim jacket with a boxy fit and button front." Offer: Urban Threads ₹1699 |
| p2 | Grey Casual Shoe | Men Footwear | All | 999 | Velora Store | "Canvas low-tops with a cushioned insole." |
| p3 | Wireless Headphones | Audio | Electronics | 2499 | GadgetHub | "Over-ear bluetooth headphones, 30-hour battery." Offer: TechnoWorld ₹2299 |
| p4 | Smart Watch | Wearables | Electronics | 4499 | TechnoWorld | "Fitness tracking, heart rate, 7-day battery." |
| p5 | Fresh Milk 1L | Dairy | Grocery | 68 | Nature Fresh | "Full-cream milk, pasteurised." Offers: FreshMart ₹66, Daily Basket ₹70 |
| p6 | Veg Biryani | Biryani | Food | 249 | Spice Kitchen | "Basmati rice layered with spiced vegetables." |
| p7 | Premium Gift Hamper | Hampers | Gifts | 1299 | Wrap & Give | "Chocolates, candles and a handwritten card." |
| p8 | Matte Lipstick | Makeup | Beauty | 599 | GlowUp | "Long-wear matte finish, eight shades." |

Image URLs are the Unsplash links in `seed.go` (e.g. p1 `photo-1551028719-00167b16eac5?w=400`). For Flutter mock, either reuse these URLs or generate images later — do not invent new product names.

**Shops (6):** Velora Store — "Trendy fashion, up to 40% off" (All); GadgetHub — "Latest electronics & audio" (Electronics); FreshMart — "Farm-fresh groceries daily" (Grocery); Spice Kitchen — "Hot meals in 30 min" (Food); Wrap & Give — "Gifts for every occasion" (Gifts); GlowUp — "Skincare & makeup essentials" (Beauty). Rival stores named only in offers: Urban Threads, TechnoWorld, Nature Fresh, Daily Basket.

**Food stores (real menus, 226 dishes total):**
- **Pure Bites** — "Bite into happiness". Sections: Thalis (PB Special Thali ₹129, Normal Thali ₹99, Lacha Parantha Thali ₹110, Roti Sabzi Thali ₹89); Combos (Chana ₹79, Kadi ₹89, Paneer ₹99, Rajma ₹79, Mix Veg ₹79, Soya Champ ₹89, Dal Makhani ₹99); Breakfast (Chana Bhatura ₹99, Aloo Parantha ₹39, Gobhi Parantha ₹39, Paneer Parantha ₹60, Bread Pakora ₹79); Main Course (Dal Makhani Half ₹99 / Full ₹135, Kadhai Paneer Half ₹129 / Full ₹179, Shahi Paneer ₹129/₹179, Palak Paneer ₹149); Biryani (Veg ₹119, Hyderabadi ₹139, Paneer ₹139); Burgers (Aloo Tikki ₹69, Double Cheese ₹119, Paneer Tikki ₹129); Sandwiches; Wraps; French Fries; Pasta; Mojitos; Frappes; Shakes; Hot Beverages; Extras. Full list in `backend/seed_food.go`.
- **Khana Khajana** — "Chaat, chinese and tandoor". Sections: Mehar's Special (Bun Samosa ₹50, Samosa Chaat Single ₹50 / Double ₹80, Special Cholle Tikki Chaat ₹100, Royal Creamy Bhalla ₹120, Patty Kulcha Maida ₹200 / Atta ₹230); Gol Gappe & Chaat (Pani Wale Gol Gappe 5 pcs ₹50); All Day Breakfast; Chinese; Dosa; Sandwiches & Wraps; Momos & Soup; Rice Bowls (weekends); Pizza; Burgers; Fries & Thali; Shakes; Mocktails & Lassi; Hot Beverages. Full list in `backend/seed_food.go`.

**Departments / tabs:** from seed, tabs are All, Food, Grocery, Electronics, Gifts, Beauty. Departments in the live app come from API top-level categories; the atlas rules imply Grocery, Snacks & Drinks, Stationery & Games, Home & Cleaning, Beauty, Gifts, Electronics, Food. **(INVENTED if the Flutter mock hard-codes a department list beyond the seed tabs — mark it.)**

**Cities:** Lovely Professional University only.

**Profile-setup interests (17):** Gym enthusiast; Foodie; Student; Tech enthusiast; Gamer; Skincare lover; Coffee lover; Book lover; Music lover; Artist; Sports fan; Fashion enthusiast; Plant lover; Pet lover; Night owl; Everyday shopper (default); Anime fan (sub-avatars: Fantasy, Shonen, Magical girl, Cosplayer). Avatar files: `/static/images/avatars/<id>.png` (e.g. `gym-female`, `foodie-male`, `everyday-shopper`).

**FAQs:** 5 verbatim in §1.18. **Policy slugs:** terms, privacy, shipping, refunds, contact.

### Per-screen mock needs

| Screen | Mock data |
|---|---|
| Home | Departments (seed tabs), 2–3 campaigns **(INVENTED — no seed campaigns in repo; pick Forest/Lime + Berry/Blush palettes)**, stores (6), products (8 + food dishes for rails), saved items (subset of products), season hints for search placeholder **(INVENTED — cycle department headlines)** |
| Stores | 6 shops + 2 food stores; closed/open flags **(INVENTED — pick 1 closed, e.g. Wrap & Give)** |
| Store | Pure Bites / Khana Khajana full menus (real); cover images **(INVENTED — generate or reuse Unsplash)** |
| Product | 8 catalogue products + 2–3 food dishes as products; options: colour swatches (20 preset names/hexes in `shop/storefront.go`: black `#111111`, white `#FFFFFF`, red `#E53935`, blue `#1E88E5`, green `#43A047`, yellow `#FDD835`, pink `#EC407A`, purple `#8E24AA`, orange `#FB8C00`, brown `#6D4C41`, grey `#9E9E9E`, beige `#D7CCC8`, navy `#1A237E`, teal `#00897B`, maroon `#880E4F`, silver `#C0C0C0`, gold `#FFD700`, cream `#FFF8E1`, charcoal `#37474F`, coral `#FF7F50`); reviews **(INVENTED — 1–2 per product, e.g. "4.5 ★ (12)")** |
| Search | Same catalogue; hint board uses departments/categories; "Popular right now" = p3, p6, p1 **(INVENTED pick)** |
| Collection/Shop | Same catalogue, 48/page, sort + filter by category/tab |
| Cart | 2–3 seeded lines (e.g. Veg Biryani ×2, Fresh Milk 1L ×1); delivery charge — **amount is DB-driven (`checkout_charges`), no seed value in repo; mock decision needed, mark invented (suggest ₹25)** |
| Order placed | 1 mock order, ref `UM-…`, COD + Razorpay variants, delivery code **(INVENTED — 4–6 digits, e.g. "4821")** |
| Login/Register | No data; email/code/password steps only |
| Account | Mock user: name/email/phone **(INVENTED — e.g. "Aarav Sharma", aarav@example.com, +91 98765 43210)**; latest order = mock order from Cart |
| Addresses | 2 mock addresses **(INVENTED — "Home · Hostel B, Room 214, Lovely Professional University, Phagwara 144411" + "Office · …")**, one default |
| Settings | Version 1.0.1; toggles default on |
| Orders | 3 mock orders **(INVENTED refs/statuses — one delivered, one on the way, one waiting)** with real product/store names |
| Order detail | Same 3 orders, full detail; review form for delivered one |
| Saved | 2–3 saved products (subset of catalogue) |
| Compare | p5 (Fresh Milk 1L) — real offers: Nature Fresh ₹68, FreshMart ₹66, Daily Basket ₹70; p1 (Urban Threads ₹1699 vs Velora ₹1799); p3 (TechnoWorld ₹2299 vs GadgetHub ₹2499). Distances/times: **omit or mark invented** (see §1.16) |
| Notifications | Empty state is the honest screen (no history API). Mock 2 rows only if the builder wants to show the list layout — mark **(INVENTED)** |
| Help | 5 FAQs verbatim; policy list |
| Policies | Slugs + titles; bodies **(INVENTED — repo bodies are placeholders)** |
| Profile setup | 17 interests + avatars (real ids); mock user data |
| 404 | Static strings only |

---

## 6. Recommended screen-wise build + push order (one screen per push)

Push after each screen: build → verify (`flutter analyze`, widget tests for that screen, golden) → push that screen only → next screen. Never batch screens into one push.

1. **Home** (+ app shell: tokens, bottom nav, product card, mock data layer) — the foundation everything else reuses.
2. **Stores list**
3. **Store detail**
4. **Product detail** (gallery, options, qty, Buy Bar)
5. **Search** (hint board + live results + sort)
6. **Collection / Shop** (filters, sort, pagination)
7. **Cart** (lines, address card, summary, payment, place order)
8. **Checkout — Order placed confirmation** (`/orders/placed`)
9. **Login / Register** (one flow, 4 steps)
10. **Account**
11. **Addresses** (list + add/edit form)
12. **Settings**
13. **Orders**
14. **Order detail** (track, cancel, review)
15. **Saved** (Wishlist)
16. **Compare**
17. **Notifications**
18. **Help**
19. **Policies** (list + detail)
20. **Profile setup** (5 steps + card preview)
21. **404 / status screen** (small tidy-up push)

A watcher/compare subagent should check each pushed screen against this spec and the web templates (layout, copy, colours, spacing) before the next screen starts.

---

## 7. Ambiguities decided (and what is still open)

Decided while writing this spec:
- **No separate Checkout screen.** `GET /checkout` redirects to `/cart`; checkout is the Cart summary panel. "Checkout" in the build order = the `/orders/placed` confirmation screen (§1.8).
- **No separate Register screen.** `GET /register` redirects to `/login`; sign-up is the same email → code flow (§1.9).
- **`/c/{name}` is not a screen.** It redirects to `/search?q={name}`; the Collection screen is `/shop` with tab/category filters (§1.6).
- **Compare distances/times are fabricated in the template** and must not be copied into Flutter; use real values or omit (§1.16).
- **Notifications list is layout-only** until the API keeps history; ship the empty state honestly (§1.17).
- **Policy bodies are placeholders** in the repo; any Flutter body text is invented and must be labelled so (§1.19).
- **Departments are API-driven** in the web app; the Flutter mock hard-codes the seed tabs (All, Food, Grocery, Electronics, Gifts, Beauty) and marks any extra departments invented (§5).
- **Delivery charge has no seed value** (DB table `checkout_charges`); the mock must pick one and mark it invented (§5, Cart).
- **No campaigns, no season hints, no reviews in the seed** — all invented, marked (§5).

Still open (parent to decide before/at build):
- Destination path inside App_UIs (`Apps/Uniminute` per user instruction vs existing `apps/` layout) and the target GitHub repo for pushes.
- Image strategy: reuse the seed Unsplash URLs, or generate a few images locally (user said "few generated images").
- Pagination on phone for Shop: numbered pages (web) vs "Show more" (home pattern).
- Whether the Flutter app keeps the web's "My store" bottom-nav swap for sellers (Phase 2 touches it).
