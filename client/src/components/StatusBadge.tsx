import type { RequestStatus } from "../types";
import { statusLabel } from "../utils/format";

const colors: Record<RequestStatus, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  READY_FOR_PICKUP: "bg-purple-100 text-purple-800",
  RELEASED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
};

export default function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${colors[status]}`}>
      {statusLabel(status)}
    </span>
  );
}
