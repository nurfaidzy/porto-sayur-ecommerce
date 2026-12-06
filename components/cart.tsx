"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  deliveryOptions,
  discountFor,
  freeShippingMin,
  products,
  sellerOf,
  type Product,
  type Seller,
} from "@/lib/catalog";

type Items = Record<string, number>;

const MAX_QTY = 99;

export type CartLine = { product: Product; seller: Seller; qty: number };
export type CartGroup = {
  seller: Seller;
  lines: CartLine[];
  subtotal: number;
  count: number;
};

type CartValue = {
  items: Items;
  lines: CartLine[];
  groups: CartGroup[];
  count: number;
  subtotal: number;
  add: (productId: string, qty?: number) => void;
  inc: (productId: string) => void;
  dec: (productId: string) => void;
  remove: (productId: string) => void;
  clear: () => void;
  voucher: string | null;
  applyVoucher: (code: string) => boolean;
  clearVoucher: () => void;
  methods: Record<string, string>;
  setMethod: (sellerId: string, methodId: string) => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Items>({});
  const [isOpen, setIsOpen] = useState(false);
  const [voucher, setVoucher] = useState<string | null>(null);
  const [methods, setMethods] = useState<Record<string, string>>({});

  const add = useCallback((productId: string, qty = 1) => {
    setItems((prev) => ({
      ...prev,
      [productId]: Math.min(MAX_QTY, (prev[productId] ?? 0) + qty),
    }));
  }, []);

  const inc = useCallback((productId: string) => add(productId, 1), [add]);

  const dec = useCallback((productId: string) => {
    setItems((prev) => {
      const next = { ...prev, [productId]: Math.max(0, (prev[productId] ?? 0) - 1) };
      if (next[productId] === 0) delete next[productId];
      return next;
    });
  }, []);

  const remove = useCallback((productId: string) => {
    setItems((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems({});
    setVoucher(null);
    setMethods({});
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const lines = useMemo<CartLine[]>(
    () =>
      products
        .filter((product) => items[product.id])
        .map((product) => ({ product, seller: sellerOf(product), qty: items[product.id] })),
    [items],
  );

  const groups = useMemo<CartGroup[]>(() => {
    const map = new Map<string, CartGroup>();
    for (const line of lines) {
      const group = map.get(line.seller.id) ?? {
        seller: line.seller,
        lines: [],
        subtotal: 0,
        count: 0,
      };
      group.lines.push(line);
      group.subtotal += (line.product.flash?.price ?? line.product.price) * line.qty;
      group.count += line.qty;
      map.set(line.seller.id, group);
    }
    return [...map.values()];
  }, [lines]);

  const value = useMemo<CartValue>(() => {
    const count = groups.reduce((sum, group) => sum + group.count, 0);
    const subtotal = groups.reduce((sum, group) => sum + group.subtotal, 0);
    return {
      items,
      lines,
      groups,
      count,
      subtotal,
      add,
      inc,
      dec,
      remove,
      clear,
      voucher,
      applyVoucher: (code: string) => {
        const normalized = code.trim().toUpperCase();
        const valid = normalized === "PAGI10";
        if (valid) setVoucher(normalized);
        return valid;
      },
      clearVoucher: () => setVoucher(null),
      methods,
      setMethod: (sellerId: string, methodId: string) =>
        setMethods((prev) => ({ ...prev, [sellerId]: methodId })),
      isOpen,
      openCart,
      closeCart,
    };
  }, [items, lines, groups, add, inc, dec, remove, clear, voucher, methods, isOpen, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}

export function groupTotals(
  group: CartGroup,
  voucher: string | null,
  methodId: string | undefined,
) {
  const options = deliveryOptions(group.seller);
  const method = options.find((option) => option.id === methodId) ?? options[0];
  const discount = discountFor(voucher, group.subtotal);
  const freeShipping = group.subtotal >= freeShippingMin;
  const shipping = freeShipping ? 0 : method.fee;
  return {
    method,
    discount,
    shipping,
    total: Math.max(0, group.subtotal - discount + shipping),
  };
}
