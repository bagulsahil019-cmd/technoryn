import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import * as categoryController from "../controllers/categories";

const router = Router();

// GET /api/v1/categories
router.get("/", asyncHandler(categoryController.list));

export default router;
