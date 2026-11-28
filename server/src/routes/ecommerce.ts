import { Router } from "express";
import {
  getListings,
  getListingBySlug,
  getStatus,
  triggerSync,
} from "../controllers/ecommerce";

const router = Router();

router.get("/listings", getListings);
router.get("/listings/:slug", getListingBySlug);
router.get("/status", getStatus);
router.post("/sync", triggerSync);

export default router;
