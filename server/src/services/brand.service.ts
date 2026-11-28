import { db } from "../db/client";
import { AppError } from "../middleware/error";
import type { Brand } from "@technoryn/shared";

export async function getAllBrands(): Promise<Brand[]> {
  const { data, error } = await db
    .from("brands")
    .select("id, slug, name, country")
    .order("name", { ascending: true });

  if (error) {
    console.error("[BrandService] DB error:", error);
    throw new AppError(500, "DB_ERROR", "Database query failed.");
  }
  return (data ?? []) as Brand[];
}
