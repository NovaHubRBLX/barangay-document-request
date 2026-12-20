import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h2 className="text-4xl font-bold">404</h2>
      <p className="mt-2 text-slate-500">This page does not exist.</p>
      <Link to="/" className="mt-4 inline-block text-blue-700 underline">
        Back to dashboard
      </Link>
    </div>
  );
}
