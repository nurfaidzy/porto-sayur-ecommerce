"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, productPrice, sellerOf, type Product } from "@/lib/catalog";
import { useCart } from "@/components/cart";
import { MinusIcon, PlusIcon } from "@/components/icons";

export function ProductCard({
  product,
  onOpen,
  showSeller = true,
  priority = false,
}: {
  product: Product;
  onOpen: (product: Product) => void;
  showSeller?: boolean;
  priority?: boolean;
}) {
  const cart = useCart();
  const reduce = useReducedMotion();
  const seller = sellerOf(product);
  const qty = cart.items[product.id] ?? 0;
  const price = productPrice(product);

  return (
    <li className="lift flex min-w-0 flex-col">
      <div className="group rounded-2xl border border-line bg-paper p-3 transition-all hover:border-primary hover:shadow-[0_14px_34px_-26px_rgba(16,36,28,0.35)]">
        <div className="relative">
        <button
          type="button"
          onClick={() => onOpen(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="block w-full scroll-mt-24 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={900}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 32vw, 46vw"
            priority={priority}
            className="zoom aspect-square w-full rounded-xl object-cover mix-blend-multiply"
          />
        </button>

        <div className="absolute right-2 bottom-2">
          <AnimatePresence initial={false} mode="popLayout">
            {qty === 0 ? (
              <motion.button
                key="add"
                type="button"
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.24 }}
                onClick={() => cart.add(product.id, 1)}
                aria-label={`Tambah ${product.name} ke keranjang`}
                className="grid size-11 place-items-center rounded-full bg-accent text-ink shadow-sm transition-colors hover:bg-primary hover:text-canvas active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
              >
                <PlusIcon className="size-5" />
              </motion.button>
            ) : (
              <motion.div
                key="stepper"
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.28 }}
                className="flex items-center gap-0.5 rounded-full border border-line-strong bg-paper p-1 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => cart.dec(product.id)}
                  aria-label={`Kurangi ${product.name}`}
                  className="grid size-11 place-items-center rounded-full text-ink transition-transform hover:bg-line/60 active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                >
                  <MinusIcon className="size-4" />
                </button>
                <span className="grid h-11 w-5 place-items-center overflow-hidden text-sm leading-none font-semibold tabular-nums">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={qty}
                      initial={reduce ? false : { y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { y: -8, opacity: 0 }}
                      transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.22 }}
                    >
                      {qty}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <button
                  type="button"
                  onClick={() => cart.inc(product.id)}
                  disabled={qty >= 99}
                  aria-label={qty >= 99 ? `Jumlah ${product.name} sudah maksimal` : `Tambah ${product.name}`}
                  className="grid size-11 place-items-center rounded-full bg-primary text-canvas transition-transform active:scale-[0.94] focus-visible:ring-2 focus-visible:ring-canvas focus-visible:ring-inset disabled:opacity-40"
                >
                  <PlusIcon className="size-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </div>
      </div>

      <div className="mt-3 flex flex-1 flex-col px-1 pb-1">
        <h3 className="min-w-0 text-base font-semibold">
          <button
            type="button"
            onClick={() => onOpen(product)}
            className="flex min-h-11 items-center text-left hover:underline hover:underline-offset-4"
          >
            {product.name}
          </button>
        </h3>
        <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-mute">{product.note}</p>
        {showSeller ? (
          <a
            href={`/toko/${seller.slug}`}
            className="flex min-h-11 max-w-full items-center text-xs text-mute hover:text-primary hover:underline hover:underline-offset-4"
          >
            <span className="truncate">
              {seller.name}
              <span className="hidden sm:inline"> · {seller.area}</span>
            </span>
          </a>
        ) : null}
        <p className="mt-auto pt-2 text-base font-bold tabular-nums">
          {formatPrice(price)}
          <span className="ml-1 text-xs font-normal text-mute">/{product.unit}</span>
        </p>
      </div>
    </li>
  );
}
