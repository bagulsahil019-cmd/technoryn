import { Router } from "express";
import { asyncHandler } from "../middleware/error";
import * as filterController from "../controllers/filters";

const router = Router();

// GET /api/v1/filters or /api/v1/filters/options — returns price range, RAM options, display range
router.get("/", asyncHandler(filterController.options));
router.get("/options", asyncHandler(filterController.options));

export default router;
