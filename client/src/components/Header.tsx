import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";
import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import UnderlineButton from "@/components/UnderlineButton";
import CurrencySelector from "@/components/CurrencySelector";

export default function Header() {
  const { selectedLaptops } = useCompare();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAEAEF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo / Brand */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center text-[#111112] hover:opacity-90 transition-opacity"
            aria-label="Technoryn home"
          >
            <BrandLogo animated markClassName="h-6 w-auto" textClassName="text-[22px] font-bold tracking-tight text-[#111112]" />
          </Link>
          <span className="hidden xl:inline-block text-[13px] font-mono uppercase tracking-widest text-[#9999A5] border-l border-[#EAEAEF] pl-4">
            Hardware Intelligence
          </span>
        </div>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          <NavLink to="/laptops">
            {({ isActive }) => (
              <UnderlineButton active={isActive}>Laptops</UnderlineButton>
            )}
          </NavLink>
          <NavLink to="/compare">
            {({ isActive }) => (
              <UnderlineButton active={isActive}>
                <span>Compare</span>
                {selectedLaptops.length > 0 && (
                  <span className="px-1.5 py-0.2 text-[11px] font-mono font-bold bg-[#1A56DB] text-white rounded-full">
                    {selectedLaptops.length}
                  </span>
                )}
              </UnderlineButton>
            )}
          </NavLink>
          <NavLink to="/will-it-run">
            {({ isActive }) => (
              <UnderlineButton active={isActive}>Will It Run?</UnderlineButton>
            )}
          </NavLink>
          <NavLink to="/hardware">
            {({ isActive }) => (
              <UnderlineButton active={isActive}>Hardware</UnderlineButton>
            )}
          </NavLink>
          <NavLink to="/explained">
            {({ isActive }) => (
              <UnderlineButton active={isActive}>Tech Explained</UnderlineButton>
            )}
          </NavLink>
        </nav>

        {/* Right Action: Search Trigger & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <CurrencySelector compact align="right" />
          <button
            onClick={() => navigate("/laptops")}
            className="flex h-9 items-center gap-2 rounded px-3 text-[14px] text-[#6B7280] hover:bg-[#F7F7F8] hover:text-[#111112] border border-[#EAEAEF] transition-colors"
            aria-label="Search hardware"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span className="hidden sm:inline font-mono text-[13px]">Search Database</span>
            <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[12px] font-mono text-[#9999A5] bg-[#F7F7F8] border border-[#EAEAEF] rounded">
              /
            </kbd>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#6B7280] hover:text-[#111112]"
            aria-label="Toggle navigation"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileMenuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EAEAEF] bg-white px-4 py-3 space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-[#EAEAEF]">
            <span className="text-xs text-[#6B7280]">Region &amp; Currency:</span>
            <CurrencySelector align="left" />
          </div>
          <Link
            to="/laptops"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm py-1.5 text-[#111112] font-medium"
          >
            Laptops
          </Link>
          <Link
            to="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm py-1.5 text-[#111112] font-medium flex items-center justify-between"
          >
            <span>Compare</span>
            {selectedLaptops.length > 0 && (
              <span className="px-1.5 py-0.2 text-[10px] font-mono font-bold bg-[#1A56DB] text-white rounded-full">
                {selectedLaptops.length}
              </span>
            )}
          </Link>
          <Link
            to="/will-it-run"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm py-1.5 text-[#6B7280]"
          >
            Will It Run?
          </Link>
          <Link
            to="/hardware"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm py-1.5 text-[#6B7280]"
          >
            Hardware
          </Link>
          <Link
            to="/explained"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm py-1.5 text-[#6B7280]"
          >
            Tech Explained
          </Link>
        </div>
      )}
    </header>
  );
}
