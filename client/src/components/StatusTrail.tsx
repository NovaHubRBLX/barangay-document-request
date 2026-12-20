import type { RequestStatus } from "../types";
import { statusLabel } from "../utils/format";

const NORMAL_STEPS: RequestStatus[] = ["PENDING", "PROCESSING", "READY_FOR_PICKUP", "RELEASED"];
const REJECTED_STEPS: RequestStatus[] = ["PENDING", "REJECTED"];

// Shows how far a request has gone. Steps up to the current status are marked "done".
export default function StatusTrail({ status }: { status: RequestStatus }) {
  const steps = status === "REJECTED" ? REJECTED_STEPS : NORMAL_STEPS;
  const current = steps.indexOf(status);

  return (
    <ol className={`trail ${status.toLowerCase()}`}>
      {steps.map((step, i) => (
        <li key={step} className={i <= current ? "done" : ""}>
          {statusLabel(step)}
        </li>
      ))}
    </ol>
  );
}
