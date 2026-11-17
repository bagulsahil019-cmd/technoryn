import { Request, Response } from "express";
import { getFilterOptions } from "../services/filter.service";

// GET /api/v1/filters/options
export async function options(_req: Request, res: Response): Promise<void> {
  const opts = await getFilterOptions();
  res.json({ data: opts });
}
