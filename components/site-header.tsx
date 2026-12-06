"use client";

import Link from "next/link";
import { useState } from "react";
import { formatPrice, freeShippingMin, vouchers } from "@/lib/catalog";
import { site } from "@/lib/site";
import { useCart } from "@/components/cart";
import { useLocation } from "@/components/location";
import { usePortfolioNotice } from "@/components/portfolio-notice";
import { useSearch } from "@/components/search";
import { MenuIcon, SearchIcon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const nav = [
  { href: "/#kategori", label: "Kategori" },
  { href: "/#musim", label: "Lagi musim" },
  { href: "/#flash", label: "Harga pagi" },
  { href: "/#paket", label: "Paket" },
  { href: "/#penjual", label: "Lapak" },
  { href: "/#sayur", label: "Produk" },
];

export function SiteHeader() {
  const cart = useCart();
  const { openNotice } = usePortfolioNotice();
  const { location, setLocation } = useLocation();
  const search = useSearch();
  const [menuOpen, setMenuOpen] = useState(false);

  const searchForm = (id: string, compact = false) => (
    <form
      aria-label="Cari produk"
      onSubmit={(event) => {
        event.preventDefault();
        search.submit();
      }}
      className={`flex min-w-0 items-center gap-2 rounded-full border border-border bg-muted px-4 ${
        compact ? "py-2.5" : "py-2"
      }`}
    >
      <SearchIcon
        className="size-5 shrink-0 text-muted-foreground"
        aria-hidden="true"
      />
      <Label htmlFor={id} className="sr-only">
        Cari bahan masakan
      </Label>
      <Input
        id={id}
        type="search"
        name="q"
        value={search.query}
        autoComplete="off"
        enterKeyHint="search"
        spellCheck={false}
        onChange={(event) => search.setQuery(event.target.value)}
        placeholder="Cari sayur, bumbu, alat dapur…"
        className="h-auto min-w-0 flex-1 border-0 bg-transparent px-0 py-0 shadow-none focus-visible:ring-0 md:text-sm"
      />
      <Button type="submit" variant="butter" size="sm" className="h-8 shrink-0">
        Cari
      </Button>
    </form>
  );

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-xs font-medium text-balance text-primary-foreground">
        Gratis ongkir di atas {formatPrice(freeShippingMin)} · kode{" "}
        <b>{vouchers[0].code}</b> potong {vouchers[0].percent}%
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-8">
          <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
            <span className="font-display text-xl font-bold tracking-[-0.03em] text-primary">
              {site.name}
            </span>
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center md:flex">
            <search className="block w-full max-w-xl" aria-label="Cari produk">
              {searchForm("cari-desktop")}
            </search>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              onClick={cart.openCart}
              aria-label={`Buka keranjang, ${cart.count} item`}
              className="min-h-11 gap-1.5 rounded-full px-4"
            >
              <span aria-hidden="true">Keranjang</span>
              {cart.count > 0 ? (
                <Badge
                  variant="butter"
                  className="min-w-5 justify-center px-1 tabular-nums"
                >
                  {cart.count}
                </Badge>
              ) : null}
              <span className="sr-only" aria-live="polite">
                {cart.count} item di keranjang
              </span>
            </Button>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-touch"
                  aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                  className="md:hidden"
                >
                  <MenuIcon className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" className="bg-background">
                <SheetHeader>
                  <SheetTitle>Menu Pasar Pagi</SheetTitle>
                  <SheetDescription>
                    Kategori, lapak, dan informasi pengantaran.
                  </SheetDescription>
                </SheetHeader>
                <nav
                  aria-label="Navigasi mobile"
                  className="flex flex-col gap-1 px-4 pb-4"
                >
                  {nav.map((item) => (
                    <Button
                      key={item.href}
                      asChild
                      variant="ghost"
                      className="justify-start text-base"
                    >
                      <Link href={item.href} onClick={() => setMenuOpen(false)}>
                        {item.label}
                      </Link>
                    </Button>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    className="justify-start text-base font-medium"
                    onClick={() => {
                      setMenuOpen(false);
                      openNotice();
                    }}
                  >
                    Buka lapak
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="mx-auto hidden h-11 max-w-[1240px] items-center justify-between px-8 md:flex">
            <nav
              aria-label="Navigasi utama"
              className="flex items-center gap-6"
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Button
                type="button"
                variant="ghost"
                onClick={openNotice}
                className="min-h-11 px-0 text-sm font-medium text-muted-foreground hover:bg-transparent hover:text-primary"
              >
                Buka lapak
              </Button>
            </nav>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Antar ke</span>
              <Select value={location.id} onValueChange={setLocation}>
                <SelectTrigger
                  aria-label="Pilih lokasi pengantaran"
                  className="min-h-11 border-0 bg-transparent px-2"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent align="end">
                  <SelectGroup>
                    <SelectItem value="sleman">Sleman</SelectItem>
                    <SelectItem value="yogyakarta">Kota Yogyakarta</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <search
          className="block border-t border-border px-5 py-2 md:hidden"
          aria-label="Cari produk"
        >
          {searchForm("cari-mobile", true)}
        </search>

        <div className="flex items-center gap-2 px-5 py-1 md:hidden">
          <span className="text-sm text-muted-foreground">Antar ke</span>
          <Select value={location.id} onValueChange={setLocation}>
            <SelectTrigger
              aria-label="Pilih lokasi pengantaran"
              className="min-h-11 border-0 bg-transparent px-2"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="start">
              <SelectGroup>
                <SelectItem value="sleman">Sleman</SelectItem>
                <SelectItem value="yogyakarta">Kota Yogyakarta</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </header>
    </>
  );
}
