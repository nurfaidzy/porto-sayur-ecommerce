import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
});

// GANTI domain saat produksi.
const base = "https://pasar-pagi.example";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Pasar Pagi — Sayur segar untuk dapur Jogja",
  description:
    "Sayur dari kebun Sleman dan Jogja, dipetik 04.30, diantar hari yang sama untuk pesanan sebelum 14.00. Mulai Rp5.000.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Pasar Pagi",
    url: "/",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Pasar Pagi — sayur segar dari Sleman dan Jogja" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
  other: {
    "page-type": "product",
    "site-kind": "other",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f7f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-type="product" className={`${host.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas text-ink">{children}</body>
    </html>
  );
}
