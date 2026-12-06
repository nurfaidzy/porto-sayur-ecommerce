"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { groupTotals, useCart } from "@/components/cart";
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import {
  deliveryOptions,
  formatPrice,
  freeShippingMin,
  minOrder,
  productPrice,
  products,
} from "@/lib/catalog";
import { site, waLink } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "address", string>>;


export function CartSheet() {
  const cart = useCart();
  const { isOpen, closeCart } = cart;
  const [step, setStep] = useState<"cart" | "checkout" | "sent">("cart");
  const [sellerId, setSellerId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [waHref, setWaHref] = useState("");
  const [voucherInput, setVoucherInput] = useState("");
  const [voucherMessage, setVoucherMessage] = useState("");

  function handleOpenChange(next: boolean) {
    if (next) return;
    setStep("cart");
    setSellerId(null);
    setErrors({});
    setWaHref("");
    setVoucherMessage("");
    closeCart();
  }

  const group = cart.groups.find((item) => item.seller.id === sellerId) ?? null;
  const totals = group ? groupTotals(group, cart.voucher, cart.methods[group.seller.id]) : null;
  const crossSell = useMemo(() => {
    const ids = new Set(cart.lines.flatMap((line) => line.product.pairsWith ?? []));
    return products
      .filter((product) => ids.has(product.id) && !cart.items[product.id])
      .slice(0, 3);
  }, [cart.lines, cart.items]);

  function startCheckout(nextSellerId: string) {
    setSellerId(nextSellerId);
    setStep("checkout");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!group || !totals) return;
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Tulis nama penerima, minimal 2 huruf.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15)
      next.phone = "Tulis nomor WhatsApp aktif, 9–15 angka.";
    if (address.trim().length < 10)
      next.address = "Tulis alamat lengkap: jalan, nomor rumah, kelurahan.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["name", "phone", "address"] as const).find((key) => next[key]);
      if (first) {
        const field = document.getElementById(first);
        field?.focus();
        field?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return;
    }

    const message = [
      `Halo ${site.name}, saya mau pesan dari ${group.seller.name}:`,
      ...group.lines.map(
        ({ product, qty }) =>
          `- ${product.name}: ${qty} ${product.unit.replace(/^1\s+/, "")}`,
      ),
      "",
      `Subtotal: ${formatPrice(group.subtotal)}`,
      totals.discount > 0 ? `Diskon ${cart.voucher}: -${formatPrice(totals.discount)}` : "",
      `Ongkir (${totals.method.label}, ${totals.method.eta}): ${
        totals.shipping === 0 ? "gratis" : formatPrice(totals.shipping)
      }`,
      `Perkiraan total: ${formatPrice(totals.total)}`,
      "Berat asli dan ketersediaan dikonfirmasi penjual sebelum antar.",
      "",
      `Nama: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `Alamat: ${address.trim()}`,
      note.trim() ? `Catatan: ${note.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const href = waLink(message);
    setWaHref(href);
    const link = document.createElement("a");
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
    setStep("sent");
  }

  function applyVoucher(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = cart.applyVoucher(voucherInput);
    setVoucherMessage(
      valid
        ? "Voucher dipakai. Diskon dihitung per penjual, minimal belanja Rp50.000."
        : "Kode tidak dikenal. Coba PAGI10.",
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="w-full max-w-full gap-0 border-l border-border bg-background p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-[480px] sm:max-w-[480px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
          <div>
            <SheetTitle className="font-display text-xl font-semibold tracking-[-0.02em]">
              {step === "cart"
                ? "Keranjang"
                : step === "checkout"
                  ? "Pengiriman"
                  : "Pesanan belum terkirim"}
            </SheetTitle>
            <SheetDescription className="mt-0.5 text-sm text-muted-foreground">
              {step === "cart"
                ? cart.count === 0
                  ? "Belum ada produk di keranjang."
                  : `${cart.count} item dari ${cart.groups.length} penjual`
                : step === "checkout"
                  ? group
                    ? `${group.count} item · ${group.seller.city}`
                    : "Isi data pengiriman"
                  : group
                    ? `Pesanan ke ${group.seller.name}`
                    : "Tekan kirim di WhatsApp untuk mengirim pesanan."}
            </SheetDescription>
          </div>
          <SheetClose asChild>
            <Button
              type="button"
              variant="outline"
              size="icon-touch"
              aria-label="Tutup keranjang"
            >
              <CloseIcon className="size-5" />
            </Button>
          </SheetClose>
        </div>

            <p className="sr-only" aria-live="polite">
              {cart.count} item dari {cart.groups.length} penjual, subtotal {formatPrice(cart.subtotal)}.
              Checkout dan ongkir dihitung per penjual.
            </p>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-6">
              {step === "cart" ? (
                cart.groups.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-medium">Keranjang masih kosong.</p>
                    <p className="mt-1 text-sm text-mute">
                      Tambah sayur atau alat dapur, lalu kembali ke sini.
                    </p>
                    <Button
                      type="button"
                      size="pill"
                      onClick={() => {
                        closeCart();
                        document.getElementById("sayur")?.scrollIntoView();
                      }}
                      className="mt-5"
                    >
                      Pilih produk
                    </Button>
                  </div>
                ) : (
                  <>
                    <form onSubmit={applyVoucher}>
                      <Label htmlFor="voucher" className="text-sm font-medium">
                        Kode voucher
                      </Label>
                      <div className="mt-1 flex gap-2">
                        <Input
                          id="voucher"
                          value={voucherInput}
                          onChange={(event) => setVoucherInput(event.target.value)}
                          placeholder="Masukkan kode"
                          className="h-11 min-w-0 flex-1"
                        />
                        <Button type="submit" variant="outline" className="h-11 shrink-0 px-3">
                          Pakai
                        </Button>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">Kode demo: PAGI10</p>
                    </form>
                    {cart.voucher ? (
                      <p className="mt-2 flex items-center justify-between gap-3 text-sm text-mute">
                        <span>
                          Voucher <span className="font-medium text-ink">{cart.voucher}</span> aktif.
                        </span>
                        <Button
                          type="button"
                          variant="link"
                          onClick={cart.clearVoucher}
                          className="min-h-9 px-0"
                        >
                          Lepas
                        </Button>
                      </p>
                    ) : null}
                    {voucherMessage ? (
                      <p className="mt-2 text-sm text-mute" role="status">
                        {voucherMessage}
                      </p>
                    ) : null}

                    {cart.groups.length > 1 ? (
                      <p className="mt-4 text-sm text-mute">
                        Keranjang dari beberapa penjual dihitung terpisah: ongkir dan pembayaran
                        per penjual.
                      </p>
                    ) : null}

                    <div className="mt-4 space-y-4">
                      {cart.groups.map((item) => {
                        const itemTotals = groupTotals(
                          item,
                          cart.voucher,
                          cart.methods[item.seller.id],
                        );
                        const methods = deliveryOptions(item.seller);
                        const belowMin = item.subtotal < minOrder;
                        return (
                          <Card
                            key={item.seller.id}
                            aria-label={`Pesanan dari ${item.seller.name}`}
                            className="gap-3 rounded-2xl border-border bg-card p-4 py-4 ring-0"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="font-medium">{item.seller.name}</p>
                                <p className="text-xs text-mute">
                                  {item.seller.type} · {item.seller.area}, {item.seller.city}
                                </p>
                              </div>

                            </div>

                            <ul className="mt-3 divide-y divide-line">
                              {item.lines.map(({ product, qty }) => (
                                <li key={product.id} className="flex gap-3 py-3">
                                  <div className="size-14 shrink-0 overflow-hidden rounded-md border border-line">
                                    <Image
                                      src={product.thumb}
                                      alt={product.name}
                                      width={200}
                                      height={200}
                                      className="size-full object-cover"
                                    />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium">{product.name}</p>
                                    <p className="text-xs tabular-nums text-mute">
                                      {formatPrice(productPrice(product))} / {product.unit}
                                    </p>
                                    <div className="mt-1 flex items-center gap-1">
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="icon-touch"
                                        onClick={() => cart.dec(product.id)}
                                        disabled={qty <= 1}
                                        aria-label={`Kurangi ${product.name}`}
                                        className="rounded-xl"
                                      >
                                        <MinusIcon className="size-4" />
                                      </Button>
                                      <span className="grid h-11 w-7 place-items-center text-sm leading-none font-medium tabular-nums">
                                        {qty}
                                      </span>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="icon-touch"
                                        onClick={() => cart.inc(product.id)}
                                        disabled={qty >= 99}
                                        aria-label={
                                          qty >= 99
                                            ? `Jumlah ${product.name} sudah maksimal`
                                            : `Tambah ${product.name}`
                                        }
                                        className="rounded-xl"
                                      >
                                        <PlusIcon className="size-4" />
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="link"
                                        onClick={() => cart.remove(product.id)}
                                        aria-label={`Hapus ${product.name} dari keranjang`}
                                        className="ml-auto min-h-11 px-2"
                                      >
                                        Hapus
                                      </Button>
                                    </div>
                                  </div>
                                  <p className="shrink-0 text-sm font-medium tabular-nums">
                                    {formatPrice(productPrice(product) * qty)}
                                  </p>
                                </li>
                              ))}
                            </ul>

                            <Field className="mt-3">
                              <FieldLabel htmlFor={`method-${item.seller.id}`}>Pengiriman</FieldLabel>
                              <Select
                                value={itemTotals.method.id}
                                onValueChange={(value) => cart.setMethod(item.seller.id, value)}
                              >
                                <SelectTrigger
                                  id={`method-${item.seller.id}`}
                                  className="mt-1 h-11 w-full"
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectGroup>
                                    {methods.map((method) => (
                                      <SelectItem key={method.id} value={method.id}>
                                        {method.label} · {method.eta}
                                      </SelectItem>
                                    ))}
                                  </SelectGroup>
                                </SelectContent>
                              </Select>
                            </Field>
                            <p className="mt-1 text-xs text-mute">
                              Ongkir dihitung dari jarak lapak; alamat diisi saat checkout.
                            </p>

                            <dl className="mt-4 space-y-1 border-t border-line pt-3 text-sm">
                              <div className="flex justify-between gap-4">
                                <dt className="text-mute">Subtotal</dt>
                                <dd className="tabular-nums">{formatPrice(item.subtotal)}</dd>
                              </div>
                              {itemTotals.discount > 0 ? (
                                <div className="flex justify-between gap-4">
                                  <dt className="text-mute">Diskon {cart.voucher}</dt>
                                  <dd className="tabular-nums">
                                    −{formatPrice(itemTotals.discount)}
                                  </dd>
                                </div>
                              ) : null}
                              <div className="flex justify-between gap-4">
                                <dt className="text-mute">
                                  Ongkir · {itemTotals.method.label}
                                </dt>
                                <dd className="tabular-nums">
                                  {itemTotals.shipping === 0
                                    ? "Gratis"
                                    : formatPrice(itemTotals.shipping)}
                                </dd>
                              </div>
                              <div className="flex justify-between gap-4 border-t border-line pt-2 text-base font-semibold">
                                <dt>Perkiraan total</dt>
                                <dd className="tabular-nums">{formatPrice(itemTotals.total)}</dd>
                              </div>
                            </dl>

                            {belowMin ? (
                              <p id={`min-${item.seller.id}`} className="mt-3 text-sm leading-relaxed text-mute">
                                Tambah {formatPrice(minOrder - item.subtotal)} lagi untuk checkout
                                (minimum {formatPrice(minOrder)} sebelum ongkir).
                              </p>
                            ) : null}
                            <Button
                              type="button"
                              size="pill"
                              disabled={belowMin}
                              aria-describedby={belowMin ? `min-${item.seller.id}` : undefined}
                              onClick={() => startCheckout(item.seller.id)}
                              className="mt-3 w-full disabled:bg-muted disabled:text-muted-foreground"
                            >
                              Checkout lapak ini
                            </Button>
                          </Card>
                        );
                      })}
                    </div>

                    {crossSell.length ? (
                      <section aria-labelledby="cart-cross-sell" className="mt-4">
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 id="cart-cross-sell" className="text-sm font-semibold">
                            Lengkapi pesanan
                          </h3>
                          <p className="text-xs text-mute">Bahan pendamping</p>
                        </div>
                        <ul className="mt-2 divide-y divide-line rounded-2xl border border-line bg-paper">
                          {crossSell.map((product) => (
                            <li key={product.id} className="flex items-center gap-3 p-3">
                              <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-surface">
                                <Image
                                  src={product.thumb}
                                  alt=""
                                  width={160}
                                  height={160}
                                  className="size-full object-cover"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-semibold">
                                  {product.name}
                                </span>
                                <span className="mt-0.5 block text-xs text-mute">
                                  {formatPrice(productPrice(product))} / {product.unit}
                                </span>
                              </span>
                              <Button
                                type="button"
                                variant="butter"
                                size="icon-touch"
                                onClick={() => cart.add(product.id, 1)}
                                aria-label={`Tambah ${product.name}`}
                              >
                                <PlusIcon className="size-4" />
                              </Button>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ) : null}

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={closeCart}
                      className="mt-4 w-full"
                    >
                      Lanjut belanja
                    </Button>
                  </>
                )
              ) : null}

              {step === "checkout" && group && totals ? (
                <form id="checkout" onSubmit={submit} noValidate>
                  <div className="flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2">
                    <div>
                      <p className="text-sm font-medium">{group.seller.name}</p>
                      <p className="text-xs text-mute">
                        {group.count} item · {group.seller.area}, {group.seller.city}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="link"
                      onClick={() => setStep("cart")}
                      className="min-h-11 px-0"
                    >
                      Ubah
                    </Button>
                  </div>

                  {Object.keys(errors).length > 0 ? (
                    <p role="alert" className="mb-3 mt-4 text-sm text-danger">
                      Periksa {Object.keys(errors).length} kolom yang ditandai.
                    </p>
                  ) : null}
                  <p className="mb-4 mt-4 text-sm text-mute">Isi semua kolom, kecuali catatan.</p>
                  <FieldGroup className="mt-4 gap-4">
                    <Field data-invalid={Boolean(errors.name)}>
                      <FieldLabel htmlFor="name">Nama penerima <span aria-hidden="true" className="text-destructive">*</span></FieldLabel>
                      <Input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        className="mt-1 min-h-11"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      <FieldError id="name-error">{errors.name}</FieldError>
                    </Field>

                    <Field data-invalid={Boolean(errors.phone)}>
                      <FieldLabel htmlFor="phone">Nomor WhatsApp <span aria-hidden="true" className="text-destructive">*</span></FieldLabel>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="0812…"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        className="mt-1 min-h-11"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                      />
                      <FieldError id="phone-error">{errors.phone}</FieldError>
                    </Field>

                    <Field data-invalid={Boolean(errors.address)}>
                      <FieldLabel htmlFor="address">Alamat pengantaran <span aria-hidden="true" className="text-destructive">*</span></FieldLabel>
                      <Textarea
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        rows={3}
                        value={address}
                        onChange={(event) => {
                          setAddress(event.target.value);
                          if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                        }}
                        className="mt-1 min-h-24 resize-none"
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? "address-error" : undefined}
                      />
                      <FieldError id="address-error">{errors.address}</FieldError>
                    </Field>

                    <FieldSet>
                      <FieldLegend>Pengiriman dari penjual</FieldLegend>
                      <RadioGroup
                        value={totals.method.id}
                        onValueChange={(value) => cart.setMethod(group.seller.id, value)}
                        className="mt-2 gap-2"
                      >
                        {deliveryOptions(group.seller).map((option) => (
                          <Label
                            key={option.id}
                            htmlFor={`method-${option.id}`}
                            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md border px-3 text-sm ${
                              totals.method.id === option.id
                                ? "border-primary bg-secondary"
                                : "border-border"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <RadioGroupItem id={`method-${option.id}`} value={option.id} />
                              {option.label} · {option.eta}
                            </span>
                            <span className="tabular-nums text-muted-foreground">
                              {group.subtotal >= freeShippingMin
                                ? "gratis"
                                : formatPrice(option.fee)}
                            </span>
                          </Label>
                        ))}
                      </RadioGroup>
                    </FieldSet>

                    <Field>
                      <FieldLabel htmlFor="note">Catatan (opsional)</FieldLabel>
                      <Textarea
                        id="note"
                        name="note"
                        rows={2}
                        placeholder="Contoh: bayam yang muda, antar setelah 10.00."
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        className="mt-1 min-h-16 resize-none"
                      />
                    </Field>
                  </FieldGroup>
                </form>
              ) : null}

              {step === "sent" && group && totals ? (
                <div className="py-4">
                  <p className="text-sm text-mute">Chat WhatsApp sudah terbuka.</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    Pesanan ke {group.seller.name} masuk setelah kamu menekan kirim di WhatsApp.
                    Kalau tab tidak terbuka, tekan tombol di bawah. Penjual mengonfirmasi stok, berat,
                    dan ongkir sebelum antar.
                  </p>

                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {group.lines.map(({ product, qty }) => (
                      <li key={product.id} className="flex justify-between gap-4 py-2 text-sm">
                        <span>
                          {product.name} · {qty} {product.unit}
                        </span>
                        <span className="tabular-nums">
                          {formatPrice(productPrice(product) * qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-3 space-y-1 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-mute">Subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(group.subtotal)}</dd>
                    </div>
                    {totals.discount > 0 ? (
                      <div className="flex justify-between gap-4">
                        <dt className="text-mute">Diskon {cart.voucher}</dt>
                        <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
                      </div>
                    ) : null}
                    <div className="flex justify-between gap-4">
                      <dt className="text-mute">Ongkir · {totals.method.label}</dt>
                      <dd className="tabular-nums">
                        {totals.shipping === 0 ? "Gratis" : formatPrice(totals.shipping)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-line pt-2 text-base font-medium">
                      <dt>Perkiraan total</dt>
                      <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 border-t border-line pt-3 text-sm">
                    <p className="text-mute">Kirim ke</p>
                    <p className="mt-1 font-medium">{name}</p>
                    <p className="text-mute">{phone}</p>
                    <p className="mt-1 leading-relaxed text-mute">{address}</p>
                  </div>

                  <div className="sticky bottom-0 -mx-5 mt-5 border-t border-line bg-canvas px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                    <Button asChild size="pill" className="w-full">
                      <a href={waHref} target="_blank" rel="noopener noreferrer">
                        <WhatsAppIcon className="size-4" />
                        Buka WhatsApp
                      </a>
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => setStep("cart")}
                      className="mt-2 w-full"
                    >
                      Kembali ke keranjang
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>

            {step === "checkout" && group && totals ? (
              <div className="border-t border-line px-5 py-4">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-mute">Subtotal</dt>
                    <dd className="tabular-nums">{formatPrice(group.subtotal)}</dd>
                  </div>
                  {totals.discount > 0 ? (
                    <div className="flex justify-between gap-4">
                      <dt className="text-mute">Diskon {cart.voucher}</dt>
                      <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-4">
                    <dt className="text-mute">Ongkir · {totals.method.label}</dt>
                    <dd className="tabular-nums">
                      {totals.shipping === 0 ? "Gratis" : formatPrice(totals.shipping)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-line pt-2 text-lg font-semibold">
                    <dt>Perkiraan total</dt>
                    <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Berat, stok, dan ongkir dikonfirmasi penjual sebelum antar. Pesanan ini baru
                  terkirim setelah kamu menekan kirim di WhatsApp.
                </p>
                <Button type="submit" form="checkout" size="pill" className="mt-3 w-full">
                  <WhatsAppIcon className="size-4" />
                  Kirim pesanan via WhatsApp
                </Button>
              </div>
            ) : null}
      </SheetContent>
    </Sheet>
  );
}
