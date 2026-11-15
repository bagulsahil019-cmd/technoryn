import "dotenv/config";
import express from "express";
import cors from "cors";
import { errorMiddleware } from "./middleware/error";
import laptopRoutes from "./routes/laptops";
import brandRoutes from "./routes/brands";
import categoryRoutes from "./routes/categories";
import filterRoutes from "./routes/filters";

const app = express();
const PORT = process.env.PORT ?? 3001;

// ── Middleware ────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// ── Routes ────────────────────────────────────────────────
app.use("/api/v1/laptops", laptopRoutes);
app.use("/api/v1/brands", brandRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/filters", filterRoutes);

// ── Health check ──────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ── Error handler (must be last) ──────────────────────────
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`✓ Technoryn API running on http://localhost:${PORT}`);
});

export default app;
