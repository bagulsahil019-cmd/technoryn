import { db } from "../db/client";
import { AppError } from "../middleware/error";
import { LaptopListQuery } from "../schemas/laptop.schema";
import type {
  LaptopSummary,
  LaptopDetail,
  LaptopSpecs,
  LaptopImage,
  Brand,
  PaginatedResponse,
} from "@technoryn/shared";

// ── Type helpers for Supabase row shapes ──────────────────────────────────────

// Row returned by laptop_listing_view
interface ListingViewRow {
  id: string;
  slug: string;
  model_name: string;
  series: string | null;
  release_year: number;
  price_usd: string | null; // Postgres numeric comes back as string
  form_factor: string;
  status: string;
  brand_id: string;
  brand_slug: string;
  brand_name: string;
  cpu_brand: string;
  cpu_model: string;
  ram_gb: number;
  storage_gb: number;
  display_inches: string; // numeric → string
  display_refresh_hz: number;
  display_panel_type: string | null;
  gpu_type: string;
  gpu_model: string | null;
  vram_gb: number | null;
  weight_kg: string | null;
  primary_image_url: string | null;
  primary_image_alt: string | null;
  category_slugs: string[] | null;
}

// Row returned from direct laptops table query
interface DirectLaptopRow {
  id: string;
  slug: string;
  model_name: string;
  series: string | null;
  release_year: number;
  price_usd: string | number | null;
  form_factor: string;
  status: string;
  brand: { id: string; slug: string; name: string } | null;
  specs: {
    cpu_brand: string;
    cpu_model: string;
    ram_gb: number;
    storage_gb: number;
    display_inches: string | number;
    gpu_type: string;
  } | null;
  images: { url: string; alt_text: string; is_primary: boolean }[];
  categories: { category: { slug: string } | null }[];
}

// Row returned from the full laptop detail join
interface DetailRow {
  id: string;
  slug: string;
  model_name: string;
  series: string | null;
  release_year: number;
  price_usd: string | null;
  form_factor: string;
  status: string;
  brand: { id: string; slug: string; name: string };
  specs: {
    cpu_brand: string; cpu_model: string; cpu_cores: number;
    cpu_base_ghz: string; cpu_boost_ghz: string | null;
    gpu_type: string; gpu_brand: string | null; gpu_model: string | null; vram_gb: number | null;
    ram_gb: number; ram_type: string; storage_gb: number; storage_type: string;
    display_inches: string; display_res_w: number; display_res_h: number;
    display_refresh_hz: number; display_panel_type: string | null; display_touch: boolean;
    battery_wh: number | null; weight_kg: string | null;
    usb_a_ports: number; usb_c_ports: number;
    has_thunderbolt: boolean; has_hdmi: boolean; has_sdcard: boolean;
    os: string | null;
  };
  images: { url: string; alt_text: string; is_primary: boolean; sort_order: number }[];
  categories: { category: { slug: string } }[];
}

// ── Row → API type mappers ────────────────────────────────────────────────────

function viewRowToSummary(row: ListingViewRow): LaptopSummary {
  return {
    id: row.id,
    slug: row.slug,
    modelName: row.model_name,
    series: row.series,
    brand: { id: row.brand_id, slug: row.brand_slug, name: row.brand_name },
    releaseYear: row.release_year,
    priceUsd: row.price_usd ? Number(row.price_usd) : null,
    formFactor: row.form_factor,
    status: row.status as LaptopSummary["status"],
    primaryImage: row.primary_image_url
      ? { url: row.primary_image_url, altText: row.primary_image_alt ?? "" }
      : null,
    specs: {
      cpuModel: row.cpu_model,
      ramGb: row.ram_gb,
      storageGb: row.storage_gb,
      displayInches: Number(row.display_inches),
      gpuType: row.gpu_type as "integrated" | "dedicated",
    },
    categories: row.category_slugs ?? [],
  };
}

function directRowToSummary(row: DirectLaptopRow): LaptopSummary {
  const primaryImg = row.images?.find((img) => img.is_primary) ?? row.images?.[0] ?? null;
  return {
    id: row.id,
    slug: row.slug,
    modelName: row.model_name,
    series: row.series,
    brand: row.brand ?? { id: "", slug: "", name: "Unknown" },
    releaseYear: row.release_year,
    priceUsd: row.price_usd ? Number(row.price_usd) : null,
    formFactor: row.form_factor,
    status: row.status as LaptopSummary["status"],
    primaryImage: primaryImg ? { url: primaryImg.url, altText: primaryImg.alt_text ?? "" } : null,
    specs: {
      cpuModel: row.specs?.cpu_model ?? "Unknown",
      ramGb: row.specs?.ram_gb ?? 0,
      storageGb: row.specs?.storage_gb ?? 0,
      displayInches: row.specs?.display_inches ? Number(row.specs.display_inches) : 0,
      gpuType: (row.specs?.gpu_type as "integrated" | "dedicated") ?? "integrated",
    },
    categories: (row.categories ?? [])
      .map((c) => c.category?.slug)
      .filter((s): s is string => Boolean(s)),
  };
}

