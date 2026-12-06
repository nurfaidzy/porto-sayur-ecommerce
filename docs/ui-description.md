# Pasar Pagi — UI Description

Status: current working tree, uncommitted. Static Next.js export.

## 1. What the interface is

A single-page marketplace for kitchen needs in Sleman and Kota Yogyakarta. Buyers browse produce, spices, kitchen tools, and cooking bundles from several local sellers, add items to a multi-seller cart, choose delivery per seller, and hand the order to WhatsApp.

The design reads as a morning market price board, not a generic SaaS landing page. It is type-led, uses one warm accent, real product photographs, and ruled sections instead of floating cards.

## 2. Visual system

| Token | Value | Use |
|---|---|---|
| Canvas | `#ffffff` | page ground |
| Primary | `#0a6349` | primary action, price panel, links |
| Surface | `#f7fbf8` | search field, quiet bands |
| Mint | `#eefaf3` | hero and soft category tiles |
| Ink | `#10241c` | text |
| Accent | `#f0d77a` | primary highlight, cart badge, one price row |
| Mute | `#4b564d` | secondary text |
| Line | `#e2e9e4` | section and row rules |
| Line strong | `#cfded4` | input borders |
| Danger | `#a34a3f` | form errors |

- Typeface: Plus Jakarta Sans, weights 400, 500, 600, 700.
- Display and body use the same family; hierarchy comes from size, weight, and spacing. Display headings use 700.
- Radius: small and consistent (`rounded-md`); the yellow price board is square.
- No shadows except the quick-add control; no gradients, glass, or decorative illustration.
- Container: `max-width: 1240px`, side padding `20px` on phones, `32px` from `640px`.
- Section rhythm: full-width hairline rules, `56px` on phones, `80px` from 640px.

## 3. Page structure

### 3.1 Header

Sticky, 64px tall, canvas ground, bottom hairline.

Desktop:
- Wordmark **Pasar Pagi**.
- Location selector: “Antar ke **Sleman** ▾”.
- Nav: Kategori, Penjual, Promo, FAQ, Buka lapak.
- Cart button: solid ink, white label, accent count badge when non-empty.

Mobile:
- Row 1: wordmark, cart, Menu.
- Row 2: location selector.
- Menu expands a full-width list with 44px rows.

Escape closes the location popover and mobile menu.

### 3.2 Hero

Two columns, full viewport height minus header at desktop (834px section; 899px including header on a 900px screen).

Left column:
- Eyebrow: “Sayur, bumbu, alat dapur”.
- H1: **Kebutuhan dapur dari petani Sleman & Jogja**.
- Subline: “Sayur dipetik pagi, alat dapur dari toko lokal. Antar 1–2 jam atau ambil langsung di lapak.”
- Visible label “Cari produk”; search input with magnifier; solid “Cari” button. Enter or the button scrolls to the catalog.
- Three facts: Produk 12, Lapak 5, Gratis ongkir mulai Rp100.000.
- Type moment: “Petik pagi” / **04.30**, with the same-day delivery note.

Right column:
- Yellow price board, full height.
- Top: three-panel produce collage (tomato, shallot, carrot).
- Header: “Harga pagi ini” and “Semua harga →”.
- Four clickable price rows: thumbnail, product, seller and unit, right-aligned price. Each opens the product dialog.
- “Cara terima”: Grab/Gojek 1–2 jam, antar penjual besok pagi, ambil di lapak gratis.
- Voucher: dark `PAGI10` chip, “potong 10%”.

At mobile the board sits below the hero copy; the collage is 128px tall; only three price rows show.

### 3.3 Kategori belanja

Asymmetric editorial range:
- Large 4:3 feature image of the Sayur & buah category, with label and product count below.
- Ruled list for Bumbu dapur, Alat dapur, Paket masak. Each row: label, count, arrow.
- Clicking any category filters the catalog and scrolls to it.

### 3.4 Lapak di Sleman

- Head row: “Lapak di Sleman” and lapak count.
- One explanatory line about self-delivery and courier delivery.
- Two-column directory (one column on mobile), five ruled rows.
- Each row: seller initial, seller name, type and area, schedule prefixed “Jadwal:”, arrow.
- No ratings, review counts, verification badges, or invented portraits.

### 3.5 Katalog

