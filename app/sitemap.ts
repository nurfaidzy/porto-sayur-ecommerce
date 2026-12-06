import type { MetadataRoute } from "next";
import { sellers } from "@/lib/catalog";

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
    ...sellers.map((seller) => ({
      url: `${base}/toko/${seller.slug}/`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
