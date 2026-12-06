# Riset: Marketplace Sayur Multi-Penjual per Lokasi

Tanggal: 5 Desember 2026
Status: riset produk sebelum brief; belum ada keputusan build.

## Pertanyaan yang dijawab

1. Kenapa e-grocery Indonesia banyak yang gagal atau pivot?
2. Model mana yang cocok untuk marketplace petani multi-penjual, hyperlocal?
3. Fitur mana yang benar-benar menambah penjualan, dan mana yang jadi kosmetik?
4. Apa yang salah dari UI sekarang sehingga tidak terasa “menjual”?

## Temuan utama

### 1. Pemenang e-grocery Indonesia mengendalikan supply chain, bukan hanya menghubungkan

- **Sayurbox** sumber langsung dari petani, punya hub sortir, jadwal same-day, gratis ongkir di ambang belanja tertentu. Modelnya full-stack: kualitas, sortir, dan antar dikelola sendiri. Ini yang membuat “segar” bisa dijanjikan.
- **Segari** menang lewat jaringan agen dan komunitas microlocal; pengiriman 30 menit, pilih lokasi + slot. Densitas lokal lebih penting daripada cakupan nasional.
- Keduanya pernah efisiensi/PHK saat pertumbuhan B2C melambat — bukti bahwa biaya logistik + akuisisi pelanggan adalah inti ekonomi, bukan fitur aplikasi.
- Sumber: IFC (Sayurbox), AC Ventures (Segari), Tech in Asia (Sayurbox 2023), Google Play/App Store (slot & free shipping), Locality Partners (2026).

### 2. Marketplace petani murni tanpa operasi sulit dipercaya pembeli

- **TaniHub** gagal setelah ekspansi ke logistik (TaniSupply) dan pembiayaan (TaniFund). Pelajaran yang dilaporkan: terlalu ambisius, biaya operasi + marketing B2C tinggi, fokus B2B terlambat.
- **AgriAku** bertahan di B2B sarana produksi (input), bukan jual sayur ke rumah tangga. Artinya pasar petani lebih matang di sisi hulu/agregasi daripada consumer marketplace murni.
- **Open Food Network** berhasil di modelhub/komunitas: petani punya etalase, tapi ada food hub yang mengagregasi pesanan, order cycle mingguan, dan pengiriman bersama. Multi-vendor tidak berarti setiap petani mengantar sendiri.
- Sumber: The Runway (TaniHub), AgriAku, Open Food Network.

### 3. Cold start memenangkan satu kota, bukan “se-Indonesia”

- Playbook marketplace dua sisi berulang: batasi geografi sampai densitas cukup, onboarding suplai manual 50–100 penjual pertama, satu vertikal.
- Untuk sayur, densitas = jumlah petani/penjual aktif per kecamatan + jumlah rumah tangga yang bisa dilayani dalam radius antar.
- Menampilkan “seluruh Indonesia” di versi pertama membuat setiap lokasi terasa kosong, ongkir tidak masuk akal, dan kualitas tidak bisa dijamin.
- Sumber: Sharetribe, Kanopy Labs, The Moat (cold start density).

### 4. Promo dan flash sale adalah taktik permintaan, bukan fondasi

- Grocery besar memakai flash sale untuk **surplus/kedaluwarsa** (contoh Flashfood: shrink turun ~27%), bukan untuk semua produk.
- Retail media/ads adalah mesin margin grocery modern (Instacart: sebagian besar biaya platform bisa tertutup iklan), tetapi hanya bekerja setelah ada traffic dan advertiser.
- Flash sale palsu (countdown/stock karangan) merusak kepercayaan. Di produk segar, diskon terlalu sering juga mengajari pembeli menunggu diskon.
- Sumber: CNBC/Flashfood, IGA, Instacart retail media.

### 5. Kepercayaan pada hasil tani adalah produk, bukan badge

- Risiko utama pembeli: kualitas tidak sesuai foto, berat kurang, sayur layu, penjual hilang.
- Karena itu alur yang menang: verifikasi penjual, foto + berat asli sebelum bayar, jaminan ganti, lacak asal (kebun/kecamatan), rating hanya dari pesanan nyata.
- Riset adopsi e-commerce petani menyoroti literasi digital, logistik, dan pembayaran sebagai penghalang; marketplace harus mengurangi beban itu, bukan menambah dashboard rumit.
- Sumber: Springer (adopsi e-commerce petani), PasarMIKRO (trust first mile), studi preferensi konsumen sayur online.

## Model yang direkomendasikan

