<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Pasar Pagi — Agent Guide

Read this file before touching code. The visual system is in [`DESIGN.md`](DESIGN.md). This file covers architecture, business rules, flows, conventions, and verification. Keep both current when behavior or appearance changes.

## 1. What this project is

Pasar Pagi is a **portfolio/pitch prototype**, not a live store. It is a hyperlocal marketplace for kitchen needs in **Sleman and Kota Yogyakarta**: produce, spices, kitchen tools, cooking bundles, and a weekly market subscription request.

- Stage: **prototype**. No real order, payment, WhatsApp message, stock reservation, or seller onboarding.
- Audience: home cooks deciding what to cook today; buyers should understand where food comes from, who delivers it, and what is demo data.
- Primary path: choose location → browse/search → open product → add to cart → review per-seller totals → fill delivery details → open the portfolio notice instead of a real checkout.
- Current dataset: **28 products**, **8 sellers**, **4 categories plus “semua”**, **4 cooking packages**, **4 flash-price products**.
- Coverage: **Sleman** and **Kota Yogyakarta**. Location is client state, not a route.
- The interface language is **Indonesian**. Keep technical identifiers in English.

## 2. Stack and commands

| Item | Choice |
| --- | --- |
| Framework | Next.js **16.5** App Router, React **19.3** |
| Styling | Tailwind CSS **v4**, CSS variables, `tw-animate-css` |
| UI | shadcn/ui on Radix (`components/ui/`) |
| Motion | `motion` / Framer Motion **15** |
| Icons | Lucide React, re-exported through `components/icons.tsx` |
| Package manager | pnpm **12.15** |
| Output | static export to `out/` |

Useful commands:

```bash
pnpm install
pnpm dev                 # local development, normally http://localhost:3000
pnpm exec tsc --noEmit   # type check
pnpm lint                # eslint
pnpm build               # production build + static export to out/
python3 -m http.server 4173 -d out   # verify the exported site
```

There is no test script and no backend. A change is not done until `tsc`, `lint`, and `build` pass, and the relevant flow has been exercised in a browser at **1440px** and **390px**. Check `git diff --check` before leaving work.

The Next.js 16 generated notices at the top of this file are intentional. Do not remove them; `next dev` re-adds them.

## 3. Architecture and file map

```text
app/
  layout.tsx                 root HTML, font, metadata, PortfolioNoticeProvider
  page.tsx                   home composition + providers + CinematicScroll
  toko/[slug]/page.tsx       8 statically generated seller pages
  not-found.tsx              Indonesian 404
  globals.css                palette, Tailwind theme, base rules, utilities
  manifest.ts, robots.ts, sitemap.ts, icon.svg, apple-icon.png

components/
  marketplace-home.tsx       all home sections: hero, categories, seasonal rail,
                             flash prices, packages, subscription band, sellers,
                             catalogue, sell CTA
  site-header.tsx            announcement, sticky header, search, location, nav
  cart.tsx                   cart context, localStorage persistence, totals
  cart-sheet.tsx             cart drawer, per-seller checkout, validation
  product-dialog.tsx         product detail, quantity, cross-sell
  product-card.tsx           catalogue card + quick add/stepper
  subscription-dialog.tsx    demo weekly subscription form
  portfolio-notice.tsx       global “this is a portfolio” dialog
  portfolio-notice-button.tsx reusable trigger for that dialog
  cinematic-scroll.tsx       wheel chapter stepping + section reveal
  search.tsx                 search context; filters catalogue
  location.tsx               Sleman / Kota Yogyakarta context
  cart-bar.tsx               sticky cart summary bar
  seller-products.tsx        seller page product grid + dialog/cart bar
  faq.tsx                    shadcn Accordion
  structured-data.tsx        GroceryStore + FAQPage JSON-LD
  icons.tsx                  Lucide re-exports; do not add hand-drawn SVGs
  ui/                        generated shadcn components (15 files)

lib/
  catalog.ts                 products, sellers, locations, pricing rules,
                             delivery fees, vouchers — single source of truth
  site.ts                    site name + canonical URL
  validation.ts              shared contact-field validation
  utils.ts                   cn() + reduced-motion-aware scrollToId()

public/images/               pre-generated WebP product/hero assets + CREDITS.md
DESIGN.md                    normative visual system
AGENTS.md                    this guide
```

