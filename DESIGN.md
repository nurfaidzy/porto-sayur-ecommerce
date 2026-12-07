# DESIGN.md — Pasar Pagi

**This is the normative visual system.** Read it before changing any UI. If code and this document disagree, treat the code as the current implementation and update this document with the intended change; never invent a new visual token inside a component.

Pasar Pagi is a local morning market, not a SaaS dashboard and not a generic grocery template. The feeling is **hangat, ramah, rapi, terpercaya, ringan** — a clean price board at a market where the buyer knows who grew the food.

---

## 1. Visual direction — Bright Grocer

- **White canvas**, not cream. One forest-green system, one butter accent, mint/surface bands for rhythm.
- **Real produce photography** carries the page. Do not replace it with illustration, emoji, or gradients.
- **Type-led hierarchy**: large, tight display type; normal body reading; tabular prices.
- **Bands and rules**, not floating-card soup. Sections use full-width hairlines and surface changes.
- **One bold action per section.** The primary CTA is forest green; butter is a small, deliberate reward (quick add, cart badge, one promo).
- **Flat surfaces with borders.** Shadows are rare and ambient, never a default elevation system.
- **Restrained motion.** Springs and short opacity/translate transitions; no decorative loops.

Forbidden: gradients, glassmorphism, colored-left-border callouts, emoji UI icons, glyphs as icons, fake ratings/reviews, invented urgency, and a second competing search field.

---

## 2. Tokens

The runtime source is `app/globals.css`. These are the brand tokens:

| Token | Value | Use |
| --- | --- | --- |
| `canvas` / `paper` | `#FFFFFF` | page ground, cards, header |
| `primary` | `#0A6349` | primary actions, links, dark bands, active states |
| `primary-hover` | `#08543E` | primary hover only |
| `primary-container` / `mint` | `#EEFAF3` | soft category/status surfaces |
| `accent` / butter | `#F0D77A` | quick add, cart count, one promo highlight |
| `surface` | `#F7FBF8` | search field, quiet bands |
| `surface-warm` | `#FBF6E8` | subscription/promo contrast band |
| `ink` | `#10241C` | headings, prices, primary text |
| `muted` | `#4B564D` | supporting copy, units, metadata |
| `line` | `#E2E9E4` | section and row rules |
| `line-strong` | `#CFDED4` | card/input borders |
| `danger` | `#A34A3F` | form errors |
| `accent-foreground` | `#10241C` | text on butter — never white |

Rules:

- Butter always pairs with ink. Never place white text on butter.
- Do not add orange, terracotta, violet, lavender, or a second “trust blue”.
- Never color a price red; use ink and tabular numerals.
- Success uses primary green; warning is `#8A5A14`; error is `danger`.
- Use opacity only for quiet text/backgrounds, not as a new color system.

### shadcn mapping

`app/globals.css` also defines shadcn semantic variables: `--background`, `--foreground`, `--card`, `--muted`, `--border`, `--ring`, `--primary`, etc. Components should use the semantic class (`bg-background`, `text-muted-foreground`, `border-border`) rather than raw hex values.

### Typography

**Plus Jakarta Sans** is the only family, loaded through `next/font/google` as `--font-jakarta`.

| Role | Size / treatment |
| --- | --- |
| Hero display | `clamp(2.6rem, 5.2vw, 4.8rem)`, 700, line-height 1.02, tracking `-0.055em` |
| Section H2 | 30–36px (`text-3xl sm:text-4xl`), 700, line-height ~1.1, tracking `-0.04em` |
| Section H3 / seller name | 24–28px, 600–700, tracking ~`-0.03em` |
| Card title | 16px, 600 |
| Body | 16px, 400, line-height 1.6, max readable measure ~65ch |
| Supporting | 14px, 400; metadata 12px minimum |
| Label / button | 14px, 600 |
| Price | 16–24px, 700, `tabular-nums`; unit 12px muted |
| Eyebrow | 12px, 600, uppercase only for a short section category |

Do not use all-caps for navigation, product names, or sentences. Do not use a fixed letter-spacing across all sizes; tighten large display text and leave body near `0`.

### Spacing, container, shape

- Base step: **4px**.
- Container: **1240px**, centered. Gutters: **20px** mobile, **32px** from `sm`.
- Main section rhythm: **`py-14 sm:py-20`** → 56px / 80px.
- Heading to content: 32–40px; card grid gaps 16–32px depending on density.
- Radius: `--radius: 0.75rem`. Card shells use `rounded-2xl` (~16px); images inside cards use `rounded-lg` (~8px); hero photograph `rounded-[32px]`; actions/search/tabs/badges are pills. Do not mix sharp and soft corners in one surface family. The header and page ground stay square.
- Shadows: only for the floating hero price card and the sticky cart bar; product cards use border + surface, not elevation.

