import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import PageHeader from "../components/PageHeader";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../services/api";
import { requestService } from "../services/request.service";
import { ALL_STATUSES } from "../types";
import type { DocumentRequest, ListResponse, RequestStatus } from "../types";
import { formatDate, statusLabel } from "../utils/format";

export default function Requests() {
  // the status filter lives in the URL so the dashboard cards can link here
  const [searchParams, setSearchParams] = useSearchParams();
  const status = (searchParams.get("status") ?? "") as RequestStatus | "";

  const [result, setResult] = useState<ListResponse<DocumentRequest> | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setResult(await requestService.list({ search, status, page, limit: 10 }));
      setError("");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, status, page]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <PageHeader title="Requests">
        <Link to="/requests/new" className="btn primary">
          New request
        </Link>
      </PageHeader>

      <div className="filters">
        <SearchBar
          placeholder="Search reference, name, purpose"
          onSearch={(text) => {
            setSearch(text);
            setPage(1);
          }}
        />
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => {
            setSearchParams(e.target.value ? { status: e.target.value } : {});
            setPage(1);
          }}
        >
          <option value="">All statuses</option>
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {statusLabel(s)}
            </option>
          ))}
        </select>
      </div>

      {error && <Alert message={error} />}

      {loading && !result ? (
        <Loading />
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Resident</th>
                <th>Document</th>
                <th>Status</th>
                <th>Requested</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {result?.data.length === 0 && (
                <tr>
                  <td colSpan={6}>No requests found.</td>
                </tr>
              )}
              {result?.data.map((r) => (
                <tr key={r.id}>
                  <td data-label="Reference">{r.referenceNumber}</td>
                  <td data-label="Resident">
                    {r.resident.firstName} {r.resident.lastName}
                  </td>
                  <td data-label="Document">{r.documentType.name}</td>
                  <td data-label="Status">
                    <StatusBadge status={r.status} />
                  </td>
                  <td data-label="Requested">{formatDate(r.createdAt)}</td>
                  <td data-label="Actions" className="row-actions">
                    <Link to={`/requests/${r.id}`} className="link">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {result && (
        <Pagination
          page={result.page}
          totalPages={result.totalPages}
          total={result.total}
          onChange={setPage}
        />
      )}
    </>
  );
}