Providers are deliberately nested on both pages:

`LocationProvider → CartProvider → SearchProvider → page content + CartSheet + CinematicScroll`.

`PortfolioNoticeProvider` is mounted once in `app/layout.tsx`, so all pages can open the portfolio notice.

`CinematicScroll` only targets **direct children** of `<main>` (`main > section`). If a major section is wrapped in a div or nested inside another section, it will not get section stepping or reveal. Keep top-level chapters as direct `<section>` children.

## 4. Data and business rules

`lib/catalog.ts` is the only source for catalogue data, prices, sellers, delivery fees, and vouchers. Do not hard-code a price, threshold, or voucher code in JSX when a catalog export exists.

### Catalogue

- `products` use `price`; a flash item uses `flash.price` through `productPrice(product)`.
- `sellerOf(product)` throws on an unknown seller. Treat that invariant as real; do not use non-null assertions in new code.
- Product images are pre-generated WebP: `*-900.webp` for cards/dialogs and `*-200.webp` for thumbnails.
- `pairsWith` drives cross-sell suggestions in the product dialog and cart.
- `sponsored: true` is a demo label; do not imply paid placement is real.
- Do not add ratings, reviews, testimonials, “terlaris”, verification claims, or invented order counts. The catalogue intentionally has no rating/review fields.

### Money and promotions

| Rule | Value | Source |
| --- | --- | --- |
| Minimum order per seller | Rp25.000 before shipping | `minOrder` |
| Free shipping threshold | Rp100.000 per seller | `freeShippingMin` |
| Demo voucher | `PAGI10` — 10%, capped at Rp10.000, minimum Rp50.000 | `vouchers` |
| Cart quantity cap | 99 per item | `MAX_QTY` in `cart.tsx` |

Use `formatPrice()` from `lib/catalog.ts`. All totals are estimates; final weight, stock, and shipping are confirmed by the seller. Never present a cart total as a quote.

### Delivery

`deliveryOptions(seller)` returns three options per seller:

1. **Grab/Gojek** — instant fee from distance, ETA 1–2 hours.
2. **Antar petani / Antar toko** — seller delivery; fee and ETA depend on seller type.
3. **Ambil sendiri** — pickup, fee 0, ready in about 1 hour.

Each seller has its own delivery method and minimum order. The cart may contain multiple sellers, but checkout and payment are per seller.

## 5. User flows

### Home

Section order: hero → trust strip → categories → seasonal rail → flash prices → cooking packages → subscription band → sellers → catalogue → “Buka lapak” band → FAQ. The footer follows the FAQ.

- Hero: white split layout, left copy/CTAs/trust stats, right market photograph with a floating price card. The floating card links products into `ProductDialog`.
- Category card: sets the catalogue category and scrolls to `#sayur`.
- Seasonal rail: horizontal scroll; previous/next buttons are disabled at the edges; vertical page wheel over the rail still advances the page chapter.
- Flash, packages, and catalogue cards all use the same `ProductCard` and product dialog.
- Search filters visible products by name/note; submitting scrolls to the catalogue. The header search is the single global search; do not add a second hero search.
- Location changes the seller set, product set, category counts, hero badge, and seasonal label.

### Product dialog

- Desktop: two-column image/detail layout; image fills the left column (`object-cover`) with no white letterbox.
- Mobile: image is 4:3 and the dialog scrolls internally.
- Price, note, bundle contents, seller location/schedule, quantity (1–99), line total, and “Tambah ke keranjang”.
- Cross-sell rows add one item and disable the row’s add button until the dialog closes.
- Closing the dialog returns focus through Radix; do not add a manual focus trap.

### Cart and checkout

