import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import * as brandController from "../controllers/brands";

const router = Router();

// GET /api/v1/brands
router.get("/", asyncHandler(brandController.list));

export default router;
