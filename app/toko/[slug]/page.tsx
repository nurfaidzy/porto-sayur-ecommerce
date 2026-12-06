import Link from "next/link";
import { notFound } from "next/navigation";
import { CartProvider } from "@/components/cart";
import { CartSheet } from "@/components/cart-sheet";
import { LocationProvider } from "@/components/location";
import { SellerProducts } from "@/components/seller-products";
import { SearchProvider } from "@/components/search";
import { SiteHeader } from "@/components/site-header";
import {
  deliveryOptions,
  formatPrice,
  freeShippingMin,
  getSellerBySlug,
  productsOfSeller,
  sellers,
} from "@/lib/catalog";
import { site, waLink } from "@/lib/site";

export function generateStaticParams() {
  return sellers.map((seller) => ({ slug: seller.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const seller = getSellerBySlug(slug);
  if (!seller) return {};
  return {
    title: `${seller.name} — ${site.name}`,
    description: `${seller.type} di ${seller.area}, ${seller.city}. ${seller.story}`,
  };
}

export default async function SellerPage({ params }: { params: Promise<{ slug: string }> }) {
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
          <SiteHeader />
          <main>
            <section className="border-b border-line">
              <div className="mx-auto max-w-[1240px] px-5 py-8 sm:px-8">
                <Link
                  href="/#sayur"
                  className="inline-flex min-h-11 items-center text-sm text-mute hover:text-ink"
                >
                  ← Kembali ke katalog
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
                    <p className="mt-4 max-w-xl leading-relaxed text-mute">{seller.story}</p>
                    <p className="mt-3 text-sm text-mute">Jadwal: {seller.schedule}</p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={waLink(`Halo ${seller.name}, saya mau tanya stok dan jadwal antar.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-medium text-canvas"
                      >
                        Chat penjual
                      </a>
                      <Link
                        href="#produk"
                        className="inline-flex min-h-11 items-center rounded-md border border-ink px-4 text-sm font-medium transition-colors hover:bg-primary hover:text-canvas"
                      >
                        Lihat produk
                      </Link>
                    </div>
                  </div>

                  <div className="self-start lg:col-span-5 lg:border-l lg:border-line lg:pl-8">
                    <p className="text-sm font-medium">Cara terima</p>
                    <dl className="mt-4 divide-y divide-line border-y border-line">
                      {methods.map((method) => (
                        <div key={method.id} className="flex justify-between gap-4 py-3">
                          <dt className="text-sm text-mute">{method.label}</dt>
                          <dd className="text-right text-sm">
                            {method.eta} ·{" "}
                            {method.fee === 0 ? "gratis" : formatPrice(method.fee)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-3 text-sm text-mute">
                      Ongkir gratis mulai {formatPrice(freeShippingMin)} dari lapak ini.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="produk" className="scroll-mt-[4.5rem] border-b border-line">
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
                  Stok dan berat dikonfirmasi penjual lewat WhatsApp sebelum antar. Tidak ada
                  pembayaran di muka di prototype ini.
                </p>
              </div>
            </section>
          </main>

          <footer className="border-t border-line py-6">
            <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-5 text-sm text-mute sm:px-8">
              <p className="font-display text-base text-ink">{site.name}</p>
              <Link href="/" className="inline-flex min-h-11 items-center hover:text-ink">
                Katalog lengkap
              </Link>
            </div>
            <p className="mx-auto mt-2 max-w-[1240px] px-5 text-xs text-mute sm:px-8">
              Prototype untuk pitch. Penjual dan produk adalah data contoh, bukan toko nyata.
            </p>
          </footer>
        </div>
        <CartSheet />
        </SearchProvider>
      </CartProvider>
    </LocationProvider>
  );
}
