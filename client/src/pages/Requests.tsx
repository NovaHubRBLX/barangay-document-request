import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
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
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">Requests</h2>
        <div className="flex flex-wrap gap-2">
          <select
            className="rounded border px-2 py-1.5 text-sm"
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
          <SearchBar
            placeholder="Search reference, name, purpose"
            onSearch={(text) => {
              setSearch(text);
              setPage(1);
            }}
          />
          <Link to="/requests/new" className="rounded bg-blue-700 px-3 py-1.5 text-sm text-white">
            New Request
          </Link>
        </div>
      </div>

      {error && <Alert message={error} />}

      {loading && !result ? (
        <Loading />
      ) : (
        <div className="overflow-x-auto rounded bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2">Reference</th>
                <th className="px-3 py-2">Resident</th>
                <th className="px-3 py-2">Document</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2">Requested</th>
                <th className="px-3 py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {result?.data.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-3 py-6 text-center text-slate-500">
                    No requests found.
                  </td>
                </tr>
              )}
              {result?.data.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2 font-mono">{r.referenceNumber}</td>
                  <td className="px-3 py-2">
                    {r.resident.firstName} {r.resident.lastName}
                  </td>
                  <td className="px-3 py-2">{r.documentType.name}</td>
                  <td className="px-3 py-2">
                    <StatusBadge status={r.status} />
                  </td>
                  <td className="px-3 py-2">{formatDate(r.createdAt)}</td>
                  <td className="px-3 py-2 text-right">
                    <Link to={`/requests/${r.id}`} className="text-blue-700">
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
    </div>
  );
}
