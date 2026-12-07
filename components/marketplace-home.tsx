"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  categories,
  formatPrice,
  freeShippingMin,
  productPrice,
  productsInLocation,
  sellerOf,
  sellersInLocation,
  vouchers,
  type CategoryId,
  type Product,
} from "@/lib/catalog";
import { useLocation } from "@/components/location";
import { scrollToId } from "@/lib/utils";
import { assetPath } from "@/lib/site";
import { useCart } from "@/components/cart";
import { useSearch } from "@/components/search";
import { ArrowRightIcon, CheckIcon, PlusIcon } from "@/components/icons";
import { CartBar } from "@/components/cart-bar";
import { ProductCard } from "@/components/product-card";
import { ProductDialog } from "@/components/product-dialog";
import { SubscriptionDialog } from "@/components/subscription-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function MarketplaceHome() {
  const { location } = useLocation();
  const cart = useCart();
  const { query, setQuery } = useSearch();
  const [category, setCategory] = useState<CategoryId | "semua">("semua");
  const [selected, setSelected] = useState<Product | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [subscriptionOpen, setSubscriptionOpen] = useState(false);
  const [railEdge, setRailEdge] = useState({ prev: false, next: true });
  const railRef = useRef<HTMLUListElement>(null);

  const localProducts = useMemo(
    () => productsInLocation(location.id),
    [location.id],
  );
  const localSellers = useMemo(
    () => sellersInLocation(location.id),
    [location.id],
  );
  const flash = localProducts.filter((product) => product.flash);
  const board = [
    ...flash,
    ...localProducts.filter((product) => !product.flash),
  ].slice(0, 4);
  const seasonal = [
    "kentang",
    "buncis",
    "sawi",
    "terong",
    "jagung",
    "labu-siam",
  ]
    .map((id) => localProducts.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
  const packages = useMemo(
    () => localProducts.filter((product) => product.category === "paket"),
    [localProducts],
  );

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return localProducts
      .filter(
        (product) => category === "semua" || product.category === category,
      )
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
    scrollToId("sayur");
  }

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-10 sm:px-8 lg:min-h-[calc(100svh-8.75rem)] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-stretch lg:gap-14 lg:py-14">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="secondary" className="h-8 px-3">
                Pasar pagi · {location.label}
              </Badge>
              <span className="text-xs text-muted-foreground">
                Buka 05.00–15.00 WIB
              </span>
            </div>
            <h1 className="mt-5 max-w-xl font-display text-[clamp(2.6rem,5.2vw,4.8rem)] leading-[1.02] font-bold tracking-[-0.055em]">
              Mau masak apa <span className="text-primary">hari ini?</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Sayur segar, bumbu, dan paket masak dari petani Sleman–Jogja.
              Pesan pagi, antar 1–2 jam.{" "}
              <span className="font-semibold text-foreground">
                Mulai {formatPrice(5000)}.
              </span>
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="pill">
                <Link href="#sayur">
                  Belanja sekarang
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="pill">
                <Link href="#paket">Lihat paket masak</Link>
              </Button>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <CheckIcon className="size-4 text-primary" />
                Gratis ongkir di atas {formatPrice(freeShippingMin)}
              </li>
              <li className="flex items-center gap-1.5">
                <CheckIcon className="size-4 text-primary" />
                Kode {vouchers[0].code} potong {vouchers[0].percent}%
              </li>
            </ul>

            <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-border pt-5 lg:mt-10">
              <div>
                <dt className="text-xs text-muted-foreground">Produk lokal</dt>
                <dd className="mt-1 font-display text-2xl font-bold tabular-nums">
                  {localProducts.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Lapak sekitar</dt>
                <dd className="mt-1 font-display text-2xl font-bold tabular-nums">
                  {localSellers.length}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Waktu antar</dt>
                <dd className="mt-1 font-display text-2xl font-bold">
                  1–2 jam
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative min-h-[440px] lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-muted">
              <Image
                src={assetPath("/images/kangkung-1600.webp")}
                width={1200}
                height={900}
                alt="Sayur segar di pasar pagi"
                priority
                fetchPriority="high"
                loading="eager"
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="zoom h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
                <Badge variant="secondary" className="bg-background">
                  Pagi ini di pasar
                </Badge>
                <Badge variant="secondary" className="bg-background">
                  Panen 04.30
                </Badge>
              </div>
            </div>

            <Card
              id="promo"
              className="absolute inset-x-4 bottom-4 z-10 gap-1 rounded-2xl border-border bg-background p-4 shadow-[0_24px_50px_-25px_rgba(16,36,28,0.45)] ring-0 lg:inset-x-6 lg:bottom-6"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">Harga pagi ini</p>
                <Badge variant="secondary">
                  {Math.min(3, board.length)} pilihan
                </Badge>
              </div>
              <ul className="mt-1 divide-y divide-border">
                {board.slice(0, 3).map((product) => (
                  <li key={product.id}>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setSelected(product)}
                      aria-label={`Lihat ${product.name}`}
                      className="h-auto w-full justify-start gap-2 px-0 py-2 text-left hover:bg-muted"
                    >
                      <span className="size-8 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={assetPath(product.thumb)}
                          alt=""
                          width={160}
                          height={160}
                          sizes="32px"
                          className="size-full object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-semibold">
                          {product.name}
                        </span>
                        <span className="block text-[10px] text-muted-foreground">
                          per {product.unit}
                        </span>
                      </span>
                      <span className="shrink-0 text-sm font-bold tabular-nums">
                        {formatPrice(productPrice(product))}
                      </span>
                    </Button>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="mx-auto grid max-w-[1240px] divide-y divide-line px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            ["Antar 1–2 jam", "Pilih kurir instan atau antar penjual."],
            [
              "Ongkir jelas",
              `Dihitung per lapak, gratis di atas ${formatPrice(freeShippingMin)}.`,
            ],
            ["Bisa ambil sendiri", "Ambil di lapak tanpa biaya kirim."],
          ].map(([title, copy]) => (
            <div key={title} className="py-4 sm:px-5">
              <p className="text-sm font-bold text-primary">{title}</p>
              <p className="mt-1 text-xs text-mute">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="kategori"
        className="scroll-mt-[4.5rem] border-b border-line"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
              Belanja per kategori
            </h2>
            <p className="text-sm text-mute">
              {localProducts.length} produk di {location.label}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {categories
              .filter((item) => item.id !== "semua")
              .map((item, index) => {
                const count = localProducts.filter(
                  (product) => product.category === item.id,
                ).length;
                return (
                  <Button
                    key={item.id}
                    type="button"
                    variant="ghost"
                    onClick={() => pickCategory(item.id as CategoryId)}
                    className={`group h-auto scroll-mt-24 justify-start rounded-2xl p-3 text-left ${
                      index % 2 === 0 ? "bg-muted" : "bg-secondary"
                    } hover:bg-secondary`}
                  >
                    <span className="block overflow-hidden rounded-lg bg-paper">
                      <Image
                        src={assetPath(item.image)}
                        alt=""
                        width={900}
                        height={700}
                        sizes="(min-width: 1024px) 25vw, 46vw"
                        className="zoom aspect-[4/3] w-full object-cover"
                      />
                    </span>
                    <span className="mt-3 block">
                      <span className="block text-lg font-semibold">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-mute">
                        {count} produk
                      </span>
                    </span>
                  </Button>
                );
              })}
          </div>
        </div>
      </section>

      <section
        id="musim"
        className="scroll-mt-[4.5rem] border-b border-line bg-surface"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                Panen pagi · {location.label}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Lagi musim di pasar pagi
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                Kentang, buncis, dan sayur daun dari lapak sekitar. Stok
                mengikuti panen pagi, jadi pilih yang tersedia hari ini.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="butter">{seasonal.length} pilihan musim</Badge>
                <Badge variant="outline">Diperbarui 06.00 WIB</Badge>
                <Badge variant="outline">Antar 1–2 jam</Badge>
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="icon-touch"
                  onClick={() => {
                    railRef.current?.scrollBy({
                      left: -300,
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches
                        ? "auto"
                        : "smooth",
                    });
                  }}
                  aria-controls="musim-rail"
                  aria-label="Lihat produk musim sebelumnya"
                  disabled={!railEdge.prev}
                >
                  <ArrowRightIcon className="size-4 rotate-180" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-touch"
                  onClick={() => {
                    railRef.current?.scrollBy({
                      left: 300,
                      behavior: window.matchMedia(
                        "(prefers-reduced-motion: reduce)",
                      ).matches
                        ? "auto"
                        : "smooth",
                    });
                  }}
                  aria-controls="musim-rail"
                  aria-label="Lihat produk musim berikutnya"
                  disabled={!railEdge.next}
                >
                  <ArrowRightIcon className="size-4" />
                </Button>
              </div>
              <Button asChild variant="link" className="min-h-11 px-0">
                <Link href="#sayur">
                  Semua produk
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative mt-8">
            <ul
              ref={railRef}
              id="musim-rail"
              tabIndex={0}
              role="region"
              aria-label="Produk lagi musim"
              onScroll={(event) => {
                const rail = event.currentTarget;
                const next = {
                  prev: rail.scrollLeft > 4,
                  next:
                    rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4,
                };
                setRailEdge((prev) =>
                  prev.prev === next.prev && prev.next === next.next
                    ? prev
                    : next,
                );
              }}
              className="-mx-5 flex cursor-grab snap-x gap-4 overflow-x-auto px-5 pb-2 active:cursor-grabbing [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {seasonal.map((product) => {
                const seller = sellerOf(product);
                return (
                  <li
                    key={product.id}
                    className="w-[264px] shrink-0 snap-start sm:w-[288px]"
                  >
                    <Card className="group h-full gap-0 overflow-hidden rounded-2xl border-border bg-card p-0 ring-0 transition-colors hover:border-primary">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setSelected(product)}
                        aria-label={`Lihat detail ${product.name}`}
                        className="h-auto w-full rounded-none p-0 text-left hover:bg-transparent"
                      >
                        <span className="relative block aspect-[4/3] w-full overflow-hidden bg-muted">
                          <Image
                            src={assetPath(product.image)}
                            alt={product.name}
                            width={900}
                            height={900}
                            sizes="(min-width: 1024px) 288px, 264px"
                            className="zoom size-full object-cover mix-blend-multiply"
                          />
                          {product.flash ? (
                            <span className="absolute left-3 top-3">
                              <Badge variant="butter">Harga pagi</Badge>
                            </span>
                          ) : null}
                        </span>
                      </Button>
                      <div className="flex flex-1 flex-col p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-base font-semibold">
                              {product.name}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-muted-foreground">
                              {seller.area}
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="butter"
                            size="icon-touch"
                            onClick={() => cart.add(product.id, 1)}
                            aria-label={`Tambah ${product.name} ke keranjang`}
                            className="shrink-0"
                          >
                            <PlusIcon className="size-4" />
                          </Button>
                        </div>
                        <p className="mt-auto pt-3 text-base font-bold tabular-nums">
                          {formatPrice(productPrice(product))}
                          <span className="ml-1 text-xs font-normal text-muted-foreground">
                            /{product.unit}
                          </span>
                        </p>
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {flash.length ? (
        <section
          id="flash"
          className="scroll-mt-[4.5rem] border-b border-line bg-surface-warm"
        >
          <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                    Harga pagi ini
                  </h2>
                  <Badge variant="butter">Demo</Badge>
                </div>
                <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
                  Harga lebih rendah untuk stok terbatas. Angka promo adalah
                  data contoh, bukan flash sale berjangka.
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                {flash.length} pilihan · stok terbatas
              </p>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
              {flash.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={setSelected}
                />
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section id="paket" className="scroll-mt-[4.5rem] border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Paket masak
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-mute">
                Bahan sudah ditimbang dan dikelompokkan per menu. Tinggal tambah
                protein atau santan sesuai selera.
              </p>
            </div>
            <Button
              type="button"
              variant="link"
              onClick={() => pickCategory("paket")}
              className="min-h-11 shrink-0 px-0"
            >
              Lihat semua paket
              <ArrowRightIcon className="size-4" />
            </Button>
          </div>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((product) => (
              <li key={product.id} className="min-w-0">
                <Card className="h-full gap-0 border-border p-3 ring-0 transition-colors hover:border-primary">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setSelected(product)}
                    className="group h-auto w-full flex-col items-stretch justify-start gap-0 p-0 text-left hover:bg-transparent"
                  >
                    <span className="relative block overflow-hidden rounded-lg bg-surface">
                      <Image
                        src={assetPath(product.image)}
                        alt={product.name}
                        width={900}
                        height={900}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="zoom aspect-[4/3] w-full object-cover mix-blend-multiply"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary">
                        {product.servings ?? "Paket"}
                      </span>
                    </span>
                    <span className="mt-3 block font-semibold">
                      {product.name}
                    </span>
                    <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-mute">
                      {product.note}
                    </span>
                    <span className="mt-3 flex items-baseline justify-between gap-2">
                      <span className="text-base font-bold tabular-nums">
                        {formatPrice(productPrice(product))}
                        <span className="ml-1 text-xs font-normal text-mute">
                          /{product.unit}
                        </span>
                      </span>
                      <span className="text-xs text-mute">
                        {product.bundle
                          ? `${product.bundle.length} bahan`
                          : "Paket"}
                      </span>
                    </span>
                  </Button>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="langganan"
        className="scroll-mt-[4.5rem] border-b border-line bg-surface-warm"
      >
        <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-6 rounded-[28px] bg-primary px-6 py-8 text-canvas sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-xs font-semibold text-accent">
                Langganan rutin
              </p>
              <h2 className="mt-2 max-w-xl font-display text-3xl font-bold tracking-[-0.04em] sm:text-4xl">
                Bahan dapur datang tanpa perlu diingat
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-canvas">
                Pilih paket, hari antar, dan alamat. Ini demo portofolio; tidak
                ada pesan, penagihan, atau pengingat otomatis yang dikirim.
              </p>
            </div>
            <Button
              type="button"
              variant="butter"
              size="pill"
              onClick={() => setSubscriptionOpen(true)}
              className="shrink-0"
            >
              Atur langganan
              <ArrowRightIcon className="size-4" />
            </Button>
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
            Petani dan toko yang mengantar sendiri atau lewat kurir instan.
            Setiap lapak punya ongkir dan pembayaran sendiri.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {localSellers.map((seller) => (
              <li key={seller.id} className="flex min-w-0">
                <Button
                  asChild
                  variant="outline"
                  className="group flex min-h-24 w-full scroll-mt-24 items-center justify-start gap-4 rounded-2xl px-4 py-4 text-left"
                >
                  <Link href={`/toko/${seller.slug}`}>
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-line bg-surface">
                      <Image
                        src={assetPath(seller.image)}
                        alt=""
                        width={160}
                        height={160}
                        sizes="48px"
                        className="size-full object-cover mix-blend-multiply"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">
                        {seller.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-mute">
                        {seller.type} · {seller.area}, {seller.city}
                      </span>
                      <span className="mt-0.5 block text-sm text-mute">
                        Jadwal: {seller.schedule}
                      </span>
                    </span>
                    <ArrowRightIcon className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </li>
            ))}
            <li className="flex min-w-0">
              <Button
                asChild
                variant="butter"
                className="group flex min-h-24 w-full items-center justify-start gap-4 rounded-2xl px-4 py-4 text-left"
              >
                <Link href="#jual">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-background text-ink">
                    <PlusIcon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">Punya lapak?</span>
                    <span className="mt-0.5 block text-sm text-ink/75">
                      Buka lapak di Pasar Pagi
                    </span>
                  </span>
                  <ArrowRightIcon className="size-5 shrink-0 text-accent-foreground transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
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
            <ToggleGroup
              type="single"
              value={category}
              onValueChange={(value) =>
                value && setCategory(value as CategoryId)
              }
              aria-label="Kategori produk"
              className="w-full max-w-full flex-nowrap justify-start gap-2 overflow-x-auto pb-1 [scrollbar-width:none]"
            >
              {categories.map((item) => (
                <ToggleGroupItem
                  key={item.id}
                  value={item.id}
                  className="min-h-11 shrink-0 rounded-full border border-border bg-card px-4 text-sm font-semibold text-muted-foreground hover:bg-muted data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                >
                  {item.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          {visible.length === 0 ? (
            <div className="mt-8 border-y border-line py-12 text-center">
              <p className="font-medium">Tidak ada produk yang cocok.</p>
              <p className="mt-2 text-sm text-mute">
                Coba kata lain atau ganti kategori.
              </p>
              <Button
                type="button"
                variant="link"
                onClick={() => {
                  setQuery("");
                  setCategory("semua");
                }}
                className="mt-5 min-h-11 px-0"
              >
                Hapus filter
              </Button>
            </div>
          ) : (
            <>
              <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-14 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">
                {shown.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpen={setSelected}
                  />
                ))}
              </ul>
              {visible.length > 16 ? (
                <Button
                  type="button"
                  variant="link"
                  onClick={() => setShowAll((value) => !value)}
                  className="mt-10 min-h-11 px-0"
                >
                  {showAll
                    ? "Tampilkan lebih sedikit"
                    : `Lihat ${visible.length - 16} produk lain`}
                </Button>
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
                Atur stok panen atau barang toko, lalu antar sendiri atau pakai
                kurir instan. Prototype ini belum membuka pendaftaran nyata.
              </p>
            </div>
            <Button asChild variant="butter" size="pill" className="shrink-0">
              <Link href="/toko/kebun-pak-sutrisno">
                Lihat contoh lapak
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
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
