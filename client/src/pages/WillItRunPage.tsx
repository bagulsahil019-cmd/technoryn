import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { PaginatedResponse, LaptopSummary } from "@technoryn/shared";

interface GameProfile {
  title: string;
  genre: string;
  coverImage?: string;
  minCpu: string;
  minGpu: string;
  minRamGb: number;
  recCpu: string;
  recGpu: string;
  recRamGb: number;
}

const GAME_PROFILES: GameProfile[] = [
  {
    title: "Cyberpunk 2077: Phantom Liberty",
    genre: "Open World / Action RPG",
    coverImage: "/images/games/cyberpunk-2077.jpg",
    minCpu: "Core i7-6700 / Ryzen 5 1600",
    minGpu: "GTX 1060 6GB / RX 580",
    minRamGb: 12,
    recCpu: "Core i7-12700 / Ryzen 7 7800X3D",
    recGpu: "RTX 3070 / RX 6800 XT",
    recRamGb: 16,
  },
  {
    title: "Black Myth: Wukong",
    genre: "Action RPG",
    coverImage: "/images/games/black-myth-wukong.jpg",
    minCpu: "Core i5-8400 / Ryzen 5 1600",
    minGpu: "GTX 1060 6GB / RX 580",
    minRamGb: 16,
    recCpu: "Core i7-9700 / Ryzen 5 5500",
    recGpu: "RTX 2060 / RX 5700 XT",
    recRamGb: 16,
  },
  {
    title: "DaVinci Resolve Studio 19",
    genre: "Creative Video Production",
    coverImage: "/images/games/davinci-resolve-19.png",
    minCpu: "Intel Core i7 10th Gen+ / Apple M1",
    minGpu: "4GB VRAM GPU (Integrated on Apple Silicon)",
    minRamGb: 16,
    recCpu: "Core Ultra 7 / Apple M3 Pro / Ryzen 9",
    recGpu: "8GB+ VRAM (RTX 4070 / Apple 16-Core)",
    recRamGb: 32,
  },
  {
    title: "Blender 4.2 LTS",
    genre: "3D Modeling & Raytracing",
    coverImage: "/images/games/blender-4.png",
    minCpu: "64-bit quad-core with SSE4.2",
    minGpu: "OpenGL 4.3 compatible GPU",
    minRamGb: 8,
    recCpu: "8-core 64-bit CPU",
    recGpu: "RTX 40-series with OptiX / Metal Apple Silicon",
    recRamGb: 32,
  },
];

