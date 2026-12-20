import { useState } from "react";
import Alert from "../components/Alert";
import { inputClass } from "../components/FormField";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../services/api";
import { requestService } from "../services/request.service";
import type { TrackResult } from "../types";
import { formatDateTime } from "../utils/format";

// Residents type their reference number to see how their request is going.
export default function Track() {
  const [reference, setReference] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult(null);
    if (!reference.trim()) {
      setError("Please enter a reference number");
      return;
    }
    try {
      setResult(await requestService.track(reference.trim()));
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <div className="max-w-xl">
      <h2 className="mb-4 text-xl font-semibold">Track Request</h2>
      <form onSubmit={handleSubmit} className="mb-4 flex gap-2">
        <input
          className={inputClass}
          placeholder="e.g. BRGY-2026-00001"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />
        <button type="submit" className="rounded bg-blue-700 px-4 py-1.5 text-sm text-white">
          Track
        </button>
      </form>

      {error && <Alert message={error} />}

      {result && (
        <div className="rounded bg-white p-4 shadow">
          <dl className="grid grid-cols-3 gap-y-2 text-sm">
            <dt className="text-slate-500">Reference</dt>
            <dd className="col-span-2 font-mono">{result.referenceNumber}</dd>
            <dt className="text-slate-500">Document</dt>
            <dd className="col-span-2">{result.documentType}</dd>
            <dt className="text-slate-500">Status</dt>
            <dd className="col-span-2"><StatusBadge status={result.status} /></dd>
            {result.rejectionReason && (
              <>
                <dt className="text-slate-500">Reason</dt>
                <dd className="col-span-2 text-red-700">{result.rejectionReason}</dd>
              </>
            )}
            <dt className="text-slate-500">Requested</dt>
            <dd className="col-span-2">{formatDateTime(result.createdAt)}</dd>
            <dt className="text-slate-500">Last update</dt>
            <dd className="col-span-2">{formatDateTime(result.updatedAt)}</dd>
            <dt className="text-slate-500">Released</dt>
            <dd className="col-span-2">{formatDateTime(result.releasedAt)}</dd>
          </dl>
        </div>
      )}
    </div>
  );
}
