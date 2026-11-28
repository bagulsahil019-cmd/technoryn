import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { PaginatedResponse, LaptopSummary } from "@technoryn/shared";

export default function HardwarePage() {
  const { data: laptopsData, isLoading } = useQuery<PaginatedResponse<LaptopSummary>>({
    queryKey: ["hardwareMatrixLaptops"],
    queryFn: async () => {
      const res = await api.get("/laptops?limit=50&sort=release_year_desc");
      return res.data;
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#EAEAEF] pb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-[#6B7280] mb-2 font-mono">
          <Link to="/" className="hover:text-[#111112]">Home</Link>
          <span className="text-[#9999A5]">/</span>
          <span className="text-[#111112] font-medium">Hardware Matrix</span>
        </nav>
        <p className="text-[11px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold">
          SILICON ARCHITECTURE DIRECTORY
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112] mt-0.5">
          Hardware &amp; Silicon Matrix
        </h1>
        <p className="mt-1 text-sm text-[#6B7280] max-w-2xl">
          Comprehensive inspection matrix of laptop silicon, unified memory architectures, dedicated graphics silicon, and thermal profiles.
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-[#EAEAEF] rounded-md bg-white">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F7F7F8] border-b border-[#EAEAEF] text-[#6B7280] font-mono uppercase tracking-wider text-[11px]">
            <tr>
              <th className="py-3 px-4 font-semibold">System Configuration</th>
              <th className="py-3 px-4 font-semibold">CPU Architecture</th>
              <th className="py-3 px-4 font-semibold">GPU Class</th>
              <th className="py-3 px-4 font-semibold">Memory Bandwidth</th>
              <th className="py-3 px-4 font-semibold">Storage Bus</th>
              <th className="py-3 px-4 font-semibold text-right">Spec Sheet</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAEAEF]">
            {isLoading ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-[#9999A5]">
                  Loading silicon architectures...
                </td>
              </tr>
            ) : (
              laptopsData?.data.map((lap) => (
                <tr key={lap.id} className="hover:bg-[#FAFAFB] transition-colors">
                  <td className="py-3.5 px-4 font-medium text-[#111112]">
                    <div className="font-semibold text-sm">{lap.modelName}</div>
                    <div className="text-[11px] text-[#6B7280] font-mono">{lap.brand.name} · {lap.releaseYear}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#111112]">
                    {lap.specs.cpuModel}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#474752]">
                    {lap.specs.gpuType === "dedicated" ? (
                      <span className="text-emerald-700 font-semibold">Dedicated GPU</span>
                    ) : (
                      <span className="text-[#6B7280]">Integrated GPU</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#474752]">
                    {lap.specs.ramGb} GB LPDDR5/DDR5
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#474752]">
                    {lap.specs.storageGb >= 1000 ? `${lap.specs.storageGb / 1000} TB` : `${lap.specs.storageGb} GB`} NVMe PCIe
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to={`/laptops/${lap.slug}`}
                      className="text-xs font-semibold text-[#1A56DB] hover:underline"
                    >
                      View Specs →
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
