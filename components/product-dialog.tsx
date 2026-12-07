"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  formatPrice,
  productPrice,
  products,
  sellerOf,
  type Product,
} from "@/lib/catalog";
import { useCart } from "@/components/cart";
import {
  CheckIcon,
  ChevronRightIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { assetPath } from "@/lib/site";

const MAX_QTY = 99;

export function ProductDialog({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={Boolean(product)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-1rem)] w-full max-w-lg gap-0 overflow-y-auto rounded-2xl border-border p-0 sm:max-h-[calc(100dvh-3rem)] sm:max-w-4xl sm:overflow-hidden"
      >
        {product ? (
          <ProductDetail key={product.id} product={product} onClose={onClose} />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function ProductDetail({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const cart = useCart();
  const seller = sellerOf(product);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<string[]>([]);
  const price = productPrice(product);
  const pairProducts = (product.pairsWith ?? [])
    .map((id) => products.find((item) => item.id === id))
    .filter(
      (item): item is Product => item !== undefined && item.id !== product.id,
    );

  return (
    <div className="flex min-h-0 flex-col sm:grid sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border bg-background px-5 py-3 sm:static sm:col-span-2">
        <div>
          <DialogTitle className="font-display text-2xl font-semibold tracking-[-0.02em]">
            {product.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {product.note}
          </DialogDescription>
          <Link
            href={`/toko/${seller.slug}`}
            className="mt-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            {seller.name}
            <ChevronRightIcon className="size-4" />
          </Link>
        </div>
        <DialogClose asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon-touch"
            aria-label="Tutup detail produk"
          >
            <CloseIcon className="size-5" />
          </Button>
        </DialogClose>
      </header>

      <div className="min-h-0 bg-muted">
        <Image
          src={assetPath(product.image)}
          alt={product.name}
          width={900}
          height={900}
          className="aspect-[4/3] h-full w-full object-cover sm:aspect-auto sm:h-full"
          sizes="(min-width: 640px) 40vw, 100vw"
        />
      </div>

      <div className="min-h-0 px-5 pt-4 pb-5 sm:overflow-hidden">
        <div className="flex items-baseline gap-2">
          <p className="font-display text-2xl font-semibold tabular-nums">
            {formatPrice(price)}
          </p>
          <p className="text-sm text-muted-foreground">/{product.unit}</p>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {product.note}
        </p>
        {product.bundle ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Isi: {product.bundle.join(", ")}.
          </p>
        ) : null}

        <dl className="mt-5 text-sm">
          <Separator />
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-muted-foreground">Lokasi</dt>
            <dd>
              {seller.area}, {seller.city}
            </dd>
          </div>
          <Separator />
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-muted-foreground">Panen</dt>
            <dd>{seller.schedule}</dd>
          </div>
          <Separator />
          <div className="flex gap-4 py-2.5">
            <dt className="w-16 shrink-0 text-muted-foreground">Kirim</dt>
            <dd>
              Kurir instan atau antar{" "}
              {seller.type === "Toko dapur" ? "toko" : "petani"}.
            </dd>
          </div>
          <Separator />
        </dl>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="inline-flex overflow-hidden rounded-xl border border-border">
            <Button
              type="button"
              variant="ghost"
              size="icon-touch"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              disabled={qty <= 1}
              aria-label={`Kurangi jumlah ${product.name}`}
              className="rounded-none"
            >
              <MinusIcon className="size-4" />
            </Button>
            <span className="flex h-11 min-w-16 items-center justify-center border-x border-border px-3">
              <span className="flex items-baseline gap-1 text-base leading-none font-medium tabular-nums">
                {qty}
                <span className="text-xs leading-none font-normal text-muted-foreground">
                  {product.unit}
                </span>
              </span>
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-touch"
              onClick={() => setQty((value) => Math.min(MAX_QTY, value + 1))}
              disabled={qty >= MAX_QTY}
              aria-label={
                qty >= MAX_QTY
                  ? "Jumlah sudah maksimal"
                  : `Tambah jumlah ${product.name}`
              }
              className="rounded-none"
            >
              <PlusIcon className="size-4" />
            </Button>
          </div>
          <p
            aria-live="polite"
            className="text-sm tabular-nums text-muted-foreground"
          >
            Total{" "}
            <span className="font-medium text-foreground">
              {formatPrice(price * qty)}
            </span>
          </p>
        </div>

        <Button
          type="button"
          size="pill"
          onClick={() => {
            cart.add(product.id, qty);
            onClose();
          }}
          className="mt-4 w-full"
        >
          Tambah ke keranjang · {formatPrice(price * qty)}
        </Button>

        {pairProducts.length ? (
          <div className="mt-6">
            <Separator />
            <div className="mt-5 flex items-baseline justify-between gap-3">
              <p className="text-sm font-semibold">Lengkapi pesanan</p>
              <p className="text-xs text-muted-foreground">Bahan pendamping</p>
            </div>
            <ul className="mt-3 grid gap-2">
              {pairProducts.map((pair) => {
                const isAdded = added.includes(pair.id);
                return (
                  <li
                    key={pair.id}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card p-2"
                  >
                    <span className="size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={assetPath(pair.thumb)}
                        alt=""
                        width={160}
                        height={160}
                        sizes="48px"
                        className="size-full object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {pair.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {formatPrice(productPrice(pair))} / {pair.unit}
                      </span>
                    </span>
                    <Button
                      type="button"
                      variant={isAdded ? "secondary" : "butter"}
                      size="icon-touch"
                      onClick={() => {
                        cart.add(pair.id, 1);
                        setAdded((prev) =>
                          prev.includes(pair.id) ? prev : [...prev, pair.id],
                        );
                      }}
                      disabled={isAdded}
                      aria-label={
                        isAdded
                          ? `${pair.name} sudah ditambahkan`
                          : `Tambah ${pair.name}`
                      }
                    >
                      {isAdded ? (
                        <CheckIcon className="size-4" />
                      ) : (
                        <PlusIcon className="size-4" />
                      )}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
