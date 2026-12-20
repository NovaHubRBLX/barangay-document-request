import type { RequestStatus } from "../types";
import { statusLabel } from "../utils/format";

// Looks like a rubber stamp. The color comes from the CSS class, e.g. "badge pending".
export default function StatusBadge({ status }: { status: RequestStatus }) {
  return <span className={`badge ${status.toLowerCase()}`}>{statusLabel(status)}</span>;
}