---

## 3. Layout

### Header

1. A slim green announcement strip with free-shipping/voucher copy.
2. A sticky white header: wordmark, desktop search, cart pill, mobile menu.
3. A desktop nav row (Kategori, Lagi musim, Harga pagi, Paket, Lapak, Produk) plus location selector.
4. Mobile adds a full-width search row and a location row.

Header height is about **140px desktop / 188px mobile** including the announcement. Sections use `scroll-mt`/`scroll-padding` so anchored content is not hidden under it. The search is the single global search; never add a second hero search.

### Home composition

`hero → trust strip → kategori → musim → flash → paket → langganan → penjual → sayur/catalogue → jual → FAQ → footer`.

- **Hero**: white split `minmax(0,.9fr) minmax(0,1.1fr)`, minimum height `calc(100svh - 8.75rem)` at `lg`. Left: eyebrow, two-line H1, supporting copy, two CTAs, trust facts, 3-stat row. Right: full-bleed market photograph with mint/chip overlays and one **white floating price card** (`#promo`) carrying three quick product rows. The photo is not a separate framed card on a tinted background.
- **Trust strip**: a thin three-column ruled band, not cards.
- **Categories**: 2 columns mobile / 4 desktop; photo, label, count; one soft mint or white tint, never a rainbow.
- **Seasonal rail**: horizontal snap rail with a vertical rhythm break; edge arrows disabled at ends; warm/mint surface.
- **Flash/paket/catalogue**: product grids use 2 / 3 / 4 columns at mobile / `sm` / `lg`.
- **Langganan**: dark green rounded band inside a warm surface; one butter action.
- **Sellers**: 1 / 2 / 3 columns; bordered cards with 48px seller image, name, area, schedule, arrow.
- **Catalogue**: category filter pills, search count, 16 products initially, “Lihat N produk lain”.
- **Jual**: one dark green rounded CTA panel with a butter link.
- **FAQ**: 5/7 split; left heading, right shadcn accordion.
- Footer: wordmark/year, service facts, nav, photo credits, demo disclosure.

### Seller page

Two-column identity/delivery block, product grid, same providers/cart. The left column carries type/area, monogram, name, story, schedule, and “Chat penjual” (portfolio notice). Do not add fake ratings/reviews or a duplicate summary card.

---

## 4. Components

### Buttons

Use the shadcn `Button` variants:

- **primary** — forest green, white label, 44–48px, pill.
- **outline** — white ground, `line-strong` border, ink label.
- **butter** — butter ground, ink label, used sparingly.
- **ghost/link** — quiet navigation or inline actions.

Press scales to `0.97` (icon controls `0.94–0.97`). Disabled controls use `cursor-not-allowed` and reduced contrast. One primary action per section; the header cart is the primary commerce action, while “Buka lapak” stays quiet.

### Product card

White bordered shell, `rounded-2xl`, 12px padding. Square product photo with `object-cover`/`mix-blend-multiply`; `rounded-lg` inside the shell. Badges top-left for “Harga pagi”/stock/sponsored. Quick-add is a butter circular/`icon-touch` control at the image's bottom-right; after add it becomes a minus / quantity / plus stepper. Name, seller/area, one-line note, and price at the bottom. Price is ink and tabular; the unit is muted. Do not hide price behind hover.

### Search and filters

Pill search with magnifier icon, `surface` ground, `line-strong` border, visible primary focus ring. Search button is butter with ink. Category filters are a scrollable `ToggleGroup` of pills; active is primary/white, inactive is outlined. Keep the global search in the header only.

### Badges and tabs

Badges are 12px semibold pills: butter for a warm promo/action, mint or outline for neutral status. Tabs/filters follow the same pill language. Do not flood a card with badges; only meaningful status.

### Forms

Labels above controls, 14px 600. Inputs/selects/textareas minimum 44px, 16px text, 1px `line-strong`, pill or soft-rounded. Errors use `danger` text + `role="alert"` under the field, `aria-invalid`, and `aria-describedby`; focus moves to the first invalid field. Required fields show a visible `*` and use `required`. Use `autoComplete`, `inputMode`, and `name` on real fields.

### Dialogs and sheets

- **Product dialog**: desktop `max-w-4xl`, two columns; left image fills its column, right details scroll only inside the body; mobile 4:3 image and internal scroll. No white letterbox under the photo.
- **Cart sheet**: right drawer `480px` desktop; full-width sheet with internal scroll body and pinned checkout footer. Header, scroll body, footer are separate flex regions.
- **Subscription dialog**: `max-w-4xl`, two-column form at desktop, internal body scroll only, footer submit pinned.
- **Portfolio notice**: `max-w-md`, one clear explanation, one “Mengerti” action. All fake order/WhatsApp CTAs open this dialog; never imply a message was sent.
- Modal scrims are flat dark overlays; no glass/backdrop blur. Radix/shadcn owns focus trapping and return focus.

