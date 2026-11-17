import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { PaginatedResponse, LaptopSummary, Brand, Category } from "@technoryn/shared";
import LaptopCard from "@/features/laptops/LaptopCard";
import LaptopSkeleton from "@/features/laptops/LaptopSkeleton";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  // Query recent laptops for the featured row
  const { data: featuredData, isLoading: featuredLoading } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["featuredLaptops"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=3&sort=release_year_desc");
      return res.data;
    },
  });

  // Query brands and categories
  const { data: brandsData } = useQuery<{ data: Brand[] }>({
    queryKey: ["homeBrands"],
    queryFn: async () => {
      const res = await api.get("/brands");
      return res.data;
    },
  });

  const { data: categoriesData } = useQuery<{ data: Category[] }>({
    queryKey: ["homeCategories"],
    queryFn: async () => {
      const res = await api.get("/categories");
      return res.data;
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/laptops?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/laptops");
    }
  };

  const popularComparisons = [
    {
      title: "MacBook Air 13\" (M3) vs. Dell XPS 13 (2024)",
      subtitle: "Apple Silicon vs. Intel Core Ultra in 13-inch ultraportable class",
      slugs: ["apple-macbook-air-13-m3", "dell-xps-13-9340-2024"],
    },
    {
      title: "ASUS ROG Zephyrus G14 vs. HP Victus 15",
      subtitle: "Premium compact gaming vs. mainstream budget RTX 4060",
      slugs: ["asus-rog-zephyrus-g14-2024", "hp-victus-15-amd-2024"],
    },
    {
      title: "ThinkPad X1 Carbon Gen 12 vs. HP Spectre x360 14",
      subtitle: "Flagship enterprise mobility vs. premium 2-in-1 OLED convertible",
      slugs: ["lenovo-thinkpad-x1-carbon-gen12", "hp-spectre-x360-14-2024"],
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-16">
      {/* Hero Section — Editorial & Typography-Driven */}
      <section className="max-w-3xl pt-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#F7F7F8] border border-[#E2E2E5] rounded-[3px] text-xs font-semibold text-[#111112] uppercase tracking-wider mb-4">
          <span className="w-2 h-2 rounded-full bg-[#1A56DB]"></span>
          <span>Verified Hardware Database</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111112] leading-[1.15]">
          Hardware Intelligence & Comparative Specifications
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#6B6B78] leading-relaxed">
          Technoryn is an objective platform for evaluating modern laptop hardware. Sourced from manufacturer technical sheets, our database lets you inspect architectures, compare silicon benchmarks, and verify compatibility without marketing fluff.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mt-8 flex flex-col sm:flex-row gap-2 max-w-xl">
          <div className="relative flex-1">
            <input
              id="home-search"
              name="q"
              type="text"
              aria-label="Search hardware by model, brand, processor"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model, brand, processor (e.g. XPS, M3, RTX 4060)..."
              className="w-full text-sm px-4 py-3 border border-[#E2E2E5] rounded-[3px] bg-white text-[#111112] focus:border-[#1A56DB] focus:outline-none shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-[#1A56DB] hover:bg-[#1446C0] text-white text-sm font-semibold rounded-[3px] transition-colors shadow-sm"
          >
            Search Hardware
          </button>
        </form>

        {/* Quick Links */}
        <div className="mt-4 flex items-center gap-2 text-xs text-[#6B6B78] flex-wrap">
          <span className="font-medium text-[#111112]">Popular Queries:</span>
          {["Apple M3", "Intel Core Ultra", "RTX 4060", "OLED Display", "16GB RAM"].map((tag) => (
            <Link
              key={tag}
              to={`/laptops?q=${encodeURIComponent(tag)}`}
              className="hover:text-[#1A56DB] underline decoration-[#D5D5DC] underline-offset-2"
            >
              {tag}
            </Link>
          ))}
        </div>
      </section>

      {/* Category Index Grid */}
      <section className="pt-6 border-t border-[#E2E2E5]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Explore by Notebook Class
            </h2>
            <p className="text-xs text-[#6B6B78] mt-0.5">
              Targeted specifications tailored to operational requirements.
            </p>
          </div>
          <Link
            to="/laptops"
            className="text-xs font-semibold text-[#1A56DB] hover:underline"
          >
            View All Laptops →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categoriesData?.data.map((cat) => (
            <Link
              key={cat.slug}
              to={`/laptops?category=${cat.slug}`}
              className="group border border-[#E2E2E5] rounded-[4px] p-5 bg-white hover:border-[#1A56DB] transition-colors flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-bold text-[#111112] group-hover:text-[#1A56DB] tracking-tight">
                  {cat.label}
                </h3>
                <p className="mt-1.5 text-xs text-[#6B6B78] line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>
              <span className="mt-4 text-[11px] font-semibold text-[#1A56DB] group-hover:underline">
                Browse {cat.label} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Hardware Row */}
      <section className="pt-6 border-t border-[#E2E2E5]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Recent Verified Additions
            </h2>
            <p className="text-xs text-[#6B6B78] mt-0.5">
              Latest hardware releases logged into the Technoryn database.
            </p>
          </div>
          <Link
            to="/laptops"
            className="text-xs font-semibold text-[#1A56DB] hover:underline"
          >
            Explore Directory ({featuredData?.meta.total ?? 15}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredLoading ? (
            Array.from({ length: 3 }).map((_, i) => <LaptopSkeleton key={i} />)
          ) : (
            featuredData?.data.map((laptop) => (
              <LaptopCard key={laptop.id} laptop={laptop} />
            ))
          )}
        </div>
      </section>

      {/* Head-to-Head Comparison Spotlight */}
      <section className="pt-6 border-t border-[#E2E2E5]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Benchmark Matchups
            </h2>
            <p className="text-xs text-[#6B6B78] mt-0.5">
              Direct architectural comparisons of market competitors.
            </p>
          </div>
          <Link
            to="/compare"
            className="text-xs font-semibold text-[#1A56DB] hover:underline"
          >
            Custom Comparison Tool →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {popularComparisons.map((matchup) => (
            <Link
              key={matchup.title}
              to={`/compare/${matchup.slugs[0]}/${matchup.slugs[1]}`}
              className="border border-[#E2E2E5] rounded-[4px] p-5 bg-white hover:border-[#1A56DB] transition-colors flex flex-col justify-between group"
            >
              <div>
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1A56DB] block mb-1.5">
                  Side-by-Side Spec
                </span>
                <h3 className="text-sm font-bold text-[#111112] group-hover:text-[#1A56DB] tracking-tight">
                  {matchup.title}
                </h3>
                <p className="text-xs text-[#6B6B78] mt-1.5 leading-relaxed">
                  {matchup.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F0F0F2] flex items-center justify-between text-xs font-semibold text-[#1A56DB]">
                <span>Compare Specs</span>
                <span>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Verified Manufacturer Directory */}
      <section className="pt-6 border-t border-[#E2E2E5]">
        <h2 className="text-xl font-bold tracking-tight text-[#111112] mb-2">
          Verified Brand Indices
        </h2>
        <p className="text-xs text-[#6B6B78] mb-6">
          Filter hardware specifications directly by original design manufacturer.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {brandsData?.data.map((brand) => (
            <Link
              key={brand.slug}
              to={`/laptops?brand=${brand.slug}`}
              className="border border-[#E2E2E5] rounded-[3px] p-4 bg-white text-center hover:border-[#1A56DB] hover:bg-[#FBFBFC] transition-colors"
            >
              <span className="text-sm font-bold text-[#111112] block">
                {brand.name}
              </span>
              <span className="text-[11px] text-[#9999A5] mt-0.5 block">
                {brand.country}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
