import { db } from "../db/client";
import { AppError } from "../middleware/error";
import type { FilterOptions } from "@technoryn/shared";

export async function getFilterOptions(): Promise<FilterOptions> {
  // Try querying the view first
  const { data: ranges, error: rangeError } = await db
    .from("laptop_listing_view")
    .select("price_usd, display_inches, ram_gb")
    .eq("status", "available");

  if (!rangeError && ranges) {
    const rows = ranges as unknown as {
      price_usd: string | null;
      display_inches: string;
      ram_gb: number;
    }[];

    const prices = rows
      .map((r) => (r.price_usd ? Number(r.price_usd) : null))
      .filter((p): p is number => p !== null);

    const displays = rows.map((r) => Number(r.display_inches));
    const ramValues = [...new Set(rows.map((r) => r.ram_gb))].sort((a, b) => a - b);

    return {
      priceRange: {
        min: prices.length ? Math.min(...prices) : 0,
        max: prices.length ? Math.max(...prices) : 5000,
      },
      ramOptions: ramValues,
      displayRange: {
        min: displays.length ? Math.min(...displays) : 11,
        max: displays.length ? Math.max(...displays) : 18,
      },
    };
  }

  // Fallback: direct table query if view is not yet created in Supabase
  const { data: directData, error: directError } = await db
    .from("laptops")
    .select("price_usd, specs:laptop_specs(display_inches, ram_gb)")
    .eq("status", "available");

  if (directError) {
    console.error("[FilterService] DB error:", directError);
    throw new AppError(500, "DB_ERROR", "Failed to load filter options.");
  }

  const directRows = (directData ?? []) as unknown as {
    price_usd: string | number | null;
    specs: { display_inches: string | number; ram_gb: number } | null;
  }[];

  const prices = directRows
    .map((r) => (r.price_usd ? Number(r.price_usd) : null))
    .filter((p): p is number => p !== null);

  const displays = directRows
    .map((r) => (r.specs?.display_inches ? Number(r.specs.display_inches) : null))
    .filter((d): d is number => d !== null);

  const ramValues = [
    ...new Set(
      directRows
        .map((r) => r.specs?.ram_gb)
        .filter((r): r is number => r !== undefined && r !== null)
    ),
  ].sort((a, b) => a - b);

  return {
    priceRange: {
      min: prices.length ? Math.min(...prices) : 0,
      max: prices.length ? Math.max(...prices) : 5000,
    },
    ramOptions: ramValues,
    displayRange: {
      min: displays.length ? Math.min(...displays) : 11,
      max: displays.length ? Math.max(...displays) : 18,
    },
  };
}
