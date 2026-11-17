import { Link } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";

export default function CompareBar() {
  const { selectedLaptops, removeFromCompare, clearCompare } = useCompare();

  if (selectedLaptops.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#111112] text-white border-t border-[#2C2C35] px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.15)]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Selected List */}
        <div className="flex items-center gap-3 overflow-x-auto w-full sm:w-auto">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#9999A5] whitespace-nowrap">
            Compare ({selectedLaptops.length}/3):
          </span>
          <div className="flex items-center gap-2 overflow-x-auto">
            {selectedLaptops.map((laptop) => (
              <div
                key={laptop.slug}
                className="flex items-center gap-1.5 bg-[#222228] border border-[#3A3A45] rounded-[3px] px-2.5 py-1 text-xs whitespace-nowrap"
              >
                <span className="text-white font-medium truncate max-w-[140px]">
                  {laptop.modelName}
                </span>
                <button
                  type="button"
                  onClick={() => removeFromCompare(laptop.slug)}
                  className="text-[#9999A5] hover:text-white ml-1 text-sm leading-none"
                  title="Remove from comparison"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-[#9999A5] hover:text-white px-2 py-1.5 font-medium transition-colors"
          >
            Clear All
          </button>

          <Link
            to={
              selectedLaptops.length === 2
                ? `/compare/${selectedLaptops[0].slug}/${selectedLaptops[1].slug}`
                : `/compare?slugs=${selectedLaptops.map((l) => l.slug).join(",")}`
            }
            className="text-xs font-semibold px-4 py-1.5 rounded-[3px] bg-[#1A56DB] hover:bg-[#1446C0] text-white transition-colors"
          >
            Compare Now ({selectedLaptops.length})
          </Link>
        </div>
      </div>
    </div>
  );
}
