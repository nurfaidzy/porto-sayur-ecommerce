"use client";

import { useState } from "react";
import { scrollToId } from "@/lib/utils";
import { assetPath } from "@/lib/site";
import {
  clearFieldError,
  setFieldError,
  validateContact,
  type ContactErrors,
} from "@/lib/validation";
import Image from "next/image";
import { formatPrice, productPrice, type Product } from "@/lib/catalog";
import { usePortfolioNotice } from "@/components/portfolio-notice";
import { CheckIcon, CloseIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Frequency = "mingguan" | "dua-mingguan";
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
  const [packageId, setPackageId] = useState(packages[0]?.id ?? "");
  const [frequency, setFrequency] = useState<Frequency>("mingguan");
  const [day, setDay] = useState("Sabtu");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const { openNotice } = usePortfolioNotice();

  const selected =
    packages.find((item) => item.id === packageId) ?? packages[0];

  function reset() {
    setPackageId(packages[0]?.id ?? "");
    setFrequency("mingguan");
    setDay("Sabtu");
    setName("");
    setPhone("");
    setAddress("");
    setErrors({});
  }

  function handleOpenChange(next: boolean) {
    if (next) return;
    reset();
    onClose();
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;

    const next = validateContact({ name, phone, address });
    setErrors(next);
    if (Object.keys(next).length) {
      const first = (["name", "phone", "address"] as const).find(
        (key) => next[key],
      );
      if (first) {
        document.getElementById(`sub-${first}`)?.focus();
        scrollToId(`sub-${first}`, "center");
      }
      return;
    }

    openNotice();
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-1rem)] max-w-xl flex-col gap-0 overflow-hidden rounded-2xl border-border p-0 sm:max-h-[calc(100dvh-3rem)] sm:max-w-4xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border bg-background px-5 py-4">
          <div>
            <p className="text-xs font-semibold text-primary">
              Langganan pasar
            </p>
            <DialogTitle className="mt-1 font-display text-2xl font-bold tracking-[-0.03em]">
              Atur langganan pasar
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              Demo portofolio: tidak ada pesan atau penagihan yang dikirim.
            </DialogDescription>
          </div>
          <DialogClose asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-touch"
              aria-label="Tutup langganan"
            >
              <CloseIcon className="size-5" />
            </Button>
          </DialogClose>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-8 sm:overflow-hidden sm:px-6">
          <form
            id="subscription-form"
            aria-label="Form langganan pasar"
            onSubmit={submit}
            noValidate
            className="sm:grid sm:grid-cols-2 sm:items-start sm:gap-6"
          >
            <div className="sm:min-w-0">
              <FieldSet>
                <FieldLegend className="text-sm font-semibold">
                  Pilih paket
                </FieldLegend>
                <ToggleGroup
                  type="single"
                  value={packageId}
                  onValueChange={(value) => value && setPackageId(value)}
                  className="mt-2 grid w-full gap-2 sm:grid-cols-2"
                  aria-label="Pilih paket langganan"
                >
                  {packages.map((product) => {
                    const active = product.id === packageId;
                    return (
                      <ToggleGroupItem
                        key={product.id}
                        value={product.id}
                        aria-label={`${product.name}, ${formatPrice(productPrice(product))} per ${product.unit}`}
                        className={`flex min-h-16 w-full min-w-0 items-center justify-start gap-3 rounded-xl border p-2.5 text-left data-[state=on]:border-primary data-[state=on]:bg-secondary ${
                          active
                            ? "border-primary bg-secondary"
                            : "border-border bg-card"
                        }`}
                      >
                        <span className="size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={assetPath(product.thumb)}
                            alt=""
                            width={160}
                            height={160}
                            className="size-full object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm leading-snug font-semibold">
                            {product.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-muted-foreground">
                            {formatPrice(productPrice(product))} /{" "}
                            {product.unit}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`ml-auto grid size-5 shrink-0 place-items-center rounded-full ${
                            active
                              ? "bg-primary text-primary-foreground"
                              : "border border-border text-transparent"
                          }`}
                        >
                          <CheckIcon className="size-3.5" />
                        </span>
                      </ToggleGroupItem>
                    );
                  })}
                </ToggleGroup>
              </FieldSet>

              <FieldSet className="mt-5">
                <FieldLegend className="text-sm font-semibold">
                  Frekuensi
                </FieldLegend>
                <ToggleGroup
                  type="single"
                  value={frequency}
                  onValueChange={(value) =>
                    value && setFrequency(value as Frequency)
                  }
                  className="mt-2 grid w-full grid-cols-2 gap-2"
                  aria-label="Pilih frekuensi langganan"
                >
                  {frequencies.map((item) => {
                    const active = frequency === item.id;
                    return (
                      <ToggleGroupItem
                        key={item.id}
                        value={item.id}
                        className={`h-auto items-start justify-start rounded-xl border p-3 text-left data-[state=on]:border-primary data-[state=on]:bg-secondary ${
                          active
                            ? "border-primary bg-secondary"
                            : "border-border bg-card"
                        }`}
                      >
                        <span className="flex w-full items-start justify-between gap-2">
                          <span>
                            <span className="block text-sm font-semibold">
                              {item.label}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              {item.hint}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                              active
                                ? "bg-primary text-primary-foreground"
                                : "border border-border text-transparent"
                            }`}
                          >
                            <CheckIcon className="size-3.5" />
                          </span>
                        </span>
                      </ToggleGroupItem>
                    );
                  })}
                </ToggleGroup>
              </FieldSet>

              <Field className="mt-5">
                <FieldLabel htmlFor="sub-day">Hari antar</FieldLabel>
                <Select value={day} onValueChange={setDay}>
                  <SelectTrigger id="sub-day" className="mt-1 min-h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {days.map((item) => (
                        <SelectItem key={item} value={item}>
                          {item}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="mt-5 sm:mt-0 sm:min-w-0">
              <FieldGroup className="mt-0 grid gap-4 sm:grid-cols-1">
                <Field data-invalid={Boolean(errors.name)}>
                  <FieldLabel htmlFor="sub-name">
                    Nama penerima{" "}
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  </FieldLabel>
                  <Input
                    id="sub-name"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      setErrors((prev) => clearFieldError(prev, "name"));
                    }}
                    onBlur={() =>
                      setErrors((prev) => setFieldError(prev, "name", name))
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "sub-name-error" : undefined
                    }
                    className="mt-1 min-h-11"
                  />
                  <FieldError id="sub-name-error">{errors.name}</FieldError>
                </Field>

                <Field data-invalid={Boolean(errors.phone)}>
                  <FieldLabel htmlFor="sub-phone">
                    Nomor telepon{" "}
                    <span aria-hidden="true" className="text-destructive">
                      *
                    </span>
                  </FieldLabel>
                  <Input
                    id="sub-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="08xx…"
                    required
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      setErrors((prev) => clearFieldError(prev, "phone"));
                    }}
                    onBlur={() =>
                      setErrors((prev) => setFieldError(prev, "phone", phone))
                    }
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? "sub-phone-error" : undefined
                    }
                    className="mt-1 min-h-11"
                  />
                  <FieldError id="sub-phone-error">{errors.phone}</FieldError>
                </Field>
              </FieldGroup>

              <Field data-invalid={Boolean(errors.address)} className="mt-4">
                <FieldLabel htmlFor="sub-address">
                  Alamat antar{" "}
                  <span aria-hidden="true" className="text-destructive">
                    *
                  </span>
                </FieldLabel>
                <Textarea
                  id="sub-address"
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  required
                  value={address}
                  onChange={(event) => {
                    setAddress(event.target.value);
                    setErrors((prev) => clearFieldError(prev, "address"));
                  }}
                  onBlur={() =>
                    setErrors((prev) => setFieldError(prev, "address", address))
                  }
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={
                    errors.address ? "sub-address-error" : undefined
                  }
                  className="mt-1 min-h-20 resize-none"
                />
                <FieldError id="sub-address-error">{errors.address}</FieldError>
              </Field>

              {selected ? (
                <Card className="mt-5 border-0 bg-muted ring-0">
                  <CardContent className="flex items-start justify-between gap-4 pt-3">
                    <div>
                      <p className="text-sm font-semibold">{selected.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {frequency === "mingguan"
                          ? "Tiap minggu"
                          : "2 minggu sekali"}{" "}
                        · {day}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-bold tabular-nums">
                      {formatPrice(productPrice(selected))}
                    </p>
                  </CardContent>
                </Card>
              ) : null}
            </div>
          </form>
        </div>

        <div className="shrink-0 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Button
            type="submit"
            form="subscription-form"
            size="pill"
            className="w-full"
          >
            Kirim permintaan (demo)
          </Button>
          <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
            Ongkir dan ketersediaan dikonfirmasi penjual.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
