"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { formatPrice, productPrice, type Product } from "@/lib/catalog";
import { site, waLink } from "@/lib/site";
import { useFocusTrap } from "@/components/use-focus-trap";
import { CheckIcon, CloseIcon, WhatsAppIcon } from "@/components/icons";

type Frequency = "mingguan" | "dua-mingguan";
type Errors = Partial<Record<"name" | "phone" | "address", string>>;

const frequencies: { id: Frequency; label: string; hint: string }[] = [
  { id: "mingguan", label: "Tiap minggu", hint: "Paling sering dipilih" },
  { id: "dua-mingguan", label: "2 minggu sekali", hint: "Untuk dapur kecil" },
];

const days = ["Selasa", "Jumat", "Sabtu"];

export function SubscriptionDialog({
  open,
  onClose,
  packages,
}: {
  open: boolean;
  onClose: () => void;
  packages: Product[];
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [packageId, setPackageId] = useState(packages[0]?.id ?? "");
  const [frequency, setFrequency] = useState<Frequency>("mingguan");
  const [day, setDay] = useState("Sabtu");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sentHref, setSentHref] = useState("");

  const selected = packages.find((item) => item.id === packageId) ?? packages[0];

  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  function clearError(key: keyof Errors) {
    if (!errors[key]) return;
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;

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
        const field = document.getElementById(`sub-${first}`);
        field?.focus();
        field?.scrollIntoView({ block: "center", behavior: "smooth" });
      }
      return;
    }

    const frequencyLabel =
      frequency === "mingguan" ? "tiap minggu" : "2 minggu sekali";
    const message = [
      `Halo ${site.name}, saya mau mulai langganan pasar:`,
      `Paket: ${selected.name} (${formatPrice(productPrice(selected))} / ${selected.unit})`,
      `Frekuensi: ${frequencyLabel}`,
      `Hari antar: ${day}`,
      "",
      `Nama: ${name.trim()}`,
      `WhatsApp: ${phone.trim()}`,
      `Alamat: ${address.trim()}`,
      "",
      "Catatan: ini permintaan langganan demo. Belum ada penagihan atau pengingat otomatis.",
    ].join("\n");

    const href = waLink(message);
    setSentHref(href);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        setPackageId(packages[0]?.id ?? "");
        setFrequency("mingguan");
        setDay("Sabtu");
        setName("");
        setPhone("");
        setAddress("");
        setErrors({});
        setSentHref("");
      }}
    >
      {open ? (
        <motion.div
          className="fixed inset-0 z-[60] grid place-items-end sm:place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.18 }}
        >
          <div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/40"
          />

          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="subscription-title"
            initial={reduce ? false : { y: 24, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 24, scale: 0.98, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.32 }}
            className="relative m-0 flex max-h-[calc(100dvh-1rem)] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-line bg-canvas sm:m-6 sm:max-h-[calc(100dvh-3rem)] sm:rounded-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-canvas px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-primary">Langganan pasar</p>
                <h2 id="subscription-title" className="mt-1 font-display text-2xl font-bold tracking-[-0.03em]">
                  Atur langganan pasar
                </h2>
                <p className="mt-1 text-sm text-mute">
                  Demo: pesan disiapkan lewat WhatsApp, belum ada penagihan otomatis.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup langganan"
                className="grid size-11 shrink-0 place-items-center rounded-full text-mute transition-colors hover:bg-surface hover:text-ink active:scale-[0.94]"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              {sentHref ? (
                <div role="status" className="rounded-2xl bg-surface p-5">
                  <p className="font-display text-xl font-bold">Pesan langganan siap dikirim.</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">
                    WhatsApp sudah dibuka. Pesanan baru terkirim setelah kamu menekan kirim di
                    WhatsApp; belum ada langganan atau pembayaran yang aktif.
                  </p>
                  <a
                    href={sentHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-canvas"
                  >
                    <WhatsAppIcon className="size-4" />
                    Buka WhatsApp lagi
                  </a>
                  <button
                    type="button"
                    onClick={() => setSentHref("")}
                    className="mt-3 block min-h-11 text-sm font-medium text-primary underline underline-offset-4"
                  >
                    Ubah langganan
                  </button>
                </div>
              ) : (
                <form id="subscription-form" onSubmit={submit} noValidate>
                  <fieldset>
                    <legend className="text-sm font-semibold">Pilih paket</legend>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      {packages.map((product) => {
                        const active = product.id === packageId;
                        return (
                          <button
                            key={product.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setPackageId(product.id)}
                            className={`flex min-h-16 items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                              active
                                ? "border-primary bg-mint"
                                : "border-line bg-paper hover:border-line-strong"
                            }`}
                          >
                            <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-surface">
                              <Image
                                src={product.thumb}
                                alt=""
                                width={160}
                                height={160}
                                className="size-full object-cover"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold">{product.name}</span>
                              <span className="block text-xs text-mute">
                                {formatPrice(productPrice(product))} / {product.unit}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`ml-auto grid size-5 shrink-0 place-items-center rounded-full ${
                                active
                                  ? "bg-primary text-canvas"
                                  : "border border-line-strong text-transparent"
                              }`}
                            >
                              <CheckIcon className="size-3.5" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset className="mt-5">
                    <legend className="text-sm font-semibold">Frekuensi</legend>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {frequencies.map((item) => {
                        const active = frequency === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setFrequency(item.id)}
                            className={`rounded-xl border p-3 text-left transition-colors ${
                              active
                                ? "border-primary bg-mint"
                                : "border-line bg-paper hover:border-line-strong"
                            }`}
                          >
                            <span className="flex items-start justify-between gap-2">
                              <span>
                                <span className="block text-sm font-semibold">{item.label}</span>
                                <span className="mt-0.5 block text-xs text-mute">{item.hint}</span>
                              </span>
                              <span
                                aria-hidden="true"
                                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                                  active
                                    ? "bg-primary text-canvas"
                                    : "border border-line-strong text-transparent"
                                }`}
                              >
                                <CheckIcon className="size-3.5" />
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-5">
                    <label htmlFor="sub-day" className="text-sm font-semibold">
                      Hari antar
                    </label>
                    <select
                      id="sub-day"
                      value={day}
                      onChange={(event) => setDay(event.target.value)}
                      className="mt-1 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {days.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sub-name" className="text-sm font-semibold">
                        Nama penerima
                      </label>
                      <input
                        id="sub-name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          clearError("name");
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "sub-name-error" : undefined}
                        className="mt-1 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      />
                      {errors.name ? (
                        <p id="sub-name-error" role="alert" className="mt-1 text-xs text-danger">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>
                    <div>
                      <label htmlFor="sub-phone" className="text-sm font-semibold">
                        WhatsApp
                      </label>
                      <input
                        id="sub-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="08xx…"
                        value={phone}
                        onChange={(event) => {
                          setPhone(event.target.value);
                          clearError("phone");
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "sub-phone-error" : undefined}
                        className="mt-1 h-11 w-full rounded-xl border border-line-strong bg-paper px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      />
                      {errors.phone ? (
                        <p id="sub-phone-error" role="alert" className="mt-1 text-xs text-danger">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label htmlFor="sub-address" className="text-sm font-semibold">
                      Alamat antar
                    </label>
                    <textarea
                      id="sub-address"
                      rows={2}
                      autoComplete="street-address"
                      value={address}
                      onChange={(event) => {
                        setAddress(event.target.value);
                        clearError("address");
                      }}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? "sub-address-error" : undefined}
                      className="mt-1 w-full resize-none rounded-xl border border-line-strong bg-paper px-3 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    />
                    {errors.address ? (
                      <p id="sub-address-error" role="alert" className="mt-1 text-xs text-danger">
                        {errors.address}
                      </p>
                    ) : null}
                  </div>

                  {selected ? (
                    <div className="mt-5 flex items-start justify-between gap-4 rounded-xl bg-surface px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold">{selected.name}</p>
                        <p className="mt-0.5 text-xs text-mute">
                          {frequency === "mingguan" ? "Tiap minggu" : "2 minggu sekali"} · {day}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-bold tabular-nums">
                        {formatPrice(productPrice(selected))}
                      </p>
                    </div>
                  ) : null}


                </form>
              )}
            </div>
            {!sentHref ? (
              <div className="shrink-0 border-t border-line bg-canvas px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <button
                  type="submit"
                  form="subscription-form"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-canvas transition-transform active:scale-[0.99]"
                >
                  <WhatsAppIcon className="size-4" />
                  Kirim permintaan via WhatsApp
                </button>
                <p className="mt-2 text-center text-xs leading-relaxed text-mute">
                  Ongkir dan ketersediaan dikonfirmasi penjual.
                </p>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
