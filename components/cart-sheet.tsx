"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/cart";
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

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeCart]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Tulis nama penerima.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) next.phone = "Tulis nomor WhatsApp yang aktif.";
    if (address.trim().length < 10) next.address = "Tulis alamat lengkap: jalan, nomor, kelurahan.";
    if (!area) next.area = "Pilih area pengantaran.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const message = [
      `Halo ${site.name}, saya mau pesan:`,
      ...cart.lines.map(({ product, qty }) => `- ${product.name} ${qty} × ${product.unit}`),
      "",
      `Subtotal: ${formatPrice(cart.total)}`,
      `Ongkir (${area!.label}): ${fee === 0 ? "gratis" : formatPrice(fee ?? 0)}`,
      `Total: ${formatPrice(grandTotal)}`,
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
    window.open(href, "_blank", "noopener,noreferrer");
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
          <button
            type="button"
            aria-label="Tutup pesanan"
            onClick={cart.closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
          />

          <motion.div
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
                <h2 id="cart-title" className="font-display text-xl font-medium tracking-[-0.02em]">
                  {step === "cart" ? "Pesananmu" : step === "checkout" ? "Pengiriman" : "Pesanan siap"}
                </h2>
                <p className="mt-0.5 text-sm text-mute">
                  {step === "cart"
                    ? `${cart.count} item · ${formatPrice(cart.total)}`
                    : step === "checkout"
                      ? "Isi alamat, lalu lanjut ke WhatsApp."
                      : "Tinggal kirim di WhatsApp."}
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

            <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-6">
              {step === "cart" ? (
                cart.lines.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="font-medium">Pesanan masih kosong.</p>
                    <p className="mt-1 text-sm text-mute">
                      Tambah sayur dari etalase, lalu kembali ke sini.
                    </p>
                    <button
                      type="button"
                      onClick={cart.closeCart}
                      className="mt-5 inline-flex min-h-11 items-center rounded-md bg-ink px-4 text-sm font-medium text-canvas"
                    >
                      Lihat etalase
                    </button>
                  </div>
                ) : (
                  <ul className="divide-y divide-line">
                    {cart.lines.map(({ product, qty }) => (
                      <li key={product.slug} className="flex gap-3 py-4 first:pt-0">
                        <div className="overflow-hidden rounded-md border border-line bg-white">
                          <Image
                            src={product.image}
                            alt={product.alt}
                            width={160}
                            height={160}
                            className="size-16 object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{product.name}</p>
                          <p className="text-sm tabular-nums text-mute">
                            {formatPrice(product.price)}
                            <span className="font-normal"> / {product.unit.replace(/^1\s+/, "")}</span>
                          </p>
                          <div className="mt-2 flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => cart.dec(product.slug)}
                              aria-label={`Kurangi ${product.name}`}
                              className="grid size-9 place-items-center rounded-md border border-line text-base leading-none hover:border-ink"
                            >
                              −
                            </button>
                            <span className="w-7 text-center text-sm font-medium tabular-nums">{qty}</span>
                            <button
                              type="button"
                              onClick={() => cart.inc(product.slug)}
                              aria-label={`Tambah ${product.name}`}
                              className="grid size-9 place-items-center rounded-md border border-line text-base leading-none hover:border-ink"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              onClick={() => cart.remove(product.slug)}
                              aria-label={`Hapus ${product.name} dari pesanan`}
                              className="ml-2 inline-flex min-h-11 items-center px-2 text-xs text-mute underline underline-offset-4 hover:text-ink"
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
                      className="inline-flex min-h-9 items-center text-sm text-mute underline underline-offset-4 hover:text-ink"
                    >
                      Ubah pesanan
                    </button>
                  </div>
                  <p className="mb-4 text-sm text-mute">Isi semua kolom, kecuali catatan.</p>
                  <div className="space-y-4">
                    <Field label="Nama penerima" error={errors.name} htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        className="h-11 w-full rounded-md border border-line bg-white px-3 text-base outline-none focus:border-ink"
                        aria-invalid={Boolean(errors.name)}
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
                        onChange={(event) => setPhone(event.target.value)}
                        className="h-11 w-full rounded-md border border-line bg-white px-3 text-base outline-none focus:border-ink"
                        aria-invalid={Boolean(errors.phone)}
                      />
                    </Field>

                    <Field label="Alamat pengantaran" error={errors.address} htmlFor="address">
                      <textarea
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        rows={3}
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        className="w-full rounded-md border border-line bg-white px-3 py-2 text-base outline-none focus:border-ink"
                        aria-invalid={Boolean(errors.address)}
                      />
                    </Field>

                    <fieldset>
                      <legend className="text-sm font-medium">Area pengantaran</legend>
                      <div className="mt-2 grid gap-2">
                        {areas.map((option) => (
                          <label
                            key={option.id}
                            className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-md border px-3 text-sm ${
                              area?.id === option.id ? "border-ink bg-white" : "border-line"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <input
                                type="radio"
                                name="area"
                                value={option.id}
                                checked={area?.id === option.id}
                                onChange={() => setArea(option)}
                                className="size-4 accent-ink"
                              />
                              {option.label}
                            </span>
                            <span className="tabular-nums text-mute">
                              {freeShipping ? "gratis" : formatPrice(option.fee)}
                            </span>
                          </label>
                        ))}
                      </div>
                      {errors.area ? (
                        <p className="mt-1 text-sm text-danger">{errors.area}</p>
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
                        className="w-full rounded-md border border-line bg-white px-3 py-2 text-base outline-none focus:border-ink"
                      />
                    </Field>
                  </div>


                </form>
              ) : null}

              {step === "sent" ? (
                <div className="py-8">
                  <p className="font-medium">Chat WhatsApp sudah dibuka.</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    Pesanan belum terkirim sampai kamu menekan tombol kirim di WhatsApp. Kami
                    balas dengan foto dan berat asli sebelum mengantar.
                  </p>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-canvas"
                  >
                    <WhatsAppIcon className="size-4" />
                    Buka WhatsApp lagi
                  </a>
                </div>
              ) : null}
            </div>

            {step === "cart" && cart.lines.length > 0 ? (
              <div className="border-t border-line px-5 py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-mute">Subtotal</span>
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
                    <dt>Total</dt>
                    <dd className="tabular-nums">{formatPrice(grandTotal)}</dd>
                  </div>
                </dl>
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
      {error ? <p className="mt-1 text-sm text-danger">{error}</p> : null}
    </div>
  );
}
