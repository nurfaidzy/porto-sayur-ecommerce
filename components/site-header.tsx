"use client";

import { useEffect, useState } from "react";
import { site, waLink } from "@/lib/site";
import { buttonClass } from "@/components/ui/button";
import { useCart } from "@/components/cart";
import { WhatsAppIcon } from "@/components/icons";

const nav = [
  { href: "#sayur", label: "Etalase" },
  { href: "#cara-pesan", label: "Cara pesan" },
  { href: "#ongkir", label: "Ongkir" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const cart = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const orderAction =
    cart.count > 0 ? (
      <button
        type="button"
        onClick={() => {
          setMenuOpen(false);
          cart.openCart();
        }}
        className={buttonClass({ size: "md" }, "shrink-0 px-4")}
      >
        Pesan sayur
      </button>
    ) : (
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClass({ size: "md" }, "shrink-0 px-4")}
      >
        <WhatsAppIcon className="size-4" />
        Pesan sayur
      </a>
    );

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#atas" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-medium tracking-[-0.02em]">{site.name}</span>
          <span className="hidden text-xs font-medium text-mute sm:inline">Sleman &amp; Jogja</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink/70 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={cart.openCart}
            aria-label={`Buka keranjang, ${cart.count} item`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md border border-line-strong px-3 text-sm font-medium transition-colors hover:border-ink"
          >
            <span aria-hidden="true">Keranjang</span>
            <span className="sr-only" aria-live="polite">
              {cart.count} item di keranjang
            </span>
            {cart.count > 0 ? (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-ink px-1 text-xs leading-5 text-canvas tabular-nums">
                {cart.count}
              </span>
            ) : null}
          </button>

          <div className="hidden sm:block">{orderAction}</div>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-line-strong px-2 text-lg md:hidden"
          >
            {menuOpen ? "×" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="menu-mobile" className="border-t border-line bg-canvas md:hidden">
          <nav aria-label="Navigasi mobile" className="mx-auto max-w-[1280px] px-5 py-2 sm:px-8">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center text-base text-ink"
              >
                {item.label}
              </a>
            ))}
            <div className="py-2">{orderAction}</div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
