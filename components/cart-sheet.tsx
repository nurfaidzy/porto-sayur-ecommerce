"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useDragControls, useReducedMotion } from "motion/react";
import { groupTotals, useCart } from "@/components/cart";
import { useFocusTrap } from "@/components/use-focus-trap";
import { CloseIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";
import {
  deliveryOptions,
  formatPrice,
  freeShippingMin,
  minOrder,
  productPrice,
} from "@/lib/catalog";
import { site, waLink } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "address", string>>;

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export function CartSheet() {
  const cart = useCart();
  const { isOpen, closeCart } = cart;
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const dragControls = useDragControls();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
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

  useFocusTrap(panelRef, isOpen, closeCart);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) titleRef.current?.focus();
  }, [step, isOpen]);

  const group = cart.groups.find((item) => item.seller.id === sellerId) ?? null;
  const totals = group ? groupTotals(group, cart.voucher, cart.methods[group.seller.id]) : null;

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
    <AnimatePresence
      onExitComplete={() => {
        setStep("cart");
        setSellerId(null);
        setErrors({});
        setWaHref("");
        setVoucherMessage("");
      }}
    >
      {cart.isOpen ? (
        <motion.div
          key="cart"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
        >
          <div
            aria-hidden="true"
            onClick={closeCart}
            className="absolute inset-0 cursor-default bg-ink/50"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={
              reduce
                ? { opacity: 1 }
                : { opacity: 0, y: isDesktop ? 0 : 32, x: isDesktop ? 32 : 0 }
            }
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={
              reduce
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: isDesktop ? 0 : "100%",
                    x: isDesktop ? "100%" : 0,
                  }
            }
            transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.34 }}
            drag={isDesktop || reduce ? false : "y"}
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.08}
            dragSnapToOrigin
            dragMomentum={false}
            onDragEnd={(_, info) => {
              if (!isDesktop && !reduce && (info.offset.y > 120 || info.velocity.y > 700)) {
                closeCart();
              }
            }}
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-xl border border-line bg-canvas sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[480px] sm:rounded-none sm:border-y-0 sm:border-r-0"
          >
            <div
              aria-hidden="true"
              onPointerDown={(event) => {
                if (!isDesktop && !reduce) dragControls.start(event);
              }}
              className="mx-auto mt-1 flex h-11 w-14 shrink-0 touch-none items-center justify-center sm:hidden"
            >
              <span className="h-1 w-10 rounded-full bg-line-strong" />
            </div>
            <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h2
                  ref={titleRef}
                  tabIndex={-1}
                  id="cart-title"
                  className="font-display text-xl font-medium tracking-[-0.02em] outline-none"
                >
                  {step === "cart"
                    ? "Keranjang"
                    : step === "checkout"
                      ? "Pengiriman"
                      : "Pesanan belum terkirim"}
                </h2>
                <p className="mt-0.5 text-sm text-mute">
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
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                aria-label="Tutup keranjang"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink active:scale-[0.94]"
              >
                <CloseIcon className="size-5" />
              </button>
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
                    <button
                      type="button"
                      onClick={() => {
                        closeCart();
                        document.getElementById("sayur")?.scrollIntoView();
                      }}
                      className="mt-5 inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-medium text-canvas"
                    >
                      Pilih produk
                    </button>
                  </div>
                ) : (
                  <>
                    <form onSubmit={applyVoucher}>
                      <label htmlFor="voucher" className="text-sm font-medium">
                        Kode voucher
                      </label>
                      <div className="mt-1 flex gap-2">
                        <input
                          id="voucher"
                          value={voucherInput}
                          onChange={(event) => setVoucherInput(event.target.value)}
                          placeholder="Masukkan kode"
                          className="h-11 min-w-0 flex-1 rounded-xl border border-line-strong bg-paper px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        />
                        <button
                          type="submit"
                          className="inline-flex min-h-11 shrink-0 items-center rounded-xl border border-line-strong px-3 text-sm font-medium hover:border-ink"
                        >
                          Pakai
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-mute">Kode demo: PAGI10</p>
                    </form>
                    {cart.voucher ? (
                      <p className="mt-2 flex items-center justify-between gap-3 text-sm text-mute">
                        <span>
                          Voucher <span className="font-medium text-ink">{cart.voucher}</span> aktif.
                        </span>
                        <button
                          type="button"
                          onClick={cart.clearVoucher}
                          className="inline-flex min-h-9 items-center underline underline-offset-4 hover:text-ink"
                        >
                          Lepas
                        </button>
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
                          <section
                            key={item.seller.id}
                            aria-label={`Pesanan dari ${item.seller.name}`}
                            className="rounded-2xl border border-line bg-paper p-4"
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
                                      <button
                                        type="button"
                                        onClick={() => cart.dec(product.id)}
                                        disabled={qty <= 1}
                                        aria-label={`Kurangi ${product.name}`}
                                        className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong text-ink transition-transform hover:border-ink active:scale-[0.94] disabled:text-mute/40"
                                      >
                                        <MinusIcon className="size-4" />
                                      </button>
                                      <span className="grid h-11 w-7 place-items-center text-sm leading-none font-medium tabular-nums">
                                        {qty}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={() => cart.inc(product.id)}
                                        disabled={qty >= 99}
                                        aria-label={
                                          qty >= 99
                                            ? `Jumlah ${product.name} sudah maksimal`
                                            : `Tambah ${product.name}`
                                        }
                                        className="grid size-11 shrink-0 place-items-center rounded-xl border border-line-strong text-ink transition-transform hover:border-ink active:scale-[0.94] disabled:opacity-40"
                                      >
                                        <PlusIcon className="size-4" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => cart.remove(product.id)}
                                        aria-label={`Hapus ${product.name} dari keranjang`}
                                        className="ml-auto inline-flex min-h-11 items-center px-2 text-sm text-mute underline underline-offset-4 hover:text-ink"
                                      >
                                        Hapus
                                      </button>
                                    </div>
                                  </div>
                                  <p className="shrink-0 text-sm font-medium tabular-nums">
                                    {formatPrice(productPrice(product) * qty)}
                                  </p>
                                </li>
                              ))}
                            </ul>

                            <label
                              htmlFor={`method-${item.seller.id}`}
                              className="mt-3 block text-sm font-medium"
                            >
                              Pengiriman
                            </label>
                            <select
                              id={`method-${item.seller.id}`}
                              value={itemTotals.method.id}
                              onChange={(event) => cart.setMethod(item.seller.id, event.target.value)}
                              className="mt-1 h-11 w-full rounded-xl border border-line-strong bg-canvas px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                            >
                              {methods.map((method) => (
                                <option key={method.id} value={method.id}>
                                  {method.label} · {method.eta}
                                </option>
                              ))}
                            </select>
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
                            <button
                              type="button"
                              disabled={belowMin}
                              aria-describedby={belowMin ? `min-${item.seller.id}` : undefined}
                              onClick={() => startCheckout(item.seller.id)}
                              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-4 text-sm font-medium text-canvas disabled:cursor-not-allowed disabled:border disabled:border-line disabled:bg-surface disabled:text-mute"
                            >
                              Checkout lapak ini
                            </button>
                          </section>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={closeCart}
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md text-sm text-mute hover:text-ink"
                    >
                      Lanjut belanja
                    </button>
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
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="inline-flex min-h-11 items-center text-sm text-mute underline underline-offset-4 hover:text-ink"
                    >
                      Ubah
                    </button>
                  </div>

                  {Object.keys(errors).length > 0 ? (
                    <p role="alert" className="mb-3 mt-4 text-sm text-danger">
                      Periksa {Object.keys(errors).length} kolom yang ditandai.
                    </p>
                  ) : null}
                  <p className="mb-4 mt-4 text-sm text-mute">Isi semua kolom, kecuali catatan.</p>
                  <div className="space-y-4">
                    <Field label="Nama penerima" error={errors.name} htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        className="h-11 w-full rounded-xl border border-line-strong bg-paper px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                    </Field>

                    <Field label="Nomor WhatsApp" error={errors.phone} htmlFor="phone">
                      <input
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
                        className="h-11 w-full rounded-xl border border-line-strong bg-paper px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                      />
                    </Field>

                    <Field label="Alamat pengantaran" error={errors.address} htmlFor="address">
                      <textarea
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        rows={3}
                        style={{ resize: "none" }}
                        value={address}
                        onChange={(event) => {
                          setAddress(event.target.value);
                          if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                        }}
                        className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? "address-error" : undefined}
                      />
                    </Field>

                    <fieldset>
                      <legend className="text-sm font-medium">Pengiriman dari penjual</legend>
                      <div className="mt-2 grid gap-2">
                        {deliveryOptions(group.seller).map((option) => (
                          <label
                            key={option.id}
                            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md border px-3 text-sm ${
                              totals.method.id === option.id
                                ? "border-ink bg-surface"
                                : "border-line-strong"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <input
                                type="radio"
                                name="method"
                                value={option.id}
                                checked={totals.method.id === option.id}
                                onChange={() => cart.setMethod(group.seller.id, option.id)}
                                className="size-4 accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                              />
                              {option.label} · {option.eta}
                            </span>
                            <span className="tabular-nums text-mute">
                              {group.subtotal >= freeShippingMin
                                ? "gratis"
                                : formatPrice(option.fee)}
                            </span>
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <Field label="Catatan (opsional)" htmlFor="note">
                      <textarea
                        id="note"
                        name="note"
                        rows={2}
                        style={{ resize: "none" }}
                        placeholder="Contoh: bayam yang muda, antar setelah 10.00."
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        className="w-full rounded-xl border border-line-strong bg-paper px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      />
                    </Field>
                  </div>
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
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-canvas"
                    >
                      <WhatsAppIcon className="size-4" />
                      Buka WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="mt-2 inline-flex min-h-11 w-full items-center justify-center text-sm text-mute hover:text-ink"
                    >
                      Kembali ke keranjang
                    </button>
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
                <button
                  type="submit"
                  form="checkout"
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-canvas"
                >
                  <WhatsAppIcon className="size-4" />
                  Kirim pesanan via WhatsApp
                </button>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      <div className="mt-1">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
