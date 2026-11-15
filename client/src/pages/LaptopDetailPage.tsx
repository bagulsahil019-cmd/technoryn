import { useParams } from "react-router-dom";

export default function LaptopDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <p style={{ color: "var(--color-text-secondary)" }}>
        Detail page for <strong>{slug}</strong> — coming in Phase 5.
      </p>
    </div>
  );
}