- `CartProvider` persists `{ items, voucher, methods }` to localStorage key **`pasar-pagi-cart-v1`**.
- Invalid stored items are sanitized against the catalogue; quantities are clamped to 0–99.
- Cart groups by seller. Every group shows subtotal, discount, shipping, and estimated total.
- Checkout below Rp25.000 is disabled with an explanation. A group can be checked out independently.
- Checkout form fields: name, phone, address, optional note, delivery radio group.
- Validation lives in `lib/validation.ts`: name ≥ 2 chars, phone 9–15 digits, address ≥ 10 chars. Validate on **blur**, clear on input, validate again on submit, and focus the first invalid field.
- IDs are scoped: `checkout-name`, `checkout-phone`, `checkout-address`, `checkout-note`. Do not reuse generic `name`/`address` IDs.
- The final button does **not** send an order or open WhatsApp. It opens the portfolio notice; copy must stay honest that nothing was sent.
- Closing the sheet resets step/seller/errors but intentionally keeps entered contact values.
- The cart is never cleared automatically.

### Subscription

`SubscriptionDialog` is a demo request form for a recurring market package. It uses package rail selection, frequency, day, contact fields, and the shared validation. Submit opens the portfolio notice; no subscription, billing, or message is created.

### Portfolio notice

All order/WhatsApp-like CTAs must open `PortfolioNotice` instead of `wa.me`. The notice says the site is a portfolio demo and that no order, payment, or WhatsApp message is sent. Do not reintroduce a real-looking WhatsApp CTA without an actual destination.

### Seller page

`/toko/[slug]/` is statically generated for all 8 sellers. It shows seller identity, story, schedule, delivery options/fees, all seller products, and the portfolio notice. The page uses the same providers and cart sheet. Keep the skip link and `#produk` anchor.

## 6. UI implementation rules

### shadcn/ui is mandatory

- Every interactive primitive comes from `components/ui/` (Button, Input, Textarea, Select, RadioGroup, Dialog, Sheet, Accordion, Field, etc.).
- Do not add raw `<button>`, `<input>`, `<select>`, `<textarea>`, or a hand-built CSS component outside `components/ui/`.
- If a primitive is missing, add it with shadcn/Radix first; do not hand-roll a one-off control.
- `components/ui/` is generated code. Make minimal intentional edits only; do not mass-reformat it.

### Styling

- Use Tailwind and the CSS tokens in `app/globals.css`; use `cn()` for conditional classes.
- Do not introduce a new brand color, type family, radius family, or shadow system in a component. Add the token to `globals.css` and `DESIGN.md` first.
- No gradients, glassmorphism, decorative illustrations, or emoji as UI icons.
- Keep section rhythm consistent: `py-14 sm:py-20` (56/80px) for main bands.
- Use `max-w-[1240px]`, gutters `px-5 sm:px-8` (20/32px).
- Use semantic `<search>`, `<nav aria-label>`, headings, lists, and `<form>` wrappers. See `DESIGN.md` for visual rules.

### Icons and cursor

- Use `lucide-react` through `components/icons.tsx`; all icons are inline SVG, never text glyphs (`+`, `−`, `×`, `→`).
- Icon-only buttons need `aria-label`.
- Global cursor rules live in `globals.css`: interactive → `pointer`, disabled → `not-allowed`, text fields → `text`, seasonal rail → `grab`/`grabbing`. Keep new interactive components consistent.

### Motion

- Use Motion springs with `bounce: 0`; default response/duration `0.22–0.4s`. Reserve bounce for momentum-driven gestures.
- Respect `useReducedMotion()` and the global `prefers-reduced-motion` CSS. Do not unmount SSR content to animate it.
- Buttons press to `0.94–0.97`; cards lift 1–2px; images zoom 1.02 inside their frame.
- Dialogs/sheets use shadcn/Radix transitions; no `window.confirm`.
- On desktop, modal panels should not scroll as a whole: use `flex flex-col` + an internal `min-h-0 flex-1 overflow-y-auto` body + pinned footer. Mobile may scroll.

### Forms and accessibility

- Visible labels above inputs; required fields get visible `*` **and** `required`/`aria-required`.
- Use `autoComplete` (`name`, `tel`, `street-address`), correct `inputMode`, and `name` on every submitted control.
- Errors: `aria-invalid`, `aria-describedby`, `role="alert"` via `FieldError`; focus first invalid field.
- Touch targets: minimum **44px**. Keep focus-visible rings (2px primary).
- No horizontal overflow at 320, 390, 768, 1024, 1440.
- Images need alt text or explicit decorative `alt=""`; icon-only controls need names.
- Use skip links on home and seller pages.

