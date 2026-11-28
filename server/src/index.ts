// --env-file ../.env is passed via the dev script (Node 20.6+), so
// process.env is populated before this module loads in development.
// For production, set env vars in the host environment (Railway, etc.).
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { errorMiddleware } from "./middleware/error";
import laptopRoutes from "./routes/laptops";
import brandRoutes from "./routes/brands";
import categoryRoutes from "./routes/categories";
import filterRoutes from "./routes/filters";
import ecommerceRoutes from "./routes/ecommerce";
import { startEcommerceScheduler } from "./services/ecommerceSync.service";

const app = express();
const PORT = process.env.PORT ?? 3001;
const isProd = process.env.NODE_ENV === "production";

// Honor reverse-proxy headers (Render, Railway, Cloudflare) for accurate rate limiting
app.set("trust proxy", 1);

// ── Security Headers Middleware ───────────────────────────
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// ── Rate Limiting for Public APIs ─────────────────────────
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Limit each IP to 300 requests per 15 minutes
  standardHeaders: true, // Return standard RateLimit-* headers
  legacyHeaders: false,
  message: {
    error: {
      code: "RATE_LIMIT_EXCEEDED",
      message: "Too many requests from this IP address. Please retry in 15 minutes.",
    },
  },
});

app.use("/api/", apiLimiter);

// ── CORS Configuration ────────────────────────────────────
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:4173",
  "http://localhost:3000",
  "https://technoryn.com",
  "https://www.technoryn.com",
];

if (process.env.CLIENT_ORIGIN) {
  process.env.CLIENT_ORIGIN.split(",")
    .map((o) => o.trim())
    .forEach((origin) => {
      if (!allowedOrigins.includes(origin)) allowedOrigins.push(origin);
    });
}

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, server-to-server)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      if (!isProd && (origin.endsWith(".vercel.app") || origin.endsWith(".pages.dev"))) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
  })
);

app.use(express.json());

// ── Routes ────────────────────────────────────────────────
app.use("/api/v1/laptops", laptopRoutes);
app.use("/api/v1/brands", brandRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/filters", filterRoutes);
app.use("/api/v1/ecommerce", ecommerceRoutes);

// ── Health check ──────────────────────────────────────────
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "technoryn-api",
    version: "0.2.0",
    timestamp: new Date().toISOString(),
  });
});

// ── 404 handler for undefined API routes ──────────────────
app.use("/api/*", (_req, res) => {
  res.status(404).json({
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "The requested API endpoint does not exist on Technoryn API v1.",
    },
  });
});

// ── Error handler (must be last) ──────────────────────────
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`✓ Technoryn API  →  http://localhost:${PORT}`);
  console.log(`  Supabase URL   →  ${process.env.SUPABASE_URL ?? "(not set)"}`);
  // Initialize periodic e-commerce market sync
  startEcommerceScheduler(4);
});

export default app;
