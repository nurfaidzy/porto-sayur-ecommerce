import type { MetadataRoute } from "next";
import { assetPath, site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description:
      "Kebutuhan dapur dari petani dan toko Sleman–Jogja. Antar kurir instan atau penjual.",
    start_url: `${site.basePath}/`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: assetPath("/icon.svg"), sizes: "any", type: "image/svg+xml" },
      { src: assetPath("/apple-icon.png"), sizes: "180x180", type: "image/png" },
    ],
  };
}
