import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/requests", label: "Requests" },
  { to: "/residents", label: "Residents" },
  { to: "/document-types", label: "Document Types" },
  { to: "/track", label: "Track Request" },
];

// Green sidebar on the left, the current page on the right.
export default function Layout() {
  return (
    <div className="shell">
      <header className="sidebar">
        <div className="brand">
          <span className="seal">BR</span>
          <strong>Barangay Document Request System</strong>
        </div>
        <nav>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
