"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, productPrice, products, sellerOf, type Product } from "@/lib/catalog";
import { useCart } from "@/components/cart";
import { CheckIcon, ChevronRightIcon, CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { useFocusTrap } from "@/components/use-focus-trap";

export function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-end sm:place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/40"
          />
          <ProductDetail
            key={product.id}
            product={product}
            onClose={onClose}
            reduce={Boolean(reduce)}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ProductDetail({
  product,
  onClose,
  reduce,
}: {
  product: Product;
  onClose: () => void;
  reduce: boolean;
}) {
  const cart = useCart();
  const seller = sellerOf(product);
  const ref = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<string[]>([]);
  const price = productPrice(product);
  const maxQty = 99;
  const pairProducts = (product.pairsWith ?? [])
    .map((id) => products.find((item) => item.id === id))
    .filter((item): item is Product => item !== undefined && item.id !== product.id);

  useFocusTrap(ref, true, onClose);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-title"
      initial={{ y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98, opacity: 0 }}
      animate={{ y: 0, scale: 1, opacity: 1 }}
      exit={{ y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98, opacity: 0 }}
      transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.32 }}
      className="relative m-0 max-h-[calc(100dvh-1rem)] w-full max-w-lg overflow-y-auto rounded-t-xl border border-line bg-canvas sm:m-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-lg"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-canvas px-5 py-3">
        <div>
          <h2 id="product-title" className="font-display text-2xl font-medium tracking-[-0.02em]">
            {product.name}
          </h2>
          <a
            href={`/toko/${seller.slug}`}
            className="mt-1 inline-flex items-center gap-1 text-sm text-mute hover:text-ink"
          >
            {seller.name}
            <ChevronRightIcon className="size-4" />
          </a>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail produk"
          className="grid size-11 shrink-0 place-items-center rounded-full text-mute transition-colors hover:bg-surface hover:text-ink active:scale-[0.94]"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      <Image
        src={product.image}
        alt={product.name}
        width={900}
        height={900}
        className="aspect-[4/3] w-full object-cover"
        sizes="(min-width: 640px) 512px, 100vw"
      />

      <div className="px-5 pt-4 pb-5">
        <div className="flex items-baseline gap-2">
          <p className="font-display text-2xl font-medium tabular-nums">{formatPrice(price)}</p>
          <p className="text-sm text-mute">/{product.unit}</p>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-mute">{product.note}</p>
        {product.bundle ? (
          <p className="mt-1 text-sm text-mute">Isi: {product.bundle.join(", ")}.</p>
        ) : null}

        <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-mute">Lokasi</dt>
            <dd>
              {seller.area}, {seller.city}
            </dd>
          </div>
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-mute">Panen</dt>
            <dd>{seller.schedule}</dd>
          </div>
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-mute">Kirim</dt>
            <dd>Kurir instan atau antar {seller.type === "Toko dapur" ? "toko" : "petani"}.</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="inline-flex overflow-hidden rounded-xl border border-line-strong">
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              disabled={qty <= 1}
              aria-label={`Kurangi jumlah ${product.name}`}
              className="grid size-11 place-items-center text-ink transition-colors hover:bg-surface active:scale-[0.94] disabled:text-mute/40"
            >
              <MinusIcon className="size-4" />
            </button>
            <span className="flex h-11 min-w-16 items-center justify-center border-x border-line-strong px-3">
              <span className="flex items-baseline gap-1 text-base leading-none font-medium tabular-nums">
                {qty}
                <span className="text-xs leading-none font-normal text-mute">{product.unit}</span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => setQty((value) => Math.min(maxQty, value + 1))}
              disabled={qty >= maxQty}
              aria-label={qty >= maxQty ? "Jumlah sudah maksimal" : `Tambah jumlah ${product.name}`}
              className="grid size-11 place-items-center text-ink transition-colors hover:bg-surface active:scale-[0.94] disabled:text-mute/40"
            >
              <PlusIcon className="size-4" />
            </button>
          </div>
          <p className="text-sm tabular-nums text-mute">
            Total <span className="font-medium text-ink">{formatPrice(price * qty)}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            cart.add(product.id, qty);
            onClose();
          }}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-canvas transition-transform active:scale-[0.99]"
        >
          Tambah ke keranjang · {formatPrice(price * qty)}
        </button>

        {pairProducts.length ? (
          <div className="mt-6 border-t border-line pt-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold">Lengkapi pesanan</p>
              <p className="text-xs text-mute">Bahan pendamping</p>
            </div>
            <ul className="mt-3 grid gap-2">
              {pairProducts.map((pair) => {
                const isAdded = added.includes(pair.id);
                return (
                  <li
                    key={pair.id}
                    className="flex items-center gap-3 rounded-xl border border-line bg-paper p-2"
                  >
                    <span className="size-12 shrink-0 overflow-hidden rounded-lg bg-surface">
                      <Image
                        src={pair.thumb}
                        alt=""
                        width={160}
                        height={160}
                        className="size-full object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{pair.name}</span>
                      <span className="mt-0.5 block text-xs text-mute">
                        {formatPrice(productPrice(pair))} / {pair.unit}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        cart.add(pair.id, 1);
                        setAdded((prev) => (prev.includes(pair.id) ? prev : [...prev, pair.id]));
                      }}
                      disabled={isAdded}
                      aria-label={isAdded ? `${pair.name} sudah ditambahkan` : `Tambah ${pair.name}`}
                      className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors ${
                        isAdded
                          ? "bg-mint text-primary"
                          : "bg-accent text-ink hover:bg-primary hover:text-canvas active:scale-[0.94]"
                      }`}
                    >
                      {isAdded ? <CheckIcon className="size-4" /> : <PlusIcon className="size-4" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