function detailRowToFull(row: DetailRow): LaptopDetail {
  const s = row.specs;
  const specs: LaptopSpecs = {
    cpuBrand: s.cpu_brand,
    cpuModel: s.cpu_model,
    cpuCores: s.cpu_cores,
    cpuBaseGhz: Number(s.cpu_base_ghz),
    cpuBoostGhz: s.cpu_boost_ghz ? Number(s.cpu_boost_ghz) : null,
    gpuType: s.gpu_type as "integrated" | "dedicated",
    gpuBrand: s.gpu_brand,
    gpuModel: s.gpu_model,
    vramGb: s.vram_gb,
    ramGb: s.ram_gb,
    ramType: s.ram_type,
    storageGb: s.storage_gb,
    storageType: s.storage_type,
    displayInches: Number(s.display_inches),
    displayResolutionW: s.display_res_w,
    displayResolutionH: s.display_res_h,
    displayRefreshHz: s.display_refresh_hz,
    displayPanelType: s.display_panel_type,
    displayTouch: s.display_touch,
    batteryWh: s.battery_wh,
    weightKg: s.weight_kg ? Number(s.weight_kg) : null,
    usbAPorts: s.usb_a_ports,
    usbCPorts: s.usb_c_ports,
    hasThunderbolt: s.has_thunderbolt,
    hasHdmi: s.has_hdmi,
    hasSdcard: s.has_sdcard,
    os: s.os,
  };

  const images: LaptopImage[] = row.images
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((img) => ({
      url: img.url,
      altText: img.alt_text,
      isPrimary: img.is_primary,
      sortOrder: img.sort_order,
    }));

  const primaryImage = images.find((i) => i.isPrimary) ?? null;
  const categories = row.categories.map((c) => c.category.slug);

  return {
    id: row.id,
    slug: row.slug,
    modelName: row.model_name,
    series: row.series,
    brand: row.brand as Brand,
    releaseYear: row.release_year,
    priceUsd: row.price_usd ? Number(row.price_usd) : null,
    formFactor: row.form_factor,
    status: row.status as LaptopDetail["status"],
    primaryImage: primaryImage
      ? { url: primaryImage.url, altText: primaryImage.altText }
      : null,
    specs,
    images,
    categories,
  };
}

