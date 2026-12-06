---
paths:
  - "app/**/*.{tsx,css}"
  - "components/**/*.{tsx,css,ts}"
  - "lib/catalog.ts"
---

---
version: alpha
name: Pasar Pagi
description: Local kitchen marketplace for Sleman and Kota Yogyakarta; warm, fast, trustworthy.
colors:
  primary: "#0A6349"
  primary-hover: "#08543E"
  on-primary: "#FFFFFF"
  primary-container: "#EEFAF3"
  on-primary-container: "#10241C"
  accent: "#F0D77A"
  on-accent: "#10241C"
  background: "#FFFFFF"
  surface: "#F7FBF8"
  surface-muted: "#EEFAF3"
  surface-warm: "#FBF6E8"
  ink: "#10241C"
  muted: "#4B564D"
  outline: "#E2E9E4"
  outline-strong: "#CFDED4"
  success: "#0A6349"
  warning: "#8A5A14"
  error: "#A34A3F"
  focus: "#0A6349"
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "64px"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.055em"
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.055em"
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.04em"
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0"
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0"
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0"
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0"
  price-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0"
  price-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0"
spacing:
  base: "4px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "40px"
  4xl: "56px"
  5xl: "80px"
  gutter-mobile: "20px"
  gutter-desktop: "32px"
  section-mobile: "56px"
  section-desktop: "80px"
  container: "1240px"
rounded:
  sm: "8px"
  md: "14px"
  lg: "20px"
  xl: "28px"
  full: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    height: "44px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.outline-strong}"
    rounded: "{rounded.full}"
    height: "44px"
  card-product:
    backgroundColor: "{colors.background}"
    border: "1px solid {colors.outline}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  card-price:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.xl}"
    padding: "{spacing.xl}"
  card-seller:
    backgroundColor: "{colors.background}"
    border: "1px solid {colors.outline}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  input-search:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "1px solid {colors.outline-strong}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 16px"
  badge:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  tab-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
---

# DESIGN.md — Pasar Pagi

## 1. Overview

Pasar Pagi is a local kitchen marketplace for Sleman and Kota Yogyakarta. Buyers are home cooks on a phone, usually deciding what to cook today. The interface should feel like a clean morning market: **hangat, ramah, terpercaya, rapi, ringan**. It must not feel kaku, corporate, like a SaaS dashboard, or like a generic marketplace template.

The visual direction is **Bright Grocer**: white and pale mint, deep forest green for trust and navigation, butter yellow for a small number of actions and one price highlight, real produce photography, large search, and soft rounded cards. It borrows the speed and clarity of Blibli and the breathing room of Apple Store without copying either.

The primary action is **search or browse a category**, then add to the cart. On a seller page the primary action is **Chat penjual di WhatsApp**. This is a prototype; no payment or real checkout is implied.

## 2. Colors

The palette is a green system, not a multicolor marketplace. Forest green carries navigation, primary actions, seller trust, and price-card ground. Mint is the quiet surface for the hero and section bands. Butter is a warm highlight, never a second brand color: use it for the main promotional action, a cart count, or one featured price tile.

- `primary` `#0A6349`: primary buttons, links, price-card ground, active tab.
- `primary-hover` `#08543E`: hover for primary controls only.
- `primary-container` `#EEFAF3`: hero band, quiet category tiles, status chips.
- `accent` `#F0D77A`: primary CTA, cart badge, one highlighted price tile, selected promo.
- `background` `#FFFFFF`: cards, header, product surfaces.
- `surface` `#F7FBF8`: search field, soft section band, inputs.
- `surface-warm` `#FBF6E8`: warm alternative band for promo or category contrast.
- `ink` `#10241C`: headings and prices.
- `muted` `#4B564D`: supporting copy, units, seller metadata.
- `outline` `#E2E9E4`; `outline-strong` `#CFDED4`: card borders and input borders.
- Status: success uses `primary`; warning `#8A5A14`; error `#A34A3F`.

Do not use orange, terracotta, violet, lavender, gradients, or glassmorphism. Do not place white text on butter; butter always pairs with `on-accent`.

