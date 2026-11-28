# Technoryn — Data Quality & Verification Standards

This document establishes the editorial, architectural, and ethical standards for all hardware records in the Technoryn database.

---

## 1. Zero Guesswork Policy

1. **No Fabricated Specifications:** Every specification field (CPU clock speeds, RAM technology, panel refresh rate, TGP, weight, battery Wh) must originate from authoritative manufacturer documentation or certified regulatory filings (e.g. FCC, EnergyStar, PSREF, Ark, AMD Product Masters).
2. **Missing Data Handling:** If a manufacturer does not publish an exact metric (e.g. precise peak nits, specific panel response time, or exact TGP wattage), the database stores `NULL` or flags the field as `unverified`. It is never guessed or approximated.
3. **No Fabricated Benchmarks:** Performance figures and FPS numbers are never estimated without verifiable test runs under documented test suites. The "Will It Run?" engine clearly categorizes results as **"Requirements-based heuristic estimates"** rather than physical laboratory benchmarks.
4. **Verified OEM Source Links:** Every laptop record in Technoryn must feature at least one verified primary source link (OEM product page, technical manual, or official spec sheet) accessible via the UI.

---

## 2. Hardware Verification Workflow

```
[ OEM Specification Sheet / PSREF / Manual ]
                   ↓
    Extraction of Exact SKU / Model Code
                   ↓
  Cross-Verification with CPU & GPU Ark
                   ↓
  Entry into Database Seed Migration
                   ↓
  Assignment of Source Type & Verification Date
                   ↓
  Public Source Link Badge in UI
```

---

## 3. Database Schema Integrity

Hardware records adhere to the following strict relationships:
- `brands`: Authoritative OEM brand details (`id`, `slug`, `name`, `country`).
- `categories`: Hardware category taxonomy (`id`, `slug`, `label`).
- `laptops`: Model identity, release year, baseline MSRP, form factor, and lifecycle status.
- `laptop_specs`: Relational specification table enforcing numerical precision for display dimensions, battery capacity, weights, and clock frequencies.
- `laptop_sources`: Audit trail storing `source_type` (`manufacturer_spec`, `manual`, `regulatory`, etc.), authoritative URLs, verification status (`is_verified`), and verification timestamps (`verified_at`).
- `laptop_images`: Legitimate, high-fidelity manufacturer photography or neutral studio captures. Fallback metadata is retained strictly in `laptopMetadata.ts` with transparent attribution.

---

## 4. Current Hardware Coverage

- **Total Verified Configurations:** 52 Laptops (100% verified against manufacturer documentation)
- **Global OEMs Covered (10 Brands):** Apple, Dell, Lenovo, ASUS, HP, Acer, Razer, Microsoft, Framework, Samsung.
- **Hardware Categories:**
  - Ultrabooks & Thin/Light: 21 configurations
  - Creator & Mobile Workstations: 14 configurations
  - Gaming Laptops (Entry to Flagship): 13 configurations
  - Business & Enterprise Fleets: 8 configurations
  - Budget & Student Laptops: 9 configurations
- **Processor Architectures:**
  - Intel 7 / Intel 4 (Meteor Lake, Raptor Lake Refresh, Raptor Lake HX, Core Ultra 7/9)
  - AMD Zen 3, Zen 3+, Zen 4, Zen 5 (Ryzen 7000, 8000 Hawk Point, Strix Point Ryzen AI 300 series)
  - Apple Silicon M2, M3, M4, M4 Pro, M4 Max (TSMC 3nm & 5nm)
  - Qualcomm Oryon ARM64 (Snapdragon X Elite Copilot+ PC)
- **Graphics Subsystems:**
  - Dedicated: NVIDIA GeForce RTX 3050 (6GB), RTX 4050 (6GB), RTX 4060 (8GB), RTX 4070 (8GB), RTX 4080 (12GB), AMD Radeon RX 7700S Modular (8GB)
  - Integrated: Intel Iris Xe, Intel Arc Graphics (8-Xe), AMD Radeon 610M, 660M, 780M, 880M, Qualcomm Adreno X1-85, Apple 8/10/16/32-Core Unified GPUs
- **Display Technologies:**
  - OLED & Dynamic AMOLED 2X (Samsung, ASUS Lumina, Lenovo PureSight, Dell 3.5K/4K)
  - Mini-LED & Liquid Retina XDR (Apple, ASUS ROG Nebula HDR, Acer Predator, Razer Dual-Mode)
  - IPS & Low-Power Eyesafe (Dell, Lenovo ThinkPad, Framework 3:2, HP micro-edge)
- **100% Authoritative Source Traceability:**
  - All 52 configurations have corresponding entries in `server/src/services/laptopSourcesData.ts` and `laptop_sources` with direct OEM technical manual, PSREF, or Ark links.
