import type { LaptopSummary, LaptopDetail } from "@technoryn/shared";
import { getLaptopHardwareMeta } from "./laptopMetadata";

export interface AdaptedLaptop {
  id: string;
  slug: string;
  brand: string;
  name: string;
  eyebrow: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  display: string;
  price: number;
  tone: string;
  image: string;
  oemCode?: string;
  cpuArch?: string;
  gpuArch?: string;
  rawSummary: LaptopSummary;
  rawDetail?: LaptopDetail;
}

const BRAND_TONES: Record<string, string> = {
  apple: "#2b2b2b",
  dell: "#1d3d63",
  lenovo: "#bf2b2b",
  asus: "#1a365d",
  hp: "#006699",
  acer: "#006837",
  razer: "#00FF00",
  microsoft: "#00a4ef",
  framework: "#ff6f00",
  samsung: "#1428a0",
};

export function adaptLaptopSummary(item: LaptopSummary): AdaptedLaptop {
  const meta = getLaptopHardwareMeta(item.slug);
  const brandSlug = item.brand.slug.toLowerCase();

  const rawImg = item.primaryImage?.url;
  const isUnsplash = rawImg ? rawImg.includes("unsplash.com") : false;
  const resolvedImage = meta.image || (!isUnsplash && rawImg ? rawImg : "") || "";

  // Use gpuArchitecture from local metadata when it contains a real model name,
  // otherwise fall back to the generic type label from the summary spec.
  const gpuArchStr = meta.gpuArchitecture ?? "";
  const gpuHasModel =
    gpuArchStr.match(/RTX|RX\s*\d|Arc|Radeon\s+\d|GeForce|Apple\s+GPU/i) !== null;
  const gpuLabel = gpuHasModel
    ? gpuArchStr.split("//")[0].trim()
    : item.specs.gpuType === "dedicated"
      ? "Dedicated Graphics"
      : "Integrated Graphics";

  return {
    id: item.id,
    slug: item.slug,
    brand: item.brand.name,
    name: item.modelName,
    eyebrow: `${item.releaseYear} · ${item.specs.displayInches}" ${item.formFactor}`,
    cpu: item.specs.cpuModel,
    gpu: gpuLabel,
    ram: `${item.specs.ramGb} GB RAM`,
    storage: `${item.specs.storageGb} GB SSD`,
    display: `${item.specs.displayInches}" Display`,
    price: item.priceUsd ?? 0,
    tone: BRAND_TONES[brandSlug] ?? "#2b2b2b",
    image: resolvedImage,
    oemCode: meta.oemCode,
    cpuArch: meta.cpuArchitecture,
    gpuArch: meta.gpuArchitecture,
    rawSummary: item,
  };
}

export function adaptLaptopDetail(item: LaptopDetail): AdaptedLaptop {
  const meta = getLaptopHardwareMeta(item.slug);
  const brandSlug = item.brand.slug.toLowerCase();
  const s = item.specs;

  const gpuName = s.gpuType === "dedicated"
    ? `${s.gpuBrand ?? ""} ${s.gpuModel ?? "Dedicated GPU"}`.trim()
    : `${s.cpuBrand} Integrated Graphics`;

  const displayName = s.displayResolutionW && s.displayResolutionH
    ? `${s.displayResolutionW} × ${s.displayResolutionH} · ${s.displayRefreshHz} Hz`
    : `${s.displayInches}" Display`;

  const rawImg = item.primaryImage?.url;
  const isUnsplash = rawImg ? rawImg.includes("unsplash.com") : false;
  const resolvedImage = meta.image || (!isUnsplash && rawImg ? rawImg : "") || "";

  return {
    id: item.id,
    slug: item.slug,
    brand: item.brand.name,
    name: item.modelName,
    eyebrow: `${item.releaseYear} · ${s.displayInches}" · ${s.weightKg ? `${s.weightKg} kg` : item.formFactor}`,
    cpu: `${s.cpuBrand} ${s.cpuModel} (${s.cpuCores} cores)`,
    gpu: gpuName,
    ram: `${s.ramGb} GB ${s.ramType}`,
    storage: `${s.storageGb} GB ${s.storageType}`,
    display: displayName,
    price: item.priceUsd ?? 0,
    tone: BRAND_TONES[brandSlug] ?? "#2b2b2b",
    image: resolvedImage,
    oemCode: meta.oemCode,
    cpuArch: meta.cpuArchitecture,
    gpuArch: meta.gpuArchitecture,
    rawSummary: item,
    rawDetail: item,
  };
}
