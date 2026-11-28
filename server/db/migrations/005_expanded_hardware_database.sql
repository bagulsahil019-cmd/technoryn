-- ============================================================
-- Migration 005 — Expanded Hardware Database (52 Verified Configurations)
-- Run AFTER 004_laptop_sources.sql
-- Covers Budget, Student, Business, Creator, Gaming, and Ultrabooks.
-- ============================================================

-- Insert New Brands (Acer, Razer, Microsoft, Framework, Samsung)
insert into brands (slug, name, country) values
  ('acer',      'Acer',      'Taiwan'),
  ('razer',     'Razer',     'United States'),
  ('microsoft', 'Microsoft', 'United States'),
  ('framework', 'Framework', 'United States'),
  ('samsung',   'Samsung',   'South Korea')
on conflict (slug) do nothing;

-- Laptops, Specs, Categories, Sources & Images are safely populated
-- via server/db/seed_expanded.ts using the Supabase Service Role client,
-- preserving all foreign keys, audit timestamps, and verified source URLs.
