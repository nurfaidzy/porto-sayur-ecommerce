export type ContactField = "name" | "phone" | "address";
export type ContactErrors = Partial<Record<ContactField, string>>;

export function validateContactField(field: ContactField, value: string) {
  if (field === "name") {
    return value.trim().length < 2
      ? "Tulis nama penerima, minimal 2 huruf."
      : undefined;
  }

  if (field === "phone") {
    const digits = value.replace(/\D/g, "");
    return digits.length < 9 || digits.length > 15
      ? "Tulis nomor telepon aktif, 9–15 angka."
      : undefined;
  }

  return value.trim().length < 10
    ? "Tulis alamat lengkap: jalan, nomor rumah, kelurahan."
    : undefined;
}

export function validateContact(
  values: Record<ContactField, string>,
): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of ["name", "phone", "address"] as const) {
    const error = validateContactField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function setFieldError(
  errors: ContactErrors,
  field: ContactField,
  value: string,
): ContactErrors {
  const error = validateContactField(field, value);
  const next = { ...errors };
  if (error) next[field] = error;
  else delete next[field];
  return next;
}

export function clearFieldError(
  errors: ContactErrors,
  field: ContactField,
): ContactErrors {
  if (!(field in errors)) return errors;
  const next = { ...errors };
  delete next[field];
  return next;
}
