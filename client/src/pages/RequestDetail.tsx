import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField from "../components/FormField";
import Loading from "../components/Loading";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import StatusTrail from "../components/StatusTrail";
import { getErrorMessage } from "../services/api";
import { requestService } from "../services/request.service";
import { NEXT_STATUSES } from "../types";
import type { DocumentRequest, RequestStatus } from "../types";
import { formatDateTime, formatFee, statusLabel } from "../utils/format";

export default function RequestDetail() {
  const { id } = useParams();
  const requestId = Number(id);
  const navigate = useNavigate();

  const [request, setRequest] = useState<DocumentRequest | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [reason, setReason] = useState("");
  const [showDelete, setShowDelete] = useState(false);

  const load = useCallback(async () => {
    try {
      setRequest(await requestService.get(requestId));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, [requestId]);

  useEffect(() => {
    load();
  }, [load]);

  async function changeStatus(status: RequestStatus) {
    try {
      const updated = await requestService.changeStatus(requestId, {
        status,
        rejectionReason: status === "REJECTED" ? reason : undefined,
      });
      setRequest(updated);
      setReason("");
      setError("");
      setSuccess(`Status changed to ${statusLabel(status)}`);
    } catch (err) {
      setError(getErrorMessage(err));
      setSuccess("");
    }
  }

  async function handleDelete() {
    try {
      await requestService.remove(requestId);
      navigate("/requests");
    } catch (err) {
      setError(getErrorMessage(err));
      setShowDelete(false);
    }
  }

  if (!request) {
    return error ? <Alert message={error} /> : <Loading />;
  }

  const nextStatuses = NEXT_STATUSES[request.status];
  const canEdit = request.status === "PENDING";
  const canDelete = request.status === "PENDING" || request.status === "REJECTED";

  return (
    <>
      <PageHeader title="Request details">
        <Link to="/requests" className="btn">
          Back to list
        </Link>
        <button type="button" className="btn" onClick={() => window.print()}>
          Print slip
        </button>
        {canEdit && (
          <Link to={`/requests/${request.id}/edit`} className="btn primary">
            Edit
          </Link>
        )}
        {canDelete && (
          <button type="button" className="btn danger" onClick={() => setShowDelete(true)}>
            Delete
          </button>
        )}
      </PageHeader>

      {success && <Alert type="success" message={success} />}
      {error && <Alert message={error} />}

      <article className="slip">
        <header className="slip-head">
          <div>
            <p className="slip-label">{request.referenceNumber}</p>
            <h2>{request.documentType.name}</h2>
            <p className="slip-fee">{formatFee(request.documentType.fee)}</p>
          </div>
          <StatusBadge status={request.status} />
        </header>

        <StatusTrail status={request.status} />

        <dl>
          <dt>Resident</dt>
          <dd>
            {request.resident.firstName} {request.resident.lastName}
          </dd>
          <dt>Contact</dt>
          <dd>{request.resident.contactNumber}</dd>
          <dt>Purpose</dt>
          <dd>{request.purpose}</dd>
          {request.rejectionReason && (
            <>
              <dt>Rejection reason</dt>
              <dd>{request.rejectionReason}</dd>
            </>
          )}
          <dt>Requested</dt>
          <dd>{formatDateTime(request.createdAt)}</dd>
          <dt>Released</dt>
          <dd>{formatDateTime(request.releasedAt)}</dd>
        </dl>

        {nextStatuses.length > 0 && (
          <footer className="slip-stub">
            {nextStatuses.includes("REJECTED") && (
              <FormField label="Rejection reason (needed to reject)">
                <input value={reason} onChange={(e) => setReason(e.target.value)} />
              </FormField>
            )}
            {nextStatuses.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => changeStatus(s)}
                className={s === "REJECTED" ? "btn danger" : "btn primary"}
              >
                {s === "REJECTED" ? "Reject" : `Mark as ${statusLabel(s).toLowerCase()}`}
              </button>
            ))}
          </footer>
        )}
      </article>

      {showDelete && (
        <ConfirmDialog
          title="Delete request"
          message={`Delete request ${request.referenceNumber}?`}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </>
  );
}
