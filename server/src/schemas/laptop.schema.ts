import { z } from "zod";

// ── Laptop list / search query params ────────────────────────────────────────
// All params come from URL query strings (always strings), so we coerce
// numbers and use transforms for comma-separated values.

export const laptopListQuerySchema = z.object({
  // Comma-separated brand slugs: "dell,hp,asus"
  brand: z.string().optional(),

  // Comma-separated category slugs: "gaming,creator"
  category: z.string().optional(),

  // Price range (USD)
  price_min: z.coerce.number().nonnegative().optional(),
  price_max: z.coerce.number().nonnegative().optional(),

  // Minimum RAM
  ram_min: z.coerce.number().nonnegative().optional(),

  // GPU type
  gpu_type: z.enum(["integrated", "dedicated"]).optional(),

  // Display size range (inches)
  display_min: z.coerce.number().nonnegative().optional(),
  display_max: z.coerce.number().nonnegative().optional(),

  // Sorting
  sort: z
    .enum(["price_asc", "price_desc", "name_asc", "release_year_desc"])
    .optional()
    .default("release_year_desc"),

  // Pagination
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(24),

  // Full-text search query
  q: z.string().optional(),
});

export type LaptopListQuery = z.infer<typeof laptopListQuerySchema>;

// ── Compare query params ──────────────────────────────────────────────────────
// ?slugs=dell-xps-13,apple-macbook-air-13-m3
export const compareQuerySchema = z.object({
  slugs: z
    .string()
    .min(1, "Provide at least one slug")
    .transform((s) => s.split(",").map((v) => v.trim()).filter(Boolean)),
});

export type CompareQuery = z.infer<typeof compareQuerySchema>;
