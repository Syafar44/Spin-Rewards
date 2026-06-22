// Helper format angka untuk tampilan (locale Indonesia).

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(value: number): string {
  return rupiah.format(value);
}

const compact = new Intl.NumberFormat("id-ID");

export function formatNumber(value: number): string {
  return compact.format(value);
}

const dateTime = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
});

export function formatDateTime(timestamp: number): string {
  return dateTime.format(timestamp);
}
