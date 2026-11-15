import { Request, Response } from "express";

export async function list(_req: Request, res: Response): Promise<void> {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Phase 3" } });
}

export async function detail(_req: Request, res: Response): Promise<void> {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Phase 3" } });
}

export async function search(_req: Request, res: Response): Promise<void> {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Phase 3" } });
}

export async function compare(_req: Request, res: Response): Promise<void> {
  res.status(501).json({ error: { code: "NOT_IMPLEMENTED", message: "Phase 3" } });
}
