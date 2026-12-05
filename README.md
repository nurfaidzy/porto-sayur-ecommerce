# Pasar Pagi

Template landing page e-commerce untuk penjual sayur. Satu halaman, tanpa cart, tanpa checkout —
pesanan masuk lewat WhatsApp. Dibuat sebagai demo portofolio.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)

## Jalankan

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm lint
```

## Yang perlu diganti sebelum dipakai

| File | Isi |
| --- | --- |
| `lib/site.ts` | Nama toko, nomor WhatsApp, jam buka, area kirim, cutoff |
| `lib/products.ts` | Produk, satuan, harga, catatan, badge |
| `public/images/*.jpg` | Foto produk (ganti dengan foto sendiri) |
| `app/page.tsx` | Copy hero, langkah pesan, tabel ongkir, testimoni, FAQ |

Nomor WhatsApp di repo ini masih placeholder (`6281234567890`). Testimoni dan harga adalah contoh.

## Struktur

```
app/
  layout.tsx        font, metadata, warna dasar
  page.tsx          seluruh halaman (server component)
  globals.css       token warna + Tailwind v4
components/
  smooth-scroll.tsx Lenis smooth scroll (reduced-motion aware)
  shop.tsx          rail etalase + tray pesanan (client)
  site-header.tsx   nav + CTA WhatsApp
  icons.tsx         ikon inline SVG
  ui/button.tsx     varian tombol gaya shadcn
lib/
  site.ts           konfigurasi toko
  products.ts       data produk + format rupiah
  utils.ts          cn()
docs/               brief, acceptance checks, screenshots
public/images/      foto + CREDITS.md
```

## Catatan desain

- Arah visual: poster pasar — kanvas `#F5F5EC`, hijau terpal `#0B3B32`, kuning `#F5C63C`, tomat `#E04A2A`.
- Font: Bricolage Grotesque (display) + Instrument Sans (teks).
- Interaktif: tray pesanan menyusun teks WhatsApp dan smooth scroll Lenis. Tanpa animasi dekoratif.
- Foto dari Wikimedia Commons, lisensi tercatat di `public/images/CREDITS.md`.