// ── Direct table fallback query ───────────────────────────────────────────────
async function queryLaptopsDirect(
  filters: LaptopListQuery
): Promise<PaginatedResponse<LaptopSummary>> {
  const { page, limit, sort, q, brand, price_min, price_max } = filters;

  let query = db
    .from("laptops")
    .select(`
      id, slug, model_name, series, release_year, price_usd, form_factor, status,
      brand:brands!inner(id, slug, name),
      specs:laptop_specs!inner(
        cpu_brand, cpu_model, ram_gb, storage_gb,
        display_inches, display_refresh_hz, display_panel_type,
        gpu_type, gpu_model, vram_gb, weight_kg
      ),
      images:laptop_images(url, alt_text, is_primary),
      categories:laptop_categories(category:categories(slug))
    `, { count: "exact" })
    .eq("status", "available");

  if (q) {
    const term = q.trim();
    query = query.or(`model_name.ilike.%${term}%,series.ilike.%${term}%`);
  }

  if (brand) {
    const slugs = brand.split(",").map((s) => s.trim()).filter(Boolean);
    if (slugs.length > 0) query = query.in("brand.slug", slugs);
  }

  if (price_min !== undefined) query = query.gte("price_usd", price_min);
  if (price_max !== undefined) query = query.lte("price_usd", price_max);

  const sortConfig: Record<string, { column: string; ascending: boolean }> = {
    price_asc: { column: "price_usd", ascending: true },
    price_desc: { column: "price_usd", ascending: false },
    name_asc: { column: "model_name", ascending: true },
    release_year_desc: { column: "release_year", ascending: false },
  };
  const { column, ascending } = sortConfig[sort];
  query = query.order(column, { ascending, nullsFirst: false });

  const offset = (page - 1) * limit;
  query = query.range(offset, offset + limit - 1);

  const { data, error, count } = await query;
  if (error) throw new AppError(500, "DB_ERROR", error.message);

  let results = (data as unknown as DirectLaptopRow[]).map(directRowToSummary);

  // Client-side in-memory filter for deep nested fields when using fallback
  if (filters.category) {
    const cats = filters.category.split(",").map((s) => s.trim()).filter(Boolean);
    results = results.filter((item) => cats.some((c) => item.categories.includes(c)));
  }
  if (filters.ram_min !== undefined) {
    results = results.filter((item) => item.specs.ramGb >= filters.ram_min!);
  }
  if (filters.gpu_type) {
    results = results.filter((item) => item.specs.gpuType === filters.gpu_type);
  }
  if (filters.display_min !== undefined) {
    results = results.filter((item) => item.specs.displayInches >= filters.display_min!);
  }
  if (filters.display_max !== undefined) {
    results = results.filter((item) => item.specs.displayInches <= filters.display_max!);
  }

  const total = count ?? results.length;
  return {
    data: results,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
}

// ── Service functions ─────────────────────────────────────────────────────────

export async function getLaptops(
  filters: LaptopListQuery
): Promise<PaginatedResponse<LaptopSummary>> {
  const { page, limit, sort, q, brand, category, price_min, price_max,
          ram_min, gpu_type, display_min, display_max } = filters;

  // Attempt using the optimized database view first
  try {
    let query = db
      .from("laptop_listing_view")
      .select("*", { count: "exact" })
      .eq("status", "available");

    if (q) {
      const term = q.trim();
      query = query.or(
        `model_name.ilike.%${term}%,brand_name.ilike.%${term}%,cpu_model.ilike.%${term}%`
      );
    }

    if (brand) {
      const slugs = brand.split(",").map((s) => s.trim()).filter(Boolean);
      if (slugs.length > 0) query = query.in("brand_slug", slugs);
    }

    if (category) {
      const cats = category.split(",").map((s) => s.trim()).filter(Boolean);
      if (cats.length > 0) query = query.overlaps("category_slugs", cats);
    }

    if (price_min !== undefined) query = query.gte("price_usd", price_min);
    if (price_max !== undefined) query = query.lte("price_usd", price_max);
    if (ram_min !== undefined) query = query.gte("ram_gb", ram_min);
    if (gpu_type) query = query.eq("gpu_type", gpu_type);
    if (display_min !== undefined) query = query.gte("display_inches", display_min);
    if (display_max !== undefined) query = query.lte("display_inches", display_max);

    const sortConfig: Record<string, { column: string; ascending: boolean }> = {
      price_asc: { column: "price_usd", ascending: true },
      price_desc: { column: "price_usd", ascending: false },
      name_asc: { column: "model_name", ascending: true },
      release_year_desc: { column: "release_year", ascending: false },
    };
    const { column, ascending } = sortConfig[sort];
    query = query.order(column, { ascending, nullsFirst: false });

    const offset = (page - 1) * limit;
    query = query.range(offset, offset + limit - 1);

    const { data, error, count } = await query;

    if (error) {
      // If view is missing or error occurs, fall back to direct relational query
      return await queryLaptopsDirect(filters);
    }

    const total = count ?? 0;
    return {
      data: (data as unknown as ListingViewRow[]).map(viewRowToSummary),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (err) {
    if (err instanceof AppError) throw err;
    return await queryLaptopsDirect(filters);
  }
}

export async function getLaptopBySlug(slug: string): Promise<LaptopDetail> {
  const { data, error } = await db
    .from("laptops")
    .select(`
      id, slug, model_name, series, release_year, price_usd, form_factor, status,
      brand:brands(id, slug, name),
      specs:laptop_specs(
        cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
        gpu_type, gpu_brand, gpu_model, vram_gb,
        ram_gb, ram_type, storage_gb, storage_type,
        display_inches, display_res_w, display_res_h, display_refresh_hz,
        display_panel_type, display_touch,
        battery_wh, weight_kg,
        usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os
      ),
      images:laptop_images(url, alt_text, is_primary, sort_order),
      categories:laptop_categories(category:categories(slug))
    `)
    .eq("slug", slug)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      throw new AppError(404, "NOT_FOUND", `Laptop "${slug}" not found.`);
    }
    throw new AppError(500, "DB_ERROR", error.message);
  }

  return detailRowToFull(data as unknown as DetailRow);
}

export async function getLaptopsForCompare(slugs: string[]): Promise<LaptopDetail[]> {
  if (slugs.length === 0 || slugs.length > 3) {
    throw new AppError(400, "INVALID_PARAM", "Provide 1 to 3 laptop slugs.");
  }

  const { data, error } = await db
    .from("laptops")
    .select(`
      id, slug, model_name, series, release_year, price_usd, form_factor, status,
      brand:brands(id, slug, name),
      specs:laptop_specs(
        cpu_brand, cpu_model, cpu_cores, cpu_base_ghz, cpu_boost_ghz,
        gpu_type, gpu_brand, gpu_model, vram_gb,
        ram_gb, ram_type, storage_gb, storage_type,
        display_inches, display_res_w, display_res_h, display_refresh_hz,
        display_panel_type, display_touch,
        battery_wh, weight_kg,
        usb_a_ports, usb_c_ports, has_thunderbolt, has_hdmi, has_sdcard, os
      ),
      images:laptop_images(url, alt_text, is_primary, sort_order),
      categories:laptop_categories(category:categories(slug))
    `)
    .in("slug", slugs);

  if (error) throw new AppError(500, "DB_ERROR", error.message);
  if (!data || data.length === 0) {
    throw new AppError(404, "NOT_FOUND", "No laptops found for the given slugs.");
  }

  const map = new Map(
    (data as unknown as DetailRow[]).map((r) => [r.slug, detailRowToFull(r)])
  );
  return slugs.map((s) => map.get(s)).filter((l): l is LaptopDetail => l !== undefined);
}
