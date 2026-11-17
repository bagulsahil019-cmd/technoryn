import { Link, NavLink } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";

export default function Header() {
  const { selectedLaptops } = useCompare();

  return (
    <header
      className="sticky top-0 z-30 bg-white border-b border-[#E2E2E5]"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        {/* Wordmark */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-[#111112] flex items-center gap-2"
          >
            <span className="w-2.5 h-2.5 bg-[#1A56DB] rounded-full inline-block"></span>
            <span>Technoryn</span>
          </Link>
          <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-[#9999A5] border-l border-[#E2E2E5] pl-4">
            Hardware & Tech Database
          </span>
        </div>

        {/* Primary navigation */}
        <nav className="flex items-center gap-6">
          <NavLink
            to="/laptops"
            className={({ isActive }) =>
              `text-sm tracking-tight transition-colors ${
                isActive
                  ? "text-[#1A56DB] font-semibold"
                  : "text-[#6B6B78] hover:text-[#111112] font-medium"
              }`
            }
          >
            Laptops
          </NavLink>

          <NavLink
            to="/compare"
            className={({ isActive }) =>
              `text-sm tracking-tight transition-colors flex items-center gap-1.5 ${
                isActive
                  ? "text-[#1A56DB] font-semibold"
                  : "text-[#6B6B78] hover:text-[#111112] font-medium"
              }`
            }
          >
            <span>Compare</span>
            {selectedLaptops.length > 0 && (
              <span className="px-1.5 py-0.2 text-[11px] font-mono font-bold bg-[#1A56DB] text-white rounded-full">
                {selectedLaptops.length}
              </span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
