import { Request, Response } from "express";
import { laptopListQuerySchema, compareQuerySchema } from "../schemas/laptop.schema";
import {
  getLaptops,
  getLaptopBySlug,
  getLaptopsForCompare,
} from "../services/laptop.service";

// GET /api/v1/laptops
// Supports: brand, category, price_min, price_max, ram_min, gpu_type,
//           display_min, display_max, sort, page, limit, q
export async function list(req: Request, res: Response): Promise<void> {
  // Validate and parse query params with Zod
  // .safeParse returns { success, data, error } instead of throwing
  const result = laptopListQuerySchema.safeParse(req.query);

  if (!result.success) {
    res.status(400).json({
      error: {
        code: "INVALID_QUERY",
        message: result.error.issues
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; "),
      },
    });
    return;
  }

  const response = await getLaptops(result.data);
  res.json(response);
}

// GET /api/v1/laptops/:slug
export async function detail(req: Request, res: Response): Promise<void> {
  const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
  if (!slug || !/^[a-z0-9-]+$/i.test(slug)) {
    res.status(400).json({ error: { code: "INVALID_PARAM", message: "Valid laptop slug is required." } });
    return;
  }
  const laptop = await getLaptopBySlug(slug);
  res.json({ data: laptop });
}

// GET /api/v1/laptops/search?q=...
// Note: 'search' route is registered before '/:slug' so it doesn't collide.
export async function search(req: Request, res: Response): Promise<void> {
  // Reuse the list handler — it already supports the q= param
  const result = laptopListQuerySchema.safeParse({ ...req.query, limit: 10 });

  if (!result.success) {
    res.status(400).json({ error: { code: "INVALID_QUERY", message: "Invalid search params." } });
    return;
  }

  const response = await getLaptops(result.data);
  res.json(response);
}

// GET /api/v1/laptops/compare?slugs=slug1,slug2
export async function compare(req: Request, res: Response): Promise<void> {
  const result = compareQuerySchema.safeParse(req.query);

  if (!result.success) {
    res.status(400).json({
      error: { code: "INVALID_QUERY", message: "Provide ?slugs=slug1,slug2 (up to 3)." },
    });
    return;
  }

  const laptops = await getLaptopsForCompare(result.data.slugs);
  res.json({ data: laptops });
}
