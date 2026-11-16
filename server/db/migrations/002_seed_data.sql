-- ============================================================
-- Migration 002 — Seed Data
-- Run AFTER 001_core_schema.sql
-- Specs sourced from official manufacturer pages (Nov 2024).
-- ============================================================

-- ── BRANDS ───────────────────────────────────────────────────────────────────
insert into brands (slug, name, country) values
  ('apple',  'Apple',   'United States'),
  ('dell',   'Dell',    'United States'),
  ('lenovo', 'Lenovo',  'China'),
  ('asus',   'ASUS',    'Taiwan'),
  ('hp',     'HP',      'United States');

-- ── CATEGORIES ───────────────────────────────────────────────────────────────
insert into categories (slug, label, description) values
  ('ultrabook', 'Ultrabook',   'Thin, light, and long battery life. Best for travel and productivity.'),
  ('gaming',    'Gaming',      'High-performance GPU. Designed for gaming and GPU-intensive work.'),
  ('business',  'Business',    'Durable build, security features, and enterprise-grade support.'),
  ('creator',   'Creator',     'Colour-accurate display and GPU for design, video, and 3D work.'),
  ('budget',    'Budget',      'Under $700. Good value for students and everyday tasks.');

-- ── LAPTOPS + SPECS (inserted together via CTE for clarity) ──────────────────
-- Pattern: insert laptop → get id → insert spec with that id

-- ─── 1. Apple MacBook Air 13 (M3, 2024) ─────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'apple-macbook-air-13-m3', 'MacBook Air 13"', 'MacBook Air', 2024, 'clamshell', 1099.00, 'available'
  from brands where slug = 'apple'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Apple', 'M3', 8, 3.2, NULL,
  'integrated', NULL, NULL, NULL,
  8, 'LPDDR5', 256, 'NVMe SSD',
  13.6, 2560, 1664, 60, 'IPS (Liquid Retina)', false,
  52, 1.24,
  0, 2, true, false, false, 'macOS'
from l;

-- ─── 2. Apple MacBook Pro 14 (M4 Pro, 2024) ──────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'apple-macbook-pro-14-m4-pro', 'MacBook Pro 14"', 'MacBook Pro', 2024, 'clamshell', 1999.00, 'available'
  from brands where slug = 'apple'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Apple', 'M4 Pro (12-core)', 12, 4.5, NULL,
  'integrated', NULL, NULL, NULL,
  24, 'LPDDR5X', 512, 'NVMe SSD',
  14.2, 3024, 1964, 120, 'Mini-LED (Liquid Retina XDR)', false,
  72, 1.61,
  0, 3, true, true, true, 'macOS'
from l;

-- ─── 3. Dell XPS 13 9340 (2024) ──────────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'dell-xps-13-9340-2024', 'XPS 13 9340', 'XPS', 2024, 'clamshell', 1299.00, 'available'
  from brands where slug = 'dell'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core Ultra 7 155H', 16, 1.4, 4.8,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5X', 512, 'PCIe 4.0 NVMe SSD',
  13.4, 1920, 1200, 60, 'IPS', false,
  55, 1.19,
  0, 2, true, false, false, 'Windows 11 Home'
from l;

-- ─── 4. Dell XPS 15 9530 (2023) ──────────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'dell-xps-15-9530', 'XPS 15 9530', 'XPS', 2023, 'clamshell', 1699.00, 'available'
  from brands where slug = 'dell'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core i7-13700H', 14, 2.4, 5.0,
  'dedicated', 'NVIDIA', 'GeForce RTX 4060', 8,
  16, 'DDR5', 512, 'PCIe 4.0 NVMe SSD',
  15.6, 3456, 2160, 60, 'OLED', false,
  86, 1.86,
  1, 2, true, true, true, 'Windows 11 Home'
from l;

-- ─── 5. Lenovo ThinkPad X1 Carbon Gen 12 (2024) ──────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'lenovo-thinkpad-x1-carbon-gen12', 'ThinkPad X1 Carbon Gen 12', 'ThinkPad X1', 2024, 'clamshell', 1849.00, 'available'
  from brands where slug = 'lenovo'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core Ultra 7 165U', 12, 1.7, 4.9,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5', 512, 'PCIe 4.0 NVMe SSD',
  14.0, 1920, 1200, 60, 'IPS', false,
  57, 1.12,
  2, 2, true, true, false, 'Windows 11 Pro'
from l;

