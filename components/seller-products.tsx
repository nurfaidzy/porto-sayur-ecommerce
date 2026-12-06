"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { CartBar } from "@/components/cart-bar";
import { ProductCard } from "@/components/product-card";
import { ProductDialog } from "@/components/product-dialog";

export function SellerProducts({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onOpen={setSelected}
            showSeller={false}
          />
        ))}
      </ul>
      <ProductDialog product={selected} onClose={() => setSelected(null)} />
      <CartBar />
    </>
  );
}