**Marketplace hyperlocal dengan hub per kota (hybrid), mulai Yogyakarta/Sleman.**

- Petani/penjual punya etalase sendiri: profil, kebun, komoditas, jadwal panen, harga, radius.
- Pembeli memilih lokasi; katalog hanya menampilkan penjual yang bisa mengantar ke lokasi itu.
- Pesanan multi-penjual dikonsolidasikan di hub/collection point; platform yang mengantar. Satu ongkir, satu jadwal, satu jaminan kualitas.
- Petani fokus menanam dan menyiapkan panen; platform mengurus sortir, foto/berat, rute, dan layanan pelanggan.
- Setelah densitas dan repeat purchase terbukti, baru buka fitur promosi berbayar (sponsored listing) dan flash sale surplus dengan stok nyata.

Alasan: model full marketplace murni (petani antar sendiri) paling murah dibangun tetapi paling rapuh pada kualitas dan ongkir; model full-stack tanpa etalase petani menghilangkan diferensiasi “dari petani”. Hybrid mempertahankan keduanya.

## Prioritas fitur

### Harus ada (kepercayaan + likuiditas)
- Pemilih lokasi (kota/kecamatan) yang tersimpan; katalog difilter radius.
- Etalase penjual: nama, kebun/daerah, jarak, komoditas, jadwal panen, rating dari pesanan nyata.
- Stok per penjual + pre-order/order cycle (tutup 14.00, kirim besok).
- Keranjang multi-penjual dengan subtotal per penjual, satu ongkir konsolidasi.
- Foto + berat asli sebelum bayar; jaminan ganti; status pesanan jelas.
- Checkout QRIS/COD/transfer; alamat; slot antar.

### Sebaiknya ada (konversi)
- Banner promo musiman berbasis panen nyata.
- Voucher ongkir / gratis ongkir dengan ambang.
- Bundling “paket masak” dari beberapa komoditas.
- Flash sale khusus surplus dengan stok dan waktu nyata.
- Ulasan dengan foto setelah pesanan selesai.
- Chat penjual (atau janji balas platform).

### Nanti (monetisasi)
- Sponsored listing berlabel “Bersponsor”.
- Dashboard petani (stok, pesanan, pembayaran).
- Langganan sayur mingguan.
- Iklan retail media, loyalitas, referral, B2B warung/resto.

### Jangan sekarang
- Peta seluruh Indonesia yang setiap kotanya kosong.
- Countdown/stock palsu, review karangan, “terjual 1.000” tanpa data.
- Iklan berbayar sebelum ada traffic.
- Flash sale semua produk; diskon merusak margin dan kepercayaan.

## Kenapa UI sekarang terasa tidak menjual

- Tidak ada lapisan penjual: terlihat seperti toko tunggal, bukan marketplace.
- Tidak ada lokasi: pembeli tidak tahu apakah bisa dikirim ke daerahnya.
- Tidak ada merchandising: tidak ada promo, paket, panen hari ini, atau alasan kembali besok.
- Terlalu banyak ruang editorial; tidak ada densitas katalog, rating, jumlah terjual, atau sinyal sosial.
- Tidak ada urgency yang jujur (stok panen terbatas, order cut-off) — hanya teks.

## Metrik yang menentukan berhasil

- Repeat purchase dalam 14 hari.
- Fill rate pesanan per penjual.
- Rata-rata keranjang dan jumlah penjual per pesanan.
- Biaya antar per pesanan.
- Tingkat keluhan kualitas/berat dan penyelesaiannya.
- Waktu dari panen ke pintu.

## Pertanyaan terbuka (untuk interview)

1. Siapa yang mengantar: platform, penjual, atau hybrid?
2. Satu kota dulu atau langsung banyak kota?
3. Ini demo portofolio atau bisnis yang akan dijalankan?
4. Siapa penjual pertama: petani individu, kelompok tani, atau tengkulak/UMKM?
5. Pembeli utama: rumah tangga, warung/resto, atau keduanya?

## Sumber

- IFC — Indonesia’s Digi-Agri Revolution (2022)
- AC Ventures — Segari agent networks / microlocal communities
- The Runway — TaniHub’s collapse (2024)
- Tech in Asia — Sayurbox layoffs (2023)
- Locality Partners — Indonesia quick commerce/e-grocery 2026
- Open Food Network — software platform & food hubs
- Sharetribe / Kanopy Labs / The Moat — marketplace cold start
- Instacart / Wave Grocery / CNBC / IGA — retail media & perishable flash sales
- Springer / PasarMIKRO / jurnal UST — adopsi e-commerce petani & preferensi sayur online
