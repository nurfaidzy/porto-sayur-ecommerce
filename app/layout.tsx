import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PortfolioNoticeProvider } from "@/components/portfolio-notice";
import { site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — Kebutuhan dapur dari petani & toko Jogja`,
  description:
    "Sayur, bumbu, dan alat dapur dari petani serta toko Sleman–Jogja. Satu keranjang, antar kurir instan atau penjual sendiri. Mulai Rp5.000.",
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: site.name,
    url: site.url,
    images: [
      {
        url: `${site.url}/og.jpg`,
        width: 1200,
        height: 630,
        alt: "Pasar Pagi — kebutuhan dapur dari petani dan toko Sleman–Jogja",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${site.url}/og.jpg`],
  },
  other: {
    "page-type": "product",
    "site-kind": "other",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-type="product"
      className={`h-full antialiased ${jakarta.variable} font-sans`}
    >
      <body className="min-h-full bg-canvas text-ink">
        <PortfolioNoticeProvider>{children}</PortfolioNoticeProvider>
      </body>
    </html>
  );
}