-- ─── 6. Lenovo ThinkPad E14 Gen 6 AMD (2024) ─────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'lenovo-thinkpad-e14-gen6-amd', 'ThinkPad E14 Gen 6 (AMD)', 'ThinkPad E', 2024, 'clamshell', 699.00, 'available'
  from brands where slug = 'lenovo'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen 5 7535U', 6, 2.9, 4.9,
  'integrated', NULL, NULL, NULL,
  16, 'DDR5', 256, 'PCIe 4.0 NVMe SSD',
  14.0, 1920, 1200, 60, 'IPS', false,
  57, 1.47,
  2, 1, false, true, false, 'Windows 11 Home'
from l;

-- ─── 7. Lenovo IdeaPad Slim 5 Gen 9 (2024) ───────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'lenovo-ideapad-slim5-gen9', 'IdeaPad Slim 5 Gen 9', 'IdeaPad Slim', 2024, 'clamshell', 649.00, 'available'
  from brands where slug = 'lenovo'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen 7 8745HS', 8, 3.6, 5.1,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5X', 512, 'PCIe 4.0 NVMe SSD',
  14.0, 1920, 1200, 90, 'IPS', false,
  60, 1.46,
  2, 2, false, true, false, 'Windows 11 Home'
from l;

-- ─── 8. ASUS ROG Zephyrus G14 (2024) ─────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'asus-rog-zephyrus-g14-2024', 'ROG Zephyrus G14 (2024)', 'ROG Zephyrus', 2024, 'gaming', 1699.00, 'available'
  from brands where slug = 'asus'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen AI 9 HX 370', 12, 2.0, 5.1,
  'dedicated', 'NVIDIA', 'GeForce RTX 4060', 8,
  32, 'LPDDR5X', 1024, 'PCIe 4.0 NVMe SSD',
  14.0, 2880, 1800, 165, 'OLED', false,
  73, 1.65,
  1, 3, false, true, true, 'Windows 11 Home'
from l;

-- ─── 9. ASUS Zenbook 14 OLED (2024) ──────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'asus-zenbook-14-oled-2024', 'Zenbook 14 OLED (2024)', 'Zenbook', 2024, 'clamshell', 849.00, 'available'
  from brands where slug = 'asus'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core Ultra 7 155H', 16, 1.4, 4.8,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5X', 512, 'PCIe 4.0 NVMe SSD',
  14.0, 2880, 1800, 120, 'OLED', false,
  75, 1.28,
  1, 2, true, true, false, 'Windows 11 Home'
from l;

-- ─── 10. ASUS TUF Gaming A15 (2024) ─────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'asus-tuf-gaming-a15-2024', 'TUF Gaming A15 (2024)', 'TUF Gaming', 2024, 'gaming', 849.00, 'available'
  from brands where slug = 'asus'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen 7 8745H', 8, 3.6, 5.1,
  'dedicated', 'NVIDIA', 'GeForce RTX 4060', 8,
  16, 'DDR5', 512, 'PCIe 4.0 NVMe SSD',
  15.6, 1920, 1080, 144, 'IPS', false,
  90, 2.20,
  3, 1, false, true, false, 'Windows 11 Home'
from l;

-- ─── 11. HP Spectre x360 14 (2024) ───────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'hp-spectre-x360-14-2024', 'Spectre x360 14 (2024)', 'Spectre', 2024, '2-in-1', 1599.00, 'available'
  from brands where slug = 'hp'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core Ultra 7 155H', 16, 1.4, 4.8,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5X', 512, 'PCIe 4.0 NVMe SSD',
  14.0, 2880, 1800, 120, 'OLED', true,
  72, 1.44,
  1, 2, true, false, false, 'Windows 11 Home'
from l;

-- ─── 12. HP EliteBook 840 G11 (2024) ─────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'hp-elitebook-840-g11', 'EliteBook 840 G11', 'EliteBook', 2024, 'clamshell', 1349.00, 'available'
  from brands where slug = 'hp'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core Ultra 5 135U', 12, 1.6, 4.4,
  'integrated', NULL, NULL, NULL,
  16, 'LPDDR5', 512, 'PCIe 4.0 NVMe SSD',
  14.0, 1920, 1200, 60, 'IPS', false,
  51, 1.37,
  2, 2, true, true, false, 'Windows 11 Pro'
from l;

-- ─── 13. HP Victus 15 (AMD, 2024) ────────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'hp-victus-15-amd-2024', 'Victus 15 (AMD, 2024)', 'Victus', 2024, 'gaming', 749.00, 'available'
  from brands where slug = 'hp'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen 7 8745HS', 8, 3.6, 5.1,
  'dedicated', 'NVIDIA', 'GeForce RTX 4060', 8,
  16, 'DDR5', 512, 'PCIe 4.0 NVMe SSD',
  15.6, 1920, 1080, 144, 'IPS', false,
  70, 2.29,
  2, 1, false, true, false, 'Windows 11 Home'
