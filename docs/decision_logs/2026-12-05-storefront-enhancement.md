# Storefront enhancement — 2026-12-05

## Context
Demo vegetable shop "Pasar Pagi": Next.js App Router, static export, WhatsApp checkout without a backend.
Four parallel audits (visual, ecommerce/a11y, performance/SEO, copy) produced the worklist.

## Decisions
- **Images**: pre-generated WebP (900w products, 200w cart thumbs, 1600w hero) and deleted unused JPEGs.
  Static export disables next/image optimisation, so derivatives are committed rather than a loader.
  Measured: 8 product JPEGs 1.05 MB -> 425 KB WebP + 51 KB thumbs; deploy images 1.7 MB -> 632 KB.
- **Totals**: every money figure before packing is labelled "perkiraan" (estimate); WhatsApp message
  says the final total is confirmed after weighing. Prevents treating the cart total as a quote.
- **Checkout**: no fake order placement. Submit validates, opens WhatsApp with the full message, and
  the result screen says the order is not sent until the customer presses send in WhatsApp.
- **Header**: cart-aware "Pesan sayur" (opens cart when it has items); mobile menu; "Keranjang" label
  to separate cart from the order action.
- **Accessibility**: focus trap + opener restoration for both dialogs; field errors with role=alert,
  aria-describedby, focus and scroll to first invalid; aria-live for cart totals; 44px controls.
- **SEO**: canonical/OG/Twitter with a real 1200x630 image, GroceryStore + FAQPage JSON-LD generated
  from product data, robots/sitemap/manifest/icons, Indonesian 404. Domain placeholder
  `https://pasar-pagi.example` must be replaced before production.
- **Removed**: invented testimonial (already gone), duplicate "Berat dulu" section, repeated weigh
  promise; added one assurance list under the delivery table.

## Open
- Taste-skill structural checker still reports FAILs bound to its own kit (section heights, wrap
  classes, focus ring detection); copy-lint is 0 FAIL / 0 WARN. This is a Tailwind implementation,
  not the skill's kit; the gate stays OPEN and is reported honestly.
- Cart is in-memory; reload empties it. WhatsApp number is a placeholder in lib/site.ts.
