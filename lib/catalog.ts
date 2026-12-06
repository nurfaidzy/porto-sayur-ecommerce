export type CategoryId = "sayur" | "bumbu" | "alat" | "paket";

export type Location = {
  id: string;
  label: string;
};

export type Seller = {
  id: string;
  slug: string;
  name: string;
  type: "Petani" | "Kelompok tani" | "Toko dapur";
  area: string;
  city: string;
  covers: string[];
  distanceKm: number;
  verified: boolean;
  since: number;
  rating: number;
  reviews: number;
  story: string;
  schedule: string;
  image: string;
  initial: string;
};

export type DeliveryOption = {
  id: string;
  label: string;
  fee: number;
  eta: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  sellerId: string;
  price: number;
  compareAt?: number;
  unit: string;
  servings?: string;
  image: string;
  thumb: string;
  note: string;
  badge?: string;
  sponsored?: boolean;
  bundle?: string[];
  pairsWith?: string[];
  flash?: { price: number; stockLeft: number; stockTotal: number };
};

export const locations: Location[] = [
  { id: "sleman", label: "Sleman" },
  { id: "yogyakarta", label: "Kota Yogyakarta" },
];

export const categories: { id: CategoryId | "semua"; label: string; image: string }[] = [
  { id: "semua", label: "Semua", image: "/images/bayam-900.webp" },
  { id: "sayur", label: "Sayur & buah", image: "/images/tomat-900.webp" },
  { id: "bumbu", label: "Bumbu dapur", image: "/images/cabai-900.webp" },
  { id: "alat", label: "Alat dapur", image: "/images/tool-board-900.webp" },
  { id: "paket", label: "Paket masak", image: "/images/kangkung-900.webp" },
];

export const sellers: Seller[] = [
  {
    id: "sutrisno",
    slug: "kebun-pak-sutrisno",
    name: "Kebun Pak Sutrisno",
    type: "Petani",
    area: "Mlati",
    city: "Sleman",
    covers: ["sleman"],
    distanceKm: 2.4,
    verified: true,
    since: 2018,
    rating: 4.8,
    reviews: 126,
    story:
      "Sayur daun ditanam di bedeng dekat Sungai Code. Dipetik mulai 04.30, diikat setelah ditimbang.",
    schedule: "Panen Senin–Sabtu, 04.30",
    image: "/images/bayam-900.webp",
    initial: "S",
  },
  {
    id: "sumber-rejeki",
    slug: "kelompok-tani-sumber-rejeki",
    name: "Kelompok Tani Sumber Rejeki",
    type: "Kelompok tani",
    area: "Godean",
    city: "Sleman",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 5.1,
    verified: true,
    since: 2016,
    rating: 4.7,
    reviews: 214,
    story:
      "Dua belas petani di Godean menggabungkan hasil panen supaya stok lebih stabil dan harga tetap wajar.",
    schedule: "Panen setiap hari, kirim pagi",
    image: "/images/wortel-900.webp",
    initial: "SR",
  },
  {
    id: "tuminah",
    slug: "kebun-bu-tuminah",
    name: "Kebun Bu Tuminah",
    type: "Petani",
    area: "Depok",
    city: "Sleman",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 3.8,
    verified: true,
    since: 2020,
    rating: 4.9,
    reviews: 98,
    story:
      "Cabai dan bawang dijemur di halaman rumah. Pembeli boleh minta foto sebelum dibungkus.",
    schedule: "Panen Selasa & Jumat",
    image: "/images/cabai-900.webp",
    initial: "T",
  },
  {
    id: "bambang",
    slug: "kebun-pak-bambang",
    name: "Kebun Pak Bambang",
    type: "Petani",
    area: "Pakem",
    city: "Sleman",
    covers: ["sleman"],
    distanceKm: 9.3,
    verified: true,
    since: 2015,
    rating: 4.6,
    reviews: 77,
    story:
      "Brokoli dan timun tumbuh di lereng Merapi. Pengiriman pagi supaya sampai sebelum siang.",
    schedule: "Panen Senin, Rabu, Jumat",
    image: "/images/brokoli-900.webp",
    initial: "B",
  },
  {
    id: "raras",
    slug: "toko-dapur-bu-raras",
    name: "Toko Dapur Bu Raras",
    type: "Toko dapur",
    area: "Gondokusuman",
    city: "Kota Yogyakarta",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 4.2,
    verified: true,
    since: 2019,
    rating: 4.8,
    reviews: 163,
    story:
      "Alat dapur dipilih satu per satu: pisau yang bisa diasah, talenan kayu keras, bukan lapisan tipis.",
    schedule: "Buka setiap hari, 08.00–19.00",
    image: "/images/tool-knife-900.webp",
    initial: "R",
  },
  {
    id: "timah",
    slug: "dapur-timah",
    name: "Dapur Timah",
    type: "Toko dapur",
    area: "Umbulharjo",
    city: "Kota Yogyakarta",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 6.7,
    verified: true,
    since: 2021,
    rating: 4.7,
    reviews: 61,
    story:
      "Wajan besi dan wadah kaca untuk dapur kecil. Bisa tanya ukuran sebelum pesan.",
    schedule: "Buka Selasa–Minggu, 09.00–18.00",
    image: "/images/tool-wok-900.webp",
    initial: "DT",
  },
  {
    id: "yuni",
    slug: "kebun-bu-yuni",
    name: "Kebun Bu Yuni",
    type: "Petani",
    area: "Berbah",
    city: "Sleman",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 7.1,
    verified: true,
    since: 2017,
    rating: 4.8,
    reviews: 84,
    story:
      "Bedeng sayur di Berbah ditanam bergilir supaya panen tidak menumpuk. Kentang dan buncis dipetik pagi, lalu ditimbang di teras.",
    schedule: "Panen Senin–Sabtu, 04.30",
    image: "/images/kentang-900.webp",
    initial: "Y",
  },
  {
    id: "sari",
    slug: "toko-bu-sari",
    name: "Toko Bu Sari",
    type: "Toko dapur",
    area: "Depok",
    city: "Sleman",
    covers: ["sleman", "yogyakarta"],
    distanceKm: 3.6,
    verified: true,
    since: 2020,
    rating: 4.7,
    reviews: 52,
    story:
      "Bumbu basah dibeli dari petani sekitar Depok dan disimpan di wadah kecil supaya tetap segar. Bisa minta jumlah sesuai resep.",
    schedule: "Buka setiap hari, 07.00–18.00",
    image: "/images/bawang-putih-900.webp",
    initial: "BS",
  },
];

