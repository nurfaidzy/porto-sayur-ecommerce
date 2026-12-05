"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "@/lib/products";

type Items = Record<string, number>;

const MAX_QTY = 99;

type CartValue = {
  items: Items;
  lines: { product: Product; qty: number }[];
  count: number;
  total: number;
  add: (slug: string, qty?: number) => void;
  inc: (slug: string) => void;
  dec: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Items>({});
  const [isOpen, setIsOpen] = useState(false);

  const add = useCallback((slug: string, qty = 1) => {
    setItems((prev) => ({
      ...prev,
      [slug]: Math.min(MAX_QTY, (prev[slug] ?? 0) + qty),
    }));
  }, []);

  const inc = useCallback((slug: string) => add(slug, 1), [add]);

  const dec = useCallback((slug: string) => {
    setItems((prev) => {
      const next = { ...prev, [slug]: Math.max(0, (prev[slug] ?? 0) - 1) };
      if (next[slug] === 0) delete next[slug];
      return next;
    });
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((prev) => {
      const next = { ...prev };
      delete next[slug];
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const lines = useMemo(
    () =>
      products
        .filter((product) => items[product.slug])
        .map((product) => ({ product, qty: items[product.slug] })),
    [items],
  );

  const value = useMemo<CartValue>(() => {
    const count = lines.reduce((sum, line) => sum + line.qty, 0);
    const total = lines.reduce((sum, line) => sum + line.qty * line.product.price, 0);
    return {
      items,
      lines,
      count,
      total,
      add,
      inc,
      dec,
      remove,
      clear,
      isOpen,
      openCart,
      closeCart,
    };
  }, [items, lines, add, inc, dec, remove, clear, openCart, closeCart, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
