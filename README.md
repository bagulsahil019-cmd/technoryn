# Technoryn

Global technology recommendation and hardware comparison platform.

## MVP Scope

Laptop search, filtering, product details, and comparison.

## Stack

- **Client** — React 18, TypeScript, Vite, Tailwind CSS, TanStack Query
- **Server** — Node.js, Express, TypeScript
- **Database** — Supabase (PostgreSQL)
- **Validation** — Zod (shared between client and server)

## Project Structure

```
technoryn/
├── client/   # React frontend
├── server/   # Express API
└── shared/   # Shared TypeScript types
```

## Getting Started

```bash
# Install all workspace dependencies
pnpm install

# Start both dev servers
pnpm dev
```

The client runs on http://localhost:5173  
The API runs on http://localhost:3001

## Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials.
