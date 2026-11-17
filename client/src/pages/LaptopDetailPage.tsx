import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { LaptopDetail, PaginatedResponse, LaptopSummary } from "@technoryn/shared";
import Badge from "@/components/Badge";
import SpecTable from "@/features/laptops/SpecTable";
import LaptopCard from "@/features/laptops/LaptopCard";
import { useCompare } from "@/context/CompareContext";

export default function LaptopDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  // Query single laptop detail
  const { data: laptopRes, isLoading, isError, error } = useQuery<{ data: LaptopDetail }>({
    queryKey: ["laptop", slug],
    queryFn: async () => {
      const res = await api.get(`/laptops/${slug}`);
      return res.data;
    },
    enabled: Boolean(slug),
  });

  const laptop = laptopRes?.data;
  const isComparing = laptop ? isInCompare(laptop.slug) : false;

  // Query related laptops in the same brand or category
  const primaryCategory = laptop?.categories[0];
  const { data: relatedRes } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["relatedLaptops", laptop?.brand.slug, primaryCategory],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (primaryCategory) params.set("category", primaryCategory);
      else if (laptop?.brand.slug) params.set("brand", laptop.brand.slug);
      params.set("limit", "4");
      const res = await api.get(`/laptops?${params.toString()}`);
      return res.data;
    },
    enabled: Boolean(laptop),
  });

  const relatedLaptops = relatedRes?.data.filter((l) => l.slug !== laptop?.slug).slice(0, 3) ?? [];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-12 animate-pulse">
        <div className="h-4 bg-[#EAEAEA] rounded w-48 mb-6"></div>
        <div className="h-8 bg-[#EAEAEA] rounded w-3/4 mb-3"></div>
        <div className="h-4 bg-[#EAEAEA] rounded w-1/3 mb-8"></div>
        <div className="space-y-4">
          <div className="h-32 bg-[#EAEAEA] rounded"></div>
          <div className="h-48 bg-[#EAEAEA] rounded"></div>
        </div>
      </div>
    );
  }

  if (isError || !laptop) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 text-center">
        <h2 className="text-xl font-bold text-[#111112]">Hardware Entry Not Found</h2>
        <p className="mt-2 text-sm text-[#6B6B78]">
          {(error as Error)?.message || `We couldn't locate specs for "${slug}".`}
        </p>
        <Link
          to="/laptops"
          className="mt-6 inline-block text-xs font-semibold px-4 py-2 bg-[#1A56DB] text-white rounded-[3px]"
        >
          ← Return to Laptops Database
        </Link>
      </div>
    );
  }

  const toggleCompare = () => {
    if (isComparing) {
      removeFromCompare(laptop.slug);
    } else {
      addToCompare(laptop);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-8">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-[#6B6B78] mb-6">
        <Link to="/" className="hover:text-[#111112]">Home</Link>
        <span>/</span>
        <Link to="/laptops" className="hover:text-[#111112]">Laptops</Link>
        <span>/</span>
        <Link to={`/laptops?brand=${laptop.brand.slug}`} className="hover:text-[#111112]">
          {laptop.brand.name}
        </Link>
        <span>/</span>
        <span className="text-[#111112] font-medium truncate max-w-[200px]">
          {laptop.modelName}
        </span>
      </nav>

      {/* Header Overview Card */}
      <div className="border border-[#E2E2E5] rounded-[4px] bg-white p-6 sm:p-8 mb-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-2.5">
              <Badge variant="brand">{laptop.brand.name}</Badge>
              <span className="text-xs text-[#9999A5]">·</span>
              <span className="text-xs text-[#6B6B78] font-medium">Released {laptop.releaseYear}</span>
              <span className="text-xs text-[#9999A5]">·</span>
              <span className="text-xs text-[#6B6B78] capitalize">{laptop.formFactor}</span>
              <Badge variant="success" className="ml-1">{laptop.status}</Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112]">
              {laptop.modelName}
            </h1>

            {laptop.series && (
              <p className="text-xs uppercase tracking-wider text-[#6B6B78] font-medium mt-1">
                Series: {laptop.series}
              </p>
            )}

            {/* Category Tags */}
            {laptop.categories.length > 0 && (
              <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                {laptop.categories.map((c) => (
                  <Link
                    key={c}
                    to={`/laptops?category=${c}`}
                    className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-[2px] bg-[#F7F7F8] text-[#474752] border border-[#E2E2E5] hover:border-[#1A56DB] hover:text-[#1A56DB] transition-colors"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Pricing & CTA */}
          <div className="flex flex-col sm:items-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-[#F0F0F2]">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#9999A5] block sm:text-right font-medium">
                Starting Retail
              </span>
              <span className="font-mono text-2xl font-bold text-[#111112]">
                {laptop.priceUsd ? `$${laptop.priceUsd.toLocaleString()}` : "Price Varies"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleCompare}
                className={`text-xs font-semibold px-4 py-2 rounded-[3px] border transition-colors ${
                  isComparing
                    ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#1A56DB]"
                    : "bg-white border-[#E2E2E5] text-[#111112] hover:bg-[#F7F7F8]"
                }`}
              >
                {isComparing ? "✓ In Comparison Queue" : "+ Add to Compare"}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Highlights Bar */}
        <div className="mt-8 pt-6 border-t border-[#F0F0F2] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#9999A5] block font-medium">
              Processor
            </span>
            <span className="font-semibold text-[#111112] truncate block mt-0.5">
              {laptop.specs.cpuBrand} {laptop.specs.cpuModel}
            </span>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#9999A5] block font-medium">
              Memory & Storage
            </span>
            <span className="font-mono font-semibold text-[#111112] block mt-0.5">
              {laptop.specs.ramGb}GB / {laptop.specs.storageGb}GB SSD
            </span>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#9999A5] block font-medium">
              Screen
            </span>
            <span className="font-semibold text-[#111112] block mt-0.5">
              {laptop.specs.displayInches}" {laptop.specs.displayRefreshHz}Hz
            </span>
          </div>

          <div>
            <span className="text-[11px] uppercase tracking-wider text-[#9999A5] block font-medium">
              Graphics
            </span>
            <span className="font-semibold text-[#111112] block mt-0.5">
              {laptop.specs.gpuType === "dedicated" ? (laptop.specs.gpuModel || "Dedicated") : "Integrated"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Spec Matrix */}
      <div className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-4 gap-2">
          <h2 className="text-lg font-bold tracking-tight text-[#111112]">
            Complete Technical Specifications
          </h2>
          <span className="text-xs text-[#6B6B78]">
            Source: Official OEM technical documentation & whitepapers
          </span>
        </div>
        <SpecTable specs={laptop.specs} />

        <div className="mt-4 p-3.5 bg-[#F7F7F8] border border-[#E2E2E5] rounded-[3px] text-xs text-[#6B6B78] flex items-start gap-2">
          <span className="text-[#1A56DB] font-bold">ℹ</span>
          <span>
            <strong>Data Integrity Notice:</strong> Specifications represent manufacturer baseline configurations for model year {laptop.releaseYear}. Metrics like battery runtimes, thermals, and regional port allocations may vary by SKU and retail market.
          </span>
        </div>
      </div>

      {/* Related Laptops */}
      {relatedLaptops.length > 0 && (
        <div className="pt-8 border-t border-[#E2E2E5]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold tracking-tight text-[#111112]">
              Similar & Alternative Notebooks
            </h2>
            <Link
              to={`/laptops?category=${primaryCategory || ""}`}
              className="text-xs font-semibold text-[#1A56DB] hover:underline"
            >
              View More in Category →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedLaptops.map((item) => (
              <LaptopCard key={item.id} laptop={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
