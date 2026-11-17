import { useState, useEffect } from "react";
import { useParams, useSearchParams, useNavigate, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { LaptopDetail, PaginatedResponse, LaptopSummary } from "@technoryn/shared";
import { useCompare } from "@/context/CompareContext";
import CompareTable from "@/features/laptops/CompareTable";

export default function ComparePage() {
  const { slug1, slug2 } = useParams<{ slug1?: string; slug2?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { selectedLaptops, removeFromCompare, addToCompare } = useCompare();

  const [activeSlugs, setActiveSlugs] = useState<string[]>([]);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Determine active slugs from URL params, query string, or local context
  useEffect(() => {
    let slugs: string[] = [];
    if (slug1 && slug2) {
      slugs = [slug1, slug2];
    } else {
      const querySlugs = searchParams.get("slugs")?.split(",").filter(Boolean);
      if (querySlugs && querySlugs.length > 0) {
        slugs = querySlugs;
      } else if (selectedLaptops.length > 0) {
        slugs = selectedLaptops.map((l) => l.slug);
      }
    }
    setActiveSlugs(slugs.slice(0, 3));
  }, [slug1, slug2, searchParams, selectedLaptops]);

  // Query comparison details from backend
  const { data: compareRes, isLoading, isError } = useQuery<{ data: LaptopDetail[] }>({
    queryKey: ["compare", activeSlugs.join(",")],
    queryFn: async () => {
      if (activeSlugs.length === 0) return { data: [] };
      const res = await api.get(`/laptops/compare?slugs=${activeSlugs.join(",")}`);
      return res.data;
    },
    enabled: activeSlugs.length > 0,
  });

  // Query all laptops for the quick selection picker
  const { data: allLaptopsRes } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["allLaptopsPicker"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=50");
      return res.data;
    },
  });

  const laptops = compareRes?.data ?? [];

  // Update URL whenever the active slugs change
  const navigateToComparison = (newSlugs: string[]) => {
    if (newSlugs.length === 2) {
      navigate(`/compare/${newSlugs[0]}/${newSlugs[1]}`);
    } else if (newSlugs.length > 0) {
      navigate(`/compare?slugs=${newSlugs.join(",")}`);
    } else {
      navigate("/compare");
    }
  };

  const handleRemove = (slug: string) => {
    const updated = activeSlugs.filter((s) => s !== slug);
    removeFromCompare(slug);
    navigateToComparison(updated);
  };

  const handleAddLaptop = (laptop: LaptopSummary) => {
    if (!activeSlugs.includes(laptop.slug) && activeSlugs.length < 3) {
      const next = [...activeSlugs, laptop.slug];
      addToCompare(laptop);
      navigateToComparison(next);
      setSelectorOpen(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="border-b border-[#E2E2E5] pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112]">
            Hardware Comparison
          </h1>
          <p className="mt-1 text-sm text-[#6B6B78]">
            Side-by-side technical evaluation across architecture, processing units, memory bandwidth, and display metrics.
          </p>
        </div>

        {laptops.length >= 2 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              className="text-xs font-semibold px-3 py-1.5 border border-[#E2E2E5] rounded-[3px] bg-white text-[#111112] hover:bg-[#F7F7F8] transition-colors"
            >
              {copied ? "✓ Link Copied" : "Share Comparison"}
            </button>
            {laptops.length < 3 && (
              <button
                type="button"
                onClick={() => setSelectorOpen(true)}
                className="text-xs font-semibold px-3 py-1.5 bg-[#1A56DB] text-white rounded-[3px] hover:bg-[#1446C0] transition-colors"
              >
                + Add Notebook
              </button>
            )}
          </div>
        )}
      </div>

      {/* Comparison Content */}
      {isLoading ? (
        <div className="p-12 border border-[#E2E2E5] rounded-[4px] bg-white animate-pulse text-center">
          <div className="h-6 bg-[#EAEAEA] rounded w-64 mx-auto mb-4"></div>
          <div className="h-4 bg-[#EAEAEA] rounded w-48 mx-auto"></div>
        </div>
      ) : isError ? (
        <div className="p-8 border border-red-200 bg-red-50 rounded-[4px] text-center">
          <h3 className="text-sm font-semibold text-red-800">Comparison Query Error</h3>
          <p className="text-xs text-red-600 mt-1">
            Could not fetch specifications for the requested comparison slugs.
          </p>
          <Link
            to="/laptops"
            className="mt-4 inline-block px-3 py-1.5 bg-red-800 text-white rounded-[3px] text-xs font-semibold"
          >
            Browse Laptops
          </Link>
        </div>
      ) : laptops.length === 0 ? (
        /* Empty State: Select 2 laptops */
        <div className="border border-dashed border-[#D5D5DC] rounded-[4px] p-12 text-center bg-[#FAFAFB]">
          <h2 className="text-base font-bold text-[#111112]">No Laptops Selected for Comparison</h2>
          <p className="mt-1 text-xs text-[#6B6B78] max-w-md mx-auto">
            Choose two or three models from our hardware database to view an aligned spec sheet and identify performance differences.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSelectorOpen(true)}
              className="px-4 py-2 bg-[#1A56DB] text-white text-xs font-semibold rounded-[3px] hover:bg-[#1446C0] transition-colors"
            >
              Select Models to Compare
            </button>
            <Link
              to="/laptops"
              className="px-4 py-2 border border-[#E2E2E5] bg-white text-[#111112] text-xs font-semibold rounded-[3px] hover:bg-[#F7F7F8] transition-colors"
            >
              Browse Laptop Directory
            </Link>
          </div>
        </div>
      ) : (
        <>
          {laptops.length === 1 && (
            <div className="mb-6 p-4 bg-[#FFFBEB] border border-[#FDE68A] rounded-[3px] flex items-center justify-between gap-4">
              <span className="text-xs text-[#92400E]">
                <strong>1 model selected.</strong> Add at least one more laptop to view side-by-side spec differences.
              </span>
              <button
                type="button"
                onClick={() => setSelectorOpen(true)}
                className="text-xs font-semibold px-3 py-1 bg-[#92400E] text-white rounded-[2px]"
              >
                + Select Second Model
              </button>
            </div>
          )}

          <CompareTable
            laptops={laptops}
            onRemove={handleRemove}
            onAddAnother={() => setSelectorOpen(true)}
            canAddMore={laptops.length < 3}
          />
        </>
      )}

      {/* Model Selector Modal / Drawer */}
      {selectorOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-[4px] border border-[#E2E2E5] w-full max-w-lg max-h-[80vh] flex flex-col shadow-xl">
            <div className="p-4 border-b border-[#E2E2E5] flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#111112]">Add Notebook to Comparison</h3>
                <p className="text-xs text-[#6B6B78]">Select a machine from the verified database.</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectorOpen(false)}
                className="text-base text-[#6B6B78] hover:text-[#111112] font-bold"
              >
                ✕
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2 flex-1">
              {allLaptopsRes?.data.map((item) => {
                const isSelected = activeSlugs.includes(item.slug);
                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-3 border rounded-[3px] transition-colors ${
                      isSelected
                        ? "bg-[#F7F7F8] border-[#E2E2E5] opacity-60"
                        : "bg-white border-[#E2E2E5] hover:border-[#1A56DB]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#111112]">{item.brand.name}</span>
                        <span className="text-xs text-[#6B6B78]">· {item.releaseYear}</span>
                      </div>
                      <div className="text-xs font-semibold text-[#111112] mt-0.5">
                        {item.modelName}
                      </div>
                      <div className="text-[11px] text-[#6B6B78] font-mono mt-0.5">
                        {item.specs.cpuModel} · {item.specs.ramGb}GB · {item.specs.displayInches}"
                      </div>
                    </div>

                    <div>
                      {isSelected ? (
                        <span className="text-xs text-[#9999A5] font-medium">Added</span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddLaptop(item)}
                          className="text-xs font-semibold px-3 py-1.5 bg-[#1A56DB] text-white rounded-[3px] hover:bg-[#1446C0]"
                        >
                          Select
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
