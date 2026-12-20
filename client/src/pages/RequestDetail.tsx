import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import ConfirmDialog from "../components/ConfirmDialog";
import FormField, { inputClass } from "../components/FormField";
import Loading from "../components/Loading";
import StatusBadge from "../components/StatusBadge";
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
    <div className="max-w-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Request {request.referenceNumber}</h2>
        <Link to="/requests" className="text-sm text-blue-700">
          Back to list
        </Link>
      </div>

      {success && <Alert type="success" message={success} />}
      {error && <Alert message={error} />}

      <div className="mb-4 rounded bg-white p-4 shadow">
        <dl className="grid grid-cols-3 gap-y-2 text-sm">
          <dt className="text-slate-500">Status</dt>
          <dd className="col-span-2"><StatusBadge status={request.status} /></dd>
          <dt className="text-slate-500">Resident</dt>
          <dd className="col-span-2">{request.resident.firstName} {request.resident.lastName}</dd>
          <dt className="text-slate-500">Contact</dt>
          <dd className="col-span-2">{request.resident.contactNumber}</dd>
          <dt className="text-slate-500">Document</dt>
          <dd className="col-span-2">{request.documentType.name} ({formatFee(request.documentType.fee)})</dd>
          <dt className="text-slate-500">Purpose</dt>
          <dd className="col-span-2">{request.purpose}</dd>
          {request.rejectionReason && (
            <>
              <dt className="text-slate-500">Rejection reason</dt>
              <dd className="col-span-2 text-red-700">{request.rejectionReason}</dd>
            </>
          )}
          <dt className="text-slate-500">Requested</dt>
          <dd className="col-span-2">{formatDateTime(request.createdAt)}</dd>
          <dt className="text-slate-500">Released</dt>
          <dd className="col-span-2">{formatDateTime(request.releasedAt)}</dd>
        </dl>
      </div>

      {nextStatuses.length > 0 && (
        <div className="mb-4 rounded bg-white p-4 shadow">
          <h3 className="mb-2 font-semibold">Change status</h3>
          {nextStatuses.includes("REJECTED") && (
            <FormField label="Rejection reason (needed to reject)">
              <input className={inputClass} value={reason} onChange={(e) => setReason(e.target.value)} />
            </FormField>
          )}
          <div className="flex gap-2">
            {nextStatuses.map((s) => (
              <button
                key={s}
                onClick={() => changeStatus(s)}
                className={`rounded px-3 py-1.5 text-sm text-white ${s === "REJECTED" ? "bg-red-600" : "bg-blue-700"}`}
              >
                {s === "REJECTED" ? "Reject" : `Mark as ${statusLabel(s).toLowerCase()}`}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {canEdit && (
          <Link to={`/requests/${request.id}/edit`} className="rounded border px-3 py-1.5 text-sm">
            Edit
          </Link>
        )}
        {canDelete && (
          <button onClick={() => setShowDelete(true)} className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-600">
            Delete
          </button>
        )}
      </div>

      {showDelete && (
        <ConfirmDialog
          title="Delete Request"
          message={`Delete request ${request.referenceNumber}?`}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}
