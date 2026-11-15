import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-3xl font-semibold">404 — Page not found</h1>
      <p
        className="mt-3"
        style={{ color: "var(--color-text-secondary)" }}
      >
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block text-sm font-medium"
        style={{ color: "var(--color-accent)" }}
      >
        ← Back to home
      </Link>
    </div>
  );
}
