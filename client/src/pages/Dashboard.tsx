import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../services/api";
import { requestService } from "../services/request.service";
import { ALL_STATUSES } from "../types";
import type { DashboardCounts, DocumentRequest } from "../types";
import { formatDate, statusLabel } from "../utils/format";

export default function Dashboard() {
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [latest, setLatest] = useState<DocumentRequest[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    requestService
      .dashboard()
      .then(setCounts)
      .catch((err) => setError(getErrorMessage(err)));

    // the 5 newest requests for the table below the cards
    requestService
      .list({ page: 1, limit: 5 })
      .then((res) => setLatest(res.data))
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <>
      <PageHeader title="Dashboard">
        <Link to="/requests/new" className="btn primary">
          New request
        </Link>
      </PageHeader>

      {error && <Alert message={error} />}
      {!counts && !error && <Loading />}

      {counts && (
        <div className="cards">
          <Link to="/requests" className="card">
            <b>{counts.total}</b>
            <span>Total requests</span>
          </Link>
          {ALL_STATUSES.map((status) => (
            <Link
              key={status}
              to={`/requests?status=${status}`}
              className={`card ${status.toLowerCase()}`}
            >
              <b>{counts[status]}</b>
              <span>{statusLabel(status)}</span>
            </Link>
          ))}
        </div>
      )}

      <h2>Latest requests</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Resident</th>
              <th>Document</th>
              <th>Status</th>
              <th>Requested</th>
            </tr>
          </thead>
          <tbody>
            {latest.length === 0 && (
              <tr>
                <td colSpan={5}>No requests yet.</td>
              </tr>
            )}
            {latest.map((r) => (
              <tr key={r.id}>
                <td data-label="Reference">
                  <Link to={`/requests/${r.id}`} className="link">
                    {r.referenceNumber}
                  </Link>
                </td>
                <td data-label="Resident">
                  {r.resident.firstName} {r.resident.lastName}
                </td>
                <td data-label="Document">{r.documentType.name}</td>
                <td data-label="Status">
                  <StatusBadge status={r.status} />
                </td>
                <td data-label="Requested">{formatDate(r.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
