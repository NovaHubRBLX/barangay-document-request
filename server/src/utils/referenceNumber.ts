// Makes a reference number like BRGY-2026-48213 that residents use to track a request.
export function generateReferenceNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `BRGY-${year}-${random}`;
}
