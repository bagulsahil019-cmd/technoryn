-- ============================================================
-- Migration 003 — Listing View
-- Run in Supabase SQL Editor AFTER 002_seed_data.sql
-- ============================================================

-- A flat, denormalized view that the listing endpoint queries directly.
-- Avoids complex multi-table joins on every request.
-- The view includes all columns needed for LaptopSummary shape.

create or replace view laptop_listing_view
  with (security_invoker = true)   -- respects RLS of underlying tables
as
select
  l.id,
  l.slug,
  l.model_name,
  l.series,
  l.release_year,
  l.price_usd,
  l.form_factor,
  l.status,
  l.created_at,

  -- Brand (flattened)
  b.id    as brand_id,
  b.slug  as brand_slug,
  b.name  as brand_name,

  -- Key spec columns (for card display and filtering)
  s.cpu_brand,
  s.cpu_model,
  s.ram_gb,
  s.storage_gb,
  s.display_inches,
  s.display_refresh_hz,
  s.display_panel_type,
  s.gpu_type,
  s.gpu_model,
  s.vram_gb,
  s.weight_kg,

  -- Primary image (subquery — only the one marked is_primary)
  (
    select url      from laptop_images
    where laptop_id = l.id and is_primary = true limit 1
  ) as primary_image_url,
  (
    select alt_text from laptop_images
    where laptop_id = l.id and is_primary = true limit 1
  ) as primary_image_alt,

  -- Category slugs as a text array (e.g. '{"gaming","creator"}')
  (
    select coalesce(array_agg(c.slug order by c.slug), '{}')
    from   laptop_categories lc
    join   categories c on c.id = lc.category_id
    where  lc.laptop_id = l.id
  ) as category_slugs

from laptops l
join brands       b on b.id = l.brand_id
join laptop_specs s on s.laptop_id = l.id;

-- Grant read access to the anon role (Supabase's public/unauthenticated user)
grant select on laptop_listing_view to anon, authenticated;
