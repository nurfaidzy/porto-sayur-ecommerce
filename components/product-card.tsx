"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  formatPrice,
  productPrice,
  sellerOf,
  type Product,
} from "@/lib/catalog";
import { useCart } from "@/components/cart";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { assetPath } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ProductCard({
  product,
  onOpen,
  showSeller = true,
}: {
  product: Product;
  onOpen: (product: Product) => void;
  showSeller?: boolean;
}) {
  const cart = useCart();
  const reduce = useReducedMotion();
  const seller = sellerOf(product);
  const qty = cart.items[product.id] ?? 0;
  const price = productPrice(product);

  return (
    <li className="lift flex min-w-0 flex-col">
      <Card className="group gap-0 rounded-2xl border border-border bg-card p-3 ring-0 transition-[border-color,box-shadow] duration-150 ease-out hover:border-primary hover:shadow-[0_14px_34px_-26px_rgba(16,36,28,0.35)]">
        <div className="relative">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpen(product)}
            aria-label={`Lihat detail ${product.name}`}
            className="h-auto w-full scroll-mt-24 rounded-lg p-0 hover:bg-transparent"
          >
            <Image
              src={assetPath(product.image)}
              alt={product.name}
              width={900}
              height={900}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 32vw, 46vw"
              className="zoom aspect-square w-full rounded-lg object-cover mix-blend-multiply"
            />
          </Button>

          <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
            {product.flash ? (
              <div className="flex flex-col items-start gap-1">
                <Badge variant="butter">Harga pagi</Badge>
                <Badge variant="outline" className="bg-card">
                  Sisa {product.flash.stockLeft}
                </Badge>
              </div>
            ) : null}
            {product.sponsored ? (
              <Badge variant="secondary">Disponsori</Badge>
            ) : null}
          </div>

          <div className="absolute right-2 bottom-2">
            <AnimatePresence initial={false} mode="popLayout">
              {qty === 0 ? (
                <motion.div
                  key="add"
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", bounce: 0, duration: 0.24 }
                  }
                >
                  <Button
                    type="button"
                    variant="butter"
                    size="icon-touch"
                    onClick={() => cart.add(product.id, 1)}
                    aria-label={`Tambah ${product.name} ke keranjang`}
                    className="shadow-sm"
                  >
                    <PlusIcon className="size-5" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="stepper"
                  layout={!reduce}
                  initial={reduce ? false : { opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                  transition={
                    reduce
                      ? { duration: 0 }
                      : { type: "spring", bounce: 0, duration: 0.28 }
                  }
                  className="flex items-center gap-0.5 rounded-full border border-line-strong bg-paper p-1 shadow-sm"
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-touch"
                    onClick={() => cart.dec(product.id)}
                    aria-label={`Kurangi ${product.name}`}
                  >
                    <MinusIcon className="size-4" />
                  </Button>
                  <span className="grid h-11 w-5 place-items-center overflow-hidden text-sm leading-none font-semibold tabular-nums">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.span
                        key={qty}
                        initial={reduce ? false : { y: 8, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { y: -8, opacity: 0 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { type: "spring", bounce: 0, duration: 0.22 }
                        }
                      >
                        {qty}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <Button
                    type="button"
                    size="icon-touch"
                    onClick={() => cart.inc(product.id)}
                    disabled={qty >= 99}
                    aria-label={
                      qty >= 99
                        ? `Jumlah ${product.name} sudah maksimal`
                        : `Tambah ${product.name}`
                    }
                  >
                    <PlusIcon className="size-4" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Card>

      <div className="mt-3 flex flex-1 flex-col px-1 pb-1">
        <h3 className="min-w-0 text-base font-semibold">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpen(product)}
            className="h-auto min-h-11 justify-start p-0 text-left text-base font-semibold hover:bg-transparent hover:underline hover:underline-offset-4"
          >
            {product.name}
          </Button>
        </h3>
        <p className="mt-1 line-clamp-1 text-xs leading-relaxed text-mute">
          {product.note}
        </p>
        {showSeller ? (
          <Link
            href={`/toko/${seller.slug}`}
            className="flex min-h-11 max-w-full items-center text-xs text-mute hover:text-primary hover:underline hover:underline-offset-4"
          >
            <span className="truncate">
              {seller.name}
              <span className="hidden sm:inline"> · {seller.area}</span>
            </span>
          </Link>
        ) : null}
        <p className="mt-auto flex items-baseline gap-2 pt-2 text-base font-bold tabular-nums">
          {formatPrice(price)}
          <span className="text-xs font-normal text-mute">/{product.unit}</span>
          {product.flash && product.compareAt ? (
            <span className="text-xs font-normal text-mute line-through">
              {formatPrice(product.compareAt)}
            </span>
          ) : null}
        </p>
      </div>
    </li>
  );
}
