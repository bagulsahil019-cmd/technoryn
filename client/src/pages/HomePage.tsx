// Phase 4 will implement this page fully.
// For now it renders a placeholder so routing works end-to-end.
export default function HomePage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h1
        className="text-4xl font-bold"
        style={{ color: "var(--color-text-primary)" }}
      >
        Technoryn
      </h1>
      <p
        className="mt-3 text-lg"
        style={{ color: "var(--color-text-secondary)" }}
      >
        Find and compare laptops — coming in Phase 4.
      </p>
    </div>
  );
}
