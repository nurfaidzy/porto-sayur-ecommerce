"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site, waLink } from "@/lib/site";
import { useCart } from "@/components/cart";
import { useLocation } from "@/components/location";
import { useSearch } from "@/components/search";
import { ChevronDownIcon, CloseIcon, MenuIcon } from "@/components/icons";

const nav = [
  { href: "/#kategori", label: "Kategori" },
  { href: "/#musim", label: "Lagi musim" },
  { href: "/#paket", label: "Paket" },
  { href: "/#penjual", label: "Lapak" },
  { href: "/#sayur", label: "Produk" },
];

export function SiteHeader() {
  const cart = useCart();
  const { location, setLocation, open, setOpen } = useLocation();
  const search = useSearch();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!open && !menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, menuOpen, setOpen]);

  const searchForm = (id: string, compact = false) => (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        search.submit();
      }}
      className={`flex min-w-0 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 ${
        compact ? "py-2.5" : "py-2"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="size-5 shrink-0 text-mute"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m16.5 16.5 4 4" />
      </svg>
      <label htmlFor={id} className="sr-only">
        Cari bahan masakan
      </label>
      <input
        id={id}
        type="search"
        value={search.query}
        onChange={(event) => search.setQuery(event.target.value)}
        placeholder="Cari sayur, bumbu, alat dapur…"
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-mute"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-ink transition-transform active:scale-[0.97]"
      >
        Cari
      </button>
    </form>
  );

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium text-canvas">
        Gratis ongkir di atas Rp100.000 · kode <b>PAGI10</b> potong 10%
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8">
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
            <span className="font-display text-xl font-bold tracking-[-0.03em] text-primary">
              {site.name}
            </span>
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <div className="w-full max-w-xl">{searchForm("cari-desktop")}</div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={cart.openCart}
              aria-label={`Buka keranjang, ${cart.count} item`}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-canvas transition-colors hover:bg-primary-hover"
            >
              <span aria-hidden="true">Keranjang</span>
              {cart.count > 0 ? (
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs leading-5 text-ink tabular-nums">
                  {cart.count}
                </span>
              ) : null}
              <span className="sr-only" aria-live="polite">
                {cart.count} item di keranjang
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
              className="grid size-11 place-items-center rounded-full border border-line-strong md:hidden"
            >
              {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="mx-auto hidden h-11 max-w-[1240px] items-center justify-between px-8 md:flex">
            <nav aria-label="Navigasi utama" className="flex items-center gap-6">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-mute transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={waLink("Halo Pasar Pagi, saya mau buka lapak.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-mute transition-colors hover:text-primary"
              >
                Buka lapak
              </a>
            </nav>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="location-menu"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-mute hover:text-primary"
              >
                Antar ke <b className="font-semibold text-ink">{location.label}</b>
                <ChevronDownIcon className="size-4" />
              </button>
              <AnimatePresence>
                {open ? (
                  <motion.div
                    id="location-menu"
                    initial={reduce ? false : { opacity: 0, scale: 0.96, y: -4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -4 }}
                    transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.22 }}
                    className="absolute top-11 right-0 z-50 w-64 origin-top-right rounded-2xl border border-line bg-paper p-2 shadow-sm"
                  >
                    <p className="px-2 py-1 text-xs text-mute">Prototype: Yogyakarta–Sleman</p>
                    {["sleman", "yogyakarta"].map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setLocation(id)}
                        className={`flex min-h-11 w-full items-center rounded-xl px-2 text-left text-sm ${
                          location.id === id ? "bg-primary text-canvas" : "hover:bg-surface"
                        }`}
                      >
                        {id === "sleman" ? "Sleman" : "Kota Yogyakarta"}
                      </button>
                    ))}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="border-t border-line px-5 py-2 md:hidden">
          {searchForm("cari-mobile", true)}
        </div>

        <div className="px-5 py-1 md:hidden">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="location-menu-mobile"
            className="flex min-h-11 w-full items-center gap-2 text-sm"
          >
            <span className="text-mute">Antar ke</span>
            <span className="font-semibold">{location.label}</span>
            <ChevronDownIcon className="size-4" />
          </button>
          {open ? (
            <div id="location-menu-mobile" className="mt-1 grid gap-1 pb-2">
              {["sleman", "yogyakarta"].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLocation(id)}
                  className={`flex min-h-11 items-center rounded-xl px-2 text-left text-sm ${
                    location.id === id ? "bg-primary text-canvas" : "border border-line-strong"
                  }`}
                >
                  {id === "sleman" ? "Sleman" : "Kota Yogyakarta"}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              id="menu-mobile"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.24 }}
              className="overflow-hidden border-t border-line bg-paper md:hidden"
            >
              <nav aria-label="Navigasi mobile" className="mx-auto max-w-[1240px] px-5 py-2">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center text-base text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={waLink("Halo Pasar Pagi, saya mau buka lapak.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center text-base font-medium text-ink"
                >
                  Buka lapak
                </a>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
