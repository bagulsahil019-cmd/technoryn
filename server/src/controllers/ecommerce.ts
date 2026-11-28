import crypto from "node:crypto";
import { Request, Response, NextFunction } from "express";
import {
  getEcommerceListing,
  getAllEcommerceListings,
  getSyncStatus,
  syncEcommerceData,
} from "../services/ecommerceSync.service";

const SLUG_PATTERN = /^[a-z0-9-]+$/i;

function tokensMatch(expected: string, provided: string): boolean {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(provided, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function getListings(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const listings = getAllEcommerceListings();
    res.json({
      data: listings,
      meta: {
        total: listings.length,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getListingBySlug(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const slug = Array.isArray(req.params.slug) ? req.params.slug[0] : req.params.slug;
    if (!slug || !SLUG_PATTERN.test(slug)) {
      res.status(400).json({ error: { code: "INVALID_PARAM", message: "Invalid or missing slug parameter." } });
      return;
    }
    const item = getEcommerceListing(slug);
    if (!item) {
      res.status(404).json({
        error: {
          code: "LISTING_NOT_FOUND",
          message: `No e-commerce listing found for laptop slug "${slug}".`,
        },
      });
      return;
    }
    res.json({ data: item });
  } catch (err) {
    next(err);
  }
}

export async function getStatus(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const status = getSyncStatus();
    res.json({ data: status });
  } catch (err) {
    next(err);
  }
}

export async function triggerSync(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const expectedToken = process.env.ADMIN_SYNC_TOKEN?.trim();
    if (!expectedToken) {
      res.status(503).json({
        error: {
          code: "ADMIN_SYNC_DISABLED",
          message: "E-commerce manual sync requires ADMIN_SYNC_TOKEN configuration on the server.",
        },
      });
      return;
    }

    const authHeader = req.header("authorization") ?? "";
    const bearerToken = authHeader.toLowerCase().startsWith("bearer ")
      ? authHeader.slice(7).trim()
      : "";
    const providedToken = (req.header("x-admin-token") ?? bearerToken).trim();

    if (!providedToken || !tokensMatch(expectedToken, providedToken)) {
      res.status(403).json({
        error: {
          code: "FORBIDDEN",
          message: "Valid admin token required to trigger price synchronization.",
        },
      });
      return;
    }

    const result = await syncEcommerceData();
    res.json({
      data: result,
      meta: {
        success: result.status === "success",
        timestamp: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
}
