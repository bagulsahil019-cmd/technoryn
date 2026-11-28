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

  // Query recent laptops
  const { data: featuredData, isLoading: featuredLoading } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["featuredLaptops"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=4&sort=release_year_desc");
      return res.data;
    },
  });

  // Query all laptops for recently added table
  const { data: recentTableData } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["recentTableLaptops"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=6&sort=release_year_desc");
      return res.data;
    },
  });

  // Query brands & categories for live metrics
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

  const categories = [
    { name: "Ultrabook", desc: "Thin, light, long battery life", count: "3 configurations" },
    { name: "Gaming", desc: "Dedicated GPUs, high refresh displays", count: "3 configurations" },
    { name: "Business", desc: "Durability, security, serviceability", count: "3 configurations" },
    { name: "Creator", desc: "Colour-accurate panels, sustained performance", count: "3 configurations" },
    { name: "2-in-1", desc: "Convertible hinges, touch and pen input", count: "3 configurations" },
  ];

  const suggestedMatchups = [
    {
      title: "Apple MacBook Air 13\" vs. Dell XPS 13",
      tagline: "Thin and light · 13–14\" · Premium portable class",
      slugs: "apple-macbook-air-13-m3,dell-xps-13-9340-2024",
    },
    {
      title: "ASUS ROG Zephyrus G14 vs. HP Victus 15",
      tagline: "14\" ultraportable gaming vs. mainstream 15\" performance",
      slugs: "asus-rog-zephyrus-g14-2024,hp-victus-15-amd-2024",
    },
    {
      title: "Lenovo ThinkPad X1 Carbon vs. HP Spectre x360",
      tagline: "Enterprise durability vs. executive 2-in-1 OLED versatility",
      slugs: "lenovo-thinkpad-x1-carbon-gen12,hp-spectre-x360-14-2024",
    },
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* ── 1. Hero Section ───────────────────────────────────── */}
      <section className="border-b border-[#EAEAEF] pt-12 md:pt-16 pb-12 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <p className="text-[13px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold">
            HARDWARE RESEARCH &amp; DEVICE COMPARISON
          </p>

          <h1 className="mt-3 text-4xl sm:text-6xl font-extrabold tracking-tight text-[#111112] leading-[1.12]">
            Understand Hardware. Make Better Tech Decisions.
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-[#6B7280] leading-relaxed">
            Explore technology, compare hardware configurations, and discover the exact specifications behind the devices you use.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-2xl mx-auto text-left">
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-3 rounded-lg border border-[#D1D5DB] bg-white h-14 px-4 transition-colors focus-within:border-[#1A56DB] shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#9999A5] shrink-0"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>

              <input
                id="search-input"
                name="search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search laptops, processors, GPUs, models..."
                className="min-w-0 flex-1 bg-transparent text-[#111112] outline-none text-[16px] placeholder:text-[#9999A5]"
              />

              <kbd className="hidden sm:inline-flex items-center gap-1 rounded border border-[#EAEAEF] px-2 py-1 text-[11px] font-mono text-[#6B7280] bg-[#F7F7F8]">
                Enter ↵
              </kbd>
            </form>

            {/* Quick Suggestions */}
            <p className="mt-3 text-center text-[13px] text-[#6B7280]">
              Try{" "}
              <Link to="/laptops?q=M3" className="text-[#1A56DB] hover:underline font-medium">
                Apple M3
              </Link>
              ,{" "}
              <Link to="/laptops?q=RTX%204060" className="text-[#1A56DB] hover:underline font-medium">
                RTX 4060
              </Link>
              , or{" "}
              <Link to="/laptops?q=OLED" className="text-[#1A56DB] hover:underline font-medium">
                OLED Display
              </Link>
            </p>
          </div>
        </div>

        {/* 4 Feature Hub Cards */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 mt-12 pt-8 border-t border-[#EAEAEF]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#EAEAEF] border border-[#EAEAEF] rounded-lg overflow-hidden">
            <Link
              to="/laptops"
              className="bg-white p-6 hover:bg-[#FAFAFB] transition-colors group flex flex-col justify-between"
            >
              <div>
                <span className="flex items-center justify-between text-[15px] font-semibold text-[#111112]">
                  Laptop Finder
                  <span className="text-[#9999A5] group-hover:text-[#1A56DB] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </span>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Filter by processor, GPU, memory, display and price.
                </p>
              </div>
            </Link>

            <Link
              to="/compare"
              className="bg-white p-6 hover:bg-[#FAFAFB] transition-colors group flex flex-col justify-between"
            >
              <div>
                <span className="flex items-center justify-between text-[15px] font-semibold text-[#111112]">
                  Hardware Comparison
                  <span className="text-[#9999A5] group-hover:text-[#1A56DB] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </span>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Up to three devices, aligned spec by spec.
                </p>
              </div>
            </Link>

            <Link
              to="/will-it-run"
              className="bg-white p-6 hover:bg-[#FAFAFB] transition-colors group flex flex-col justify-between"
            >
              <div>
                <span className="flex items-center justify-between text-[15px] font-semibold text-[#111112]">
                  Will It Run?
                  <span className="text-[#9999A5] group-hover:text-[#1A56DB] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </span>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Check a system against published game &amp; app requirements.
                </p>
              </div>
            </Link>

            <Link
              to="/hardware"
              className="bg-white p-6 hover:bg-[#FAFAFB] transition-colors group flex flex-col justify-between"
            >
              <div>
                <span className="flex items-center justify-between text-[15px] font-semibold text-[#111112]">
                  Hardware Matrix
                  <span className="text-[#9999A5] group-hover:text-[#1A56DB] group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </span>
                <p className="mt-1 text-[13px] text-[#6B7280]">
                  Processor &amp; GPU silicon benchmark rankings.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 2. Live Counts Strip ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-lg bg-[#F7F7F8] border border-[#EAEAEF] p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#EAEAEF]">
            <div className="pt-2 md:pt-0">
              <span className="text-3xl font-extrabold font-mono text-[#111112]">
                {featuredData ? featuredData.meta.total : 15}
              </span>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Laptop Configurations</p>
            </div>
            <div className="pt-2 md:pt-0">
              <span className="text-3xl font-extrabold font-mono text-[#111112]">
                {brandsData ? brandsData.data.length : 5}
              </span>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Hardware Brands</p>
            </div>
            <div className="pt-2 md:pt-0">
              <span className="text-3xl font-extrabold font-mono text-[#111112]">
                {categoriesData ? categoriesData.data.length : 5}
              </span>
              <p className="text-[13px] text-[#6B7280] mt-0.5">Notebook Classes</p>
            </div>
            <div className="pt-2 md:pt-0">
              <span className="text-3xl font-extrabold font-mono text-[#166534]">
                100%
              </span>
              <p className="text-[13px] text-[#6B7280] mt-0.5">OEM Verified Specs</p>
            </div>
          </div>
          <p className="mt-4 pt-4 border-t border-[#EAEAEF] text-center text-[12px] text-[#9999A5]">
            Live counts from the Technoryn database. Sourced directly from manufacturer whitepapers.
          </p>
        </div>
      </section>

      {/* ── 3. Explore by Notebook Category ───────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#EAEAEF]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Explore by Notebook Category
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Targeted specifications tailored to operational requirements.
            </p>
          </div>
          <Link to="/laptops" className="text-xs font-semibold text-[#1A56DB] hover:underline">
            All Laptops →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/laptops?category=${encodeURIComponent(cat.name)}`}
              className="p-4 rounded-md border border-[#EAEAEF] bg-white hover:border-[#1A56DB] hover:shadow-sm transition-all group flex flex-col justify-between h-32"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#111112] group-hover:text-[#1A56DB]">
                  {cat.name}
                </h3>
                <p className="text-[12px] text-[#6B7280] mt-1 leading-snug line-clamp-2">
                  {cat.desc}
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#9999A5]">
                {cat.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 4. Featured Laptops ───────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#EAEAEF]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Featured Laptops
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Selected configurations with complete specification records.
            </p>
          </div>
          <Link to="/laptops" className="text-xs font-semibold text-[#1A56DB] hover:underline">
            View Directory →
          </Link>
        </div>

        {featuredLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <LaptopSkeleton key={i} />
            ))}
          </div>
        ) : featuredData ? (
          <div className="space-y-3.5">
            {featuredData.data.map((laptop) => (
              <LaptopCard key={laptop.id} laptop={laptop} />
            ))}
          </div>
        ) : null}
      </section>

      {/* ── 5. Recently Added Hardware Table ──────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#EAEAEF]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Recently Added Hardware
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Latest notebook additions to the verified registry.
            </p>
          </div>
          <Link to="/laptops" className="text-xs font-semibold text-[#1A56DB] hover:underline">
            Full Index →
          </Link>
        </div>

        <div className="overflow-x-auto border border-[#EAEAEF] rounded-md bg-white">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F7F8] border-b border-[#EAEAEF] text-[#6B7280] font-mono uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Model</th>
                <th className="py-2.5 px-4 font-semibold">Processor</th>
                <th className="py-2.5 px-4 font-semibold">Graphics</th>
                <th className="py-2.5 px-4 font-semibold">RAM / Storage</th>
                <th className="py-2.5 px-4 font-semibold text-right">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAEAEF]">
              {recentTableData?.data.map((lap) => (
                <tr key={lap.id} className="hover:bg-[#FAFAFB] transition-colors">
                  <td className="py-3 px-4 font-medium text-[#111112]">
                    <Link to={`/laptops/${lap.slug}`} className="hover:text-[#1A56DB]">
                      {lap.brand.name} {lap.modelName}
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-mono text-[#474752] truncate max-w-xs" title={lap.specs.cpuModel}>
                    {lap.specs.cpuModel}
                  </td>
                  <td className="py-3 px-4 text-[#474752]">
                    {lap.specs.gpuType === "dedicated" ? "Dedicated GPU" : "Integrated"}
                  </td>
                  <td className="py-3 px-4 font-mono text-[#474752]">
                    {lap.specs.ramGb}GB / {lap.specs.storageGb >= 1000 ? `${lap.specs.storageGb / 1000}TB` : `${lap.specs.storageGb}GB`}
                  </td>
                  <td className="py-3 px-4 font-mono text-right font-medium text-[#111112]">
                    {lap.priceUsd ? `$${lap.priceUsd.toLocaleString()}` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 6. Suggested Matchups ─────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="pb-3 mb-6 border-b border-[#EAEAEF]">
          <h2 className="text-xl font-bold tracking-tight text-[#111112]">
            Suggested Comparisons
          </h2>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Pairs chosen by Technoryn editors for similar size or class.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {suggestedMatchups.map((matchup) => (
            <div
              key={matchup.title}
              className="p-5 border border-[#EAEAEF] rounded-md bg-white hover:border-[#1A56DB] hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#1A56DB] font-bold">
                  Head-to-Head
                </span>
                <h3 className="text-sm font-semibold text-[#111112] mt-1 leading-snug">
                  {matchup.title}
                </h3>
                <p className="text-xs text-[#6B7280] mt-1">
                  {matchup.tagline}
                </p>
              </div>

              <Link
                to={`/compare?slugs=${matchup.slugs}`}
                className="mt-4 text-xs font-semibold text-[#1A56DB] hover:underline inline-flex items-center gap-1"
              >
                Compare Side-by-Side →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── 7. Tech Explained ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between pb-3 mb-6 border-b border-[#EAEAEF]">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#111112]">
              Latest from Tech Explained
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Objective technical analyses of modern mobile architectures.
            </p>
          </div>
          <Link to="/explained" className="text-xs font-semibold text-[#1A56DB] hover:underline">
            All Articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="p-6 border border-[#EAEAEF] rounded-md bg-white hover:border-[#B5B5BE] transition-colors">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1A56DB]">
              GRAPHICS ARCHITECTURE
            </span>
            <h3 className="text-base font-semibold text-[#111112] mt-2">
              <Link to="/explained" className="hover:text-[#1A56DB]">
                Why two laptops with the same GPU perform differently
              </Link>
            </h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              The name on the spec sheet is only half the story. Total Graphics Power (TGP) limits, thermal headroom, and chassis acoustics determine actual sustained clock speeds.
            </p>
            <div className="mt-4 text-[11px] font-mono text-[#9999A5]">
              6 min read · Editorial Analysis
            </div>
          </article>

          <article className="p-6 border border-[#EAEAEF] rounded-md bg-white hover:border-[#B5B5BE] transition-colors">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1A56DB]">
              DISPLAYS &amp; SPECTROMETRY
            </span>
            <h3 className="text-base font-semibold text-[#111112] mt-2">
              <Link to="/explained" className="hover:text-[#1A56DB]">
                OLED vs. Mini-LED: choosing a modern laptop display
              </Link>
            </h3>
            <p className="text-xs text-[#6B7280] mt-2 leading-relaxed">
              Evaluating per-pixel contrast against full-screen sustained nits. What content creators and engineers need to know about PWM flicker, power draw, and color accuracy.
            </p>
            <div className="mt-4 text-[11px] font-mono text-[#9999A5]">
              5 min read · Hardware Deep-Dive
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
