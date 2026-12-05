export const site = {
  name: "Pasar Pagi",
  tagline: "Sayur subuh, diantar sebelum dapur tutup.",
  whatsapp: "6281234567890", // GANTI dengan nomor WhatsApp asli (format 62…)
  hours: "Setiap hari, 05.00–15.00 WIB",
  minOrder: 25_000,
  freeShipping: 100_000,
  area: "Sleman & Jogja",
  cutoff: "Pesan sebelum 14.00 untuk kirim hari ini.",
} as const;

export function waLink(message: string = `Halo ${site.name}, saya mau pesan sayur hari ini.`) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
