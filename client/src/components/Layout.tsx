import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/requests", label: "Requests", end: false },
  { to: "/residents", label: "Residents", end: false },
  { to: "/document-types", label: "Document Types", end: false },
  { to: "/track", label: "Track Request", end: false },
];

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="bg-blue-800 text-white shadow">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <h1 className="text-lg font-bold">Barangay Document Request System</h1>
          <nav className="mt-2 flex flex-wrap gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `rounded px-3 py-1 text-sm ${
                    isActive ? "bg-white text-blue-800" : "hover:bg-blue-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
