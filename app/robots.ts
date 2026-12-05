import type { MetadataRoute } from "next";

export const dynamic = "force-static";

// GANTI domain saat produksi.
const base = "https://pasar-pagi.example";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
  };
}
