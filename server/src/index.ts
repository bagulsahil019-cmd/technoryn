// --env-file ../.env is passed via the dev script (Node 20.6+), so
// process.env is populated before this module loads in development.
// For production, set env vars in the host environment (Railway, etc.).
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
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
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
  console.log(`✓ Technoryn API  →  http://localhost:${PORT}`);
  console.log(`  Supabase URL   →  ${process.env.SUPABASE_URL ?? "(not set)"}`);
});

export default app;
