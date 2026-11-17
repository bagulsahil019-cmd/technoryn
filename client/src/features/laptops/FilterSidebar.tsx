import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { Brand, Category, FilterOptions } from "@technoryn/shared";

interface FilterSidebarProps {
  onCloseMobile?: () => void;
}

export default function FilterSidebar({ onCloseMobile }: FilterSidebarProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Queries for brands, categories and filter ranges
  const { data: brandsData } = useQuery<{ data: Brand[] }>({
    queryKey: ["brands"],
    queryFn: async () => {
      const res = await api.get("/brands");
      return res.data;
    },
  });

  const { data: categoriesData } = useQuery<{ data: Category[] }>({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  const { data: optionsData } = useQuery<{ data: FilterOptions }>({
    queryKey: ["filterOptions"],
    queryFn: async () => {
      const res = await api.get("/filters/options");
      return res.data;
    },
  });

  const selectedBrands = searchParams.get("brand")?.split(",").filter(Boolean) ?? [];
  const selectedCategories = searchParams.get("category")?.split(",").filter(Boolean) ?? [];
  const currentRam = searchParams.get("ram_min") ?? "";
  const currentGpuType = searchParams.get("gpu_type") ?? "";
  const currentPriceMin = searchParams.get("price_min") ?? "";
  const currentPriceMax = searchParams.get("price_max") ?? "";
  const currentQ = searchParams.get("q") ?? "";

  const [priceMinInput, setPriceMinInput] = useState(currentPriceMin);
  const [priceMaxInput, setPriceMaxInput] = useState(currentPriceMax);
  const [searchInput, setSearchInput] = useState(currentQ);

  useEffect(() => {
    setPriceMinInput(currentPriceMin);
  }, [currentPriceMin]);

  useEffect(() => {
    setPriceMaxInput(currentPriceMax);
  }, [currentPriceMax]);

  useEffect(() => {
    setSearchInput(currentQ);
  }, [currentQ]);

  // Update a single search param while preserving others
  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    // Always reset to page 1 on filter change
    next.set("page", "1");
    setSearchParams(next);
  };

  const toggleBrand = (slug: string) => {
    const next = selectedBrands.includes(slug)
      ? selectedBrands.filter((b) => b !== slug)
      : [...selectedBrands, slug];
    updateParam("brand", next.length ? next.join(",") : null);
  };

  const toggleCategory = (slug: string) => {
    const next = selectedCategories.includes(slug)
      ? selectedCategories.filter((c) => c !== slug)
      : [...selectedCategories, slug];
    updateParam("category", next.length ? next.join(",") : null);
  };

  const applyPriceFilter = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (priceMinInput) next.set("price_min", priceMinInput);
    else next.delete("price_min");
    if (priceMaxInput) next.set("price_max", priceMaxInput);
    else next.delete("price_max");
    next.set("page", "1");
    setSearchParams(next);
  };

  const applySearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam("q", searchInput.trim() || null);
  };

  const resetAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setSearchInput("");
    setPriceMinInput("");
    setPriceMaxInput("");
  };

  const hasActiveFilters = Boolean(
    selectedBrands.length ||
    selectedCategories.length ||
    currentRam ||
    currentGpuType ||
    currentPriceMin ||
    currentPriceMax ||
    currentQ
  );

  return (
    <aside className="w-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E2E2E5]">
        <h3 className="text-sm font-bold uppercase tracking-wider text-[#111112]">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs text-[#1A56DB] hover:underline font-medium"
          >
            Reset All
          </button>
        )}
      </div>

      <div className="space-y-6 text-sm">
        {/* Quick Search */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2">
            Search
          </label>
          <form onSubmit={applySearch} className="flex gap-1.5">
            <input
              id="sidebar-search"
              name="q"
              type="text"
              aria-label="Filter by keyword"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="e.g. XPS, MacBook..."
              className="w-full text-xs px-2.5 py-1.5 border border-[#E2E2E5] rounded-[3px] bg-white text-[#111112] focus:border-[#1A56DB] focus:outline-none"
            />
            <button
              type="submit"
              className="text-xs px-2.5 py-1.5 bg-[#F7F7F8] border border-[#E2E2E5] rounded-[3px] text-[#111112] font-medium hover:bg-[#EAEAEF]"
            >
              Go
            </button>
          </form>
        </div>

        {/* Brands */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2.5">
            Brand
          </label>
          <div className="space-y-2">
            {brandsData?.data.map((brand) => (
              <label
                key={brand.slug}
                className="flex items-center gap-2 cursor-pointer text-xs text-[#111112] hover:text-[#1A56DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand.slug)}
                  onChange={() => toggleBrand(brand.slug)}
                  className="rounded-[2px] border-[#C0C0CB] text-[#1A56DB] focus:ring-0"
                />
                <span>{brand.name}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2.5">
            Category
          </label>
          <div className="space-y-2">
            {categoriesData?.data.map((cat) => (
              <label
                key={cat.slug}
                className="flex items-center gap-2 cursor-pointer text-xs text-[#111112] hover:text-[#1A56DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.slug)}
                  onChange={() => toggleCategory(cat.slug)}
                  className="rounded-[2px] border-[#C0C0CB] text-[#1A56DB] focus:ring-0"
                />
                <span>{cat.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2">
            Price (USD)
          </label>
          <form onSubmit={applyPriceFilter} className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                id="price-min"
                name="price_min"
                type="number"
                aria-label="Minimum price in US dollars"
                placeholder={optionsData?.data.priceRange.min ? `$${optionsData.data.priceRange.min}` : "Min"}
                value={priceMinInput}
                onChange={(e) => setPriceMinInput(e.target.value)}
                className="w-full text-xs font-mono px-2 py-1.5 border border-[#E2E2E5] rounded-[3px] bg-white text-[#111112] focus:border-[#1A56DB] focus:outline-none"
              />
              <span className="text-[#9999A5] text-xs">–</span>
              <input
                id="price-max"
                name="price_max"
                type="number"
                aria-label="Maximum price in US dollars"
                placeholder={optionsData?.data.priceRange.max ? `$${optionsData.data.priceRange.max}` : "Max"}
                value={priceMaxInput}
                onChange={(e) => setPriceMaxInput(e.target.value)}
                className="w-full text-xs font-mono px-2 py-1.5 border border-[#E2E2E5] rounded-[3px] bg-white text-[#111112] focus:border-[#1A56DB] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full text-xs py-1.5 bg-[#F7F7F8] border border-[#E2E2E5] rounded-[3px] text-[#474752] font-medium hover:bg-[#EAEAEF] hover:text-[#111112]"
            >
              Apply Price
            </button>
          </form>
        </div>

        {/* RAM Minimum */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2">
            Minimum RAM
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[8, 16, 24, 32].map((gb) => {
              const active = currentRam === String(gb);
              return (
                <button
                  key={gb}
                  type="button"
                  onClick={() => updateParam("ram_min", active ? null : String(gb))}
                  className={`text-xs py-1 font-mono rounded-[3px] border text-center transition-colors ${
                    active
                      ? "bg-[#1A56DB] text-white border-[#1A56DB] font-semibold"
                      : "bg-white text-[#474752] border-[#E2E2E5] hover:bg-[#F7F7F8]"
                  }`}
                >
                  {gb}G
                </button>
              );
            })}
          </div>
        </div>

        {/* GPU Type */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6B78] mb-2">
            Graphics
          </label>
          <div className="space-y-1.5 text-xs">
            {[
              { label: "All Graphics", value: "" },
              { label: "Dedicated GPU", value: "dedicated" },
              { label: "Integrated Only", value: "integrated" },
            ].map((option) => (
              <label
                key={option.value}
                className="flex items-center gap-2 cursor-pointer text-[#111112] hover:text-[#1A56DB]"
              >
                <input
                  type="radio"
                  name="gpu_type"
                  checked={currentGpuType === option.value}
                  onChange={() => updateParam("gpu_type", option.value || null)}
                  className="text-[#1A56DB] focus:ring-0"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {onCloseMobile && (
        <button
          type="button"
          onClick={onCloseMobile}
          className="mt-6 w-full py-2 bg-[#111112] text-white text-xs font-medium rounded-[3px] md:hidden"
        >
          View Results
        </button>
      )}
    </aside>
  );
}
