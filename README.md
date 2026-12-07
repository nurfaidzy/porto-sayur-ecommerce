# Pasar Pagi

Marketplace kebutuhan dapur hyperlocal untuk **Sleman dan Kota Yogyakarta**. Prototipe portofolio untuk pitch: satu keranjang lintas penjual, checkout per lapak, hitung ongkir, voucher demo, dan alur pengiriman — tanpa transaksi nyata.

> **Ini demo portofolio.** Tidak ada pesanan, pembayaran, WhatsApp, langganan, atau pengiriman yang benar-benar terjadi. Semua tombol order berakhir di modal “Ini website portofolio”.

## Fitur

- Katalog **28 produk** dari **8 penjual**: sayur, buah, bumbu, alat dapur, dan paket masak.
- Pencarian global dan filter kategori.
- Pemilih lokasi **Sleman / Kota Yogyakarta** yang mengubah katalog dan penjual.
- Keranjang lintas penjual, checkout dan ongkir terpisah per lapak.
- Persistensi keranjang di `localStorage` (`pasar-pagi-cart-v1`).
- Voucher demo `PAGI10`: 10%, maksimal Rp10.000, minimum Rp50.000 per penjual.
- Minimum order Rp25.000 per penjual; gratis ongkir mulai Rp100.000 per penjual.
- Dialog produk, cross-sell, langganan pasar demo, dan halaman toko statis.
- Halaman toko `/toko/[slug]/` untuk 8 penjual.
- Cinematic scroll per section di halaman utama dan halaman toko.
- Metadata, Open Graph, JSON-LD `GroceryStore` + `FAQPage`, sitemap, robots, manifest.
- UI shadcn/ui, Lucide icons, Tailwind v4, dan motion yang menghormati `prefers-reduced-motion`.

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | Next.js 16.5 App Router, React 19 |
| Styling | Tailwind CSS v4, CSS variables |
| UI | shadcn/ui + Radix |
| Motion | Motion / Framer Motion 15 |
| Icons | Lucide React |
| Package manager | pnpm 12 |
| Output | Static export ke `out/` |

## Jalankan

```bash
pnpm install
pnpm dev                 # http://localhost:3000
pnpm exec tsc --noEmit   # type check
pnpm lint
pnpm build               # static export ke out/
python3 -m http.server 4173 -d out   # cek hasil export
```

Tidak ada backend, database, auth, pembayaran, atau API WhatsApp. Build statis di-deploy dari folder `out/`.

## Deploy — GitHub Pages

Target: **https://nurfaidzy.github.io/porto-sayur-ecommerce/**

- Workflow: `.github/workflows/pages.yml` — build `pnpm build`, upload `out/` sebagai Pages artifact.
- Build GitHub Pages memakai `NEXT_PUBLIC_BASE_PATH=/porto-sayur-ecommerce` dan `NEXT_PUBLIC_SITE_URL=https://nurfaidzy.github.io/porto-sayur-ecommerce`.
- Aktifkan sekali di **GitHub → Settings → Pages → Source: GitHub Actions**.
- `out/.nojekyll` ditambahkan workflow agar folder `_next` tidak diabaikan Jekyll.
- Setiap push ke `master` langsung menjadi deployment production. Tidak ada preview deployment terpisah di GitHub Pages.

Untuk preview lokal dengan sub-path:

```bash
NEXT_PUBLIC_BASE_PATH=/porto-sayur-ecommerce \
NEXT_PUBLIC_SITE_URL=https://nurfaidzy.github.io/porto-sayur-ecommerce \
pnpm build
```

Jika memakai custom domain (mis. `pasar-pagi.nurf.my.id`), kosongkan `NEXT_PUBLIC_BASE_PATH`, set `NEXT_PUBLIC_SITE_URL` ke domain tersebut, dan tambahkan `public/CNAME` sesuai domain.


## Struktur

```text
app/
  layout.tsx              font, metadata, provider modal portofolio
  page.tsx                home: providers, sections, cinematic scroll
  toko/[slug]/page.tsx    halaman penjual statis
  globals.css             token warna, Tailwind, cursor, motion
  manifest.ts / robots.ts / sitemap.ts
components/
  marketplace-home.tsx    hero, kategori, musim, flash, paket, langganan, penjual, katalog
  site-header.tsx         header, search, lokasi, nav
  cart.tsx                state keranjang + localStorage
  cart-sheet.tsx          drawer keranjang + checkout per penjual
  product-dialog.tsx      detail produk + cross-sell
  product-card.tsx        kartu produk + quick add
  subscription-dialog.tsx form langganan demo
  cinematic-scroll.tsx    wheel chapter + section reveal
  portfolio-notice.tsx    modal “Ini website portofolio”
  ui/                     komponen shadcn
lib/
  catalog.ts              produk, penjual, ongkir, voucher, aturan bisnis
  site.ts                 nama + URL kanonis
  validation.ts           validasi form kontak
  utils.ts                cn() + scroll
public/images/            WebP produk/hero + CREDITS.md
```

## Data dan aturan bisnis

Semua angka bisnis ada di `lib/catalog.ts`:

- `minOrder` = Rp25.000 per penjual.
- `freeShippingMin` = Rp100.000 per penjual.
- `vouchers` = `PAGI10` (10%, cap Rp10.000, min Rp50.000).
- `deliveryOptions()` = Grab/Gojek, antar penjual/toko, atau ambil sendiri; tarif dari jarak dan tipe penjual.
- `productPrice()` memakai harga flash jika ada.

Harga, stok, penjual, dan promo adalah data contoh. Jangan menambahkan testimoni, rating, atau klaim “terlaris” yang tidak ada di katalog.

## Konfigurasi sebelum deploy

| Yang diganti | Lokasi |
| --- | --- |
| Nama dan URL kanonis | `lib/site.ts`, env `NEXT_PUBLIC_SITE_URL` |
| Produk, penjual, harga, ongkir | `lib/catalog.ts` |
| Foto produk/hero | `public/images/*.webp` + `CREDITS.md` |
| Warna, font, radius, motion | `app/globals.css` + `DESIGN.md` |
| Metadata dan OG image | `app/layout.tsx`, `public/og.jpg` |

Domain fallback `https://pasar-pagi.example` harus diganti lewat `NEXT_PUBLIC_SITE_URL` sebelum produksi.

## Dokumentasi

- [`AGENTS.md`](AGENTS.md) — arsitektur, aturan bisnis, flow, konvensi, dan verifikasi.
- [`DESIGN.md`](DESIGN.md) — design system normatif: token, layout, komponen, motion, aksesibilitas.
- `docs/` — brief, riset, acceptance checks, dan screenshot lokal (di-ignore dari git).
- `misc/` — eksperimen desain lokal (di-ignore dari git).

## Verifikasi

Sebelum merge:

```bash
pnpm exec tsc --noEmit
pnpm lint
rm -rf out && pnpm build
```

Cek manual di 1440px dan 390px: pencarian, ganti lokasi, dialog produk, tambah ke keranjang, checkout kosong (error + fokus), voucher, persistensi setelah reload, dan modal portofolio. Emulasikan `prefers-reduced-motion: reduce` untuk memastikan cinematic scroll dan reveal berhenti.

## Lisensi foto

Foto produk berasal dari Wikimedia Commons; atribusi ada di [`public/images/CREDITS.md`](public/images/CREDITS.md).
