# Brief: Pasar Pagi — template e-commerce sayur (satu halaman)

Tanggal: 2026-12-04
Stage: toy (demo portofolio, tanpa transaksi nyata)

Problem:            Menjual bahan sayur online secara umum terasa seperti toko grocery generik —
                    sayurnya jadi wallpaper, bukan bintangnya. Template yang ada jarang yang
                    membuat satu halaman terasa seperti pasar pagi: segar, dekat, dan bisa
                    langsung dipesan lewat WhatsApp.
Who exactly:        Perekrut / calon klien yang membuka link portfolio, melihat satu halaman,
                    menilai rasa desain dan ketelitian detail dalam <60 detik.
What they do today:  Membuka template e-commerce gratisan yang semuanya mirip: hero gradient,
                    grid kartu produk, tombol biru. Tidak ada yang membuktikan selera.
Why now:            Portofolio butuh bukti visual yang bisa dibuka langsung, bukan screenshot di CV.
The great moment:   Hero: headline serif besar di atas krem hangat, foto sayur close-up yang
                    memotong grid, dan satu tombol WhatsApp yang terasa seperti mengobrol dengan
                    pedagang — bukan checkout mesin.
Riskiest assumption: Desain editorial (serif + krem + hijau tua) tetap terbaca sebagai toko sayur
                    yang bisa dipercaya, bukan majalah yang tidak bisa dipesan.
Smallest test:      Satu halaman Next.js dengan katalog statis 8 sayur + CTA WhatsApp; buka di
                    ponsel, tanya 3 orang: "ini jualan apa, dan kamu mau pesan dari sini?"
Not building:       Cart, checkout, pembayaran, login, dashboard admin, multi-bahasa, CMS,
                    halaman detail produk, filter, search, dark mode.
Done looks like:    Satu halaman responsif: hero, 8 produk unggulan dengan harga per ikat/kg,
                    3 langkah cara pesan, area kirim + ongkir, testimoni, FAQ, footer, dan CTA
                    WhatsApp yang selalu terjangkau.
How we'll know:     Minggu 1: halaman tampil <2 dtk, semua link WhatsApp membuka chat dengan pesan
                    terisi, tidak ada layout rusak di 360px. Bulan 1: dipakai sebagai item portfolio
                    dan minimal satu orang bertanya "ini bisa dipakai untuk toko saya?".
Stop or change if:  Halaman terasa seperti template grocery generik, atau foto/teks saling
                    berebut perhatian sehingga CTA tidak terlihat dalam 5 detik pertama.

## Keputusan yang sudah diambil

- Nama brand: Pasar Pagi. Bahasa: Indonesia.
- Stack: Next.js (App Router) + Tailwind CSS v4 + komponen gaya shadcn/ui.
- Arah visual: editorial pasar segar — krem hangat (#F6F0E4), hijau tua (#1E3A2B),
  aksen tomat (#C6432B), serif display (Fraunces) + sans (Inter).
- CTA utama: WhatsApp (nomor placeholder di `lib/site.ts`, diganti pemakai template).
- Data produk: statis di `lib/products.ts`, 8 item, harga realistis per ikat/kg.
- Foto: Unsplash (lisensi bebas), disimpan lokal di `public/images/` + `public/images/CREDITS.md`.

## Asumsi / risiko

- Nomor WhatsApp asli belum ada -> placeholder, ditandai di README.
- Harga & ketersediaan sayur musiman -> data demo, bukan janji.
- Testimoni fiktif -> diberi label "contoh" di komentar kode, bukan di UI.
