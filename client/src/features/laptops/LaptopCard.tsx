import { Link } from "react-router-dom";
import type { LaptopSummary } from "@technoryn/shared";
import Badge from "@/components/Badge";
import { useCompare } from "@/context/CompareContext";

interface LaptopCardProps {
  laptop: LaptopSummary;
}

export default function LaptopCard({ laptop }: LaptopCardProps) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const comparing = isInCompare(laptop.slug);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (comparing) {
      removeFromCompare(laptop.slug);
    } else {
      addToCompare(laptop);
    }
  };

  return (
    <article className="border border-[#E2E2E5] hover:border-[#B5B5BE] transition-colors rounded-[4px] p-5 bg-white flex flex-col justify-between shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div>
        {/* Top bar: Brand + Release Year + Price */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Badge variant="brand">{laptop.brand.name}</Badge>
            <span className="text-xs text-[#9999A5]">·</span>
            <span className="text-xs text-[#6B6B78]">{laptop.releaseYear}</span>
            {laptop.formFactor && (
              <>
                <span className="text-xs text-[#9999A5]">·</span>
                <span className="text-xs text-[#6B6B78] capitalize">{laptop.formFactor}</span>
              </>
            )}
          </div>

          <div className="text-right">
            {laptop.priceUsd ? (
              <span className="font-mono text-base font-semibold text-[#111112]">
                ${laptop.priceUsd.toLocaleString()}
              </span>
            ) : (
              <span className="text-xs text-[#9999A5] italic">Price varies</span>
            )}
          </div>
        </div>

        {/* Title / Link */}
        <h2 className="text-base font-semibold text-[#111112] tracking-tight leading-snug hover:text-[#1A56DB] transition-colors">
          <Link to={`/laptops/${laptop.slug}`}>
            {laptop.modelName}
          </Link>
        </h2>

        {/* Categories */}
        {laptop.categories.length > 0 && (
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            {laptop.categories.map((cat) => (
              <span
                key={cat}
                className="text-[11px] uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] bg-[#F7F7F8] text-[#6B6B78] border border-[#EAEAEF]"
              >
                {cat}
              </span>
            ))}
          </div>
        )}

        {/* Specs Matrix */}
        <div className="border-t border-b border-[#F0F0F2] py-3.5 my-3.5 grid grid-cols-2 gap-y-2.5 gap-x-2 text-xs">
          <div>
            <span className="text-[11px] block uppercase tracking-wider text-[#9999A5] font-medium">
              CPU
            </span>
            <span className="font-medium text-[#111112] truncate block" title={laptop.specs.cpuModel}>
              {laptop.specs.cpuModel}
            </span>
          </div>

          <div>
            <span className="text-[11px] block uppercase tracking-wider text-[#9999A5] font-medium">
              RAM
            </span>
            <span className="font-mono font-medium text-[#111112]">
              {laptop.specs.ramGb} GB
            </span>
          </div>

          <div>
            <span className="text-[11px] block uppercase tracking-wider text-[#9999A5] font-medium">
              Storage
            </span>
            <span className="font-mono font-medium text-[#111112]">
              {laptop.specs.storageGb >= 1000
                ? `${laptop.specs.storageGb / 1000} TB`
                : `${laptop.specs.storageGb} GB`}
            </span>
          </div>

          <div>
            <span className="text-[11px] block uppercase tracking-wider text-[#9999A5] font-medium">
              Display
            </span>
            <span className="font-medium text-[#111112]">
              {laptop.specs.displayInches}"
            </span>
          </div>

          <div className="col-span-2">
            <span className="text-[11px] block uppercase tracking-wider text-[#9999A5] font-medium">
              Graphics
            </span>
            <span className="font-medium text-[#111112] capitalize">
              {laptop.specs.gpuType === "dedicated" ? "Dedicated GPU" : "Integrated Graphics"}
            </span>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-1 flex items-center justify-between gap-2">
        <Link
          to={`/laptops/${laptop.slug}`}
          className="text-xs font-semibold px-3 py-1.5 rounded-[3px] bg-[#1A56DB] text-white hover:bg-[#1446C0] transition-colors text-center"
        >
          View Specs
        </Link>

        <button
          type="button"
          onClick={handleCompareClick}
          className={`text-xs font-medium px-3 py-1.5 rounded-[3px] border transition-colors ${
            comparing
              ? "bg-[#EFF6FF] border-[#BFDBFE] text-[#1A56DB]"
              : "bg-white border-[#E2E2E5] text-[#474752] hover:bg-[#F7F7F8] hover:text-[#111112]"
          }`}
        >
          {comparing ? "✓ Comparing" : "+ Compare"}
        </button>
      </div>
    </article>
  );
}
