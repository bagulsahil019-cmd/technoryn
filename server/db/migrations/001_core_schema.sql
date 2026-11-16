-- ============================================================
-- Migration 001 — Core Schema
-- Run this in: Supabase Dashboard → SQL Editor → New query
-- ============================================================

-- Enable UUID generation (built-in on Supabase, but explicit is safe)
create extension if not exists "pgcrypto";

-- ── BRANDS ───────────────────────────────────────────────────────────────────
create table brands (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  country     text,
  created_at  timestamptz not null default now()
);

comment on table brands is 'Laptop manufacturers (Dell, Apple, Lenovo…)';

-- ── CATEGORIES ───────────────────────────────────────────────────────────────
create table categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  label       text not null,
  description text
);

comment on table categories is 'Use-case tags: gaming, ultrabook, business, budget, creator';

-- ── LAPTOPS ──────────────────────────────────────────────────────────────────
create table laptops (
  id           uuid primary key default gen_random_uuid(),
  brand_id     uuid not null references brands(id) on delete restrict,
  slug         text not null unique,
  model_name   text not null,
  series       text,
  release_year smallint not null,
  form_factor  text not null,              -- e.g. 'clamshell', '2-in-1', 'gaming'
  price_usd    numeric(8,2),               -- NULL = price unknown / varies
  status       text not null default 'available'
                 check (status in ('available', 'discontinued', 'upcoming')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

comment on table laptops is 'Master laptop record — lean, for list queries';
comment on column laptops.price_usd is 'Base/starting price in USD at launch. NULL if unavailable.';

-- Auto-update updated_at on any row change
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger laptops_set_updated_at
  before update on laptops
  for each row execute function set_updated_at();

-- ── LAPTOP_SPECS ─────────────────────────────────────────────────────────────
-- Separated from laptops so list queries stay fast (no wide row reads).
-- Joined only on the detail page.
create table laptop_specs (
  id                    uuid primary key default gen_random_uuid(),
  laptop_id             uuid not null unique references laptops(id) on delete cascade,

  -- Processor
  cpu_brand             text not null,     -- 'Intel' | 'AMD' | 'Apple'
  cpu_model             text not null,     -- 'Core Ultra 7 155H'
  cpu_cores             smallint not null,
  cpu_base_ghz          numeric(4,2) not null,
  cpu_boost_ghz         numeric(4,2),

  -- GPU
  gpu_type              text not null check (gpu_type in ('integrated', 'dedicated')),
  gpu_brand             text,              -- 'NVIDIA' | 'AMD' | NULL for integrated
  gpu_model             text,             -- 'RTX 4060' | NULL for integrated
  vram_gb               smallint,          -- NULL for integrated

  -- Memory & Storage
  ram_gb                smallint not null,
  ram_type              text not null,     -- 'LPDDR5X', 'DDR5'
  storage_gb            int not null,
  storage_type          text not null,     -- 'NVMe SSD', 'PCIe 4.0 SSD'

  -- Display
  display_inches        numeric(4,1) not null,
  display_res_w         smallint not null,
  display_res_h         smallint not null,
  display_refresh_hz    smallint not null default 60,
  display_panel_type    text,              -- 'IPS', 'OLED', 'Mini-LED'
  display_touch         boolean not null default false,

  -- Build
  battery_wh            smallint,
  weight_kg             numeric(4,2),

  -- Ports
  usb_a_ports           smallint not null default 0,
  usb_c_ports           smallint not null default 0,
  has_thunderbolt       boolean not null default false,
  has_hdmi              boolean not null default false,
  has_sdcard            boolean not null default false,

  -- OS
  os                    text               -- 'Windows 11 Home', 'macOS', NULL
);

comment on table laptop_specs is '1-to-1 with laptops. Contains the full spec sheet.';

-- ── LAPTOP_IMAGES ────────────────────────────────────────────────────────────
create table laptop_images (
  id           uuid primary key default gen_random_uuid(),
  laptop_id    uuid not null references laptops(id) on delete cascade,
  url          text not null,
  alt_text     text not null default '',
  is_primary   boolean not null default false,
  sort_order   smallint not null default 0
);

comment on table laptop_images is 'Laptop product images. is_primary=true is the main listing image.';

-- Only one primary image per laptop
create unique index laptop_images_primary_idx
  on laptop_images(laptop_id)
  where is_primary = true;

-- ── LAPTOP_CATEGORIES (junction) ─────────────────────────────────────────────
create table laptop_categories (
  laptop_id    uuid not null references laptops(id) on delete cascade,
  category_id  uuid not null references categories(id) on delete cascade,
  primary key (laptop_id, category_id)
);

comment on table laptop_categories is 'Many-to-many: a laptop can be gaming AND creator etc.';

-- ── INDEXES for common query patterns ────────────────────────────────────────
create index laptops_brand_id_idx    on laptops(brand_id);
create index laptops_status_idx      on laptops(status);
create index laptops_release_year_idx on laptops(release_year desc);
create index laptops_price_usd_idx   on laptops(price_usd);
create index laptop_specs_ram_gb_idx on laptop_specs(ram_gb);
create index laptop_specs_gpu_type_idx on laptop_specs(gpu_type);
create index laptop_specs_display_idx on laptop_specs(display_inches);

-- ── ROW LEVEL SECURITY ───────────────────────────────────────────────────────
-- All laptop data is public (read-only).
-- Write operations use the service key (server only).

alter table brands           enable row level security;
alter table categories       enable row level security;
alter table laptops          enable row level security;
alter table laptop_specs     enable row level security;
alter table laptop_images    enable row level security;
alter table laptop_categories enable row level security;

-- Public read access for all tables
create policy "public can read brands"
  on brands for select using (true);

create policy "public can read categories"
  on categories for select using (true);

create policy "public can read laptops"
  on laptops for select using (true);

create policy "public can read laptop_specs"
  on laptop_specs for select using (true);

create policy "public can read laptop_images"
  on laptop_images for select using (true);

create policy "public can read laptop_categories"
  on laptop_categories for select using (true);
