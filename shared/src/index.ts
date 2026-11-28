// ─────────────────────────────────────────────────────────
// Shared types used by both the client and the server.
// Import from "@technoryn/shared" in either workspace.
// ─────────────────────────────────────────────────────────

// ── Enums / Literals ─────────────────────────────────────

export type LaptopStatus = "available" | "discontinued" | "upcoming";
export type GpuType = "integrated" | "dedicated";
export type SortOption =
  | "price_asc"
  | "price_desc"
  | "name_asc"
  | "release_year_desc";

// ── Core Entities ─────────────────────────────────────────

export interface Brand {
  id: string;
  slug: string;
  name: string;
  country: string | null;
}

export interface Category {
  id: string;
  slug: string;
  label: string;
  description: string | null;
}

export interface LaptopImage {
  url: string;
  altText: string;
  isPrimary: boolean;
  sortOrder: number;
}

export type LaptopSourceType =
  | "manufacturer_spec"
  | "manual"
  | "regulatory"
  | "retailer"
  | "independent_review";

export interface LaptopSource {
  id?: string;
  laptopId?: string;
  sourceType: LaptopSourceType;
  title: string;
  url: string;
  isVerified: boolean;
  verifiedAt: string | null;
  notes?: string | null;
}

export interface LaptopSpecs {
  // Processor
  cpuBrand: string;
  cpuModel: string;
  cpuCores: number;
  cpuBaseGhz: number;
  cpuBoostGhz: number | null;
  // GPU
  gpuType: GpuType;
  gpuBrand: string | null;
  gpuModel: string | null;
  vramGb: number | null;
  // Memory & Storage
  ramGb: number;
  ramType: string;
  storageGb: number;
  storageType: string;
  // Display
  displayInches: number;
  displayResolutionW: number;
  displayResolutionH: number;
  displayRefreshHz: number;
  displayPanelType: string | null;
  displayTouch: boolean;
  // Build
  batteryWh: number | null;
  weightKg: number | null;
  // Ports
  usbAPorts: number;
  usbCPorts: number;
  hasThunderbolt: boolean;
  hasHdmi: boolean;
  hasSdcard: boolean;
  // OS
  os: string | null;
}

// ── API Response Shapes ───────────────────────────────────

/** Compact shape returned in list / search results */
export interface LaptopSummary {
  id: string;
  slug: string;
  modelName: string;
  series: string | null;
  brand: Pick<Brand, "id" | "slug" | "name">;
  releaseYear: number;
  priceUsd: number | null;
  formFactor: string;
  status: LaptopStatus;
  primaryImage: Pick<LaptopImage, "url" | "altText"> | null;
  specs: Pick<
    LaptopSpecs,
    "cpuModel" | "ramGb" | "storageGb" | "displayInches" | "gpuType"
  >;
  categories: string[]; // category slugs
}

/** Full shape returned on the detail page */
export interface LaptopDetail extends LaptopSummary {
  specs: LaptopSpecs;
  images: LaptopImage[];
  sources?: LaptopSource[];
}

// ── API Wrapper Types ─────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface SingleResponse<T> {
  data: T;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
  };
}

// ── Filter Query Params ───────────────────────────────────

export interface LaptopFilters {
  brand?: string[];
  category?: string[];
  priceMin?: number;
  priceMax?: number;
  ramMin?: number;
  gpuType?: GpuType;
  displayMin?: number;
  displayMax?: number;
  sort?: SortOption;
  page?: number;
  limit?: number;
  q?: string;
}

export interface FilterOptions {
  priceRange: { min: number; max: number };
  ramOptions: number[];
  displayRange: { min: number; max: number };
}
