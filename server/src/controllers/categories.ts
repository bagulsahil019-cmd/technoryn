import { Request, Response } from "express";
import { getAllCategories } from "../services/category.service";

// GET /api/v1/categories
export async function list(_req: Request, res: Response): Promise<void> {
  const categories = await getAllCategories();
  res.json({ data: categories });
}
