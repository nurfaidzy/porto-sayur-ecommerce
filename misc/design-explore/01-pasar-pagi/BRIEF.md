# BRIEF — Pasar Pagi

Sumber: brief awal, `docs/ui-description.md`, dan arahan Boss pada sesi 5 Desember 2026.

## Produk
Pasar Pagi adalah marketplace lokal kebutuhan dapur untuk Sleman dan Kota Yogyakarta. Pembeli melihat produk dari beberapa lapak, memasukkan beberapa lapak ke satu keranjang, memilih pengiriman per lapak, lalu mengirim pesanan lewat WhatsApp. Ini prototype untuk pitch; belum ada transaksi nyata.

## Pengguna
- Pembeli rumah tangga di Sleman/Jogja, mobile-first, sering membuka saat menyiapkan masakan.
- Ingin bahan segar, harga jelas, dan penjual yang bisa dipercaya.
- Tidak ingin merasa sedang memakai dashboard atau template SaaS.

## Kata Boss (verbatim)
- "terlalu kaku dan tidak friendly saat membuka halaman website ini."
- "bayangkan seperti blibli store, apple store, dan lainnya"
- "the space beetween section or text must be consistent."
- "the colour must be soft."

## Kata kunci rasa
Hangat, ramah, terpercaya, rapi, ringan, lokal.

## Harus tidak terasa seperti
Kaku, korporat, dashboard SaaS, template generik, marketplace yang ramai dan norak, katalog tanpa manusia.

## Kepadatan
Seimbang sampai lapang. Mobile-first. Satu aksi utama per layar. Harga dan asal penjual harus terbaca tanpa usaha.

## Referensi
- Blibli: search dan kategori sebagai pintu masuk, kartu produk jelas, promo terasa hidup.
- Apple Store: ruang lega, foto produk sebagai fokus, tipografi tenang, sedikit elemen.
- Pasar pagi: papan harga, nama petani, jadwal panen, bahasa sehari-hari.

## Batasan
- Stack: Next.js App Router, Tailwind v4, static export.
- Bahasa: Indonesia.
- Tanpa rating, review, testimoni, atau angka karangan.
- Harga dan aturan bisnis dari `lib/catalog.ts`; jangan duplikasi angka di komponen.
- Nomor WhatsApp demo; jangan tampilkan kredensial.
- Target sentuh 44px; `prefers-reduced-motion` dihormati.
- Tidak ada rumah nomor, kode pos, atau nomor telepon nyata pada konten contoh.

## Halaman untuk eksplorasi
1. Beranda: pembuka, search, kategori, harga pagi, lapak, katalog.
2. Halaman lapak: identitas penjual, produk, jadwal, cara terima.
3. Opsional: checkout/keranjang.

## Arah yang sudah disukai
Krem hangat, hijau hutan, kuning mentega, Host Grotesk, sudut lembut, sapaan “Selamat pagi”, headline percakapan, foto produk nyata. Jangan buang identitas ini tanpa alasan.
