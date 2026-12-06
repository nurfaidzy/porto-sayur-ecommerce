"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice } from "@/lib/catalog";
import { useCart } from "@/components/cart";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function CartBar() {
  const cart = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.paddingBottom =
      cart.count > 0 && !cart.isOpen
        ? "calc(7rem + env(safe-area-inset-bottom))"
        : "";
    return () => {
      document.body.style.paddingBottom = "";
    };
  }, [cart.count, cart.isOpen]);

  return (
    <AnimatePresence>
      {cart.count > 0 && !cart.isOpen ? (
        <motion.div
          key="bar"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : { type: "spring", bounce: 0, duration: 0.4 }
          }
          className="fixed inset-x-0 bottom-0 z-50 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8"
        >
          <Card className="mx-auto flex max-w-[1240px] flex-row items-center gap-3 rounded-3xl border-0 bg-primary p-3 py-3 text-primary-foreground ring-0 sm:gap-4 sm:p-4">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-canvas/70">
                {cart.count} item dari {cart.groups.length} penjual
              </p>
              <p className="font-display text-xl font-medium tabular-nums">
                {formatPrice(cart.subtotal)}
              </p>
              <p className="text-xs text-canvas/60">Subtotal sebelum ongkir</p>
            </div>
            <Button
              type="button"
              variant="butter"
              size="pill"
              onClick={cart.openCart}
              className="shrink-0 sm:px-4"
            >
              Lihat keranjang
            </Button>
          </Card>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
