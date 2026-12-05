import Image from "next/image";
import { CartProvider } from "@/components/cart";
import { StructuredData } from "@/components/structured-data";
import { CartSheet } from "@/components/cart-sheet";
import { Faq } from "@/components/faq";
import { Shop } from "@/components/shop";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppIcon } from "@/components/icons";
import { buttonClass } from "@/components/ui/button";
import { formatPrice } from "@/lib/products";
import { site, waLink } from "@/lib/site";

const steps = [
  {
    title: "Pilih sayurnya",
    body: "Tambahkan ke pesanan di etalase. Jumlah dan total langsung terlihat.",
  },
  {
    title: "Kami timbang",
    body: "Kamu terima foto, berat asli, dan total bayar sebelum kami antar.",
  },
  {
    title: "Sampai dapur",
    body: "Motor sendiri, hari yang sama. Bayar transfer, QRIS, atau COD.",
  },
];

const ongkir = [
  { area: "Sampai 3 km", fee: formatPrice(4_000) },
  { area: "3–6 km", fee: formatPrice(7_000) },
  { area: "Di atas 6 km", fee: formatPrice(10_000) },
];

const faq = [
  {
    q: "Bisa pilih sayur sendiri?",
    a: "Bisa. Tambahkan ke pesanan, lalu tulis catatan di WhatsApp. Kami kirim foto stok pagi ini sebelum kamu putuskan.",
  },
  {
    q: "Kalau sayurnya habis?",
    a: "Kami tawarkan pengganti terdekat dan sebutkan selisih harganya. Tidak ada yang dikirim tanpa persetujuanmu.",
  },
  {
    q: "Pembayarannya bagaimana?",
    a: "Bayar setelah berat dan total kamu setujui: transfer bank, QRIS, atau COD di area dekat.",
  },
  {
    q: "Kalau beratnya beda dari perkiraan?",
    a: "Kami sebutkan selisihnya sebelum antar. Tidak ada yang dikirim tanpa persetujuanmu.",
  },
  {
    q: "Ada minimum order?",
    a: `${formatPrice(site.minOrder)} sebelum ongkir. Gratis ongkir untuk belanja di atas ${formatPrice(site.freeShipping)}.`,
  },
];

