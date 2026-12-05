import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan — Pasar Pagi",
  description: "Halaman yang kamu cari tidak ada. Kembali ke etalase Pasar Pagi atau pesan sayur lewat WhatsApp.",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1280px] flex-col px-5 py-6 sm:px-8">
      <Link href="/" className="font-display text-base text-ink">
        Pasar Pagi
      </Link>

      <div className="flex flex-1 flex-col justify-center py-16">
        <p className="text-sm font-medium tracking-wide text-mute">404</p>
        <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-normal tracking-[-0.035em] text-balance">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-4 max-w-md leading-relaxed text-mute">
          Alamat ini tidak ada atau sudah dipindah. Sayurnya tetap segar — balik ke etalase,
          atau langsung pesan lewat WhatsApp.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonClass({ size: "md" })}>
            Kembali ke beranda
          </Link>
          <a
            href={waLink("Halo Pasar Pagi, saya mau pesan sayur hari ini.")}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass({ variant: "outline", size: "md" })}
          >
            <WhatsAppIcon className="size-4" />
            Pesan via WhatsApp
          </a>
        </div>
      </div>

      <p className="text-sm text-mute">Sleman dan Jogja. Setiap hari, 05.00–15.00 WIB.</p>
    </main>
  );
}
