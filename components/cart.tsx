"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import {
  deliveryOptions,
  discountFor,
  freeShippingMin,
  products,
  sellerOf,
  vouchers,
  type Product,
  type Seller,
} from "@/lib/catalog";

type Items = Record<string, number>;
type Methods = Record<string, string>;

type PersistedCart = {
  items: Items;
  voucher: string | null;
  methods: Methods;
};

const MAX_QTY = 99;
const STORAGE_KEY = "pasar-pagi-cart-v1";
const EMPTY: PersistedCart = { items: {}, voucher: null, methods: {} };

let cache: PersistedCart | null = null;
const listeners = new Set<() => void>();

function sanitize(value: unknown): PersistedCart {
  if (!value || typeof value !== "object") return { ...EMPTY };
  const raw = value as Partial<PersistedCart>;
  const items: Items = {};

  if (raw.items && typeof raw.items === "object") {
    for (const [id, qty] of Object.entries(raw.items)) {
      if (!products.some((product) => product.id === id)) continue;
      if (typeof qty !== "number" || !Number.isFinite(qty)) continue;
      const safe = Math.min(MAX_QTY, Math.max(0, Math.floor(qty)));
      if (safe > 0) items[id] = safe;
    }
  }

  const methods =
    raw.methods && typeof raw.methods === "object"
      ? Object.fromEntries(
          Object.entries(raw.methods).filter(
            (entry): entry is [string, string] => typeof entry[1] === "string",
          ),
        )
      : {};

  return {
    items,
    voucher: typeof raw.voucher === "string" ? raw.voucher : null,
    methods,
  };
}

function read(): PersistedCart {
  if (typeof window === "undefined") return EMPTY;
  if (cache) return cache;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    cache = raw ? sanitize(JSON.parse(raw)) : { ...EMPTY };
  } catch {
    cache = { ...EMPTY };
  }
  return cache;
}

function getSnapshot() {
  return read();
}

function getServerSnapshot() {
  return EMPTY;
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    onStoreChange();
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: PersistedCart) {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be unavailable (private mode); the cart still works in memory.
  }
  for (const listener of listeners) listener();
}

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
  methods: Methods;
  setMethod: (sellerId: string, methodId: string) => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const { items, voucher, methods } = persisted;
  const [isOpen, setIsOpen] = useState(false);

  const update = useCallback(
    (updater: (prev: PersistedCart) => PersistedCart) => {
      write(updater(read()));
    },
    [],
  );

  const add = useCallback(
    (productId: string, qty = 1) => {
      update((prev) => ({
        ...prev,
        items: {
          ...prev.items,
          [productId]: Math.min(MAX_QTY, (prev.items[productId] ?? 0) + qty),
        },
      }));
    },
    [update],
  );

  const inc = useCallback((productId: string) => add(productId, 1), [add]);

  const dec = useCallback(
    (productId: string) => {
      update((prev) => {
        const next = {
          ...prev,
          items: {
            ...prev.items,
            [productId]: Math.max(0, (prev.items[productId] ?? 0) - 1),
          },
        };
        if (next.items[productId] === 0) delete next.items[productId];
        return next;
      });
    },
    [update],
  );

  const remove = useCallback(
    (productId: string) => {
      update((prev) => {
        const nextItems = { ...prev.items };
        delete nextItems[productId];
        return { ...prev, items: nextItems };
      });
    },
    [update],
  );

  const clear = useCallback(() => {
    update((prev) => ({ ...prev, items: {}, methods: {}, voucher: null }));
  }, [update]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const lines = useMemo<CartLine[]>(
    () =>
      products
        .filter((product) => items[product.id])
        .map((product) => ({
          product,
          seller: sellerOf(product),
          qty: items[product.id],
        })),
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
      group.subtotal +=
        (line.product.flash?.price ?? line.product.price) * line.qty;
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
        const valid = vouchers.some((voucher) => voucher.code === normalized);
        if (valid) update((prev) => ({ ...prev, voucher: normalized }));
        return valid;
      },
      clearVoucher: () => update((prev) => ({ ...prev, voucher: null })),
      methods,
      setMethod: (sellerId: string, methodId: string) =>
        update((prev) => ({
          ...prev,
          methods: { ...prev.methods, [sellerId]: methodId },
        })),
      isOpen,
      openCart,
      closeCart,
    };
  }, [
    items,
    lines,
    groups,
    add,
    inc,
    dec,
    remove,
    clear,
    voucher,
    methods,
    update,
    isOpen,
    openCart,
    closeCart,
  ]);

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