export default function Home() {
  return (
    <CartProvider>
      <div id="atas">
        <a
        href="#sayur"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-md bg-ink px-4 py-3 text-sm text-canvas transition-transform focus:translate-y-0"
      >
        Langsung ke etalase
      </a>
      <SiteHeader />

      <main>
        <section className="md:flex md:min-h-[calc(100svh-4rem)] md:flex-col">
          <div className="mx-auto max-w-[1280px] px-5 pt-12 sm:px-8 lg:pt-16">
            <div className="rise grid gap-8 lg:grid-cols-12 lg:items-start">
              <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] font-normal tracking-[-0.035em] text-balance lg:col-span-7">
                Sayur segar untuk dapur Jogja
              </h1>

              <div className="lg:col-span-4 lg:col-start-9">
                <p className="text-xl leading-snug text-mute">
                  Sayur dari kebun Sleman dan Jogja, dipetik 04.30, diantar hari yang sama
                  untuk pesanan sebelum 14.00. Mulai Rp5.000.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClass({ size: "md" })}
                  >
                    <WhatsAppIcon className="size-4" />
                    Pesan sayur
                  </a>
                  <a href="#sayur" className={buttonClass({ variant: "outline", size: "md" })}>
                    Lihat etalase
                  </a>
                </div>
                <p className="mt-4 text-sm text-mute" data-assumed>
                  Dibalas kurang dari 10 menit. Buka setiap hari, 05.00–15.00 WIB.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-14 md:mt-auto">
            <Image
              src="/images/kangkung-1600.webp"
              alt="Kangkung segar yang baru dipetik dan diikat"
              width={1200}
              height={659}
              priority
              fetchPriority="high"
              className="h-[44vw] max-h-[520px] min-h-[240px] w-full object-cover md:h-[clamp(260px,52svh,560px)]"
              sizes="100vw"
            />
          </div>
        </section>

        <section id="sayur" className="scroll-mt-[4.5rem] border-t border-line">
          <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                Sayur hari ini
              </h2>
              <p className="text-sm text-mute">Stok terbatas, dipetik pagi ini.</p>
            </div>

            <div className="mt-8">
              <Shop />
            </div>

            <p className="mt-8 max-w-2xl text-sm text-mute">
              Stok berubah tiap hari. Yang kosong kami tawarkan pengganti terdekat.{" "}
              <a
                href={waLink("Halo Pasar Pagi, stok apa saja yang ada hari ini?")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline underline-offset-4"
              >
                Tanya stok hari ini
              </a>
              .
            </p>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="order-2 self-center lg:order-1 lg:col-span-5">
              <h2 className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                Antar hari yang sama
              </h2>
              <p className="mt-4 max-w-sm leading-relaxed text-mute">
                Sayur dipetik tim kami di kebun Sleman pada 04.30, lalu diantar dengan
                motor sendiri. Pesanan sebelum 14.00 tiba hari itu juga.
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-md lg:order-2 lg:col-span-7">
              <Image
                src="/images/bayam-900.webp"
                alt="Bayam hijau yang baru dipetik"
                width={1200}
                height={900}
                className="zoom aspect-[4/3] w-full object-cover"
                sizes="(min-width: 1024px) 58vw, 90vw"
              />
            </div>
          </div>
        </section>

        <section id="ongkir" className="scroll-mt-[4.5rem] border-t border-line bg-surface">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-24">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                Antar ke mana
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
                Gratis ongkir mulai {formatPrice(site.freeShipping)}. Lewat 14.00, kirim
                pagi berikutnya.
              </p>
            </div>

            <dl className="lg:col-span-6 lg:col-start-7" data-assumed>
              {ongkir.map((row) => (
                <div
                  key={row.area}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-4"
                >
                  <dt className="text-base">{row.area}</dt>
                  <dd className="font-medium tabular-nums">{row.fee}</dd>
                </div>
              ))}
              <p className="mt-4 text-sm text-mute">
                Minimum {formatPrice(site.minOrder)} sebelum ongkir.
              </p>
              <ul className="mt-6 space-y-2 border-t border-line pt-4 text-sm text-mute">
                <li>Foto dan berat asli dikirim sebelum dibungkus.</li>
                <li>Pengganti hanya dikirim setelah kamu setuju.</li>
                <li>Bayar setelah total jelas: transfer, QRIS, atau COD.</li>
              </ul>
            </dl>
          </div>
        </section>

        <section id="cara-pesan" className="scroll-mt-[4.5rem] border-t border-line">
          <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              Cara pesan
            </h2>
            <p className="mt-3 max-w-md text-sm text-mute">
              Tiga langkah, tanpa aplikasi dan tanpa bayar di muka.
            </p>
            <ol className="mt-8 grid gap-8 sm:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="text-sm font-medium text-mute">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-[4.5rem] border-t border-line">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-24">
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              Pertanyaan umum
            </h2>

            <div className="mt-8">
              <Faq items={faq} />
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center sm:px-8 lg:py-20">
            <div>
              <h2 className="font-display text-3xl font-normal tracking-[-0.03em]">
                Pesan untuk dapur hari ini
              </h2>
              <p className="mt-2 text-sm text-mute">
                Dibalas kurang dari 10 menit. Buka {site.hours}.
              </p>
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass({ size: "lg" })}
            >
              <WhatsAppIcon className="size-5" />
              Pesan sayur
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-line px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-base text-ink">{site.name}</p>
          <p>Sleman dan Jogja. {site.hours}.</p>
          <nav aria-label="Tautan footer" className="flex gap-5">
            <a href="#sayur" className="hover:text-ink">
              Etalase
            </a>
            <a href="#ongkir" className="hover:text-ink">
              Ongkir
            </a>
            <a href="/images/CREDITS.md" className="hover:text-ink">
              Kredit foto
            </a>
          </nav>
        </div>
        </footer>
      </div>
      <CartSheet />
      <StructuredData faq={faq} />
    </CartProvider>
  );
}
