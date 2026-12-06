// GANTI domain saat produksi lewat NEXT_PUBLIC_SITE_URL.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pasar-pagi.example"
).replace(/\/$/, "");

export const site = {
  name: "Pasar Pagi",
  url: siteUrl,
} as const;
