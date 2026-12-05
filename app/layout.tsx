import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import "./globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pasar Pagi — Sayur segar untuk dapur Jogja",
  description:
    "Sayur dari kebun Sleman dan Jogja, dipetik 04.30 dan diantar hari yang sama. Ditimbang di depanmu, dibayar setelah tahu beratnya.",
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
