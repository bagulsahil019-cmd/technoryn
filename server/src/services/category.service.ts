import { db } from "../db/client";
import { AppError } from "../middleware/error";
import type { Category } from "@technoryn/shared";

export async function getAllCategories(): Promise<Category[]> {
  const { data, error } = await db
    .from("categories")
    .select("id, slug, label, description")
    .order("label", { ascending: true });

  if (error) throw new AppError(500, "DB_ERROR", error.message);
  return (data ?? []) as Category[];
}