export default function WillItRunPage() {
  const [selectedGame, setSelectedGame] = useState<GameProfile>(GAME_PROFILES[0]);
  const [selectedLaptopSlug, setSelectedLaptopSlug] = useState<string>("");

  const { data: laptopsData } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["allLaptopsForCheck"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=50");
      return res.data;
    },
  });

  const selectedLaptop = laptopsData?.data.find((l) => l.slug === selectedLaptopSlug);

  // Simple compatibility check
  const isCompatible = selectedLaptop
    ? selectedLaptop.specs.ramGb >= selectedGame.minRamGb
    : null;
  const isRecommended = selectedLaptop
    ? selectedLaptop.specs.ramGb >= selectedGame.recRamGb &&
      selectedLaptop.specs.gpuType === "dedicated"
    : null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#EAEAEF] pb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-[#6B7280] mb-2 font-mono">
          <Link to="/" className="hover:text-[#111112]">Home</Link>
          <span className="text-[#9999A5]">/</span>
          <span className="text-[#111112] font-medium">Will It Run?</span>
        </nav>
        <p className="text-[11px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold">
          SYSTEM REQUIREMENTS ENGINE
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112] mt-0.5">
          Will It Run?
        </h1>
        <p className="mt-1 text-sm text-[#6B7280] max-w-2xl">
          Verify whether a notebook configuration meets official minimum and recommended hardware specifications for top games and creative workflows.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Game / App Selector */}
        <div className="space-y-4">
          <h2 className="text-sm font-mono uppercase tracking-wider text-[#6B7280] font-semibold">
            Select Game or Software
          </h2>
          <div className="space-y-2">
            {GAME_PROFILES.map((game) => (
              <button
                key={game.title}
                onClick={() => setSelectedGame(game)}
                className={`w-full text-left p-3.5 rounded-md border text-xs transition-all ${
                  selectedGame.title === game.title
                    ? "border-[#1A56DB] bg-[#EFF6FF] shadow-sm"
                    : "border-[#EAEAEF] bg-white hover:bg-[#F7F7F8]"
                }`}
              >
                <div className="font-semibold text-sm text-[#111112]">{game.title}</div>
                <div className="text-[11px] text-[#6B7280] font-mono mt-0.5">{game.genre}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Game Specs & Hardware Tester */}
        <div className="lg:col-span-2 space-y-6">
          {/* Target Title Card */}
          <div className="p-5 border border-[#EAEAEF] rounded-md bg-white">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {selectedGame.coverImage && (
                  <img
                    src={selectedGame.coverImage}
                    alt={selectedGame.title}
                    className="w-full sm:w-52 h-32 object-cover rounded-lg border border-[#EAEAEF] shadow-sm shrink-0"
                  />
                )}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#1A56DB] font-bold">
                    Official Published Requirements
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#111112] mt-1">
                    {selectedGame.title}
                  </h3>
                </div>
              </div>
              <span className="text-xs px-2.5 py-1 rounded bg-[#F7F7F8] border border-[#EAEAEF] font-mono text-[#6B7280] shrink-0">
                {selectedGame.genre}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#EAEAEF]">
              <div className="p-3 bg-[#F7F7F8] rounded border border-[#EAEAEF]">
                <h4 className="text-[11px] font-mono uppercase font-bold text-[#474752]">Minimum Tier</h4>
                <div className="mt-2 text-xs space-y-1 text-[#6B7280]">
                  <div><strong className="text-[#111112]">RAM:</strong> {selectedGame.minRamGb} GB</div>
                  <div><strong className="text-[#111112]">CPU:</strong> {selectedGame.minCpu}</div>
                  <div><strong className="text-[#111112]">GPU:</strong> {selectedGame.minGpu}</div>
                </div>
              </div>

              <div className="p-3 bg-[#F0FDF4] rounded border border-[#BBF7D0]">
                <h4 className="text-[11px] font-mono uppercase font-bold text-[#166534]">Recommended Tier</h4>
                <div className="mt-2 text-xs space-y-1 text-[#166534]">
                  <div><strong>RAM:</strong> {selectedGame.recRamGb} GB</div>
                  <div><strong>CPU:</strong> {selectedGame.recCpu}</div>
                  <div><strong>GPU:</strong> {selectedGame.recGpu}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Test Against Notebook Database */}
          <div className="p-5 border border-[#EAEAEF] rounded-md bg-white space-y-4">
            <div>
              <h3 className="text-sm font-bold text-[#111112]">
                Test Against Verified Technoryn Notebook
              </h3>
              <p className="text-xs text-[#6B7280] mt-0.5">
                Select a laptop from our 100% OEM-verified database to evaluate performance headroom.
              </p>
            </div>

            <select
              value={selectedLaptopSlug}
              onChange={(e) => setSelectedLaptopSlug(e.target.value)}
              className="w-full text-xs py-2 px-3 border border-[#D1D5DB] rounded-md bg-white font-mono text-[#111112]"
            >
              <option value="">-- Choose a laptop from database --</option>
              {laptopsData?.data.map((lap) => (
                <option key={lap.slug} value={lap.slug}>
                  {lap.brand.name} {lap.modelName} ({lap.specs.cpuModel}, {lap.specs.ramGb}GB RAM, {lap.specs.gpuType})
                </option>
              ))}
            </select>

            {/* Verdict */}
            {selectedLaptop && (
              <div className={`p-4 rounded-md border text-xs ${
                isRecommended
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : isCompatible
                  ? "bg-amber-50 border-amber-300 text-amber-900"
                  : "bg-red-50 border-red-300 text-red-900"
              }`}>
                <div className="font-bold text-sm">
                  {isRecommended
                    ? "✓ Fully Ready — Recommended Experience"
                    : isCompatible
                    ? "⚠ Meets Minimum Requirements (Performance may vary with settings)"
                    : "✕ Below Recommended Minimum Requirements"}
                </div>
                <div className="mt-1">
                  {selectedLaptop.brand.name} {selectedLaptop.modelName} has {selectedLaptop.specs.ramGb}GB RAM with {selectedLaptop.specs.gpuType} graphics.
                </div>
                <div className="mt-3">
                  <Link
                    to={`/laptops/${selectedLaptop.slug}`}
                    className="font-semibold underline hover:no-underline"
                  >
                    View Full Hardware Specification Sheet →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
