# Technoryn — Deployment & Architecture Guide

---

## 1. System Architecture

```
                    ┌────────────────────────────┐
                    │       User / Browser       │
                    └─────────────┬──────────────┘
                                  │ HTTPS
                    ┌─────────────▼──────────────┐
                    │      Frontend Client       │
                    │   Vite + React 19 + TS     │
                    │   Tailwind + TanStack Q    │
                    │   Dynamic SEO & JSON-LD    │
                    └─────────────┬──────────────┘
                                  │ REST / JSON (CORS + Rate Limiting)
                    ┌─────────────▼──────────────┐
                    │       Backend API          │
                    │   Node.js + Express + TS   │
                    │   Zod Schema Validation    │
                    │   Security Headers         │
                    └─────────────┬──────────────┘
                                  │ TLS
                    ┌─────────────▼──────────────┐
                    │     Supabase PostgreSQL    │
                    │   Database + Views + RLS   │
                    └────────────────────────────┘
```

---

## 2. Environment Variables & Secret Handling

### Backend Server (`server/.env`)
| Variable | Description | Exposure |
|----------|-------------|----------|
| `PORT` | Local server port (default `3001`) | Internal only |
| `SUPABASE_URL` | Supabase API Gateway URL | Server-side only |
| `SUPABASE_SERVICE_KEY` | Service-Role API secret (bypass RLS for internal pipeline) | **NEVER EXPOSE TO CLIENT** |
| `CLIENT_ORIGIN` | Allowed CORS origins (comma-separated list, e.g. `http://localhost:5173,https://technoryn.com`) | Server-side only |

### Frontend Client (`client/.env`)
| Variable | Description | Exposure |
|----------|-------------|----------|
| `VITE_API_BASE_URL` | Base endpoint for the Technoryn API (e.g. `http://localhost:3001` or `/api`) | Public client build |
| `VITE_SUPABASE_URL` | Supabase URL | Public client build |
| `VITE_SUPABASE_ANON_KEY` | Supabase Anonymous Key (subject to Row Level Security) | Public client build |

---

## 3. Production Security Hardening

1. **API Rate Limiting:** All `/api/*` endpoints are protected by `express-rate-limit` capped at 300 requests per 15-minute sliding window per IP address, returning standard `RateLimit-*` headers and a structured error JSON envelope.
2. **CORS Governance:** Supports strict origin validation for development (`localhost:5173`, `localhost:4173`, `localhost:3000`), preview deployments (`*.vercel.app`, `*.pages.dev`), and production domain (`technoryn.com`, `www.technoryn.com`).
3. **HTTP Security Headers:**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: SAMEORIGIN`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
4. **Secret Isolation:** Automated audit confirms zero leakage of `SUPABASE_SERVICE_KEY` or database credentials in client bundle (`client/dist/`).

---

## 4. SEO & Structured Data Checklist

- [x] **Robots.txt:** Configured at `client/public/robots.txt` pointing to sitemap.
- [x] **Sitemap.xml:** Configured at `client/public/sitemap.xml` with all 52 verified laptop product detail URLs and 6 core platform views.
- [x] **Schema.org JSON-LD:**
  - `Product`: Injected dynamically on `/laptops/:slug` pages with Brand, Offer price, SKU, and specifications.
  - `WebApplication`: Injected on `/will-it-run`.
  - `CollectionPage`: Injected on `/explained` and `/laptops`.
  - `Article`: Injected on each Tech Explained guide reader.
- [x] **Social Meta Tags:** OpenGraph and Twitter cards dynamically updated per route.

---

## 5. Local Development Runbook

```bash
# 1. Install dependencies across workspaces
pnpm install

# 2. Start concurrently both frontend and backend
pnpm dev

# 3. Build for production verification
pnpm build
```

---

## 6. Production Hosting Runbook

1. **Frontend:** Static export (`client/dist`) deployable to Cloudflare Pages or Vercel.
2. **Backend:** Node.js 20+ container running on Railway, Render, or AWS ECS.
3. **Database:** Supabase Managed PostgreSQL with Row Level Security (RLS) active.

> **Stage 6 Approval Notice:** In accordance with roadmap governance, no public deployment or DNS record changes may be executed without explicit user confirmation.
