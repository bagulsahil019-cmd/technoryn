import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { LaptopSummary } from "@technoryn/shared";
import { useCompare } from "@/context/CompareContext";
import { getLaptopHardwareMeta } from "@/lib/laptopMetadata";

const APPLE_GREY_IMAGES = ["macbook-pro-14-m4"];
const WHITE_CUTOUT_IMAGES = [
  "macbook-air-m3",
  "lenovo-legion-slim-5-real",
  "lenovo-yoga-9i-real",
  "dell-xps-new",
];
const TRANSPARENT_CUTOUT_IMAGES = [
  "alienware-m16-r2",
  "razer-blade-14-real",
  "hp-omen-16-real",
];

interface LaptopCardProps {
  laptop: LaptopSummary;
}

export default function LaptopCard({ laptop }: LaptopCardProps) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const comparing = isInCompare(laptop.slug);
  const meta = getLaptopHardwareMeta(laptop.slug);
  const [imgError, setImgError] = useState(false);

  const rawImg = laptop.primaryImage?.url;
  const isUnsplash = rawImg ? rawImg.includes("unsplash.com") : true;
  const displayImage = meta.image || ((!isUnsplash && rawImg) ? rawImg : "");
  const isAppleGrey = displayImage ? APPLE_GREY_IMAGES.some((c) => displayImage.includes(c)) : false;
  const isWhiteCutout = displayImage ? WHITE_CUTOUT_IMAGES.some((c) => displayImage.includes(c)) : false;
  const isTransparent = displayImage ? TRANSPARENT_CUTOUT_IMAGES.some((c) => displayImage.includes(c)) : false;
  const isCutout = isAppleGrey || isWhiteCutout || isTransparent;
  const bgClass = isAppleGrey
    ? "bg-[#f5f5f7] p-2"
    : isWhiteCutout
      ? "bg-white p-2"
      : isTransparent
        ? "bg-[#f4f4f6] p-2"
        : "bg-[#111112]";

  useEffect(() => {
    setImgError(false);
  }, [displayImage]);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (comparing) {
      removeFromCompare(laptop.slug);
    } else {
      addToCompare(laptop);
    }
  };

  return (
    <article className="bg-white border border-[#E2E2E5] rounded-[4px] hover:border-[#1A56DB] transition-all p-4 group shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="flex flex-col md:flex-row gap-4 items-start">
        {/* Thumbnail Box with OEM Code Badge */}
        <div className={`w-full md:w-56 h-36 ${bgClass} border border-[#E2E2E5] rounded-[6px] shrink-0 relative overflow-hidden flex items-center justify-center`}>
          <Link to={`/laptops/${laptop.slug}`} className="w-full h-full flex items-center justify-center">
            {displayImage && !imgError ? (
              <img
                src={displayImage}
                alt={`${laptop.brand.name} ${laptop.modelName}`}
                loading="lazy"
                decoding="async"
                width="224"
                height="144"
                className={`w-full h-full ${isCutout ? "object-contain" : "object-cover"} group-hover:scale-105 transition-transform duration-300`}
                onError={() => setImgError(true)}
              />
            ) : (
              <svg
                viewBox="0 0 160 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full max-h-[85px] max-w-[130px]"
              >
                <rect x="25" y="10" width="110" height="70" rx="6" fill="#1c1c1f" stroke="#333338" strokeWidth="2" />
                <rect x="30" y="15" width="100" height="60" rx="3" fill="#2563eb" fillOpacity="0.25" />
                <circle cx="80" cy="12.5" r="1.5" fill="#55555e" />
                <rect x="10" y="80" width="140" height="8" rx="3" fill="#2c2c30" stroke="#44444c" strokeWidth="1.5" />
                <rect x="68" y="82" width="24" height="4" rx="1" fill="#18181a" />
              </svg>
            )}
          </Link>
          <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-white/95 backdrop-blur-sm border border-[#E2E2E5] rounded text-[13px] font-mono text-[#6B7280] font-semibold">
            {meta.oemCode}
          </span>
        </div>

        {/* Main Data Block */}
        <div className="flex-1 min-w-0 w-full">
          {/* Header Row: Badges, Release Year, Title & Price/Compare */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="px-2 py-0.5 bg-[#EFF6FF] border border-[#DBEAFE] rounded text-[14px] font-mono font-semibold text-[#1A56DB]">
                  {laptop.categories[0] || laptop.formFactor || "Notebook"}
                </span>
                <span className="px-2 py-0.5 bg-[#F7F7F8] border border-[#EAEAEF] rounded text-[14px] font-mono text-[#6B7280]">
                  {laptop.brand.name}
                </span>
                <span className="text-[14px] font-mono text-[#9999A5]">
                  Released {laptop.releaseYear}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#111112] group-hover:text-[#1A56DB] transition-colors leading-snug">
                <Link to={`/laptops/${laptop.slug}`}>
                  {laptop.brand.name} {laptop.modelName}
                </Link>
              </h3>
            </div>

            {/* Price & Selection Checkbox */}
            <div className="text-right shrink-0">
              <div className="font-mono text-xl sm:text-2xl font-bold text-[#111112]">
                {laptop.priceUsd ? `$${laptop.priceUsd.toLocaleString()}` : "Price not recorded"}
              </div>

              <button
                type="button"
                onClick={handleCompareClick}
                className={`mt-1.5 inline-flex items-center gap-1.5 text-[14px] font-mono select-none px-2.5 py-1 border rounded-[3px] transition-colors cursor-pointer ${
                  comparing
                    ? "bg-[#1A56DB] border-[#1A56DB] text-white font-semibold"
                    : "bg-[#F7F7F8] border-[#D1D5DB] text-[#474752] hover:border-[#1A56DB] hover:text-[#1A56DB]"
                }`}
              >
                <span>{comparing ? "✓ Staged for Compare" : "+ Add to Compare"}</span>
              </button>
            </div>
          </div>

          {/* 4-Column Structured Technical Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3 pt-3 border-t border-[#EAEAEF] bg-white text-sm">
            {/* 1. CPU */}
            <div>
              <span className="block font-mono uppercase text-[#9999A5] text-[13px] font-semibold tracking-wider">
                Processor (CPU)
              </span>
              <span className="font-mono font-semibold text-[#111112] text-sm sm:text-base block truncate mt-0.5" title={laptop.specs.cpuModel}>
                {laptop.specs.cpuModel}
              </span>
              <span className="font-mono text-[#6B7280] text-[13px] block truncate">
                {meta.cpuArchitecture}
              </span>
            </div>

            {/* 2. GPU */}
            <div>
              <span className="block font-mono uppercase text-[#9999A5] text-[13px] font-semibold tracking-wider">
                Graphics (GPU)
              </span>
              <span className="font-mono font-semibold text-[#111112] text-sm sm:text-base block truncate mt-0.5" title={laptop.specs.gpuType}>
                {laptop.specs.gpuType === "dedicated" ? "Dedicated GPU" : "Integrated Graphics"}
              </span>
              <span className="font-mono text-[#6B7280] text-[13px] block truncate">
                {meta.gpuArchitecture}
              </span>
            </div>

            {/* 3. Memory & Storage */}
            <div>
              <span className="block font-mono uppercase text-[#9999A5] text-[13px] font-semibold tracking-wider">
                Memory &amp; Storage
              </span>
              <span className="font-mono font-semibold text-[#111112] text-sm sm:text-base block mt-0.5">
                {laptop.specs.ramGb}GB / {laptop.specs.storageGb >= 1000 ? `${laptop.specs.storageGb / 1000}TB` : `${laptop.specs.storageGb}GB`}
              </span>
              <span className="font-mono text-[#6B7280] text-[13px] block truncate">
                {meta.memoryArchitecture}
              </span>
            </div>

            {/* 4. Display */}
            <div>
              <span className="block font-mono uppercase text-[#9999A5] text-[13px] font-semibold tracking-wider">
                Display Panel
              </span>
              <span className="font-mono font-semibold text-[#111112] text-sm sm:text-base block truncate mt-0.5">
                {laptop.specs.displayInches}" Panel
              </span>
              <span className="font-mono text-[#6B7280] text-[13px] block truncate">
                {meta.displayPanelDetail}
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
