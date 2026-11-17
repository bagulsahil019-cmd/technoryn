import type { LaptopSpecs } from "@technoryn/shared";

interface SpecTableProps {
  specs: LaptopSpecs;
}

interface SpecRow {
  label: string;
  value: string | number | React.ReactNode;
  isMono?: boolean;
}

interface SpecSection {
  title: string;
  rows: SpecRow[];
}

export default function SpecTable({ specs }: SpecTableProps) {
  const sections: SpecSection[] = [
    {
      title: "Processor / CPU",
      rows: [
        { label: "Processor Brand", value: specs.cpuBrand },
        { label: "Processor Model", value: specs.cpuModel },
        { label: "Cores Count", value: specs.cpuCores, isMono: true },
        {
          label: "Base Frequency",
          value: `${specs.cpuBaseGhz} GHz`,
          isMono: true,
        },
        {
          label: "Boost Frequency",
          value: specs.cpuBoostGhz ? `${specs.cpuBoostGhz} GHz` : "N/A",
          isMono: true,
        },
      ],
    },
    {
      title: "Graphics / GPU",
      rows: [
        {
          label: "Architecture",
          value: specs.gpuType === "dedicated" ? "Dedicated Graphics" : "Integrated Graphics",
        },
        { label: "GPU Brand", value: specs.gpuBrand || "Processor Integrated" },
        { label: "GPU Model", value: specs.gpuModel || "Integrated" },
        {
          label: "Video Memory (VRAM)",
          value: specs.vramGb ? `${specs.vramGb} GB GDDR6` : "Shared System Memory",
          isMono: Boolean(specs.vramGb),
        },
      ],
    },
    {
      title: "Memory & Storage",
      rows: [
        {
          label: "Installed RAM",
          value: `${specs.ramGb} GB`,
          isMono: true,
        },
        { label: "Memory Technology", value: specs.ramType },
        {
          label: "Storage Capacity",
          value: specs.storageGb >= 1000 ? `${specs.storageGb / 1000} TB` : `${specs.storageGb} GB`,
          isMono: true,
        },
        { label: "Storage Technology", value: specs.storageType },
      ],
    },
    {
      title: "Display",
      rows: [
        {
          label: "Screen Size",
          value: `${specs.displayInches} inches`,
          isMono: true,
        },
        {
          label: "Native Resolution",
          value: `${specs.displayResolutionW} × ${specs.displayResolutionH}`,
          isMono: true,
        },
        {
          label: "Refresh Rate",
          value: `${specs.displayRefreshHz} Hz`,
          isMono: true,
        },
        { label: "Panel Technology", value: specs.displayPanelType || "Standard" },
        { label: "Touchscreen Support", value: specs.displayTouch ? "Yes" : "No" },
      ],
    },
    {
      title: "I/O Ports & Connectivity",
      rows: [
        { label: "USB Type-C Ports", value: specs.usbCPorts, isMono: true },
        { label: "USB Type-A Ports", value: specs.usbAPorts, isMono: true },
        { label: "Thunderbolt / USB4", value: specs.hasThunderbolt ? "Supported" : "No" },
        { label: "HDMI Output", value: specs.hasHdmi ? "Yes (Full-size HDMI)" : "No" },
        { label: "SD Card Slot", value: specs.hasSdcard ? "Yes" : "No" },
      ],
    },
    {
      title: "Chassis, Power & OS",
      rows: [
        {
          label: "Weight",
          value: specs.weightKg ? `${specs.weightKg} kg (${(specs.weightKg * 2.20462).toFixed(2)} lbs)` : "N/A",
          isMono: Boolean(specs.weightKg),
        },
        {
          label: "Battery Capacity",
          value: specs.batteryWh ? `${specs.batteryWh} Wh` : "N/A",
          isMono: Boolean(specs.batteryWh),
        },
        { label: "Pre-installed OS", value: specs.os || "Not specified" },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {sections.map((sec) => (
        <section
          key={sec.title}
          className="border border-[#E2E2E5] rounded-[4px] bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
        >
          <div className="bg-[#F7F7F8] px-5 py-3 border-b border-[#E2E2E5]">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#111112]">
              {sec.title}
            </h3>
          </div>
          <table className="w-full text-left border-collapse text-xs">
            <tbody>
              {sec.rows.map((row, idx) => (
                <tr
                  key={row.label}
                  className={`border-b border-[#F0F0F2] last:border-b-0 ${
                    idx % 2 === 1 ? "bg-[#FAFAFB]" : "bg-white"
                  }`}
                >
                  <td className="py-2.5 px-5 font-medium text-[#6B6B78] w-2/5 sm:w-1/3">
                    {row.label}
                  </td>
                  <td
                    className={`py-2.5 px-5 text-[#111112] ${
                      row.isMono ? "font-mono font-medium" : "font-normal"
                    }`}
                  >
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
