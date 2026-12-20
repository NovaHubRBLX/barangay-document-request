import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import StatusBadge from "../components/StatusBadge";
import { getErrorMessage } from "../services/api";
import { requestService } from "../services/request.service";
import { ALL_STATUSES } from "../types";
import type { DashboardCounts } from "../types";

export default function Dashboard() {
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    requestService
      .dashboard()
      .then(setCounts)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Dashboard</h2>
      {error && <Alert message={error} />}
      {!counts && !error && <Loading />}
      {counts && (
        <>
          <div className="mb-6 rounded bg-white p-4 shadow">
            <p className="text-sm text-slate-500">Total requests</p>
            <p className="text-3xl font-bold">{counts.total}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {ALL_STATUSES.map((status) => (
              <Link
                key={status}
                to={`/requests?status=${status}`}
                className="rounded bg-white p-4 shadow hover:bg-slate-50"
              >
                <StatusBadge status={status} />
                <p className="mt-2 text-2xl font-bold">{counts[status]}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
