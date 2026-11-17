import { db } from "../db/client";
import { AppError } from "../middleware/error";
import type { FilterOptions } from "@technoryn/shared";

export async function getFilterOptions(): Promise<FilterOptions> {
  // Single query to get min/max price and display size from available laptops
  const { data: ranges, error: rangeError } = await db
    .from("laptop_listing_view")
    .select("price_usd, display_inches, ram_gb")
    .eq("status", "available");

  if (rangeError) throw new AppError(500, "DB_ERROR", rangeError.message);

  const rows = (ranges ?? []) as {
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
