import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "./api";
import type {
  LaptopSummary,
  LaptopDetail,
  Brand,
  PaginatedResponse,
  SingleResponse,
  FilterOptions,
} from "@technoryn/shared";

export interface LaptopQueryParams {
  page?: number;
  limit?: number;
  sort?: "price_asc" | "price_desc" | "name_asc" | "release_year_desc";
  q?: string;
  brand?: string;
  category?: string;
  price_min?: number;
  price_max?: number;
  ram_min?: number;
  gpu_type?: "integrated" | "dedicated";
  display_min?: number;
  display_max?: number;
}

export function useLaptops(params: LaptopQueryParams) {
  return useQuery({
    queryKey: ["laptops", params],
    queryFn: async () => {
      // Clean undefined and empty strings
      const cleanParams: Record<string, string | number> = {};
      for (const [key, val] of Object.entries(params)) {
        if (val !== undefined && val !== "" && val !== "All") {
          cleanParams[key] = val;
        }
      }
      const response = await api.get<PaginatedResponse<LaptopSummary>>("/laptops", {
        params: cleanParams,
      });
      return response.data;
    },
    staleTime: 60 * 1000,
  });
}

export function useLaptopDetail(slug: string | undefined) {
  return useQuery({
    queryKey: ["laptop", slug],
    queryFn: async () => {
      if (!slug) throw new Error("Slug is required");
      const response = await api.get<SingleResponse<LaptopDetail>>(`/laptops/${slug}`);
      return response.data.data;
    },
    enabled: Boolean(slug),
    staleTime: 5 * 60 * 1000,
  });
}

export function useLaptopCompare(slugs: string[]) {
  const sortedKey = [...slugs].sort().join(",");
  return useQuery({
    queryKey: ["laptop-compare", sortedKey],
    queryFn: async () => {
      if (slugs.length === 0) return [];
      const response = await api.get<{ data: LaptopDetail[] }>("/laptops/compare", {
        params: { slugs: slugs.join(",") },
      });
      return response.data.data;
    },
    enabled: slugs.length > 0,
    staleTime: 5 * 60 * 1000,
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      const response = await api.get<{ data: Brand[] }>("/brands");
      return response.data.data;
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useFilterOptions() {
  return useQuery({
    queryKey: ["filter-options"],
    queryFn: async () => {
      const response = await api.get<{ data: FilterOptions }>("/filters");
      return response.data.data;
    },
    staleTime: 10 * 60 * 1000,
  });
}

export interface EcommerceListing {
  slug: string;
  asin: string;
  retailer: "amazon" | "bestbuy" | "oem";
  productName: string;
  productUrl: string;
  currentPrice: number;
  originalPrice: number;
  discountPercent: number;
  currency: string;
  inStock: boolean;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  rating: number;
  reviewsCount: number;
  lastUpdated: string;
  seller: string;
  primaryImage: string;
  additionalImages?: string[];
  dealBadge?: string;
  isLiveVerified?: boolean;
}

export interface SyncStatus {
  lastSyncTime: string | null;
  nextSyncTime: string | null;
  provider: string;
  totalSynced: number;
  status: "idle" | "syncing" | "success" | "error";
  message?: string;
  recentPriceChanges: { slug: string; oldPrice: number; newPrice: number; delta: number }[];
}

export function useEcommerceListings() {
  return useQuery({
    queryKey: ["ecommerce-listings"],
    queryFn: async () => {
      const response = await api.get<{ data: EcommerceListing[] }>("/ecommerce/listings");
      return response.data.data;
    },
    staleTime: 60 * 1000,
  });
}

// Slugs that have entries in ECOMMERCE_CATALOG on the server.
// Keeping this list in sync prevents 404 spam for the 29 non-catalog laptops.
const ECOMMERCE_SUPPORTED_SLUGS = new Set([
  "apple-macbook-air-13-m3",
  "apple-macbook-pro-14-m4-pro",
  "apple-macbook-air-15-m3",
  "apple-macbook-pro-16-m4-max",
  "dell-xps-13-9340-2024",
  "dell-xps-15-9530",
  "dell-inspiron-15-3535",
  "lenovo-thinkpad-x1-carbon-gen12",
  "lenovo-thinkpad-e14-gen6-amd",
  "lenovo-ideapad-slim5-gen9",
  "asus-rog-zephyrus-g14-2024",
  "asus-zenbook-14-oled-2024",
  "asus-tuf-gaming-a15-2024",
  "asus-vivobook-15-2024",
  "hp-spectre-x360-14-2024",
  "hp-elitebook-840-g11",
  "hp-victus-15-amd-2024",
  "razer-blade-14-2024",
  "acer-predator-helios-16-2024",
  "acer-swift-go-14-oled",
  "framework-laptop-13-amd-7040",
  "samsung-galaxy-book4-pro-14",
  "microsoft-surface-laptop-7-13",
]);

export function useEcommerceListing(slug: string | undefined) {
  return useQuery({
    queryKey: ["ecommerce-listing", slug],
    queryFn: async () => {
      if (!slug) return null;
      const response = await api.get<{ data: EcommerceListing }>(`/ecommerce/listings/${slug}`);
      return response.data.data;
    },
    enabled: Boolean(slug) && ECOMMERCE_SUPPORTED_SLUGS.has(slug ?? ""),
    staleTime: 60 * 1000,
    retry: false,
  });
}

export function useEcommerceStatus() {
  return useQuery({
    queryKey: ["ecommerce-status"],
    queryFn: async () => {
      const response = await api.get<{ data: SyncStatus }>("/ecommerce/status");
      return response.data.data;
    },
    refetchInterval: 30 * 1000,
    staleTime: 15 * 1000,
  });
}

export function useTriggerEcommerceSync() {
  return useMutation({
    mutationFn: async () => {
      const response = await api.post<{ data: SyncStatus }>("/ecommerce/sync");
      return response.data.data;
    },
  });
}
