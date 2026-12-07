import { CartProvider } from "@/components/cart";
import { CartSheet } from "@/components/cart-sheet";
import { CinematicScroll } from "@/components/cinematic-scroll";
import { Faq } from "@/components/faq";
import { LocationProvider } from "@/components/location";
import { MarketplaceHome } from "@/components/marketplace-home";
import { SearchProvider } from "@/components/search";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { formatPrice, freeShippingMin, minOrder } from "@/lib/catalog";
import { assetPath, site } from "@/lib/site";
import { Button } from "@/components/ui/button";

const faq = [
  {
    q: "Bagaimana kalau belanja dari beberapa penjual?",
    a: "Keranjang boleh campur. Setiap penjual punya ongkir dan pembayaran sendiri, jadi checkout dilakukan satu per satu.",
  },
  {
    q: "Siapa yang mengantar?",
    a: "Pilih Grab/Gojek, antar langsung oleh penjual, atau ambil sendiri di lapak. Waktu antar terlihat sebelum checkout.",
  },
  {
    q: "Bagaimana kalau sayur tidak segar?",
    a: "Penjual mengirim foto dan berat asli sebelum antar. Kalau tidak sesuai, ajukan ganti lewat kanal demo dengan bukti foto.",
  },
  {
    q: "Apakah harga sudah final?",
    a: "Harga di keranjang adalah perkiraan. Penjual mengonfirmasi stok, berat, dan ongkir sebelum pesanan diantar.",
  },
  {
    q: "Apakah ini toko sungguhan?",
    a: "Ini prototype untuk pitch. Penjual, harga, stok, dan promo adalah data contoh; belum ada transaksi nyata.",
  },
];

export default function Home() {
  return (
    <LocationProvider>
      <CartProvider>
        <SearchProvider>
          <div id="atas">
            <Button
              asChild
              size="pill"
              className="fixed top-3 left-3 z-50 -translate-y-24 transition-transform focus:translate-y-0 focus-visible:translate-y-0"
            >
              <a href="#sayur">Langsung ke katalog</a>
            </Button>
            <SiteHeader />

            <main>
              <MarketplaceHome />

              <section id="faq" className="scroll-mt-[4.5rem]">
                <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                      Pertanyaan umum
                    </h2>
                    <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
                      Ongkir, pengiriman, dan ganti barang sebelum pesanan
                      diantar.
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    <Faq items={faq} />
                  </div>
                </div>
              </section>
            </main>

            <footer className="border-t border-line py-12">
              <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="font-display text-base text-ink">
                  {site.name}{" "}
                  <span className="font-sans text-xs text-mute">© 2026</span>
                </p>
                <p>
                  Yogyakarta–Sleman. Minimum {formatPrice(minOrder)} per
                  penjual. Gratis ongkir mulai {formatPrice(freeShippingMin)}.
                </p>
                <nav
                  aria-label="Tautan footer"
                  className="flex flex-wrap gap-5"
                >
                  <a
                    href="#sayur"
                    className="inline-flex min-h-11 items-center hover:text-ink"
                  >
                    Katalog
                  </a>
                  <a
                    href="#penjual"
                    className="inline-flex min-h-11 items-center hover:text-ink"
                  >
                    Penjual
                  </a>
                  <a
                    href="#promo"
                    className="inline-flex min-h-11 items-center hover:text-ink"
                  >
                    Promo
                  </a>
                  <a
                    href={assetPath("/images/CREDITS.md")}
                    className="inline-flex min-h-11 items-center hover:text-ink"
                  >
                    Kredit foto
                  </a>
                </nav>
              </div>
              <div className="mx-auto mt-4 max-w-[1240px] px-5 text-xs text-mute sm:px-8">
                Prototype untuk pitch. Penjual, harga, stok, dan promo adalah
                data contoh; belum ada transaksi nyata.
              </div>
            </footer>
          </div>
          <CartSheet />
          <CinematicScroll />
          <StructuredData faq={faq} />
        </SearchProvider>
      </CartProvider>
    </LocationProvider>
  );
}
