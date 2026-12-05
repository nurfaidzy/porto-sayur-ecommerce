"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, products as allProducts, type Product } from "@/lib/products";
import { site } from "@/lib/site";
import { useCart } from "@/components/cart";
import dynamic from "next/dynamic";

const ProductDialog = dynamic(
  () => import("@/components/product-dialog").then((module) => module.ProductDialog),
  { ssr: false },
);

const categories = ["Semua", "Sayur hijau", "Umbi & akar", "Buah sayur", "Bumbu dapur"] as const;
type Category = (typeof categories)[number];
type Sort = "nama" | "murah" | "mahal";

export function Shop() {
  const cart = useCart();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Semua");
  const [sort, setSort] = useState<Sort>("nama");
  const [selected, setSelected] = useState<Product | null>(null);

  const closeDialog = useCallback(() => setSelected(null), []);

  useEffect(() => {
    document.body.style.paddingBottom =
      cart.count > 0 ? "calc(10rem + env(safe-area-inset-bottom))" : "";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [cart.count]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return allProducts
      .filter((product) => category === "Semua" || product.category === category)
      .filter(
        (product) =>
          !needle ||
          product.name.toLowerCase().includes(needle) ||
          product.note.toLowerCase().includes(needle),
      )
      .sort((a, b) => {
        if (sort === "murah") return a.price - b.price;
        if (sort === "mahal") return b.price - a.price;
        return a.name.localeCompare(b.name, "id");
      });
  }, [query, category, sort]);

  const empty = visible.length === 0;
  const note =
    cart.total < site.minOrder
      ? `Kurang ${formatPrice(site.minOrder - cart.total)} untuk kirim`
      : cart.total < site.freeShipping
        ? `Kurang ${formatPrice(site.freeShipping - cart.total)} untuk gratis ongkir`
        : "Gratis ongkir";

  function resetFilters() {
    setQuery("");
    setCategory("Semua");
  }

  return (
    <>
      <div className="mt-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="w-full sm:max-w-sm">
            <label htmlFor="cari-sayur" className="text-sm font-medium">
              Cari sayur
            </label>
            <div className="relative mt-1">
              <input
                id="cari-sayur"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Bayam, wortel, cabai…"
                className="h-11 w-full rounded-md border border-line bg-white px-3 pr-12 text-base outline-none placeholder:text-mute focus:border-ink [&::-webkit-search-cancel-button]:hidden"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute top-0 right-0 grid h-11 w-11 place-items-center rounded-md text-lg leading-none text-mute hover:text-ink"
                >
                  ×
                </button>
              ) : null}
            </div>
          </div>

          <div className="w-full sm:w-44">
            <label htmlFor="urutkan" className="text-sm font-medium">
              Urutkan
            </label>
            <select
              id="urutkan"
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="mt-1 h-11 w-full rounded-md border border-line-strong bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <option value="nama">Nama A–Z</option>
              <option value="murah">Harga terendah</option>
              <option value="mahal">Harga tertinggi</option>
            </select>
          </div>
        </div>

        <div
          role="group"
          aria-label="Kategori sayur"
          className="mt-3 flex flex-wrap gap-2"
        >
          {categories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`inline-flex min-h-11 items-center rounded-md border px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-line-strong bg-canvas text-ink hover:border-ink"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {!empty ? (
          <p className="mt-4 text-sm text-mute" aria-live="polite">
            {visible.length} sayur
            {query.trim() ? ` untuk “${query.trim()}”` : ""}
          </p>
        ) : null}
      </div>

      {empty ? (
        <div className="mt-6 rounded-md border border-line px-6 py-10 text-center">
          <p className="font-medium">
            {query.trim() ? `Tidak ada hasil untuk “${query.trim()}”.` : "Tidak ada sayur di kategori ini."}
          </p>
          <p className="mt-1 text-sm text-mute">Coba nama lain, atau hapus filter.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm font-medium text-canvas"
          >
            Hapus filter
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {visible.map((product) => {
            const qty = cart.items[product.slug] ?? 0;
            const shortUnit = product.unit.replace(/^1\s+/, "");
            return (
              <li key={product.slug} className="lift">
                <div className="group relative overflow-hidden rounded-md border border-line bg-white">
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    aria-label={`Lihat detail ${product.name}`}
                    className="block w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink"
                  >
                    <Image
                      src={product.image}
                      alt={product.alt}
                      width={800}
                      height={800}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 32vw, 46vw"
                      className="zoom aspect-[4/5] w-full object-cover"
                    />
                  </button>

                  <div className="absolute right-2 bottom-2">
                    <AnimatePresence initial={false} mode="popLayout">
                      {qty === 0 ? (
                        <motion.button
                          key="add"
                          type="button"
                          layout
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ type: "spring", bounce: 0, duration: 0.24 }}
                          onClick={() => cart.add(product.slug, 1)}
                          aria-label={`Tambah ${product.name} ke pesanan`}
                          className="grid size-11 place-items-center rounded-full border border-ink/15 bg-canvas text-xl leading-none text-ink shadow-sm transition-colors hover:bg-ink hover:text-canvas active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset focus-visible:outline-none"
                        >
                          +
                        </motion.button>
                      ) : (
                        <motion.div
                          key="stepper"
                          layout
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          transition={{ type: "spring", bounce: 0, duration: 0.28 }}
                          className="flex items-center gap-0.5 rounded-full border border-ink/15 bg-canvas p-1 shadow-sm"
                        >
                          <button
                            type="button"
                            onClick={() => cart.dec(product.slug)}
                            aria-label={`Kurangi ${product.name}`}
                            className="grid size-11 place-items-center rounded-full text-base leading-none hover:bg-line/60 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset focus-visible:outline-none"
                          >
                            −
                          </button>
                          <span
                            aria-live="polite"
                            className="grid w-5 place-items-center overflow-hidden text-sm font-semibold tabular-nums"
                          >
                            <AnimatePresence initial={false} mode="popLayout">
                              <motion.span
                                key={qty}
                                initial={{ y: 8, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -8, opacity: 0 }}
                                transition={{ type: "spring", bounce: 0, duration: 0.22 }}
                              >
                                {qty}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                          <button
                            type="button"
                            onClick={() => cart.inc(product.slug)}
                            disabled={qty >= 99}
                            aria-label={qty >= 99 ? `Jumlah ${product.name} sudah maksimal` : `Tambah ${product.name}`}
                            className="grid size-11 place-items-center rounded-full bg-ink text-base leading-none text-canvas focus-visible:ring-2 focus-visible:ring-canvas focus-visible:ring-inset focus-visible:outline-none disabled:opacity-40"
                          >
                            +
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-3">
                  <h3 className="min-w-0 text-base font-medium">
                    <button
                      type="button"
                      onClick={() => setSelected(product)}
                      className="text-left hover:underline hover:underline-offset-4"
                    >
                      {product.name}
                    </button>
                  </h3>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span aria-hidden="true" className="min-w-4 flex-1 border-b border-dotted border-line" />
                    <p className="shrink-0 text-sm font-medium tabular-nums" data-assumed>
                      {formatPrice(product.price)}
                      <span className="font-normal text-mute">/{shortUnit}</span>
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <AnimatePresence>
        {cart.count > 0 && !cart.isOpen ? (
          <motion.div
            key="tray"
            initial={{ y: 96, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 96, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.4 }}
            className="fixed inset-x-0 bottom-0 z-50 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8"
          >
            <div className="mx-auto flex max-w-[1280px] items-center gap-3 rounded-lg bg-ink p-3 text-canvas sm:gap-4 sm:p-4">
              <p className="sr-only" aria-live="polite">
                {cart.count} item, perkiraan total {formatPrice(cart.total)}. {note}.
              </p>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-accent">{note}</p>
                <p className="mt-1 text-xs text-canvas/70">{cart.count} item · subtotal</p>
                <p className="font-display text-xl font-medium tabular-nums">
                  {formatPrice(cart.total)}
                </p>
              </div>
              <button
                type="button"
                onClick={cart.openCart}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md bg-accent px-3 text-sm font-medium text-ink transition-transform active:scale-[0.97] sm:px-4"
              >
                Lihat keranjang
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ProductDialog product={selected} onClose={closeDialog} />
    </>
  );
}
