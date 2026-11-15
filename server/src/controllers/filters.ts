import { Request, Response } from "express";

export async function options(_req: Request, res: Response): Promise<void> {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Phase 3" } });
}