- Head row: “Katalog” and “28 produk · antar 1–2 jam”.
- Horizontal category tabs: Semua, Sayur & buah, Bumbu dapur, Alat dapur, Paket masak. Active tab is ink with a 2px underline. Tabs scroll horizontally on phones.
- Initial grid: 8 products, 4 columns desktop, 3 on tablet, 2 on phone.
- Product card:
  - 4:5 photograph in a hairline frame.
  - Circular quick-add control at the bottom-right. It becomes a minus / quantity / plus stepper after the first add.
  - Product name.
  - Seller name; area is added from the `sm` breakpoint.
  - Price and unit, right of the seller line in a ledger rhythm.
- “Lihat 8 produk lain” reveals the remaining products; the same button collapses them.
- Empty filter state: “Tidak ada produk yang cocok.” with a “Hapus filter” action.

### 3.6 Buka lapak

Short ruled band:
- H2 “Buka lapak”.
- Copy: set stock, deliver yourself or use an instant courier; prototype does not open real registration.
- Text link “Lihat contoh lapak →” to a seller page.

### 3.7 FAQ

Two-column split, 5/7:
- Left: “Pertanyaan umum” and a one-line description.
- Right: five accordion questions covering multi-seller checkout, delivery, produce replacement, provisional pricing, and the demo nature of the prototype.

### 3.8 Footer

- Wordmark and year.
- Delivery area, minimum order, free-shipping threshold.
- Footer nav: Katalog, Penjual, Promo, Kredit foto.
- Disclosure: prototype; sellers, prices, stock, and promo are sample data.

## 4. Overlays and flows

### 4.1 Product dialog

- Centred dialog desktop, bottom sheet mobile, max width 512px.
- Header: product name, seller link, close button.
- 4:3 photograph.
- Note and bundle contents when present.
- Price and unit.
- Seller location and schedule.
- Quantity stepper with unit label; maximum 99.
- Primary “Tambah ke keranjang” closes the dialog and updates the cart bar.
- Scrim click and Escape close it; focus is trapped while open.

### 4.2 Cart drawer and checkout

- Desktop: right drawer, 480px wide.
- Mobile: bottom sheet, maximum 92dvh, drag-handle mark, safe-area bottom padding.
- Cart step:
  - Voucher field with `PAGI10`.
  - One group per seller; all groups in one scroll area.
  - Per group: seller identity, item lines with thumbnails, quantity steppers, remove action, delivery select, subtotal, discount, shipping, total.
  - Per-seller checkout button, disabled below Rp25.000 with an explanation under the button.
- Checkout step:
  - Seller summary with “Ubah”.
  - Name, WhatsApp number, address, optional note.
  - Delivery radio group per seller.
  - Sticky totals: subtotal, voucher discount, shipping, estimated total.
  - “Kirim ke [seller]” opens a `wa.me` link with the seller-specific order text.
- Sent step:
  - Title “Pesanan belum terkirim”.
  - Copy states the WhatsApp chat opened but the order is only sent after the buyer presses send.
  - Summary, delivery address, “Buka WhatsApp” and “Kembali ke keranjang”.
  - Cart is never cleared automatically.
- Validation: name minimum 2 characters, WhatsApp 9–15 digits, address minimum 10 characters; errors sit under their fields and focus moves to the first invalid field.

### 4.3 Sticky cart bar

Appears when the cart has items and the drawer is closed. Shows item count, seller count, subtotal, and “Lihat keranjang”. Hidden while the drawer is open to avoid two competing totals.

### 4.4 Location switch

Header selector toggles Sleman and Kota Yogyakarta. It recalculates the seller directory, category counts, product grid, and price board. The choice is client state, not a URL.

## 5. Seller page

Route: `/toko/[slug]/`, statically generated for six sellers.

- Breadcrumb “← Kembali ke katalog”.
- Left: seller type and area, initial mark, seller name, story, schedule, primary “Chat penjual”, secondary “Lihat produk”.
- Right: ruled “Cara terima” block with three delivery methods, fees, ETA, and the free-shipping threshold.
- Product section: “Produk”, full product grid for that seller.
- Footer disclosure that seller and product data are examples.

## 6. Responsive behaviour

- 1440 / 1024: two-column hero, 4-column catalog.
- 820 / 768: stacked hero; 3-column catalog; seller directory remains two columns.
- 390: one-column hero, price board below, 2-column catalog, bottom-sheet dialogs, horizontal category tabs, seller area hidden in cards.
- 320: no horizontal overflow; 2-column catalog; price rows keep thumbnail, name, and price without collision.

## 7. Motion and interaction

