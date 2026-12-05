import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// GANTI domain saat produksi.
const base = "https://pasar-pagi.example";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
