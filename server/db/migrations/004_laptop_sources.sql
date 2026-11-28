-- ============================================================
-- Migration 004 — Laptop Sources
-- Stores verified manufacturer specification sheets, regulatory documents,
-- and technical manual links for each laptop.
-- ============================================================

create table if not exists laptop_sources (
  id           uuid primary key default gen_random_uuid(),
  laptop_id    uuid not null references laptops(id) on delete cascade,
  source_type  text not null check (source_type in ('manufacturer_spec', 'manual', 'regulatory', 'retailer', 'independent_review')),
  title        text not null,
  url          text not null,
  is_verified  boolean not null default false,
  verified_at  timestamptz,
  notes        text,
  created_at   timestamptz not null default now()
);

comment on table laptop_sources is 'Authoritative reference links and official OEM specification sheets for laptops.';
comment on column laptop_sources.source_type is 'Category of source: manufacturer_spec, manual, regulatory, etc.';
comment on column laptop_sources.is_verified is 'Whether the specifications in this record were cross-verified against this source.';

create index if not exists laptop_sources_laptop_id_idx on laptop_sources(laptop_id);

alter table laptop_sources enable row level security;

-- Allow public read access
create policy "public can read laptop_sources"
  on laptop_sources for select using (true);

-- Seed authoritative manufacturer sources for the 15 laptops
insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Apple Official Tech Specs (MacBook Air 13" M3)', 'https://support.apple.com/en-us/111867', true, now(), 'Verified Apple M3 specifications, Liquid Retina display, and battery capacity.'
from laptops where slug = 'apple-macbook-air-13-m3';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Apple MacBook Pro 14" Technical Specifications', 'https://www.apple.com/macbook-pro/specs/', true, now(), 'Verified M4 Pro 14-core CPU / 20-core GPU and Liquid Retina XDR display.'
from laptops where slug = 'apple-macbook-pro-14-m4-pro';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Dell XPS 13 9340 Setup and Specifications Guide', 'https://www.dell.com/support/manuals/en-us/xps-13-9340-laptop/xps-13-9340-setup-and-specifications/specifications-of-xps-13-9340', true, now(), 'Verified Intel Core Ultra 7 155H, LPDDR5x RAM, and port layout.'
from laptops where slug = 'dell-xps-13-9340-2024';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Dell XPS 15 9530 Setup and Specifications Guide', 'https://www.dell.com/support/manuals/en-us/xps-15-9530-laptop/xps-15-9530-setup-and-specifications/specifications-of-xps-15-9530', true, now(), 'Verified Intel Core i7-13700H and NVIDIA RTX 4060 configurations.'
from laptops where slug = 'dell-xps-15-9530';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Dell Inspiron 15 3535 Setup and Specifications Guide', 'https://www.dell.com/support/manuals/en-us/inspiron-15-3535-laptop/inspiron_15_3535_setup_and_specifications/specifications-of-inspiron-15-3535', true, now(), 'Verified AMD Ryzen 5 7530U and dual-slot DDR4 memory specs.'
from laptops where slug = 'dell-inspiron-15-3535';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Lenovo PSREF — ThinkPad X1 Carbon Gen 12', 'https://psref.lenovo.com/Product/ThinkPad/ThinkPad_X1_Carbon_Gen_12', true, now(), 'Verified Lenovo Product Specifications Reference for 21KC machine type.'
from laptops where slug = 'lenovo-thinkpad-x1-carbon-gen12';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Lenovo PSREF — ThinkPad E14 Gen 6 (AMD)', 'https://psref.lenovo.com/Product/ThinkPad/ThinkPad_E14_Gen_6_AMD', true, now(), 'Verified Lenovo Product Specifications Reference for Ryzen 7 7735HS configuration.'
from laptops where slug = 'lenovo-thinkpad-e14-gen6-amd';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'Lenovo PSREF — Legion Pro 7 16IRX9H (Gen 9)', 'https://psref.lenovo.com/Product/Legion/Legion_Pro_7_16IRX9H', true, now(), 'Verified Intel i9-14900HX, RTX 4080 175W TGP, and 240Hz WQXGA panel.'
from laptops where slug = 'lenovo-legion-pro-7i-gen9';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'ASUS ROG Zephyrus G14 (2024) GA403 Tech Specs', 'https://rog.asus.com/laptops/rog-zephyrus/rog-zephyrus-g14-2024/spec/', true, now(), 'Verified AMD Ryzen 9 8945HS, RTX 4060, and 3K 120Hz ROG Nebula OLED display.'
from laptops where slug = 'asus-rog-zephyrus-g14-2024';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'ASUS Zenbook 14 OLED (UM3406) Tech Specs', 'https://www.asus.com/laptops/for-home/zenbook/asus-zenbook-14-oled-um3406/techspec/', true, now(), 'Verified Ryzen 7 8840HS with Ryzen AI NPU and 75Wh battery capacity.'
from laptops where slug = 'asus-zenbook-14-oled-um3406';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'ASUS Vivobook 16 (M1605) Tech Specs', 'https://www.asus.com/laptops/for-home/vivobook/vivobook-16-oled-m1605/techspec/', true, now(), 'Verified AMD Ryzen 5 7530U, 16:10 16-inch display, and Antimicrobial Guard.'
from laptops where slug = 'asus-vivobook-16-m1605';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'HP OMEN Transcend 14 Gaming Laptop Specifications', 'https://www.omen.com/us/en/laptops/2024-transcend-14-intel.html', true, now(), 'Verified Intel Core Ultra 7 155H, RTX 4060, and 2.8K 120Hz OLED display.'
from laptops where slug = 'hp-omen-transcend-14';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'HP Spectre x360 2-in-1 Laptop 14-eu0000 Product Specs', 'https://support.hp.com/us-en/document/ish_9981881-9981923-16', true, now(), 'Verified 14-inch 2.8K OLED touch display, Intel Core Ultra 7, and 68Wh battery.'
from laptops where slug = 'hp-spectre-x360-14-2024';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'HP EliteBook 840 14 inch G11 Notebook PC QuickSpecs', 'https://h20195.www2.hp.com/v2/GetDocument.aspx?docname=c08927976', true, now(), 'Verified HP QuickSpecs document c08927976, Intel Core Ultra vPro, and dual SODIMM slots.'
from laptops where slug = 'hp-elitebook-840-g11';

insert into laptop_sources (laptop_id, source_type, title, url, is_verified, verified_at, notes)
select id, 'manufacturer_spec', 'HP Victus 15.6 inch Gaming Laptop 15-fb2000 Product Specs', 'https://support.hp.com/us-en/document/ish_6198642-6198684-16', true, now(), 'Verified AMD Ryzen 5 8645HS, RTX 4050 6GB GDDR6, and 144Hz FHD IPS display.'
from laptops where slug = 'hp-victus-15-amd-2024';
