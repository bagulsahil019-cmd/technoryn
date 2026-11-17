import { Request, Response } from "express";
import { getAllBrands } from "../services/brand.service";

// GET /api/v1/brands
export async function list(_req: Request, res: Response): Promise<void> {
  const brands = await getAllBrands();
  res.json({ data: brands });
}
