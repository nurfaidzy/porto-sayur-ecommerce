import Link from "next/link";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart";
import { CartSheet } from "@/components/cart-sheet";
import { CinematicScroll } from "@/components/cinematic-scroll";
import { LocationProvider } from "@/components/location";
import { SellerProducts } from "@/components/seller-products";
import { SearchProvider } from "@/components/search";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { ChevronLeftIcon } from "@/components/icons";
import { PortfolioNoticeButton } from "@/components/portfolio-notice-button";
import {
  deliveryOptions,
  formatPrice,
  freeShippingMin,
  getSellerBySlug,
  productsOfSeller,
  sellers,
} from "@/lib/catalog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return sellers.map((seller) => ({ slug: seller.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seller = getSellerBySlug(slug);
  if (!seller) return {};
  return {
    title: `${seller.name} — ${site.name}`,
    description: `${seller.type} di ${seller.area}, ${seller.city}. ${seller.story}`,
  };
}

export default async function SellerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const seller = getSellerBySlug(slug);
  if (!seller) notFound();
  const products = productsOfSeller(seller.id);
  const methods = deliveryOptions(seller);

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
              <a href="#produk">Langsung ke produk</a>
            </Button>
            <SiteHeader />
            <main>
              <section className="border-b border-line">
                <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8">
                  <Link
                    href="/#sayur"
                    className="inline-flex min-h-11 items-center gap-1 text-sm text-mute hover:text-ink"
                  >
                    <ChevronLeftIcon className="size-4" />
                    Kembali ke katalog
                  </Link>

                  <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-7">
                      <p className="text-sm text-mute">
                        {seller.type} · {seller.area}, {seller.city}
                      </p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="grid size-12 shrink-0 place-items-center rounded-md bg-accent font-display text-xl font-medium">
                          {seller.initial}
                        </span>
                        <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.035em]">
                          {seller.name}
                        </h1>
                      </div>
                      <p className="mt-4 max-w-xl leading-relaxed text-mute">
                        {seller.story}
                      </p>
                      <p className="mt-3 text-sm text-mute">
                        Jadwal: {seller.schedule}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <PortfolioNoticeButton size="pill">
                          Chat penjual
                        </PortfolioNoticeButton>
                        <Button asChild variant="outline" size="pill">
                          <Link href="#produk">Lihat produk</Link>
                        </Button>
                      </div>
                    </div>

                    <div className="self-start lg:col-span-5 lg:border-l lg:border-line lg:pl-8">
                      <p className="text-sm font-medium">Cara terima</p>
                      <dl className="mt-4 divide-y divide-line border-y border-line">
                        {methods.map((method) => (
                          <div
                            key={method.id}
                            className="flex justify-between gap-4 py-3"
                          >
                            <dt className="text-sm text-mute">
                              {method.label}
                            </dt>
                            <dd className="text-right text-sm">
                              {method.eta} ·{" "}
                              {method.fee === 0
                                ? "gratis"
                                : formatPrice(method.fee)}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-3 text-sm text-mute">
                        Ongkir gratis mulai {formatPrice(freeShippingMin)} dari
                        lapak ini.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section
                id="produk"
                className="scroll-mt-[4.5rem] border-b border-line"
              >
                <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                      Produk
                    </h2>
                  </div>
                  <div className="mt-6">
                    <SellerProducts products={products} />
                  </div>
                  <p className="mt-8 max-w-2xl text-sm leading-relaxed text-mute">
                    Stok dan berat dikonfirmasi penjual sebelum antar. Tidak ada
                    pembayaran di muka di prototype ini.
                  </p>
                </div>
              </section>
            </main>

            <footer className="border-t border-line py-6">
              <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 text-sm text-mute sm:px-8">
                <p className="font-display text-base text-ink">{site.name}</p>
                <Link
                  href="/"
                  className="inline-flex min-h-11 items-center hover:text-ink"
                >
                  Katalog lengkap
                </Link>
              </div>
              <p className="mx-auto mt-2 max-w-[1240px] px-5 text-xs text-mute sm:px-8">
                Prototype untuk pitch. Penjual dan produk adalah data contoh,
                bukan toko nyata.
              </p>
            </footer>
          </div>
          <CartSheet />
          <CinematicScroll />
        </SearchProvider>
      </CartProvider>
    </LocationProvider>
  );
}
