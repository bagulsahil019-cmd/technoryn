import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import * as laptopController from "../controllers/laptops";

const router = Router();

// GET /api/v1/laptops          — list with filters + pagination
router.get("/", asyncHandler(laptopController.list));

// GET /api/v1/laptops/search   — full-text search (must be before /:slug)
router.get("/search", asyncHandler(laptopController.search));

// GET /api/v1/laptops/compare  — fetch multiple laptops by slugs
router.get("/compare", asyncHandler(laptopController.compare));

// GET /api/v1/laptops/:slug    — single laptop detail
router.get("/:slug", asyncHandler(laptopController.detail));

export default router;
