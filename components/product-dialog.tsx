"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, type Product } from "@/lib/products";
import { useCart } from "@/components/cart";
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
          <button
            type="button"
            aria-label="Tutup detail sayur"
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
          />

          <ProductDetail
            key={product.slug}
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
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);

  useFocusTrap(panelRef, true, onClose);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <motion.div
      ref={panelRef}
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
          <p className="mt-1 text-sm text-mute">{product.note}</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup detail sayur"
          className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong text-lg leading-none transition-colors hover:border-ink"
        >
          ×
        </button>
      </div>

      <div>
        <Image
          src={product.image}
          alt={product.alt}
          width={900}
          height={700}
          className="aspect-[4/3] w-full object-cover"
          sizes="(min-width: 640px) 512px, 100vw"
        />
      </div>

      <div className="px-5 py-4">
        <p className="text-lg font-medium tabular-nums">
          {formatPrice(product.price)}
          <span className="text-sm font-normal text-mute">
            {" "}
            / {product.unit.replace(/^1\s+/, "")}
          </span>
        </p>

        <div className="mt-4 flex items-center gap-4">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              aria-label={`Kurangi jumlah ${product.name}`}
              className="grid size-11 place-items-center rounded-md border border-line-strong text-lg leading-none hover:border-ink"
            >
              −
            </button>
            <span className="w-10 text-center font-medium tabular-nums">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((value) => Math.min(99, value + 1))}
              disabled={qty >= 99}
              aria-label={qty >= 99 ? "Jumlah sudah maksimal" : `Tambah jumlah ${product.name}`}
              className="grid size-11 place-items-center rounded-md border border-line-strong text-lg leading-none hover:border-ink disabled:opacity-40"
            >
              +
            </button>
          </div>
          {qty > 1 ? (
            <p className="ml-auto text-sm tabular-nums text-mute">
              Total {formatPrice(product.price * qty)}
            </p>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => {
            cart.add(product.slug, qty);
            onClose();
          }}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-canvas"
        >
          Tambah ke pesanan
        </button>
      </div>
    </motion.div>
  );
}
