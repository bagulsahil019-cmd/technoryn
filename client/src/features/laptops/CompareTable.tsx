import React from "react";
import { Link } from "react-router-dom";
import type { LaptopDetail } from "@technoryn/shared";
import Badge from "@/components/Badge";

interface CompareTableProps {
  laptops: LaptopDetail[];
  onRemove: (slug: string) => void;
  onAddAnother?: () => void;
  canAddMore?: boolean;
}

// Strict advantage calculation: returns true ONLY if the current item is
// uniquely the best (not tied with competitors, and values are not all identical).
function hasStrictAdvantage(
  values: (number | null | undefined)[],
  currentValue: number | null | undefined,
  mode: "max" | "min"
): boolean {
  if (currentValue === null || currentValue === undefined) return false;
  const valid = values.filter((v): v is number => v !== null && v !== undefined);
  if (valid.length < 2) return false;
  const allSame = valid.every((v) => v === valid[0]);
  if (allSame) return false;

  const target = mode === "max" ? Math.max(...valid) : Math.min(...valid);
  if (currentValue !== target) return false;
  return valid.filter((v) => v === target).length === 1;
}

export default function CompareTable({
  laptops,
  onRemove,
  onAddAnother,
  canAddMore = true,
}: CompareTableProps) {
  if (laptops.length === 0) return null;

  // Comparison Rows Matrix
  const specRows = [
    // General
    {
      section: "Overview",
      rows: [
        {
          label: "Starting Price",
          getValue: (l: LaptopDetail) =>
            l.priceUsd ? `$${l.priceUsd.toLocaleString()}` : "Varies",
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.priceUsd),
              l.priceUsd,
              "min"
            ),
        },
        { label: "Release Year", getValue: (l: LaptopDetail) => l.releaseYear },
        { label: "Form Factor", getValue: (l: LaptopDetail) => l.formFactor },
        { label: "Pre-installed OS", getValue: (l: LaptopDetail) => l.specs.os || "N/A" },
      ],
    },
    // Processor
    {
      section: "Processor (CPU)",
      rows: [
        { label: "CPU Model", getValue: (l: LaptopDetail) => `${l.specs.cpuBrand} ${l.specs.cpuModel}` },
        {
          label: "Core Count",
          getValue: (l: LaptopDetail) => `${l.specs.cpuCores} Cores`,
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.cpuCores),
              l.specs.cpuCores,
              "max"
            ),
        },
        {
          label: "Clock Speeds",
          getValue: (l: LaptopDetail) =>
            l.specs.cpuBoostGhz
              ? `${l.specs.cpuBaseGhz} GHz base / ${l.specs.cpuBoostGhz} GHz boost`
              : `${l.specs.cpuBaseGhz} GHz base`,
          isMono: true,
        },
      ],
    },
    // Graphics
    {
      section: "Graphics (GPU)",
      rows: [
        {
          label: "GPU Architecture",
          getValue: (l: LaptopDetail) =>
            l.specs.gpuType === "dedicated" ? "Dedicated GPU" : "Integrated Graphics",
          isHighlight: (l: LaptopDetail) => {
            const dedicatedCount = laptops.filter((i) => i.specs.gpuType === "dedicated").length;
            // Only highlight if this model has dedicated and not ALL models have dedicated
            return l.specs.gpuType === "dedicated" && dedicatedCount < laptops.length;
          },
        },
        {
          label: "GPU Model",
          getValue: (l: LaptopDetail) =>
            l.specs.gpuModel || (l.specs.gpuBrand ? `${l.specs.gpuBrand} Integrated` : "Integrated"),
        },
        {
          label: "VRAM",
          getValue: (l: LaptopDetail) =>
            l.specs.vramGb ? `${l.specs.vramGb} GB GDDR6` : "Shared RAM",
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.vramGb),
              l.specs.vramGb,
              "max"
            ),
        },
      ],
    },
    // Memory & Storage
    {
      section: "Memory & Storage",
      rows: [
        {
          label: "RAM Capacity",
          getValue: (l: LaptopDetail) => `${l.specs.ramGb} GB`,
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.ramGb),
              l.specs.ramGb,
              "max"
            ),
        },
        { label: "RAM Type", getValue: (l: LaptopDetail) => l.specs.ramType },
        {
          label: "Internal Storage",
          getValue: (l: LaptopDetail) =>
            l.specs.storageGb >= 1000
              ? `${l.specs.storageGb / 1000} TB ${l.specs.storageType}`
              : `${l.specs.storageGb} GB ${l.specs.storageType}`,
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.storageGb),
              l.specs.storageGb,
              "max"
            ),
        },
      ],
    },
    // Display
    {
      section: "Display",
      rows: [
        {
          label: "Size",
          getValue: (l: LaptopDetail) => `${l.specs.displayInches}"`,
          isMono: true,
        },
        {
          label: "Resolution",
          getValue: (l: LaptopDetail) =>
            `${l.specs.displayResolutionW} × ${l.specs.displayResolutionH}`,
          isMono: true,
          isHighlight: (l: LaptopDetail) => {
            const pixels = laptops.map((i) => i.specs.displayResolutionW * i.specs.displayResolutionH);
            return hasStrictAdvantage(
              pixels,
              l.specs.displayResolutionW * l.specs.displayResolutionH,
              "max"
            );
          },
        },
        {
          label: "Refresh Rate",
          getValue: (l: LaptopDetail) => `${l.specs.displayRefreshHz} Hz`,
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.displayRefreshHz),
              l.specs.displayRefreshHz,
              "max"
            ),
        },
        { label: "Panel Technology", getValue: (l: LaptopDetail) => l.specs.displayPanelType || "IPS" },
        { label: "Touchscreen", getValue: (l: LaptopDetail) => (l.specs.displayTouch ? "Yes" : "No") },
      ],
    },
    // Physical & I/O
    {
      section: "Build & Connectivity",
      rows: [
        {
          label: "Weight",
          getValue: (l: LaptopDetail) =>
            l.specs.weightKg ? `${l.specs.weightKg} kg` : "N/A",
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.weightKg),
              l.specs.weightKg,
              "min"
            ),
        },
        {
          label: "Battery",
          getValue: (l: LaptopDetail) =>
            l.specs.batteryWh ? `${l.specs.batteryWh} Wh` : "N/A",
          isMono: true,
          isHighlight: (l: LaptopDetail) =>
            hasStrictAdvantage(
              laptops.map((i) => i.specs.batteryWh),
              l.specs.batteryWh,
              "max"
            ),
        },
        {
          label: "Ports Summary",
          getValue: (l: LaptopDetail) =>
            `${l.specs.usbCPorts}× USB-C, ${l.specs.usbAPorts}× USB-A`,
          isMono: true,
        },
        {
          label: "Thunderbolt / USB4",
          getValue: (l: LaptopDetail) => (l.specs.hasThunderbolt ? "Yes" : "No"),
        },
        {
          label: "Dedicated HDMI",
          getValue: (l: LaptopDetail) => (l.specs.hasHdmi ? "Yes" : "No"),
        },
        {
          label: "SD Card Slot",
          getValue: (l: LaptopDetail) => (l.specs.hasSdcard ? "Yes" : "No"),
        },
      ],
    },
  ];

  return (
    <div className="border border-[#E2E2E5] rounded-[4px] bg-white overflow-x-auto shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
      <table className="w-full text-left border-collapse min-w-[700px]">
        {/* Sticky Header Row */}
        <thead>
          <tr className="border-b border-[#E2E2E5] bg-[#F7F7F8]">
            <th className="p-4 w-48 text-xs uppercase tracking-wider text-[#6B6B78] font-bold align-top">
              Hardware Model
            </th>
            {laptops.map((laptop) => (
              <th key={laptop.slug} className="p-4 align-top border-l border-[#E2E2E5] w-64">
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <Badge variant="brand">{laptop.brand.name}</Badge>
                      <button
                        type="button"
                        onClick={() => onRemove(laptop.slug)}
                        className="text-xs text-[#9999A5] hover:text-[#DC2626] font-semibold"
                        title="Remove from comparison"
                      >
                        Remove ×
                      </button>
                    </div>
                    <Link
                      to={`/laptops/${laptop.slug}`}
                      className="text-sm font-bold text-[#111112] hover:text-[#1A56DB] tracking-tight block leading-snug"
                    >
                      {laptop.modelName}
                    </Link>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#EAEAEF]">
                    <span className="font-mono text-base font-bold text-[#111112]">
                      {laptop.priceUsd ? `$${laptop.priceUsd.toLocaleString()}` : "Price Varies"}
                    </span>
                  </div>
                </div>
              </th>
            ))}
            {canAddMore && onAddAnother && (
              <th className="p-4 align-middle text-center border-l border-dashed border-[#E2E2E5] w-48 bg-[#FAFAFA]">
                <button
                  type="button"
                  onClick={onAddAnother}
                  className="px-3 py-2 border border-dashed border-[#C0C0CB] rounded-[3px] text-xs font-semibold text-[#1A56DB] hover:border-[#1A56DB] hover:bg-white transition-colors"
                >
                  + Add 3rd Laptop
                </button>
              </th>
            )}
          </tr>
        </thead>

        {/* Spec Sections */}
        <tbody>
          {specRows.map((sec) => (
            <React.Fragment key={sec.section}>
              {/* Section Header */}
              <tr className="bg-[#F0F0F3] border-t border-b border-[#E2E2E5]">
                <td
                  colSpan={laptops.length + 1 + (canAddMore && onAddAnother ? 1 : 0)}
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#111112]"
                >
                  {sec.section}
                </td>
              </tr>

              {/* Rows */}
              {sec.rows.map((row, idx) => (
                <tr
                  key={row.label}
                  className={`border-b border-[#F0F0F2] text-xs ${
                    idx % 2 === 1 ? "bg-[#FAFAFB]" : "bg-white"
                  }`}
                >
                  <td className="px-4 py-2.5 font-medium text-[#6B6B78]">
                    {row.label}
                  </td>
                  {laptops.map((laptop) => {
                    const isAdvantage = row.isHighlight ? row.isHighlight(laptop) : false;
                    return (
                      <td
                        key={laptop.slug}
                        className={`px-4 py-2.5 border-l border-[#F0F0F2] ${
                          row.isMono ? "font-mono" : ""
                        } ${
                          isAdvantage
                            ? "bg-[#F0FDF4] text-[#166534] font-semibold"
                            : "text-[#111112]"
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span>{row.getValue(laptop)}</span>
                          {isAdvantage && (
                            <span className="text-[10px] text-[#166534] uppercase font-bold tracking-wider">
                              ★
                            </span>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  {canAddMore && onAddAnother && (
                    <td className="border-l border-dashed border-[#F0F0F2] bg-[#FAFAFA]"></td>
                  )}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