## 3. Typography

**Plus Jakarta Sans** is the only family: 400 for reading, 500 for supporting emphasis, 600 for labels and card titles, 700 for display and prices. It is friendly and geometric without becoming childish, and it holds Indonesian copy at small sizes.

- `display-xl` / `display-lg`: hero headline only, tight negative tracking. Use `display-lg` when the line would exceed two lines.
- `headline-lg`: section h2, 36px.
- `headline-md`: section h3 or seller name, 28px.
- `title-lg` / `title-md`: card and sidebar titles.
- `body-lg`: hero supporting copy; `body-md`: default reading; `body-sm`: metadata.
- `label-lg` / `label-sm`: buttons, badges, tabs.
- `price-lg` / `price-md`: prices. Prices are always 700 and tabular where possible.

Keep body line length under 65 characters. Never use all-caps for navigation or product names. A small uppercase eyebrow is allowed only for a section category, and only at 12px with 600 weight.

## 4. Layout

- Container: `1240px`, centered. Gutters: `20px` mobile, `32px` from 640px.
- Section rhythm: `56px` block padding on phones, `80px` from 640px. Heading to first content: `32px`; supporting copy to content: `32px`; card grid row gap: `20–24px`.
- Hero: two equal columns from 1024px, `6/6`, filling the first screen. The right column is a large market photograph with a compact dark-green price receipt inset over its lower edge; on phones the photo stacks below the text and the receipt becomes a normal block. The hero holds one section and one primary action.
- Category cards: 2 columns on phones, 4 at 1024px. Product cards: 2 on phones, 4 at 1024px. Seller cards: 1 on phones, 3 at 640px.
- Price card: dark green block with three product tiles at desktop; stack the tiles no lower than 3 columns on phones only if each remains readable.
- Buyer-facing copy: 16px minimum; metadata 14px; never smaller than 12px for a label.

## 5. Elevation & Depth

Use **flat surfaces with borders**, not a shadow system. Cards are separated by a 1px outline and a change of surface, not by elevation. The hero price card may carry one soft ambient shadow to separate it from the mint band:

`0 24px 50px -25px rgba(11, 107, 79, 0.5)`.

Do not add shadows to every product card, inputs, or section blocks. Interactions change border and background, not elevation. Hover lifts are 1–2px at most; press scales to `0.98`.

### Motion

Default to Motion springs with `bounce: 0` and response `0.22–0.4s`; reserve bounce for momentum-driven gestures. A panel must enter and exit along the same path: the cart sheet is a bottom sheet on phones and a right drawer from `640px`, with a 44px drag handle on phones that closes past `120px` or `700px/s`, then snaps back otherwise. Modal/scrim opacity is `0.18s`. Product-card add/stepper morphs respect `prefers-reduced-motion`, as do every menu, FAQ, and sheet transition.

## 6. Shapes

The shape language is **soft and friendly, with one pill action language**. Use 20px for product, seller, and category cards; 28px for the hero price card and large promo panels; 14px for images inside cards; full pill for buttons, search, tabs, and badges. Inputs are pills.

Do not mix sharp corners into the same surface family. The header and page ground stay square. The price card is the only large dark block with a rounded 28px shell.

## 7. Components

### Navigation
White sticky header, 65–75px. Wordmark in `primary`. Desktop shows a large pill search in the center, a green cart pill on the right, and a quiet second row of category links. Mobile shows wordmark, cart, menu, then a full-width search row. The mobile menu is full width and every item is at least 44px tall.

### Buttons
Primary is forest green, white label, full pill, 48px. Accent is butter, ink label, full pill, 44px. Secondary is white with `outline-strong`, ink label. All buttons press to `0.98`. Never place white on butter. One primary action per section.

### Cards
Product cards: white, 1px `outline`, 20px radius, 12px padding, image at 14px radius. Name first, seller and unit second, price last. Price uses `price-md`/`price-lg` and ink, not muted. Sold-out cards dim the image and replace the action with a disabled “Habis” control.

Seller cards: 20px radius, 16px padding, product thumbnail or initial tile, name, area, schedule, and one delivery line. Use a 56px image or 48px monogram; do not use fake ratings.