## 7. Cinematic scroll

`components/cinematic-scroll.tsx` adds a chapter-based wheel experience on home and seller pages.

- One wheel gesture advances to the next/previous major section using a `bounce: 0` spring (`duration: 0.65`).
- If the next section is farther than **1.5× viewport**, it scrolls **72% of the viewport** instead, so long catalogue content is not skipped.
- Section reveal uses `IntersectionObserver`; hidden sections get `.cinematic-section:not(.is-visible)` and animate opacity/translate. `focusin` reveals a section for keyboard users.
- The wheel handler is ignored over inputs, textareas, selects, contenteditable, open dialogs/sheets, listboxes, and select content.
- `prefers-reduced-motion` disables the wheel handler, reveal classes, and CSS snap/padding effects.
- Header offsets come from `scroll-padding-top`: `7.5rem` desktop, `11.75rem` mobile. The cinematic component adds `.cinematic-scroll` and `.cinematic-ready` to `<html>` and removes them on unmount.
- Sections must remain direct children of `<main>` to be included. The trust strip is filtered out by height; do not rely on that filter for new important content.

## 8. Images, performance, SEO

- Static export sets `images.unoptimized`; images are already processed WebP assets, not optimized by the Next server. Keep the 900/200 derivatives; do not reintroduce large JPEGs.
- The hero is the LCP candidate: pass `priority`, `fetchPriority="high"`, `loading="eager"`, and a correct `sizes`. Do not give below-fold product cards `priority`.
- Use `sizes` on thumbnails and responsive images; lazy loading is fine below the fold.
- Metadata lives in `app/layout.tsx`; seller metadata in `app/toko/[slug]/page.tsx`.
- Canonical URL comes from `site.url` (`lib/site.ts`), based on `NEXT_PUBLIC_SITE_URL` and falling back to `https://pasar-pagi.example`. Replace the fallback before production.
- Structured data is generated from catalogue/FAQ data. Do not hard-code a price range or invent aggregate ratings/reviews.
- `robots.ts` and `sitemap.ts` use `site.url`.
- Do not add a backend, auth, payment SDK, analytics, or new UI dependency without a clear requirement.

## 9. Verification and handoff

Before reporting done:

```bash
pnpm exec tsc --noEmit
pnpm lint
rm -rf out && pnpm build
python3 -m http.server 4173 -d out
```

Manual checks:

- Home at **1440** and **390**: no overflow; hero, categories, seasonal rail, flash, packages, sellers, catalogue, FAQ.
- Search “bayam” filters; clearing/empty state works.
- Change location Sleman ↔ Kota Yogyakarta; counts and hero badge change.
- Product dialog: image fills desktop column, quantity, add-to-cart, cross-sell.
- Cart: add across sellers; voucher `PAGI10`; below-minimum disabled; checkout validation focus; portfolio notice instead of send.
- Reload: cart/voucher persist from `pasar-pagi-cart-v1`.
- Open a dialog/sheet and wheel: page must not chapter-step behind it.
- Emulate `prefers-reduced-motion: reduce`: no cinematic handler/reveal/animation.
- `git diff --check`.

## 10. Known constraints and gaps

- No backend, database, auth, payment, email, or WhatsApp delivery. All “orders” end in the portfolio notice.
- Cart is local-only; it persists in this browser and does not sync.
- `docs/` and `misc/` are intentionally ignored/untracked working folders after the documentation consolidation. Keep durable agent knowledge in `AGENTS.md`, `DESIGN.md`, and `README.md`.
- No automated interaction tests yet. Browser verification is manual.
- Product/hero photography mixes studio cut-outs and field shots; bundle images are composites. New photography, not CSS, is the correct fix.
- `https://pasar-pagi.example` is a placeholder domain; set `NEXT_PUBLIC_SITE_URL` for a real deployment.
- The current prototype intentionally has no ratings, reviews, testimonials, or “verified” claims.

When you change a decision that affects architecture, business rules, or visual language, update this file or `DESIGN.md` in the same change.