export const products: Product[] = [
  {
    id: "bayam",
    slug: "bayam-hijau",
    name: "Bayam hijau",
    category: "sayur",
    sellerId: "sutrisno",
    price: 5000,
    compareAt: 6500,
    unit: "ikat",
    image: "/images/bayam-900.webp",
    thumb: "/images/bayam-200.webp",
    note: "Daun tebal, batang muda. Cukup untuk 2–3 porsi.",
    pairsWith: ["bawang-putih", "cabai"],
    flash: { price: 4200, stockLeft: 12, stockTotal: 30 },
    badge: "Paling dicari",
  },
  {
    id: "kangkung",
    slug: "kangkung",
    name: "Kangkung",
    category: "sayur",
    sellerId: "sutrisno",
    price: 6000,
    unit: "ikat",
    image: "/images/kangkung-900.webp",
    thumb: "/images/kangkung-200.webp",
    note: "Dipetik pagi, masih renyah.",
    pairsWith: ["bawang-putih", "cabai"],
  },
  {
    id: "tomat",
    slug: "tomat-apel",
    name: "Tomat apel",
    category: "sayur",
    sellerId: "sutrisno",
    price: 15000,
    unit: "kg",
    image: "/images/tomat-900.webp",
    thumb: "/images/tomat-200.webp",
    note: "Matang pohon, tidak asam.",
    pairsWith: ["bawang-merah", "cabai"],
  },
  {
    id: "wortel",
    slug: "wortel-lokal",
    name: "Wortel lokal",
    category: "sayur",
    sellerId: "sumber-rejeki",
    price: 12000,
    unit: "kg",
    image: "/images/wortel-900.webp",
    thumb: "/images/wortel-200.webp",
    note: "Manis, cocok untuk sup.",
    pairsWith: ["kentang", "buncis"],
  },
  {
    id: "brokoli",
    slug: "brokoli",
    name: "Brokoli",
    category: "sayur",
    sellerId: "bambang",
    price: 14000,
    unit: "bonggol",
    image: "/images/brokoli-900.webp",
    thumb: "/images/brokoli-200.webp",
    note: "Padat, kuntum rapat.",
    pairsWith: ["bawang-putih"],
  },
  {
    id: "timun",
    slug: "timun-lokal",
    name: "Timun lokal",
    category: "sayur",
    sellerId: "bambang",
    price: 10000,
    compareAt: 13000,
    unit: "kg",
    image: "/images/timun-900.webp",
    thumb: "/images/timun-200.webp",
    note: "Tipis kulit, banyak air.",
    pairsWith: ["cabai"],
    flash: { price: 7500, stockLeft: 7, stockTotal: 20 },
  },
  {
    id: "cabai",
    slug: "cabai-rawit",
    name: "Cabai rawit",
    category: "bumbu",
    sellerId: "tuminah",
    price: 8000,
    compareAt: 10000,
    unit: "ons",
    image: "/images/cabai-900.webp",
    thumb: "/images/cabai-200.webp",
    note: "Merah dan kuning, pedasnya beda.",
    pairsWith: ["bawang-merah", "bawang-putih"],
    flash: { price: 6400, stockLeft: 8, stockTotal: 24 },
  },
  {
    id: "bawang",
    slug: "bawang-merah",
    name: "Bawang merah",
    category: "bumbu",
    sellerId: "tuminah",
    price: 7000,
    unit: "ons",
    image: "/images/bawang-merah-900.webp",
    thumb: "/images/bawang-merah-200.webp",
    note: "Kering, mudah dikupas.",
    pairsWith: ["cabai"],
  },
  {
    id: "paket-sop",
    slug: "paket-sop",
    name: "Paket sop",
    category: "paket",
    sellerId: "sumber-rejeki",
    price: 25000,
    compareAt: 30000,
    unit: "paket",
    servings: "4 porsi",
    image: "/images/paket-sop-900.webp",
    thumb: "/images/paket-sop-200.webp",
    note: "Wortel, kentang, buncis, daun bawang.",
    pairsWith: ["bawang-putih", "daun-bawang"],
    bundle: ["wortel", "kentang", "buncis", "daun-bawang"],
    badge: "Hemat 5.000",
    flash: { price: 22000, stockLeft: 5, stockTotal: 15 },
  },
  {
    id: "paket-tumis",
    slug: "paket-tumis",
    name: "Paket tumis",
    category: "paket",
    sellerId: "sumber-rejeki",
    price: 18000,
    unit: "paket",
    servings: "3 porsi",
    image: "/images/paket-tumis-900.webp",
    thumb: "/images/paket-tumis-200.webp",
    note: "Kangkung, bawang putih, cabai, bawang merah.",
    pairsWith: ["bawang-putih", "cabai"],
    bundle: ["kangkung", "bawang-putih", "cabai", "bawang-merah"],
  },
  {
    id: "paket-capcay",
    slug: "paket-capcay",
    name: "Paket capcay",
    category: "paket",
    sellerId: "sumber-rejeki",
    price: 22000,
    unit: "paket",
    servings: "3 porsi",
    image: "/images/paket-capcay-900.webp",
    thumb: "/images/paket-capcay-200.webp",
    note: "Wortel, buncis, sawi, bawang putih.",
    pairsWith: ["bawang-putih", "cabai"],
    bundle: ["wortel", "buncis", "sawi", "bawang-putih"],
  },
  {
    id: "paket-lodeh",
    slug: "paket-lodeh",
    name: "Paket lodeh",
    category: "paket",
    sellerId: "sumber-rejeki",
    price: 20000,
    unit: "paket",
    servings: "4 porsi",
    image: "/images/paket-lodeh-900.webp",
    thumb: "/images/paket-lodeh-200.webp",
    note: "Terong, kacang panjang, cabai, bawang merah.",
    pairsWith: ["bawang-merah", "daun-bawang"],
    bundle: ["terong", "kacang-panjang", "cabai", "bawang"],
  },
  {
    id: "pisau",
    slug: "pisau-chef",
    name: "Pisau chef 8 inci",
    category: "alat",
    sellerId: "raras",
    price: 89000,
    compareAt: 110000,
    unit: "bilah",
    image: "/images/tool-knife-900.webp",
    thumb: "/images/tool-knife-200.webp",
    note: "Baja karbon, gagang kayu. Bisa diasah ulang.",
    sponsored: true,
  },
  {
    id: "talenan",
    slug: "talenan-kayu",
    name: "Talenan kayu",
    category: "alat",
    sellerId: "raras",
    price: 65000,
    unit: "buah",
    image: "/images/tool-board-900.webp",
    thumb: "/images/tool-board-200.webp",
    note: "Kayu keras 30 × 20 cm, tidak mudah retak.",
  },
  {
    id: "wajan",
    slug: "wajan-besi",
    name: "Wajan besi 32 cm",
    category: "alat",
    sellerId: "timah",
    price: 125000,
    unit: "buah",
    image: "/images/tool-wok-900.webp",
    thumb: "/images/tool-wok-200.webp",
    note: "Besi tempa, siap dipakai setelah disemai minyak.",
  },
  {
    id: "jar",
    slug: "jar-kaca",
    name: "Set jar kaca",
    category: "alat",
    sellerId: "timah",
    price: 79000,
    unit: "set 3",
    image: "/images/tool-jar-900.webp",
    thumb: "/images/tool-jar-200.webp",
    note: "Tiga ukuran, tutup karet kedap.",
  },
  {
    id: "kentang",
    slug: "kentang-lokal",
    name: "Kentang lokal",
    category: "sayur",
    sellerId: "yuni",
    price: 14000,
    unit: "kg",
    image: "/images/kentang-900.webp",
    thumb: "/images/kentang-200.webp",
    note: "Cocok untuk sup dan perkedel.",
    pairsWith: ["buncis", "daun-bawang"],
  },
  {
    id: "buncis",
    slug: "buncis-muda",
    name: "Buncis muda",
    category: "sayur",
    sellerId: "yuni",
    price: 11000,
    unit: "kg",
    image: "/images/buncis-900.webp",
    thumb: "/images/buncis-200.webp",
    note: "Renyah; potong ujung sebelum ditumis.",
    pairsWith: ["kentang", "wortel"],
  },
  {
    id: "sawi",
    slug: "sawi-hijau",
    name: "Sawi hijau",
    category: "sayur",
    sellerId: "yuni",
    price: 6000,
    unit: "ikat",
    image: "/images/sawi-900.webp",
    thumb: "/images/sawi-200.webp",
    note: "Daun lebar, batang manis.",
    pairsWith: ["bawang-putih", "cabai"],
  },
  {
    id: "terong",
    slug: "terong-lokal",
    name: "Terong lokal",
    category: "sayur",
    sellerId: "yuni",
    price: 9000,
    unit: "kg",
    image: "/images/terong-900.webp",
    thumb: "/images/terong-200.webp",
    note: "Ungu atau putih, pilih saat memesan.",
    pairsWith: ["cabai", "bawang-merah"],
  },
  {
    id: "jagung",
    slug: "jagung-manis",
    name: "Jagung manis",
    category: "sayur",
    sellerId: "sumber-rejeki",
    price: 8000,
    unit: "buah",
    image: "/images/jagung-900.webp",
    thumb: "/images/jagung-200.webp",
    note: "Manis; rebus, bakar, atau buat sup.",
    pairsWith: ["daun-bawang"],
  },
  {
    id: "labu-siam",
    slug: "labu-siam",
    name: "Labu siam",
    category: "sayur",
    sellerId: "sumber-rejeki",
    price: 7000,
    unit: "buah",
    image: "/images/labu-siam-900.webp",
    thumb: "/images/labu-siam-200.webp",
    note: "Muda dan sedikit biji.",
    pairsWith: ["daun-bawang"],
  },
  {
    id: "kacang-panjang",
    slug: "kacang-panjang",
    name: "Kacang panjang",
    category: "sayur",
    sellerId: "sumber-rejeki",
    price: 10000,
    unit: "ikat",
    image: "/images/kacang-panjang-900.webp",
    thumb: "/images/kacang-panjang-200.webp",
    note: "Untuk tumis, lodeh, atau urap.",
    pairsWith: ["cabai", "bawang-merah"],
  },
  {
    id: "daun-bawang",
    slug: "daun-bawang",
    name: "Daun bawang",
    category: "sayur",
    sellerId: "sumber-rejeki",
    price: 4000,
    unit: "ikat",
    image: "/images/daun-bawang-900.webp",
    thumb: "/images/daun-bawang-200.webp",
    note: "Untuk taburan, telur dadar, dan sup.",
    pairsWith: ["bawang-merah"],
  },
  {
    id: "bawang-putih",
    slug: "bawang-putih",
    name: "Bawang putih",
    category: "bumbu",
    sellerId: "sari",
    price: 12000,
    unit: "ons",
    image: "/images/bawang-putih-900.webp",
    thumb: "/images/bawang-putih-200.webp",
    note: "Siung besar, mudah dikupas.",
    pairsWith: ["cabai"],
  },
  {
    id: "jahe",
    slug: "jahe-emprit",
    name: "Jahe emprit",
    category: "bumbu",
    sellerId: "sari",
    price: 6000,
    unit: "ons",
    image: "/images/jahe-900.webp",
    thumb: "/images/jahe-200.webp",
    note: "Pedas hangat untuk wedang dan bumbu.",
    pairsWith: ["kunyit"],
  },
  {
    id: "kunyit",
    slug: "kunyit",
    name: "Kunyit",
    category: "bumbu",
    sellerId: "sari",
    price: 5000,
    unit: "ons",
    image: "/images/kunyit-900.webp",
    thumb: "/images/kunyit-200.webp",
    note: "Untuk bumbu, jamu, dan marinasi.",
    pairsWith: ["jahe"],
  },
  {
    id: "cabai-hijau",
    slug: "cabai-hijau",
    name: "Cabai hijau",
    category: "bumbu",
    sellerId: "sari",
    price: 7500,
    unit: "ons",
    image: "/images/cabai-hijau-900.webp",
    thumb: "/images/cabai-hijau-200.webp",
    note: "Pedas segar untuk sambal dan tumis.",
    pairsWith: ["bawang-merah"],
  },
];

