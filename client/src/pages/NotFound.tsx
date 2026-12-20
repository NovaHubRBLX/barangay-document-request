import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" />
      <p className="state">
        This page does not exist.{" "}
        <Link to="/" className="link">
          Back to dashboard
        </Link>
      </p>
    </>
  );
}