### Cart and checkout

Per-seller groups; each group has identity, thumbnails, steppers, remove, delivery select, subtotal/discount/shipping/estimated total. Disable checkout below Rp25.000 with a visible explanation. Checkout fields and radio delivery methods match `AGENTS.md`; the final action opens the portfolio notice, not WhatsApp. The cart is never silently cleared.

---

## 5. Motion

- Default: Motion spring `{ type: "spring", bounce: 0, duration: 0.22–0.4 }`.
- Quick-add/stepper morph: `bounce: 0`, 0.24–0.28s; respect reduced motion.
- Buttons: press `scale(0.94–0.97)`. Cards: 1–2px lift. Photos: 1.02 zoom inside a clipped frame.
- Overlay opacity: ~0.18s. Panel enter/exit along the same path; no hard-cut reversal.
- **Cinematic scroll**: wheel advances one direct `main > section` chapter with a `bounce: 0` spring, `duration: 0.65`. If the next chapter is >1.5 viewports away (catalogue), it moves 72% of the viewport so content is readable. Section reveal is opacity + 18px translate. Open dialogs/sheets/selects and text inputs opt out. Keyboard and scrollbar remain native.
- `prefers-reduced-motion: reduce`: disable wheel stepping, reveals, smooth scrolling, and decorative transforms; content remains fully visible.
- Do not animate layout properties or hide SSR content waiting for an entrance.

---

## 6. Accessibility

- Body copy ≥ 4.5:1; primary text ≥ 7:1 where possible.
- Butter only with ink; input borders ≥ 3:1 against their surface.
- Every image has an alt or is explicitly decorative; icon-only controls have `aria-label`.
- Focus-visible ring: 2px primary, visible on white, mint, butter.
- Touch targets ≥ 44px. Test at 320px and 390px with no horizontal overflow.
- Use semantic landmarks, `<search>`, labeled navs, real headings, and a skip link on home and seller pages.
- Errors announce via `role="alert"`; totals/cart count use polite live regions where needed.
- Respect `prefers-reduced-motion`. There is no dark theme; do not add one without a complete token set.

---

## 7. Cursor

Global base rules live in `app/globals.css`:

| Target | Cursor |
| --- | --- |
| links, buttons, tabs, radio/checkbox, role=button | `pointer` |
| disabled buttons/inputs | `not-allowed` |
| text inputs/textareas | `text` |
| checkbox/radio/range/select | `pointer` |
| seasonal rail | `grab`, `grabbing` while dragging |

Keep new interactive components inside this model. Do not use a pointer cursor on a non-interactive surface.

---

## 8. Copy and data

- Bahasa Indonesia; warm, direct, local. Name the buyer's task: “Mau masak apa hari ini?”, “Cari bahan masakan”, “Ambil di lapak”.
- Use “lapak”, “petani”, “antar”, “paket masak” consistently.
- Be honest about the prototype. Never invent ratings, reviews, testimonials, “terlaris”, verified claims, or real delivery promises.
- Money: `formatPrice()`; always show unit (`/ikat`, `/ons`, `/kg`, `/buah`). Mark totals as estimates. Minimum order, free shipping, voucher, and delivery fees come from `lib/catalog.ts`.
- Promo/flash/subscription values are demo data; label them as such in the surrounding copy.

---

## 9. Responsive targets

| Width | Behavior |
| --- | --- |
| 1440 / 1024 | split hero, 4-column category/product, 3-column sellers |
| 820 / 768 | stacked hero, 3-column product, 2-column sellers |
| 390 | one-column hero, 2-column products/categories, mobile header rows, sheet dialogs |
| 320 | no horizontal scroll; readable price rows and 2-column card grid |

Check the first screen as a composition, not a heading peeking above a card. Do not let the sticky header cover a section title after an anchor or cinematic step.

---

## 10. Do / Don't

**Do**

- Use white + forest + mint + butter; let one accent act.
- Show photo, product, seller, unit, and price together.
- Use full-width rules and bands for rhythm.
- Keep 56/80px section rhythm and 44px targets.
- Use shadcn primitives, Lucide icons, and the shared tokens.
- Keep the buyer's path to a product and cart short.

**Don't**

- Add gradients, glass, glow, emoji icons, or decorative SVG illustrations.
- Invent social proof, discounts, stock urgency, or delivery promises.
- Put a second search in the hero.
- Turn every block into the same rounded card.
- Add a new color/radius/font inside a component.
- Reintroduce WhatsApp as a real order channel without a real destination.
- Give below-fold images `priority` or let the cinematic wheel skip catalogue content.
