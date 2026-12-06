import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan — Pasar Pagi",
  description: "Halaman yang kamu cari tidak ada. Kembali ke katalog Pasar Pagi atau tanya penjual lewat WhatsApp.",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1240px] flex-col px-5 py-6 sm:px-8">
      <Link href="/" className="font-display text-base text-ink">
        Pasar Pagi
      </Link>

      <div className="flex flex-1 flex-col justify-center py-16">
        <p className="text-sm font-medium tracking-wide text-mute">404</p>
        <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-normal tracking-[-0.035em] text-balance">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-mute">
          Alamat ini tidak ada atau sudah dipindah. Balik ke katalog, atau tanya penjual
          lewat WhatsApp.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="pill">
            <Link href="/">Kembali ke beranda</Link>
          </Button>
          <Button asChild variant="outline" size="pill">
            <a
              href={waLink("Halo Pasar Pagi, saya mau tanya stok hari ini.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon className="size-4" />
              Tanya via WhatsApp
            </a>
          </Button>
        </div>
      </div>

      <p className="text-sm text-mute">Sleman dan Jogja. Setiap hari, 05.00–15.00 WIB.</p>
    </main>
  );
}
