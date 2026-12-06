# Brief: Pasar Pagi — marketplace kebutuhan dapur hyperlocal
Tanggal: 2026-12-05
Stage: prototype untuk pitch/portofolio (belum operasi nyata)

Problem:
  Belanja kebutuhan dapur rumah tangga terpecah: sayur dari pasar/WhatsApp, alat dapur dari toko
  lain, dan tidak ada cara melihat petani/penjual mana yang benar-benar dekat. Pembeli tidak tahu
  asal, kesegaran, stok, atau siapa yang mengantar. Penjual lokal (petani, kelompok tani, UMKM alat
  dapur) tidak punya etalase digital yang terpercaya. Website sekarang terasa seperti toko tunggal
  yang terlalu polos, bukan marketplace yang menjual.

Who exactly:
  Rani, 32, orang tua bekerja di Sleman, memasak hampir tiap hari. Belanja sayur mingguan lewat
  WhatsApp/pasar dan alat dapur lewat toko atau marketplace besar. Sadar harga, sibuk, dan tidak
  mau berurusan dengan pesanan yang tidak jelas.

What they do today:
  Chat satu pedagang sayur, pergi ke pasar untuk alat dapur, atau pesan lewat marketplace besar yang
  penjualnya tidak dikenal. Biayanya: waktu, ongkir terpisah, kualitas tidak pasti, dan tidak ada
  hubungan dengan petani setempat.

Why now:
  Prototype ini untuk pitch/portofolio. Perilaku belanja online harian sudah biasa, tetapi marketplace
  kebutuhan dapur belum terasa lokal dan terpercaya. Petani/UMKM butuh kanal langsung; pembeli butuh
  kepastian asal, stok, dan antar.

The great moment:
  Pembeli mengatur lokasi sekali, lalu langsung melihat "Petani 2,4 km dari kamu — panen hari ini"
  dan "Toko dapur di kecamatanmu", mencampur sayur + pisau dalam satu keranjang, dan checkout tiap
  penjual dengan pilihan kurir yang jelas. Rasa yang harus muncul: ini pasar lokal saya, bukan
  katalog anonim.

Riskiest assumption:
  Pembeli mau menyelesaikan checkout terpisah per penjual (ongkir dan pembayaran per petani/toko)
  dan tetap membangun keranjang lintas penjual. Asumsi kedua: penjual sanggup menjaga stok/panen
  tetap akurat tanpa dashboard rumit.

Smallest test:
  Prototype clickable satu kota (Yogyakarta–Sleman): pemilih lokasi, 8–10 penjual (6 petani/kelompok
  tani + 2–3 UMKM alat dapur), ±30 SKU, etalase penjual dengan asal & jadwal panen, keranjang campur,
  checkout per penjual dengan Grab/Gojek, antar sendiri, atau ongkir tetap, serta promo/flash
  sale/voucher/sponsored yang memakai data demo yang ditandai. Uji ke 5 orang.

Not building:
  API Grab/Gojek nyata, pembayaran nyata, verifikasi KTP/NIB, onboarding penjual, sinkronisasi stok,
  cakupan nasional, penagihan iklan, moderasi ulasan, dashboard admin. Semua transaksi prototype
  berhenti di simulasi/WhatsApp, tidak berpura-pura jadi order nyata.

Done looks like:
  Pembeli bisa: pilih lokasi → lihat penjual terdekat → buka etalase petani/toko → tambah sayur dan
  alat dapur → lihat keranjang terpisah per penjual → pilih kurir/ongkir per penjual → sampai di
  ringkasan checkout yang jujur. Promo, flash sale, voucher, paket masak, langganan, dan sponsored
  listing terlihat dan bisa dijelajahi, tetapi diberi label demo dan tidak memakai urgency palsu.

How we'll know:
  Minggu 1: 3 dari 5 tester menyelesaikan pesanan lintas penjual tanpa dibantu; mereka bisa
  menjelaskan kenapa memilih satu petani; tidak ada yang salah paham bahwa satu ongkir berlaku untuk
  semua penjual. Bulan 1: 2 dari 5 kembali membuka prototype; minimal satu tester bertanya apakah
  bisa dipakai untuk kota/penjual lain.

Stop or change if:
  Tester berhenti di langkah ongkir per penjual, menganggapnya terlalu mahal/rumit, atau prototype
  terasa seperti grocery generik dengan banner promo ditempel. Jika itu terjadi, sederhanakan ke
  satu penjual per checkout atau konsolidasikan ongkir lewat hub.

## Keputusan yang sudah diambil
- Nama: Pasar Pagi. Bahasa Indonesia. Stack: Next.js App Router + Tailwind v4, static export.
- Kategori: bahan segar (sayur, buah, bumbu) + alat/kebutuhan dapur (pisau, talenan, wajan, wadah).
- Cakupan: satu kota dulu, Yogyakarta–Sleman; pemilih lokasi tetap ada.
- Penjual: petani individu terverifikasi + kelompok tani; alat dapur: UMKM/toko lokal dulu,
  brand resmi menyusul (perlu konfirmasi).
- Pembeli: rumah tangga.
- Antar: Grab/Gojek atau sejenisnya, antar sendiri oleh penjual, atau ongkir tetap.
- Checkout: keranjang boleh campur, checkout/ongkir/pembayaran terpisah per penjual.
- Sifat data: demo/pitch; harga, stok, rating, jumlah terjual, dan promo adalah data contoh yang
  harus ditandai atau tidak diklaim sebagai nyata.

## Open questions
- Penjual alat dapur: UMKM lokal saja atau brand resmi juga? (asumsi: UMKM lokal dulu)
- Komisi platform: per transaksi, langganan penjual, atau gratis di prototype?
- Promo mana yang harus bisa dihitung prototype: voucher, gratis ongkir, flash sale, paket masak?
- Apakah pembeli boleh memakai beberapa alamat dalam satu sesi (rumah/kantor)?

## Riset
Lihat `docs/research/marketplace-sayur.md`: Sayurbox/Segari, TaniHub, Open Food Network,
cold-start marketplace, retail media, flash sale produk segar.