- Hero and content render server-side; no content is hidden waiting for animation.
- Linked cards lift 2px on hover; photos zoom 1.02 inside their frame.
- Buttons press to 0.97; quick-add and drawer transitions use a spring, `bounce: 0`.
- `prefers-reduced-motion` removes animations and smooth scrolling.
- Focus-visible uses a 2px ink ring; skip link at top moves into view on focus.

## 8. Copy and data

- UI language: Indonesian.
- Sellers: Kebun Pak Sutrisno, Kelompok Tani Sumber Rejeki, Kebun Bu Tuminah, Kebun Pak Bambang, Toko Dapur Bu Raras, Dapur Timah.
- Locations: Sleman and Kota Yogyakarta.
- Catalog: produce, spices, kitchen tools, and cooking bundles; 12 products visible in Sleman.
- Business rules: minimum Rp25.000 per seller before shipping; free shipping from Rp100.000 per seller; voucher `PAGI10` gives 10%, capped at Rp10.000, minimum Rp50.000 per seller.
- Shipping: Grab/Gojek, seller/store delivery, pickup. Fees derive from seller distance.
- WhatsApp number is a demo placeholder.
- No ratings, reviews, testimonials, or “verified” claims are shown.
- Prices, stock, and sellers are sample data, disclosed in the footer and FAQ.

## 9. Revision — editorial pass and known gaps

The current working tree differs from the first written description in these ways:

- Hero opens with a greeting pill (“Selamat pagi dari pasar Sleman–Jogja”), the conversational H1 “Mau masak apa hari ini?”, a pill search, product/lapak/ongkir chips, and a compact `04.30 WIB` card. The group is vertically centred against the price board.
- Hero right uses three equal image tiles from the first three price-board products. The tile strip and the “Cara terima” block are hidden below 1024px so the board fits the first tablet and phone screen.
- Categories are four rounded photo cards (“Belanja per kategori”), each with its count and arrow. Seller cards use a product thumbnail, name, area and schedule; the sixth “Punya lapak?” card completes the 3/3 grid.
- Page order is now: hero → Kategori belanja → Lapak yang antar ke Sleman → Katalog → Buka lapak → FAQ → footer. The separate “Cara belanja” fact strip was removed.
- Seller heading reads “Kenalan dengan lapak di sekitarmu” because coverage, not the seller’s own regency, decides the list.
- Catalog heading reads “Pilihan untuk dapurmu”. It has no sort control. Price sorting across `/kg`, `/ons`, `/ikat`, and `/bilah` is misleading, so the eight-product editorial order is used; “Lihat N produk lain” reveals the rest.
- Product cards order content as name → seller → price. Price is 16px semibold with the unit in 12px muted text, aligned to the card bottom.
- Product dialog puts price directly under the image, then note, then three labelled meta rows, then a segmented quantity control and a CTA that echoes the line total.
- Cart merges the minimum-order rule into one sentence above the checkout button, disables minus at quantity 1, shows the PAGI10 demo code as helper text rather than a filled-looking placeholder, and explains the shipping estimate.
- Checkout total is 18px semibold; the WhatsApp CTA reads “Kirim pesanan via WhatsApp”, and the honesty line sits above it.
- Seller page uses a left identity block and a right “Cara terima” block; the duplicate “Ringkasan lapak” card was removed. “Chat penjual” is the filled primary action.
- Mobile hero omits the tile strip; the price board starts higher and shows three complete prices. The opening card continues below the fold by design.

- Spacing and palette pass: sections share `80px` phone / `96px` desktop padding; section heading to content is `40px`, supporting copy to content `40px`, and the hero uses an 8px step (`16/24/32/40`). Canvas is warm cream, surfaces warm paper, ink softened forest green, and the accent a pale butter yellow; hairline borders stay low-contrast while input borders keep 3:1.

Known visual gaps remain: the collage is still assembled from product assets rather than a single art-directed market photograph, and the catalog mixes field-lit produce with white studio cutouts. These require new photography, not CSS.


## 10. Bright Grocer implementation

Current app uses the locked B direction: white canvas, mint hero, forest green primary, butter accent. Header has a promo strip, desktop search, cart, then a nav row; mobile has a search row and location row. The home hero is a 6/6 split of conversational copy and a large market photograph with a compact dark-green price receipt over its lower edge. Category tiles are tinted photo cards, seller cards are white bordered cards, product cards are white with square photos and butter quick-add controls. The CTA band is dark green with a butter action.

The full normative spec is `.claude/rules/design/pasar-pagi.md`; this description is the implementation map, not the token source.
