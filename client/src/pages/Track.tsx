import { useState } from "react";
import Alert from "../components/Alert";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import StatusTrail from "../components/StatusTrail";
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
    <>
      <PageHeader title="Track a request" />
      <form onSubmit={handleSubmit} className="track-form">
        <input
          aria-label="Reference number"
          placeholder="e.g. BRGY-2026-00001"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
        />
        <button type="submit" className="btn primary">
          Track
        </button>
      </form>

      {error && <Alert message={error} />}

      {result && (
        <article className="slip">
          <header className="slip-head">
            <div>
              <p className="slip-label">{result.referenceNumber}</p>
              <h2>{result.documentType}</h2>
            </div>
            <StatusBadge status={result.status} />
          </header>

          <StatusTrail status={result.status} />

          <dl>
            {result.rejectionReason && (
              <>
                <dt>Reason</dt>
                <dd>{result.rejectionReason}</dd>
              </>
            )}
            <dt>Requested</dt>
            <dd>{formatDateTime(result.createdAt)}</dd>
            <dt>Last update</dt>
            <dd>{formatDateTime(result.updatedAt)}</dd>
            <dt>Released</dt>
            <dd>{formatDateTime(result.releasedAt)}</dd>
          </dl>
        </article>
      )}
    </>
  );
}
