export default function Footer() {
  return (
    <footer
      className="mt-auto"
      style={{
        borderTop: "1px solid var(--color-border)",
        color: "var(--color-text-muted)",
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-sm">
          © {new Date().getFullYear()} Technoryn. Specifications are sourced
          from manufacturer pages and may vary by region and configuration.
        </p>
      </div>
    </footer>
  );
}