export const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number) {
  return rupiah.format(value);
}

export function getSellerBySlug(slug: string) {
  return sellers.find((seller) => seller.slug === slug);
}

export function sellerOf(product: Product) {
  return sellers.find((seller) => seller.id === product.sellerId)!;
}

export function productsInLocation(locationId: string) {
  const ids = new Set(
    sellers.filter((seller) => seller.covers.includes(locationId)).map((seller) => seller.id),
  );
  return products.filter((product) => ids.has(product.sellerId));
}

export function sellersInLocation(locationId: string) {
  return sellers.filter((seller) => seller.covers.includes(locationId));
}

export function productsOfSeller(sellerId: string) {
  return products.filter((product) => product.sellerId === sellerId);
}

export function productPrice(product: Product) {
  return product.flash?.price ?? product.price;
}

export function deliveryOptions(seller: Seller): DeliveryOption[] {
  const instant = 9000 + Math.round(seller.distanceKm * 1000);
  const self = seller.type === "Toko dapur" ? 7000 : 4000 + Math.round(seller.distanceKm * 500);
  return [
    { id: "instant", label: "Grab/Gojek", fee: instant, eta: "1–2 jam" },
    {
      id: seller.type === "Toko dapur" ? "store" : "seller",
      label: seller.type === "Toko dapur" ? "Antar toko" : "Antar petani",
      fee: self,
      eta: seller.type === "Toko dapur" ? "Hari ini" : "Besok pagi",
    },
    { id: "pickup", label: "Ambil sendiri", fee: 0, eta: "Siap 1 jam" },
  ];
}

export const vouchers = [
  {
    code: "PAGI10",
    label: "Diskon 10%, maksimal Rp10.000",
    minSubtotal: 50_000,
    percent: 10,
    maxDiscount: 10_000,
  },
] as const;

export function discountFor(code: string | null, subtotal: number) {
  if (!code) return 0;
  const voucher = vouchers.find((item) => item.code === code.toUpperCase());
  if (!voucher || subtotal < voucher.minSubtotal) return 0;
  return Math.min(voucher.maxDiscount, Math.round((subtotal * voucher.percent) / 100));
}

export const freeShippingMin = 100_000;
export const minOrder = 25_000;
