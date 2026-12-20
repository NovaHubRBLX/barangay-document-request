// Small helpers for showing dates, money and names.

export function formatDate(value: string | null): string {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatDateTime(value: string | null): string {
  if (!value) return "-";
  return new Date(value).toLocaleString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function formatFee(fee: number): string {
  return fee === 0 ? "Free" : `₱${fee.toFixed(2)}`;
}

// "READY_FOR_PICKUP" -> "Ready for pickup"
export function statusLabel(status: string): string {
  const text = status.replace(/_/g, " ").toLowerCase();
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// "2000-05-01T00:00:00.000Z" -> "2000-05-01" (for <input type="date">)
export function toDateInput(value: string): string {
  return value.slice(0, 10);
}
