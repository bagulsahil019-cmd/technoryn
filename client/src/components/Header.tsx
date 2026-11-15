import { Link, NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header
      style={{
        borderBottom: "1px solid var(--color-border)",
        backgroundColor: "var(--color-bg)",
      }}
    >
      <div
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        {/* Wordmark */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight"
          style={{ color: "var(--color-text-primary)" }}
        >
          Technoryn
        </Link>

        {/* Primary navigation */}
        <nav className="flex items-center gap-6">
          <NavLink
            to="/laptops"
            style={({ isActive }) => ({
              color: isActive
                ? "var(--color-accent)"
                : "var(--color-text-secondary)",
              fontWeight: isActive ? 600 : 400,
              fontSize: "0.9375rem",
              textDecoration: "none",
            })}
          >
            Laptops
          </NavLink>
          <NavLink
            to="/compare"
            style={({ isActive }) => ({
              color: isActive
                ? "var(--color-accent)"
                : "var(--color-text-secondary)",
              fontWeight: isActive ? 600 : 400,
              fontSize: "0.9375rem",
              textDecoration: "none",
            })}
          >
            Compare
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
