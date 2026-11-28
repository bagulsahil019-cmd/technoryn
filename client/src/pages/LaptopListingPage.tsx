import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { PaginatedResponse, LaptopSummary, SortOption } from "@technoryn/shared";
import LaptopCard from "@/features/laptops/LaptopCard";
import FilterSidebar from "@/features/laptops/FilterSidebar";
import LaptopSkeleton from "@/features/laptops/LaptopSkeleton";

export default function LaptopListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Read all params from the URL query
  const brand = searchParams.get("brand") || undefined;
  const category = searchParams.get("category") || undefined;
  const priceMin = searchParams.get("price_min") || undefined;
  const priceMax = searchParams.get("price_max") || undefined;
  const ramMin = searchParams.get("ram_min") || undefined;
  const gpuType = searchParams.get("gpu_type") || undefined;
  const displayMin = searchParams.get("display_min") || undefined;
  const displayMax = searchParams.get("display_max") || undefined;
  const sort = (searchParams.get("sort") as SortOption) || "release_year_desc";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const q = searchParams.get("q") || undefined;

  // React Query to fetch the list of laptops
  const { data, isLoading, isError, error } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: [
      "laptops",
      { brand, category, priceMin, priceMax, ramMin, gpuType, displayMin, displayMax, sort, page, q },
    ],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (brand) params.set("brand", brand);
      if (category) params.set("category", category);
      if (priceMin) params.set("price_min", priceMin);
      if (priceMax) params.set("price_max", priceMax);
      if (ramMin) params.set("ram_min", ramMin);
      if (gpuType) params.set("gpu_type", gpuType);
      if (displayMin) params.set("display_min", displayMin);
      if (displayMax) params.set("display_max", displayMax);
      if (sort) params.set("sort", sort);
      if (page) params.set("page", page.toString());
      if (q) params.set("q", q);
      params.set("limit", "12");

      const res = await api.get(`/laptops?${params.toString()}`);
      return res.data;
    },
  });

  const handleSortChange = (newSort: string) => {
    const next = new URLSearchParams(searchParams);
    next.set("sort", newSort);
    next.set("page", "1");
    setSearchParams(next);
  };

  const handlePageChange = (newPage: number) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", newPage.toString());
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const removeFilter = (key: string) => {
    const next = new URLSearchParams(searchParams);
    next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  const activeFilters = Array.from(searchParams.entries()).filter(([key]) => key !== "page" && key !== "sort");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 space-y-6">
      {/* Breadcrumb & Heading Block */}
      <div className="border-b border-[#EAEAEF] pb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-[#6B7280] mb-2 font-mono">
          <Link to="/" className="hover:text-[#111112] transition-colors">Home</Link>
          <span className="text-[#9999A5]">/</span>
          <span className="text-[#111112] font-medium">Laptops</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold">
              LAPTOP DIRECTORY
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112] mt-0.5">
              Laptops
            </h1>
            <p className="mt-1 text-sm text-[#6B7280] max-w-2xl">
              Exact configurations with manufacturer specifications. Filter by what matters, then compare up to three.
            </p>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="flex md:hidden items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="flex-1 py-2 px-4 border border-[#EAEAEF] bg-white rounded-md text-xs font-semibold text-[#111112] flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Filters</span>
              {activeFilters.length > 0 && (
                <span className="px-1.5 py-0.2 bg-[#1A56DB] text-white rounded-full text-[10px] font-mono">
                  {activeFilters.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        {/* Desktop Sidebar (280px / 1 col) */}
        <aside className="hidden md:block md:col-span-1 border-r border-[#EAEAEF] pr-6">
          <FilterSidebar />
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 flex md:hidden">
            <div className="w-5/6 max-w-xs bg-white h-full p-5 overflow-y-auto shadow-xl">
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-[#EAEAEF]">
                <span className="font-bold text-sm text-[#111112]">Filter Hardware</span>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 text-[#6B7280] hover:text-[#111112]"
                >
                  ✕
                </button>
              </div>
              <FilterSidebar onCloseMobile={() => setMobileFilterOpen(false)} />
            </div>
          </div>
        )}

        {/* Results Area (3 cols) */}
        <section className="col-span-1 md:col-span-3 min-w-0">
          {/* Controls Bar: Active Filters + Total Count + Sort */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 mb-4 border-b border-[#EAEAEF] gap-3">
            {/* Active Filters / Match Count */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[13px] text-[#6B7280]">
                {isLoading ? (
                  <span>Loading directory...</span>
                ) : data ? (
                  <span>
                    <strong className="text-[#111112] font-mono">{data.data.length}</strong> of{" "}
                    <strong className="text-[#111112] font-mono">{data.meta.total}</strong> configurations
                  </span>
                ) : null}
              </span>

              {activeFilters.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap ml-2">
                  {activeFilters.map(([key, val]) => (
                    <span
                      key={key}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F7F7F8] border border-[#EAEAEF] text-[11px] font-mono text-[#111112]"
                    >
                      <span>{val}</span>
                      <button
                        onClick={() => removeFilter(key)}
                        className="text-[#9999A5] hover:text-red-600 font-bold ml-0.5"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  <button
                    onClick={resetFilters}
                    className="text-[11px] font-mono text-[#1A56DB] hover:underline ml-1"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
              <label htmlFor="sort-select" className="text-[11px] text-[#6B7280] uppercase tracking-wider font-mono font-semibold">
                Sort:
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => handleSortChange(e.target.value)}
                className="text-xs py-1 px-2.5 border border-[#EAEAEF] rounded-md bg-white text-[#111112] focus:border-[#1A56DB] focus:outline-none cursor-pointer font-mono"
              >
                <option value="release_year_desc">Recently added</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Model Name (A–Z)</option>
              </select>
            </div>
          </div>

          {/* Cards List */}
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <LaptopSkeleton key={i} />
              ))}
            </div>
          ) : isError ? (
            <div className="p-8 border border-red-200 bg-red-50 rounded-md text-center">
              <h3 className="text-sm font-semibold text-red-800">Failed to load laptops</h3>
              <p className="text-xs text-red-600 mt-1">
                {(error as Error)?.message || "An unexpected error occurred while fetching data."}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-4 px-3 py-1.5 bg-red-800 text-white rounded text-xs font-semibold"
              >
                Retry
              </button>
            </div>
          ) : data && data.data.length === 0 ? (
            <div className="p-12 border border-dashed border-[#D5D5DC] rounded-md text-center bg-[#FAFAFA]">
              <h3 className="text-base font-semibold text-[#111112]">No laptops found</h3>
              <p className="text-xs text-[#6B7280] mt-1 max-w-sm mx-auto">
                No matching hardware was found for the current combination of filters. Try broadening your criteria.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-[#1A56DB] text-white text-xs font-semibold rounded hover:bg-[#1446C0]"
              >
                Reset All Filters
              </button>
            </div>
          ) : data ? (
            <div className="space-y-3.5">
              {data.data.map((laptop) => (
                <LaptopCard key={laptop.id} laptop={laptop} />
              ))}
            </div>
          ) : null}

          {/* Pagination */}
          {data && data.meta.totalPages > 1 && (
            <div className="mt-8 pt-4 border-t border-[#EAEAEF] flex items-center justify-between">
              <button
                type="button"
                disabled={data.meta.page <= 1}
                onClick={() => handlePageChange(data.meta.page - 1)}
                className="px-3 py-1.5 border border-[#EAEAEF] rounded text-xs font-semibold text-[#111112] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F7F7F8]"
              >
                ← Previous
              </button>

              <div className="flex items-center gap-1">
                {Array.from({ length: data.meta.totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const isCurrent = pageNum === data.meta.page;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => handlePageChange(pageNum)}
                      className={`w-7 h-7 text-xs font-mono font-medium rounded ${
                        isCurrent
                          ? "bg-[#1A56DB] text-white font-bold"
                          : "text-[#474752] hover:bg-[#F7F7F8]"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={data.meta.page >= data.meta.totalPages}
                onClick={() => handlePageChange(data.meta.page + 1)}
                className="px-3 py-1.5 border border-[#EAEAEF] rounded text-xs font-semibold text-[#111112] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F7F7F8]"
              >
                Next →
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