from l;

-- ─── 14. Dell Inspiron 15 3535 (2024) ────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'dell-inspiron-15-3535', 'Inspiron 15 3535', 'Inspiron', 2024, 'clamshell', 549.00, 'available'
  from brands where slug = 'dell'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'AMD', 'Ryzen 5 7530U', 6, 2.0, 4.5,
  'integrated', NULL, NULL, NULL,
  8, 'DDR4', 256, 'NVMe SSD',
  15.6, 1920, 1080, 120, 'IPS', false,
  54, 1.75,
  3, 1, false, true, false, 'Windows 11 Home'
from l;

-- ─── 15. ASUS VivoBook 15 (2024) ─────────────────────────────────────────────
with l as (
  insert into laptops (brand_id, slug, model_name, series, release_year, form_factor, price_usd, status)
  select id, 'asus-vivobook-15-2024', 'VivoBook 15 (2024)', 'VivoBook', 2024, 'clamshell', 599.00, 'available'
  from brands where slug = 'asus'
  returning id
)
insert into laptop_specs (laptop_id, cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
  gpu_type, gpu_brand, gpu_model, vram_gb,
  ram_gb, ram_type, storage_gb, storage_type,
  display_inches, display_res_w, display_res_h, display_refresh_hz, display_panel_type, display_touch,
  battery_wh, weight_kg,
  usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os)
select id, 'Intel', 'Core i5-1335U', 10, 1.3, 4.6,
  'integrated', NULL, NULL, NULL,
  16, 'DDR4', 512, 'NVMe SSD',
  15.6, 1920, 1080, 60, 'IPS', false,
  50, 1.70,
  2, 1, false, true, false, 'Windows 11 Home'
from l;

-- ── LAPTOP_CATEGORIES ─────────────────────────────────────────────────────────
insert into laptop_categories (laptop_id, category_id)
select l.id, c.id from laptops l, categories c
where
  (l.slug = 'apple-macbook-air-13-m3'      and c.slug = 'ultrabook') or
  (l.slug = 'apple-macbook-pro-14-m4-pro'  and c.slug = 'creator')   or
  (l.slug = 'apple-macbook-pro-14-m4-pro'  and c.slug = 'ultrabook') or
  (l.slug = 'dell-xps-13-9340-2024'        and c.slug = 'ultrabook') or
  (l.slug = 'dell-xps-15-9530'             and c.slug = 'creator')   or
  (l.slug = 'lenovo-thinkpad-x1-carbon-gen12' and c.slug = 'business') or
  (l.slug = 'lenovo-thinkpad-x1-carbon-gen12' and c.slug = 'ultrabook') or
  (l.slug = 'lenovo-thinkpad-e14-gen6-amd' and c.slug = 'business')  or
  (l.slug = 'lenovo-thinkpad-e14-gen6-amd' and c.slug = 'budget')    or
  (l.slug = 'lenovo-ideapad-slim5-gen9'    and c.slug = 'budget')    or
  (l.slug = 'asus-rog-zephyrus-g14-2024'   and c.slug = 'gaming')    or
  (l.slug = 'asus-rog-zephyrus-g14-2024'   and c.slug = 'creator')   or
  (l.slug = 'asus-zenbook-14-oled-2024'    and c.slug = 'ultrabook') or
  (l.slug = 'asus-zenbook-14-oled-2024'    and c.slug = 'creator')   or
  (l.slug = 'asus-tuf-gaming-a15-2024'     and c.slug = 'gaming')    or
  (l.slug = 'hp-spectre-x360-14-2024'      and c.slug = 'creator')   or
  (l.slug = 'hp-spectre-x360-14-2024'      and c.slug = 'ultrabook') or
  (l.slug = 'hp-elitebook-840-g11'         and c.slug = 'business')  or
  (l.slug = 'hp-victus-15-amd-2024'        and c.slug = 'gaming')    or
  (l.slug = 'hp-victus-15-amd-2024'        and c.slug = 'budget')    or
  (l.slug = 'dell-inspiron-15-3535'        and c.slug = 'budget')    or
  (l.slug = 'asus-vivobook-15-2024'        and c.slug = 'budget');

-- ── Verify ───────────────────────────────────────────────────────────────────
-- After running this, these queries should return 15, 5, 5, 15, 22 respectively:
-- select count(*) from laptops;
-- select count(*) from brands;
-- select count(*) from categories;
-- select count(*) from laptop_specs;
-- select count(*) from laptop_categories;
