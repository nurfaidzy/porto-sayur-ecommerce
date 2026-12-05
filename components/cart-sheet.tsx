"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/cart";
import { useFocusTrap } from "@/components/use-focus-trap";
import { WhatsAppIcon } from "@/components/icons";
import { formatPrice } from "@/lib/products";
import { site, waLink } from "@/lib/site";

const areas = [
  { id: "3", label: "Sampai 3 km", fee: 4_000 },
  { id: "6", label: "3–6 km", fee: 7_000 },
  { id: "6+", label: "Di atas 6 km", fee: 10_000 },
] as const;

type Area = (typeof areas)[number];

type Errors = Partial<Record<"name" | "phone" | "address" | "area", string>>;

export function CartSheet() {
  const cart = useCart();
  const { isOpen, closeCart } = cart;
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<"cart" | "checkout" | "sent">("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState<Area | null>(null);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [waHref, setWaHref] = useState("");

  const freeShipping = cart.total >= site.freeShipping;
  const fee = freeShipping ? 0 : (area?.fee ?? null);
  const grandTotal = cart.total + (fee ?? 0);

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
    if (!isOpen) return;
    titleRef.current?.focus();
  }, [step, isOpen]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Tulis nama penerima, minimal 2 huruf.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15)
      next.phone = "Tulis nomor WhatsApp aktif, 9–15 angka.";
    if (address.trim().length < 10)
      next.address = "Tulis alamat lengkap: jalan, nomor rumah, kelurahan.";
    if (!area) next.area = "Pilih area pengantaran dari daftar.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["name", "phone", "address", "area"] as const).find((key) => next[key]);
      if (first) {
        const field = document.getElementById(first);
        field?.focus();
        field?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return;
    }

    const message = [
      `Halo ${site.name}, saya mau pesan:`,
      ...cart.lines.map(({ product, qty }) => `- ${product.name}: ${qty} ${product.unit.replace(/^1\s+/, "")}`),
      "",
      `Subtotal: ${formatPrice(cart.total)}`,
      `Ongkir (${area!.label}): ${fee === 0 ? "gratis" : formatPrice(fee ?? 0)}`,
      `Perkiraan total: ${formatPrice(grandTotal)}`,
      "Berat asli dan ongkir dikonfirmasi sebelum antar.",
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

  return (
    <AnimatePresence
      onExitComplete={() => {
        setStep("cart");
        setErrors({});
        setWaHref("");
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
            onClick={cart.closeCart}
            className="absolute inset-0 cursor-default bg-ink/40"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ y: reduce ? 0 : 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduce ? 0 : 32, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.34 }}
            className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col rounded-t-xl border border-line bg-canvas sm:inset-y-0 sm:right-0 sm:left-auto sm:max-h-none sm:w-[440px] sm:rounded-none sm:border-y-0 sm:border-r-0"
          >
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
                      ? "Belum ada sayur di pesanan."
                      : `${cart.count} item · perkiraan ${formatPrice(cart.total)}`
                    : step === "checkout"
                      ? "Isi alamat, lalu lanjut ke WhatsApp."
                      : "Tekan kirim di WhatsApp untuk mengirim pesanan."}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={cart.closeCart}
                aria-label="Tutup pesanan"
                className="grid size-11 shrink-0 place-items-center rounded-md border border-line text-lg leading-none text-ink transition-colors hover:border-ink"
              >
                ×
              </button>
            </div>

            <p className="sr-only" aria-live="polite">
              {cart.count} item, subtotal {formatPrice(cart.total)}
              {fee === null ? ", ongkir belum dipilih" : `, ongkir ${formatPrice(fee)}`}, perkiraan total{" "}
              {formatPrice(grandTotal)}.
            </p>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-6">
              {step === "cart" ? (
                cart.lines.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-medium">Keranjang masih kosong.</p>
                    <p className="mt-1 text-sm text-mute">
                      Tambah sayur dari etalase, lalu kembali ke sini.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        cart.closeCart();
                        document.getElementById("sayur")?.scrollIntoView();
                      }}
                      className="mt-5 inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm font-medium text-canvas"
                    >
                      Pilih sayur
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-line">
                    {cart.lines.map(({ product, qty }) => (
                      <li key={product.slug} className="flex gap-3 py-4 first:pt-0">
                        <div className="overflow-hidden rounded-md border border-line bg-white">
                          <Image
                            src={product.thumb}
                            alt={product.alt}
                            width={200}
                            height={200}
                            className="size-16 object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{product.name}</p>
                          <p className="text-sm tabular-nums text-mute">
                            {formatPrice(product.price)}
                            <span className="font-normal"> / {product.unit.replace(/^1\s+/, "")}</span>
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1">
                            <button
                              type="button"
                              onClick={() => cart.dec(product.slug)}
                              aria-label={`Kurangi ${product.name}`}
                              className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong text-base leading-none hover:border-ink"
                            >
                              −
                            </button>
                            <span
                              aria-live="polite"
                              className="w-7 text-center text-sm font-medium tabular-nums"
                            >
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => cart.inc(product.slug)}
                              disabled={qty >= 99}
                              aria-label={qty >= 99 ? `Jumlah ${product.name} sudah maksimal` : `Tambah ${product.name}`}
                              className="grid size-11 shrink-0 place-items-center rounded-md border border-line-strong text-base leading-none hover:border-ink disabled:opacity-40"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => cart.remove(product.slug)}
                              aria-label={`Hapus ${product.name} dari pesanan`}
                              className="ml-auto inline-flex min-h-11 items-center px-2 text-sm text-mute underline underline-offset-4 hover:text-ink"
                            >
                              Hapus
                            </button>
                          </div>
                        </div>
                        <p className="shrink-0 text-sm font-medium tabular-nums">
                          {formatPrice(product.price * qty)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )
              ) : null}

              {step === "checkout" ? (
                <form id="checkout" onSubmit={submit} noValidate>
                  <div className="mb-4 flex items-center justify-between gap-3 rounded-md border border-line px-3 py-2">
                    <p className="text-sm">
                      {cart.count} item · <span className="tabular-nums">{formatPrice(cart.total)}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep("cart")}
                      className="inline-flex min-h-11 items-center text-sm text-mute underline underline-offset-4 hover:text-ink"
                    >
                      Ubah pesanan
                    </button>
                  </div>
                  {Object.keys(errors).length > 0 ? (
                    <p role="alert" className="mb-3 text-sm text-danger">
                      Periksa {Object.keys(errors).length} kolom yang ditandai.
                    </p>
                  ) : null}
                  <p className="mb-4 text-sm text-mute">Isi semua kolom, kecuali catatan.</p>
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
                        className="h-11 w-full rounded-md border border-line-strong bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                    </Field>

                    <Field label="Nomor WhatsApp" error={errors.phone} htmlFor="phone">
                      <input
                        id="phone"
                        name="phone"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="0812…"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        className="h-11 w-full rounded-md border border-line-strong bg-white px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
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
                        value={address}
                        onChange={(event) => {
                          setAddress(event.target.value);
                          if (errors.address) setErrors((prev) => ({ ...prev, address: undefined }));
                        }}
                        className="w-full rounded-md border border-line-strong bg-white px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={errors.address ? "address-error" : undefined}
                      />
                    </Field>

                    <fieldset>
                      <legend className="text-sm font-medium">Area pengantaran</legend>
                      <div className="mt-2 grid gap-2">
                        {areas.map((option) => (
                          <label
                            key={option.id}
                            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md border px-3 text-sm ${
                              area?.id === option.id ? "border-ink bg-white" : "border-line-strong"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <input
                                type="radio"
                                name="area"
                                value={option.id}
                                checked={area?.id === option.id}
                                onChange={() => {
                                  setArea(option);
                                  if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
                                }}
                                aria-describedby={errors.area ? "area-error" : undefined}
                                className="size-4 accent-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                              />
                              {option.label}
                            </span>
                            <span className="tabular-nums text-mute">
                              {freeShipping ? "gratis" : formatPrice(option.fee)}
                            </span>
                          </label>
                        ))}
                      </div>
                      {!freeShipping ? (
                        <p className="mt-2 text-xs text-mute">
                          Gratis ongkir mulai {formatPrice(site.freeShipping)}.
                        </p>
                      ) : null}
                      {errors.area ? (
                        <p id="area-error" role="alert" className="mt-1 text-sm text-danger">
                          {errors.area}
                        </p>
                      ) : null}
                    </fieldset>

                    <Field label="Catatan (opsional)" htmlFor="note">
                      <textarea
                        id="note"
                        name="note"
                        rows={2}
                        placeholder="Contoh: bayam yang muda, antar setelah 10.00."
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        className="w-full rounded-md border border-line-strong bg-white px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      />
                    </Field>
                  </div>


                </form>
              ) : null}

              {step === "sent" ? (
                <div className="py-4">
                  <p className="text-sm text-mute">Chat WhatsApp sudah terbuka.</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    Pesanan masuk setelah kamu menekan kirim di WhatsApp. Kalau tab tidak
                    terbuka, tekan tombol di bawah. Kami balas dengan foto dan berat asli
                    sebelum mengantar.
                  </p>

                  <ul className="mt-5 divide-y divide-line border-y border-line">
                    {cart.lines.map(({ product, qty }) => (
                      <li key={product.slug} className="flex justify-between gap-4 py-2 text-sm">
                        <span>
                          {product.name} · {qty} {product.unit.replace(/^1\s+/, "")}
                        </span>
                        <span className="tabular-nums">
                          {formatPrice(product.price * qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <dl className="mt-3 space-y-1 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-mute">Subtotal</dt>
                      <dd className="tabular-nums">{formatPrice(cart.total)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-mute">Ongkir</dt>
                      <dd className="tabular-nums">
                        {fee === null ? "Pilih area" : fee === 0 ? "Gratis" : formatPrice(fee)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-t border-line pt-2 text-base font-medium">
                      <dt>Perkiraan total</dt>
                      <dd className="tabular-nums">{formatPrice(grandTotal)}</dd>
                    </div>
                  </dl>

                  <div className="mt-4 border-t border-line pt-3 text-sm">
                    <p className="text-mute">Kirim ke</p>
                    <p className="mt-1 font-medium">{name || "Nama belum diisi"}</p>
                    <p className="text-mute">{phone || "Nomor belum diisi"}</p>
                    <p className="mt-1 leading-relaxed text-mute">
                      {address || "Alamat belum diisi"}
                      {area ? ` · ${area.label}` : ""}
                    </p>
                  </div>

                  <div className="sticky bottom-0 -mx-5 mt-5 border-t border-line bg-canvas px-5 py-3">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-canvas"
                    >
                      <WhatsAppIcon className="size-4" />
                      Buka WhatsApp
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            {step === "cart" && cart.lines.length > 0 ? (
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-mute">Subtotal · perkiraan</span>
                  <span className="font-display text-xl font-medium tabular-nums">
                    {formatPrice(cart.total)}
                  </span>
                </div>
                <p id="min-note" className="mt-1 text-sm text-mute">
                  {cart.total < site.minOrder
                    ? `Kurang ${formatPrice(site.minOrder - cart.total)} dari minimum ${formatPrice(site.minOrder)}.`
                    : cart.total < site.freeShipping
                      ? `Tambah ${formatPrice(site.freeShipping - cart.total)} untuk gratis ongkir.`
                      : "Gratis ongkir untuk pesanan ini."}
                </p>
                <button
                  type="button"
                  disabled={cart.total < site.minOrder}
                  aria-describedby={cart.total < site.minOrder ? "min-note" : undefined}
                  onClick={() => setStep("checkout")}
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-ink px-4 text-sm font-medium text-canvas transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Lanjut ke pengiriman
                </button>
                <button
                  type="button"
                  onClick={cart.closeCart}
                  className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-md text-sm text-mute hover:text-ink"
                >
                  Lanjut belanja
                </button>
              </div>
            ) : null}

            {step === "checkout" ? (
              <div className="border-t border-line px-5 py-4">
                <dl className="space-y-1.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-mute">Subtotal</dt>
                    <dd className="tabular-nums">{formatPrice(cart.total)}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-mute">Ongkir</dt>
                    <dd className="tabular-nums">
                      {fee === null ? "Pilih area" : fee === 0 ? "Gratis" : formatPrice(fee)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-line pt-2 text-base font-medium">
                    <dt>Perkiraan total</dt>
                    <dd className="tabular-nums">{formatPrice(grandTotal)}</dd>
                  </div>
                </dl>
                <p className="mt-2 text-xs leading-relaxed text-mute">
                  Berat asli dan ongkir dikonfirmasi sebelum antar. Total akhir bisa berubah
                  setelah ditimbang.
                </p>
                <button
                  type="submit"
                  form="checkout"
                  className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-canvas"
                >
                  <WhatsAppIcon className="size-4" />
                  Kirim via WhatsApp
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