Category cards: 20px radius, photo first, label and count below. At most two background tints: white and mint; use warm only for one promotional tile.

### Search
Pill input, 56px, `surface` ground, `outline-strong` border, 16px text, visible focus ring in `primary`. Search button is butter with ink text. Search is the dominant control in the header; do not duplicate an equally large search in the hero.

### Price card
Forest green shell, 28px radius, white heading. Use three compact rows, each with a 32–40px thumbnail, name, unit, and a 16px bold price. On desktop the card sits inset over the hero photograph; on phones it becomes a block below the photo. Do not use red price text or white text on butter.

### Badges and tabs
Badges are pills, 12px semibold. Use butter for a warm action or cart count; use mint with primary text for neutral status. Tabs are pills; active is primary with white label, inactive is outline with muted text.

### Forms and checkout
Labels above inputs, 14px semibold. Inputs 44px minimum, 16px text. Errors below the field in `error`, never only red border. The primary checkout action states exactly what happens: “Kirim pesanan via WhatsApp”. No confirmation before a real send.

## 8. Do's and Don'ts

- Do use green as the constant; use butter once per screen for the action the buyer should take.
- Do show the product, seller, unit, and price together. Never hide the price behind a hover.
- Do use real produce photos with warm paper/mint surfaces; do not mix cold white studio cut-outs with lifestyle crops without a treatment.
- Do keep section padding at 56px phone / 80px desktop. Do not hand-pick a new `py-*` for each section.
- Do write in plain Indonesian: “Mau masak apa hari ini?”, “Antar 1–2 jam”, “Ambil di lapak”.
- Do keep touch targets at least 44px and visible keyboard focus.
- Don't use orange, red price text, gradients, glass, or decorative illustrations.
- Don't invent ratings, reviews, “terlaris”, discounts, or delivery promises. Use only data present in the catalog.
- Don't turn every block into an identical rounded card. Use bands, plain lists, and the dark price shell for rhythm.
- Don't put a second search field in the hero; the header search is the single global entry.

## 9. Iconography

Use inline stroke icons from a consistent 1.8px set (search, cart, chevron, check). Icons are functional only: search, menu, delivery, location, close. Do not use emoji as UI icons. Do not draw a look-alike of a real brand logo.

## 10. Tone & Voice

Warm, direct, local. Sentence case. Short verbs. Name the buyer’s task, not the system: “Cari bahan masakan”, “Belanja sekarang”, “Chat penjual”. Use “lapak”, “petani”, “antar”, “ambil di lapak” consistently. The interface may be honest that this is a prototype; it must never invent social proof.

## 11. Responsive Behavior

- `<640px`: single column; header search row; 2-column product/category grids; full-width primary buttons; sticky cart only after an item is added.
- `640–1023px`: 3-column seller grid; 2–4-column product grid; hero remains stacked until 1024.
- `≥1024px`: 7/5 hero, 4-column category/product rows, 3-column seller row, price card beside the hero copy.
- Test at 1440, 1024, 820, 768, 390, and 320. No horizontal scroll. The first screen must read as one composition, not a heading peeking over a card.

## 12. Accessibility

- Body text on white or mint: at least 4.5:1; primary body at 7:1 where possible.
- Butter is only paired with ink; never white.
- Input borders at least 3:1 against their surface.
- Every image has an alt or is explicitly decorative; product images carry the product name.
- Every control has an accessible name; the menu button announces its state.
- Focus rings are 2px `primary`, visible against white, mint, and butter.
- Respect `prefers-reduced-motion`; no scroll-triggered fades.

## 13. Open Gaps

The Bright Grocer direction is implemented: white canvas, mint hero, forest primary, butter accent, Plus Jakarta Sans, photo categories, seller cards, seasonal rail, and cooking bundles. Remaining gaps: product photographs mix studio white with wooden-table shots; bundle images are composites of ingredient photographs, not single package photographs; subscription is a WhatsApp demo without recurring billing; cart state is in-memory and resets on reload; automated interaction tests are not yet present.
