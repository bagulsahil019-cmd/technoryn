import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";
import CurrencySelector from "@/components/CurrencySelector";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#EAEAEF] bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-[#EAEAEF]">
          {/* Brand & Mission */}
          <div className="md:col-span-1">
            <BrandLogo animated markClassName="h-5 w-auto" textClassName="text-[17px] font-semibold tracking-[-0.03em] text-[#111112]" />
            <p className="mt-2 text-xs text-[#6B7280] leading-relaxed">
              Objective hardware intelligence, technical comparison sheets, and component architectures sourced from manufacturer whitepapers.
            </p>
          </div>

          {/* Directory Links */}
          <div>
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#111112] font-semibold">
              Hardware Directory
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#6B7280]">
              <li>
                <Link to="/laptops" className="hover:text-[#111112] transition-colors">
                  Laptop Database
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#111112] transition-colors">
                  Side-by-Side Comparison
                </Link>
              </li>
              <li>
                <Link to="/will-it-run" className="hover:text-[#111112] transition-colors">
                  Will It Run? Checker
                </Link>
              </li>
              <li>
                <Link to="/hardware" className="hover:text-[#111112] transition-colors">
                  Silicon Benchmark Matrix
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#111112] font-semibold">
              Notebook Classes
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#6B7280]">
              <li>
                <Link to="/laptops?category=Ultrabook" className="hover:text-[#111112] transition-colors">
                  Ultrabooks &amp; Thin-and-Light
                </Link>
              </li>
              <li>
                <Link to="/laptops?category=Gaming" className="hover:text-[#111112] transition-colors">
                  Gaming Laptops
                </Link>
              </li>
              <li>
                <Link to="/laptops?category=Creator" className="hover:text-[#111112] transition-colors">
                  Creator &amp; Workstations
                </Link>
              </li>
              <li>
                <Link to="/laptops?category=Business" className="hover:text-[#111112] transition-colors">
                  Enterprise &amp; Business
                </Link>
              </li>
            </ul>
          </div>

          {/* Editorial & Methodology */}
          <div>
            <h4 className="text-[11px] font-mono uppercase tracking-wider text-[#111112] font-semibold">
              Methodology
            </h4>
            <ul className="mt-3 space-y-2 text-xs text-[#6B7280]">
              <li>
                <Link to="/explained" className="hover:text-[#111112] transition-colors">
                  Tech Explained Articles
                </Link>
              </li>
              <li className="text-[#9999A5]">
                Verification Standard: 100% OEM
              </li>
              <li className="text-[#9999A5]">
                Independent &amp; Ad-Free
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9999A5] gap-4">
          <p>
            © {new Date().getFullYear()} Technoryn. Hardware specifications are sourced from manufacturer documentation and may vary by region.
          </p>
          <div className="flex items-center gap-4 text-[11px] font-mono">
            <CurrencySelector align="left" />
            <span>v1.2.0</span>
            <span>·</span>
            <span>Verified Registry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
