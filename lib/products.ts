export type Product = {
  slug: string;
  name: string;
  unit: string;
  price: number;
  note: string;
  image: string;
  thumb: string;
  alt: string;
  badge?: string;
  category: "Sayur hijau" | "Umbi & akar" | "Buah sayur" | "Bumbu dapur";
};

export const products: Product[] = [
  {
    slug: "bayam",
    name: "Bayam hijau",
    unit: "1 ikat",
    price: 5000,
    note: "Daun tebal, batang muda",
    category: "Sayur hijau",
    image: "/images/bayam-900.webp",
    thumb: "/images/bayam-200.webp",
    alt: "Seikat bayam hijau segar",
    badge: "Paling dicari",
  },
  {
    slug: "kangkung",
    name: "Kangkung",
    unit: "1 ikat",
    price: 6000,
    note: "Dipetik pagi, masih renyah",
    category: "Sayur hijau",
    image: "/images/kangkung-900.webp",
    thumb: "/images/kangkung-200.webp",
    alt: "Tumpukan ikat kangkung segar",
  },
  {
    slug: "wortel",
    name: "Wortel lokal",
    unit: "1 kg",
    price: 12000,
    note: "Manis, cocok untuk sup",
    category: "Umbi & akar",
    image: "/images/wortel-900.webp",
    thumb: "/images/wortel-200.webp",
    alt: "Bonggol wortel oranye dengan daun",
  },
  {
    slug: "tomat",
    name: "Tomat apel",
    unit: "1 kg",
    price: 15000,
    note: "Matang pohon, tidak asam",
    category: "Buah sayur",
    image: "/images/tomat-900.webp",
    thumb: "/images/tomat-200.webp",
    alt: "Tomat merah matang dengan tangkai",
  },
  {
    slug: "cabai",
    name: "Cabai rawit",
    unit: "1 ons",
    price: 8000,
    note: "Merah & kuning, pedasnya beda",
    category: "Bumbu dapur",
    image: "/images/cabai-900.webp",
    thumb: "/images/cabai-200.webp",
    alt: "Cabai rawit merah dan kuning",
  },
  {
    slug: "bawang-merah",
    name: "Bawang merah",
    unit: "1 ons",
    price: 7000,
    note: "Kering, mudah dikupas",
    category: "Bumbu dapur",
    image: "/images/bawang-merah-900.webp",
    thumb: "/images/bawang-merah-200.webp",
    alt: "Bawang merah utuh di latar putih",
  },
  {
    slug: "brokoli",
    name: "Brokoli",
    unit: "1 bonggol",
    price: 14000,
    note: "Padat, kuntum rapat",
    category: "Sayur hijau",
    image: "/images/brokoli-900.webp",
    thumb: "/images/brokoli-200.webp",
    alt: "Dua bonggol brokoli hijau",
  },
  {
    slug: "timun",
    name: "Timun lokal",
    unit: "1 kg",
    price: 10000,
    note: "Tipis kulit, banyak air",
    category: "Buah sayur",
    image: "/images/timun-900.webp",
    thumb: "/images/timun-200.webp",
    alt: "Mentimun hijau panjang",
  },
];

export const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatPrice(price: number) {
  return rupiah.format(price);
}
