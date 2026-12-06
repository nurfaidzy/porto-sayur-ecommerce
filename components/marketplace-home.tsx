"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  categories,
  formatPrice,
  productPrice,
  productsInLocation,
  sellerOf,
  sellersInLocation,
  type CategoryId,
  type Product,
} from "@/lib/catalog";
import { useLocation } from "@/components/location";
import { useSearch } from "@/components/search";
import { ArrowRightIcon, PlusIcon } from "@/components/icons";
import { CartBar } from "@/components/cart-bar";
import { ProductCard } from "@/components/product-card";
import { ProductDialog } from "@/components/product-dialog";
import { SubscriptionDialog } from "@/components/subscription-dialog";

export function MarketplaceHome() {
  const { location } = useLocation();
  const { query, setQuery } = useSearch();
  const [category, setCategory] = useState<CategoryId | "semua">("semua");
  const [selected, setSelected] = useState<Product | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const railRef = useRef<HTMLUListElement>(null);

  const localProducts = useMemo(() => productsInLocation(location.id), [location.id]);
  const localSellers = useMemo(() => sellersInLocation(location.id), [location.id]);
  const flash = localProducts.filter((product) => product.flash);
  const board = [...flash, ...localProducts.filter((product) => !product.flash)].slice(0, 4);
  const seasonal = ["kentang", "buncis", "sawi", "terong", "jagung", "labu-siam"]
    .map((id) => localProducts.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
  const packages = useMemo(
    () => localProducts.filter((product) => product.category === "paket"),
    [localProducts],
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return localProducts
      .filter((product) => category === "semua" || product.category === category)
      .filter(
        (product) =>
          !needle ||
          product.name.toLowerCase().includes(needle) ||
          product.note.toLowerCase().includes(needle),
      );
  }, [localProducts, category, query]);

  const shown = showAll ? visible : visible.slice(0, 16);

  function pickCategory(next: CategoryId | "semua") {
    setCategory(next);
    document.getElementById("sayur")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section className="border-b border-line bg-mint">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-8.75rem)] lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-14">
          <div className="lg:col-span-6">
            <p className="inline-flex rounded-full bg-paper px-3.5 py-1.5 text-xs font-semibold text-primary">
              Selamat pagi, warga Jogja
            </p>
            <h1 className="mt-4 max-w-xl font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1.02] font-bold tracking-[-0.055em]">
              Mau masak apa <span className="text-primary">hari ini?</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-mute">
              Sayur segar, bumbu, dan alat dapur dari petani Sleman–Jogja. Antar 1–2 jam atau ambil
              sendiri.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-xs">
              <li className="rounded-full bg-paper px-3 py-2 font-medium">
                <span className="tabular-nums">{localProducts.length}</span> produk lokal
              </li>
              <li className="rounded-full bg-paper px-3 py-2 font-medium">
                <span className="tabular-nums">{localSellers.length}</span> lapak
              </li>
              <li className="rounded-full bg-paper px-3 py-2 font-medium">Antar 1–2 jam</li>
            </ul>
            <Link
              href="#sayur"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover active:scale-[0.98]"
            >
              Belanja sekarang
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          <div className="relative lg:col-span-6">
            <div className="group relative overflow-hidden rounded-[32px] bg-paper">
              <Image
                src="/images/kangkung-1600.webp"
                width={1200}
                height={659}
                alt="Sayur segar di pasar pagi"
                priority
                className="zoom aspect-[16/11] w-full object-cover lg:aspect-[4/3]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-2 text-xs font-semibold text-primary backdrop-blur">
                Pagi ini di pasar
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-paper/95 px-3 py-2 text-xs font-semibold text-primary backdrop-blur">
                Panen 04.30
              </span>
            </div>
            <div
              id="promo"
              className="relative z-10 mx-4 -mt-8 rounded-3xl bg-primary px-4 py-4 text-canvas shadow-[0_24px_50px_-25px_rgba(11,107,79,0.5)] lg:absolute lg:bottom-5 lg:right-5 lg:mx-0 lg:w-[78%]"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">Harga pagi ini</p>
                <span className="rounded-full bg-canvas/10 px-2 py-1 text-[10px] text-canvas/80">
                  3 pilihan
                </span>
              </div>
              <ul className="mt-2 divide-y divide-canvas/15">
                {board.slice(0, 3).map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      aria-label={`Lihat ${product.name}`}
                      className="flex w-full items-center gap-2 py-2 text-left transition-colors hover:bg-canvas/5"
                    >
                      <span className="size-8 shrink-0 overflow-hidden rounded-lg bg-paper">
                        <Image
                          src={product.thumb}
                          alt=""
                          width={160}
                          height={160}
                          className="size-full object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold">{product.name}</span>
                        <span className="block text-[10px] text-canvas/80">per {product.unit}</span>
                      </span>
                      <span className="shrink-0 text-sm font-bold tabular-nums">
                        {formatPrice(productPrice(product))}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-[1240px] divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            ["Antar 1–2 jam", "Pilih kurir instan atau antar penjual."],
            ["Ongkir jelas", "Dihitung per lapak, gratis di atas Rp100.000."],
            ["Bisa ambil sendiri", "Ambil di lapak tanpa biaya kirim."],
          ].map(([title, copy]) => (
            <div key={title} className="py-4 sm:px-5">
              <p className="text-sm font-bold text-primary">{title}</p>
              <p className="mt-1 text-xs text-mute">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="kategori" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Belanja per kategori
            </h2>
            <p className="text-sm text-mute">{localProducts.length} produk di {location.label}</p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {categories
              .filter((item) => item.id !== "semua")
              .map((item, index) => {
                const count = localProducts.filter((product) => product.category === item.id).length;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => pickCategory(item.id as CategoryId)}
                    className={`group block scroll-mt-24 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                      index % 2 === 0 ? "bg-surface" : "bg-surface-warm"
                    } rounded-2xl p-3 transition-colors hover:bg-mint`}
                  >
                    <span className="block overflow-hidden rounded-xl bg-paper">
                      <Image
                        src={item.image}
                        alt=""
                        width={900}
                        height={700}
                        sizes="(min-width: 1024px) 25vw, 46vw"
                        className="zoom aspect-[4/3] w-full object-cover"
                      />
                    </span>
                    <span className="mt-3 flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block text-lg font-semibold">{item.label}</span>
                        <span className="mt-0.5 block text-sm text-mute">{count} produk</span>
                      </span>
                      <ArrowRightIcon className="mt-1 size-5 shrink-0 text-mute transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      </section>

      <section id="musim" className="scroll-mt-[4.5rem] border-b border-line bg-surface">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Lagi musim di pasar pagi
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-mute">
                Kentang, buncis, dan sayur daun dari lapak sekitar. Stok mengikuti panen pagi,
                jadi pilih yang tersedia hari ini.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  railRef.current?.scrollBy({
                    left: 260,
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "auto"
                      : "smooth",
                  });
                }}
                aria-controls="musim-rail"
                aria-label="Geser produk musim"
                title="Geser produk"
                className="grid size-11 place-items-center rounded-full border border-line-strong text-primary transition-colors hover:border-primary"
              >
                <ArrowRightIcon className="size-4" />
              </button>
              <Link
                href="#sayur"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
              >
                Semua produk
              </Link>
            </div>
          </div>

          <div className="relative mt-8">
            <ul
              ref={railRef}
              id="musim-rail"
              tabIndex={0}
              aria-label="Produk lagi musim"
              className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
            {seasonal.map((product) => (
              <li key={product.id} className="w-[220px] shrink-0 snap-start sm:w-[222px]">
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="block overflow-hidden rounded-2xl bg-paper">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={900}
                      height={900}
                      sizes="240px"
                      className="zoom aspect-[4/3] w-full object-cover mix-blend-multiply"
                    />
                  </span>
                  <span className="mt-3 flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{product.name}</span>
                      <span className="mt-0.5 block text-xs text-mute">
                        {sellerOf(product).area} · per {product.unit}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-bold tabular-nums">
                      {formatPrice(productPrice(product))}
                    </span>
                  </span>
                </button>
              </li>
            ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="paket" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Paket masak
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-mute">
                Bahan sudah ditimbang dan dikelompokkan per menu. Tinggal tambah protein atau
                santan sesuai selera.
              </p>
            </div>
            <button
              type="button"
              onClick={() => pickCategory("paket")}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline hover:underline-offset-4"
            >
              Lihat semua paket
              <ArrowRightIcon className="size-4" />
            </button>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((product) => (
              <li key={product.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="group block h-full w-full rounded-2xl border border-line bg-paper p-3 text-left transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="relative block overflow-hidden rounded-xl bg-surface">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={900}
                      height={900}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="zoom aspect-[4/3] w-full object-cover mix-blend-multiply"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-paper/95 px-3 py-1 text-xs font-semibold text-primary backdrop-blur">
                      {product.servings ?? "Paket"}
                    </span>
                  </span>
                  <span className="mt-3 block font-semibold">{product.name}</span>
                  <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-mute">{product.note}</span>
                  <span className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-base font-bold tabular-nums">
                      {formatPrice(productPrice(product))}
                      <span className="ml-1 text-xs font-normal text-mute">/{product.unit}</span>
                    </span>
                    <span className="text-xs text-mute">
                      {product.bundle ? `${product.bundle.length} bahan` : "Paket"}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="langganan" className="scroll-mt-[4.5rem] border-b border-line bg-surface-warm">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-6 rounded-[28px] bg-primary px-6 py-8 text-canvas sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-xs font-semibold text-accent">Langganan rutin</p>
              <h2 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Bahan dapur datang tanpa perlu diingat
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-canvas">
                Pilih paket, hari antar, dan alamat. Demo ini menyiapkan pesan WhatsApp untuk
                penjual; belum ada penagihan atau pengingat otomatis.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubscriptionOpen(true)}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-transform active:scale-[0.97]"
            >
              Atur langganan
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <section id="penjual" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Kenalan dengan lapak di sekitarmu
            </h2>
            <p className="text-sm text-mute">{localSellers.length} lapak</p>
          </div>
          <p className="mt-4 max-w-xl leading-relaxed text-mute">
            Petani dan toko yang mengantar sendiri atau lewat kurir instan. Setiap lapak punya
            ongkir dan pembayaran sendiri.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {localSellers.map((seller) => (
              <li key={seller.id} className="flex min-w-0">
                <Link
                  href={`/toko/${seller.slug}`}
                  className="group flex min-h-24 w-full scroll-mt-24 items-center gap-4 rounded-2xl border border-line bg-paper px-4 py-4 transition-all hover:border-line-strong hover:shadow-[0_12px_30px_-24px_rgba(36,59,47,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-line bg-surface">
                    <Image
                      src={seller.image}
                      alt=""
                      width={160}
                      height={160}
                      className="size-full object-cover mix-blend-multiply"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{seller.name}</span>
                    <span className="mt-0.5 block text-sm text-mute">
                      {seller.type} · {seller.area}, {seller.city}
                    </span>
                    <span className="mt-0.5 block text-sm text-mute">Jadwal: {seller.schedule}</span>
                  </span>
                  <ArrowRightIcon className="size-5 shrink-0 text-mute transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
            <li className="flex min-w-0">
              <Link
                href="#jual"
                className="group flex min-h-24 w-full items-center gap-4 rounded-2xl border border-accent bg-accent px-4 py-4 transition-transform hover:shadow-[0_12px_30px_-24px_rgba(36,59,47,0.45)] active:scale-[0.995] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-paper/70 text-ink">
                  <PlusIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">Punya lapak?</span>
                  <span className="mt-0.5 block text-sm text-ink/75">Buka lapak di Pasar Pagi</span>
                </span>
                <ArrowRightIcon className="size-5 shrink-0 text-ink transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="sayur" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Pilihan untuk dapurmu
            </h2>
            <p className="text-sm text-mute" aria-live="polite">
              {visible.length} produk · antar 1–2 jam
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div role="group" aria-label="Kategori produk" className="flex flex-nowrap gap-x-5 overflow-x-auto pb-1 [scrollbar-width:none]">
              {categories.map((item) => {
                const active = category === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item.id)}
                    className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      active
                        ? "bg-primary text-canvas"
                        : "border border-line-strong text-mute hover:border-primary hover:text-primary"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>


          </div>

          {visible.length === 0 ? (
            <div className="mt-8 border-y border-line py-12 text-center">
              <p className="font-medium">Tidak ada produk yang cocok.</p>
              <p className="mt-2 text-sm text-mute">Coba kata lain atau ganti kategori.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("semua");
                }}
                className="mt-5 inline-flex min-h-11 items-center border-b border-ink text-sm font-medium"
              >
                Hapus filter
              </button>
            </div>
          ) : (
            <>
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
                {shown.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={setSelected}
                    priority={index < 4}
                  />
                ))}
              </ul>
              {visible.length > 16 ? (
                <button
                  type="button"
                  onClick={() => setShowAll((value) => !value)}
                  className="mt-10 inline-flex min-h-11 items-center border-b border-ink text-sm font-medium"
                >
                  {showAll ? "Tampilkan lebih sedikit" : `Lihat ${visible.length - 16} produk lain`}
                </button>
              ) : null}
            </>
          )}
        </div>
      </section>

      <section id="jual" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-6 rounded-[28px] bg-primary px-6 py-8 text-canvas sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-10">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Punya produk dapur?
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-canvas">
                Atur stok panen atau barang toko, lalu antar sendiri atau pakai kurir instan.
                Prototype ini belum membuka pendaftaran nyata.
              </p>
            </div>
            <Link
              href="/toko/kebun-pak-sutrisno"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-transform active:scale-[0.97]"
            >
              Lihat contoh lapak
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CartBar />
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
      <SubscriptionDialog
        open={subscriptionOpen}
        onClose={() => setSubscriptionOpen(false)}
        packages={packages}
      />
    </>
  );
}
