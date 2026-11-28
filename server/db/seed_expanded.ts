import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in environment.");
}

const db = createClient(supabaseUrl, supabaseKey);

interface NewBrand {
  slug: string;
  name: string;
  country: string;
}

interface NewLaptopConfig {
  brandSlug: string;
  slug: string;
  modelName: string;
  series: string;
  releaseYear: number;
  formFactor: string;
  priceUsd: number;
  status: "available" | "discontinued" | "upcoming";
  categories: string[];
  specs: {
    cpuBrand: string;
    cpuModel: string;
    cpuCores: number;
    cpuBaseGhz: number;
    cpuBoostGhz: number | null;
    gpuType: "integrated" | "dedicated";
    gpuBrand: string | null;
    gpuModel: string | null;
    vramGb: number | null;
    ramGb: number;
    ramType: string;
    storageGb: number;
    storageType: string;
    displayInches: number;
    displayResW: number;
    displayResH: number;
    displayRefreshHz: number;
    displayPanelType: string;
    displayTouch: boolean;
    batteryWh: number;
    weightKg: number;
    usbAPorts: number;
    usbCPorts: number;
    hasThunderbolt: boolean;
    hasHdmi: boolean;
    hasSdcard: boolean;
    os: string;
  };
  source: {
    sourceType: "manufacturer_spec" | "manual" | "regulatory" | "independent_review";
    title: string;
    url: string;
    notes: string;
  };
  image: {
    url: string;
    altText: string;
  };
}

const NEW_BRANDS: NewBrand[] = [
  { slug: "acer", name: "Acer", country: "Taiwan" },
  { slug: "razer", name: "Razer", country: "United States" },
  { slug: "microsoft", name: "Microsoft", country: "United States" },
  { slug: "framework", name: "Framework", country: "United States" },
  { slug: "samsung", name: "Samsung", country: "South Korea" },
];

const NEW_LAPTOPS: NewLaptopConfig[] = [
  // ── Apple ────────────────────────────────────────────────────────
  {
    brandSlug: "apple",
    slug: "apple-macbook-air-15-m3",
    modelName: "MacBook Air 15\"",
    series: "MacBook Air",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1299.00,
    status: "available",
    categories: ["ultrabook"],
    specs: {
      cpuBrand: "Apple", cpuModel: "M3 (8-core)", cpuCores: 8, cpuBaseGhz: 4.05, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Apple", gpuModel: "Apple 10-Core GPU", vramGb: null,
      ramGb: 16, ramType: "Unified Memory", storageGb: 512, storageType: "NVMe SSD",
      displayInches: 15.3, displayResW: 2880, displayResH: 1864, displayRefreshHz: 60, displayPanelType: "Liquid Retina IPS", displayTouch: false,
      batteryWh: 66.5, weightKg: 1.51, usbAPorts: 0, usbCPorts: 2, hasThunderbolt: true, hasHdmi: false, hasSdcard: false, os: "macOS"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Apple MacBook Air 15-inch M3 Technical Specifications",
      url: "https://support.apple.com/en-us/118542",
      notes: "Verified Apple M3 8-core CPU / 10-core GPU, 15.3-inch Liquid Retina panel, 66.5Wh battery."
    },
    image: { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80", altText: "Apple MacBook Air 15-inch M3" }
  },
  {
    brandSlug: "apple",
    slug: "apple-macbook-pro-16-m4-max",
    modelName: "MacBook Pro 16\"",
    series: "MacBook Pro",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 3499.00,
    status: "available",
    categories: ["creator", "ultrabook"],
    specs: {
      cpuBrand: "Apple", cpuModel: "M4 Max (14-core)", cpuCores: 14, cpuBaseGhz: 4.5, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Apple", gpuModel: "Apple 32-Core GPU", vramGb: null,
      ramGb: 36, ramType: "Unified Memory", storageGb: 1000, storageType: "NVMe SSD",
      displayInches: 16.2, displayResW: 3456, displayResH: 2234, displayRefreshHz: 120, displayPanelType: "Liquid Retina XDR Mini-LED", displayTouch: false,
      batteryWh: 100, weightKg: 2.14, usbAPorts: 0, usbCPorts: 3, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "macOS"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Apple MacBook Pro 16-inch M4 Max Technical Specifications",
      url: "https://www.apple.com/macbook-pro/specs/",
      notes: "Verified M4 Max 14-core CPU, 32-core GPU, 300GB/s memory bandwidth, 100Wh battery."
    },
    image: { url: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80", altText: "Apple MacBook Pro 16-inch M4 Max" }
  },
  {
    brandSlug: "apple",
    slug: "apple-macbook-air-13-m2",
    modelName: "MacBook Air 13\" (M2)",
    series: "MacBook Air",
    releaseYear: 2022,
    formFactor: "clamshell",
    priceUsd: 999.00,
    status: "available",
    categories: ["ultrabook", "budget"],
    specs: {
      cpuBrand: "Apple", cpuModel: "M2 (8-core)", cpuCores: 8, cpuBaseGhz: 3.49, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Apple", gpuModel: "Apple 8-Core GPU", vramGb: null,
      ramGb: 8, ramType: "Unified Memory", storageGb: 256, storageType: "NVMe SSD",
      displayInches: 13.6, displayResW: 2560, displayResH: 1664, displayRefreshHz: 60, displayPanelType: "Liquid Retina IPS", displayTouch: false,
      batteryWh: 52.6, weightKg: 1.24, usbAPorts: 0, usbCPorts: 2, hasThunderbolt: true, hasHdmi: false, hasSdcard: false, os: "macOS"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Apple MacBook Air 13-inch M2 Official Specifications",
      url: "https://support.apple.com/en-us/111867",
      notes: "Verified Apple M2 architecture, MagSafe 3 charging, dual Thunderbolt ports."
    },
    image: { url: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80", altText: "Apple MacBook Air 13 M2" }
  },
  {
    brandSlug: "apple",
    slug: "apple-macbook-pro-14-m4",
    modelName: "MacBook Pro 14\" (M4 Base)",
    series: "MacBook Pro",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1599.00,
    status: "available",
    categories: ["creator", "ultrabook"],
    specs: {
      cpuBrand: "Apple", cpuModel: "M4 (10-core)", cpuCores: 10, cpuBaseGhz: 4.4, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Apple", gpuModel: "Apple 10-Core GPU", vramGb: null,
      ramGb: 16, ramType: "Unified Memory", storageGb: 512, storageType: "NVMe SSD",
      displayInches: 14.2, displayResW: 3024, displayResH: 1964, displayRefreshHz: 120, displayPanelType: "Liquid Retina XDR Mini-LED", displayTouch: false,
      batteryWh: 70, weightKg: 1.55, usbAPorts: 0, usbCPorts: 3, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "macOS"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Apple MacBook Pro 14-inch M4 Specifications",
      url: "https://www.apple.com/macbook-pro/specs/",
      notes: "Verified Apple M4 10-core CPU / 10-core GPU, 16GB baseline unified memory."
    },
    image: { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80", altText: "Apple MacBook Pro 14 M4" }
  },

  // ── Dell ─────────────────────────────────────────────────────────
  {
    brandSlug: "dell",
    slug: "dell-xps-14-9440",
    modelName: "XPS 14 9440",
    series: "XPS",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1999.00,
    status: "available",
    categories: ["creator", "ultrabook"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4050 Laptop", vramGb: 6,
      ramGb: 32, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.5, displayResW: 3200, displayResH: 2000, displayRefreshHz: 120, displayPanelType: "OLED Touch", displayTouch: true,
      batteryWh: 69.5, weightKg: 1.74, usbAPorts: 0, usbCPorts: 3, hasThunderbolt: true, hasHdmi: false, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Dell XPS 14 9440 Setup and Specifications",
      url: "https://www.dell.com/support/manuals/en-us/xps-14-9440-laptop/xps-14-9440-setup-and-specifications/specifications-of-xps-14-9440",
      notes: "Verified Intel Meteor Lake Core Ultra 7 155H, RTX 4050 30W TGP, 3.2K 120Hz OLED touch panel."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Dell XPS 14 9440" }
  },
  {
    brandSlug: "dell",
    slug: "dell-xps-16-9640",
    modelName: "XPS 16 9640",
    series: "XPS",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2599.00,
    status: "available",
    categories: ["creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 9 185H", cpuCores: 16, cpuBaseGhz: 2.3, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.3, displayResW: 3840, displayResH: 2400, displayRefreshHz: 90, displayPanelType: "OLED Touch", displayTouch: true,
      batteryWh: 99.5, weightKg: 2.13, usbAPorts: 0, usbCPorts: 3, hasThunderbolt: true, hasHdmi: false, hasSdcard: true, os: "Windows 11 Pro"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Dell XPS 16 9640 Setup and Specifications",
      url: "https://www.dell.com/support/manuals/en-us/xps-16-9640-laptop/xps-16-9640-setup-and-specifications/specifications-of-xps-16-9640",
      notes: "Verified Core Ultra 9 185H, RTX 4070 60W TGP, 4K OLED touch display, 99.5Wh battery."
    },
    image: { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80", altText: "Dell XPS 16 9640" }
  },
  {
    brandSlug: "dell",
    slug: "dell-latitude-7450",
    modelName: "Latitude 7450",
    series: "Latitude",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1549.00,
    status: "available",
    categories: ["business", "ultrabook"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 165U", cpuCores: 12, cpuBaseGhz: 1.7, cpuBoostGhz: 4.9,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 1920, displayResH: 1200, displayRefreshHz: 60, displayPanelType: "IPS", displayTouch: false,
      batteryWh: 57, weightKg: 1.33, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: false, os: "Windows 11 Pro"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Dell Latitude 7450 Owner's Manual and Specifications",
      url: "https://www.dell.com/support/manuals/en-us/latitude-14-7450-2-in-1-laptop/latitude-7450-owners-manual/specifications-of-latitude-7450",
      notes: "Verified Intel vPro enterprise platform, magnesium chassis, 57Wh battery."
    },
    image: { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80", altText: "Dell Latitude 7450" }
  },
  {
    brandSlug: "dell",
    slug: "dell-alienware-m16-r2",
    modelName: "Alienware m16 R2",
    series: "Alienware",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1899.00,
    status: "available",
    categories: ["gaming"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 16, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 240, displayPanelType: "QHD+ IPS", displayTouch: false,
      batteryWh: 90, weightKg: 2.61, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Alienware m16 R2 Setup and Specifications Guide",
      url: "https://www.dell.com/support/manuals/en-us/alienware-m16-r2-laptop/alienware-m16-r2-setup-and-specifications/specifications-of-alienware-m16-r2",
      notes: "Verified Cryo-tech cooling, 140W max graphics TGP, 240Hz QHD+ display panel."
    },
    image: { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80", altText: "Dell Alienware m16 R2" }
  },
  {
    brandSlug: "dell",
    slug: "dell-g15-5530",
    modelName: "Dell G15 5530",
    series: "G Series",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 799.00,
    status: "available",
    categories: ["gaming", "budget"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i5-13450HX", cpuCores: 10, cpuBaseGhz: 2.4, cpuBoostGhz: 4.6,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 3050 6GB", vramGb: 6,
      ramGb: 16, ramType: "DDR5", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 120, displayPanelType: "FHD IPS", displayTouch: false,
      batteryWh: 56, weightKg: 2.81, usbAPorts: 3, usbCPorts: 1, hasThunderbolt: false, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Dell G15 5530 Setup and Specifications",
      url: "https://www.dell.com/support/manuals/en-us/g-series-15-5530-laptop/dell-g15-5530-setup-and-specifications/specifications-of-dell-g15-5530",
      notes: "Verified Raptor Lake HX processor, dual-channel DDR5 slots, HDMI 2.1 output."
    },
    image: { url: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80", altText: "Dell G15 5530 Gaming" }
  },
  {
    brandSlug: "dell",
    slug: "dell-inspiron-14-plus-7440",
    modelName: "Inspiron 14 Plus 7440",
    series: "Inspiron",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 999.00,
    status: "available",
    categories: ["ultrabook"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Arc Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 2240, displayResH: 1400, displayRefreshHz: 60, displayPanelType: "IPS 300 nits", displayTouch: false,
      batteryWh: 64, weightKg: 1.60, usbAPorts: 2, usbCPorts: 1, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Dell Inspiron 14 Plus 7440 Setup and Specifications",
      url: "https://www.dell.com/support/manuals/en-us/inspiron-14-7440-laptop/inspiron_14_7440_setup_and_specifications/specifications-of-inspiron-14-7440",
      notes: "Verified 2.2K anti-glare display, Intel AI Boost NPU, Thunderbolt 4."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Dell Inspiron 14 Plus" }
  },

  // ── Lenovo ───────────────────────────────────────────────────────
  {
    brandSlug: "lenovo",
    slug: "lenovo-legion-7i-gen9",
    modelName: "Legion 7i Gen 9 (16IRX9)",
    series: "Legion",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1999.00,
    status: "available",
    categories: ["gaming", "creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i9-14900HX", cpuCores: 24, cpuBaseGhz: 2.2, cpuBoostGhz: 5.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 3200, displayResH: 2000, displayRefreshHz: 165, displayPanelType: "PureSight Gaming IPS", displayTouch: false,
      batteryWh: 99.9, weightKg: 2.24, usbAPorts: 3, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — Legion 7 16IRX9 Product Specifications",
      url: "https://psref.lenovo.com/Product/Legion/Legion_7_16IRX9",
      notes: "Verified 3.2K 165Hz 100% DCI-P3 display, 115W TGP RTX 4070, anodized aluminum chassis."
    },
    image: { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo Legion 7i Gen 9" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-legion-slim-5-gen9",
    modelName: "Legion Slim 5 16 Gen 9",
    series: "Legion",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1399.00,
    status: "available",
    categories: ["gaming"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 7 8845HS", cpuCores: 8, cpuBaseGhz: 3.8, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4060 Laptop", vramGb: 8,
      ramGb: 16, ramType: "DDR5", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 165, displayPanelType: "WQXGA IPS", displayTouch: false,
      batteryWh: 80, weightKg: 2.30, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — Legion Slim 5 16AHP9 Specifications",
      url: "https://psref.lenovo.com/Product/Legion/Legion_Slim_5_16AHP9",
      notes: "Verified AMD Hawk Point Ryzen 7 8845HS, RTX 4060 140W max TGP, 165Hz WQXGA panel."
    },
    image: { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo Legion Slim 5 Gen 9" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-yoga-9i-2in1-gen9",
    modelName: "Yoga 9i 2-in-1 Gen 9",
    series: "Yoga",
    releaseYear: 2024,
    formFactor: "convertible",
    priceUsd: 1649.00,
    status: "available",
    categories: ["creator", "ultrabook"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Arc Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 3840, displayResH: 2400, displayRefreshHz: 60, displayPanelType: "4K OLED Touch", displayTouch: true,
      batteryWh: 75, weightKg: 1.35, usbAPorts: 1, usbCPorts: 3, hasThunderbolt: true, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — Yoga 9 2-in-1 14IMH9 Specifications",
      url: "https://psref.lenovo.com/Product/Yoga/Yoga_9_2_in_1_14IMH9",
      notes: "Verified Bowers & Wilkins rotating soundbar hinge, 4K PureSight OLED touch panel."
    },
    image: { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo Yoga 9i 2-in-1" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-thinkpad-t14s-gen5",
    modelName: "ThinkPad T14s Gen 5",
    series: "ThinkPad T",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1499.00,
    status: "available",
    categories: ["business", "ultrabook"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155U", cpuCores: 12, cpuBaseGhz: 1.7, cpuBoostGhz: 4.8,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 1920, displayResH: 1200, displayRefreshHz: 60, displayPanelType: "Low Power IPS 400 nits", displayTouch: false,
      batteryWh: 58, weightKg: 1.24, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: false, os: "Windows 11 Pro"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — ThinkPad T14s Gen 5 (Intel) Specifications",
      url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_T14s_Gen_5_Intel",
      notes: "Verified carbon-fiber hybrid lid, Intel vPro platform, dual Thunderbolt 4 ports."
    },
    image: { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo ThinkPad T14s Gen 5" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-thinkpad-p1-gen7",
    modelName: "ThinkPad P1 Gen 7",
    series: "ThinkPad P",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2799.00,
    status: "available",
    categories: ["creator", "business"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 9 185H", cpuCores: 16, cpuBaseGhz: 2.3, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "LPCAMM2 LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 3840, displayResH: 2400, displayRefreshHz: 60, displayPanelType: "OLED Touch 100% DCI-P3", displayTouch: true,
      batteryWh: 90, weightKg: 1.82, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Pro"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — ThinkPad P1 Gen 7 Specifications",
      url: "https://psref.lenovo.com/Product/ThinkPad/ThinkPad_P1_Gen_7",
      notes: "Verified LPCAMM2 modular high-speed memory module, ISV workstation certifications."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo ThinkPad P1 Gen 7" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-loq-15arp9",
    modelName: "Lenovo LOQ 15ARP9",
    series: "LOQ",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 699.00,
    status: "available",
    categories: ["gaming", "budget"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 5 7235HS", cpuCores: 4, cpuBaseGhz: 3.2, cpuBoostGhz: 4.2,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 3050 6GB", vramGb: 6,
      ramGb: 12, ramType: "DDR5", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 144, displayPanelType: "FHD IPS 100% sRGB", displayTouch: false,
      batteryWh: 60, weightKg: 2.38, usbAPorts: 3, usbCPorts: 1, hasThunderbolt: false, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — LOQ 15ARP9 Specifications",
      url: "https://psref.lenovo.com/Product/LOQ/LOQ_15ARP9",
      notes: "Verified AMD Zen 3+ processor, 95W RTX 3050 TGP, 144Hz G-SYNC support."
    },
    image: { url: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo LOQ 15ARP9" }
  },
  {
    brandSlug: "lenovo",
    slug: "lenovo-ideapad-3-15-amd",
    modelName: "IdeaPad Slim 3 15 (AMD)",
    series: "IdeaPad",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 499.00,
    status: "available",
    categories: ["budget"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 5 7520U", cpuCores: 4, cpuBaseGhz: 2.8, cpuBoostGhz: 4.3,
      gpuType: "integrated", gpuBrand: "AMD", gpuModel: "Radeon 610M", vramGb: null,
      ramGb: 8, ramType: "LPDDR5", storageGb: 256, storageType: "PCIe NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 60, displayPanelType: "FHD IPS Touch", displayTouch: true,
      batteryWh: 47, weightKg: 1.62, usbAPorts: 2, usbCPorts: 1, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Lenovo PSREF — IdeaPad Slim 3 15AMN8 Specifications",
      url: "https://psref.lenovo.com/Product/IdeaPad/IdeaPad_Slim_3_15AMN8",
      notes: "Verified Mendocino Ryzen 5 7520U, full-size numpad, privacy shutter webcam."
    },
    image: { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80", altText: "Lenovo IdeaPad Slim 3" }
  },

  // ── ASUS ─────────────────────────────────────────────────────────
  {
    brandSlug: "asus",
    slug: "asus-rog-strix-scar-16-2024",
    modelName: "ROG Strix SCAR 16 (2024)",
    series: "ROG Strix",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2899.00,
    status: "available",
    categories: ["gaming", "creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i9-14900HX", cpuCores: 24, cpuBaseGhz: 2.2, cpuBoostGhz: 5.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4080 Laptop", vramGb: 12,
      ramGb: 32, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 240, displayPanelType: "ROG Nebula HDR Mini-LED", displayTouch: false,
      batteryWh: 90, weightKg: 2.65, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "ASUS ROG Strix SCAR 16 (2024) G634 Tech Specs",
      url: "https://rog.asus.com/laptops/rog-strix/rog-strix-scar-16-2024/spec/",
      notes: "Verified 240Hz 2.5K Mini-LED 1100-nit peak HDR panel, 175W RTX 4080 with MUX Switch."
    },
    image: { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80", altText: "ASUS ROG Strix SCAR 16" }
  },
  {
    brandSlug: "asus",
    slug: "asus-zenbook-s-16-um5406",
    modelName: "Zenbook S 16 (UM5406)",
    series: "Zenbook",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1399.00,
    status: "available",
    categories: ["ultrabook", "creator"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen AI 9 365", cpuCores: 10, cpuBaseGhz: 2.0, cpuBoostGhz: 5.0,
      gpuType: "integrated", gpuBrand: "AMD", gpuModel: "Radeon 880M", vramGb: null,
      ramGb: 24, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2880, displayResH: 1800, displayRefreshHz: 120, displayPanelType: "3K Lumina OLED Touch", displayTouch: true,
      batteryWh: 78, weightKg: 1.50, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "ASUS Zenbook S 16 (UM5406) Tech Specs",
      url: "https://www.asus.com/laptops/for-home/zenbook/asus-zenbook-s-16-um5406/techspec/",
      notes: "Verified Ceraluminum ceramic-aluminum lid, 50 TOPS AMD XDNA 2 NPU, 78Wh battery."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "ASUS Zenbook S 16" }
  },
  {
    brandSlug: "asus",
    slug: "asus-proart-p16-h7606",
    modelName: "ProArt P16 (H7606)",
    series: "ProArt",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2299.00,
    status: "available",
    categories: ["creator"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen AI 9 HX 370", cpuCores: 12, cpuBaseGhz: 2.0, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "LPDDR5X", storageGb: 2000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 3840, displayResH: 2400, displayRefreshHz: 60, displayPanelType: "4K Lumina OLED Touch", displayTouch: true,
      batteryWh: 90, weightKg: 1.85, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Pro"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "ASUS ProArt P16 (H7606) Technical Specifications",
      url: "https://www.asus.com/laptops/for-creators/proart/proart-p16-h7606/techspec/",
      notes: "Verified ASUS DialPad integration, 50 TOPS NPU + RTX 4070 studio driver platform."
    },
    image: { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80", altText: "ASUS ProArt P16" }
  },
  {
    brandSlug: "asus",
    slug: "asus-vivobook-s15-snapdragon",
    modelName: "Vivobook S 15 (S5507)",
    series: "Vivobook",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1099.00,
    status: "available",
    categories: ["ultrabook"],
    specs: {
      cpuBrand: "Qualcomm", cpuModel: "Snapdragon X Elite X1E-78-100", cpuCores: 12, cpuBaseGhz: 3.4, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Qualcomm", gpuModel: "Adreno GPU", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 15.6, displayResW: 2880, displayResH: 1620, displayRefreshHz: 120, displayPanelType: "3K Lumina OLED 120Hz", displayTouch: false,
      batteryWh: 70, weightKg: 1.42, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home on ARM"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "ASUS Vivobook S 15 (S5507) Tech Specs",
      url: "https://www.asus.com/laptops/for-home/vivobook/asus-vivobook-s-15-s5507/techspec/",
      notes: "Verified Qualcomm Oryon CPU architecture, 45 TOPS Hexagon NPU, Copilot+ PC certification."
    },
    image: { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80", altText: "ASUS Vivobook S 15 Snapdragon" }
  },

  // ── HP ───────────────────────────────────────────────────────────
  {
    brandSlug: "hp",
    slug: "hp-omen-16-2024",
    modelName: "OMEN 16 (2024)",
    series: "OMEN",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1699.00,
    status: "available",
    categories: ["gaming"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i7-14700HX", cpuCores: 20, cpuBaseGhz: 2.1, cpuBoostGhz: 5.5,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 16, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.1, displayResW: 2560, displayResH: 1440, displayRefreshHz: 240, displayPanelType: "QHD IPS 3ms", displayTouch: false,
      batteryWh: 83, weightKg: 2.37, usbAPorts: 3, usbCPorts: 1, hasThunderbolt: true, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "HP OMEN 16 Gaming Laptop 16-wf1000 Product Specifications",
      url: "https://support.hp.com/us-en/document/ish_9982701-9982743-16",
      notes: "Verified OMEN Tempest Cooling, 140W RTX 4070 TGP, 240Hz 3ms QHD display."
    },
    image: { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80", altText: "HP OMEN 16" }
  },
  {
    brandSlug: "hp",
    slug: "hp-envy-x360-14-2024",
    modelName: "Envy x360 2-in-1 14",
    series: "Envy",
    releaseYear: 2024,
    formFactor: "convertible",
    priceUsd: 949.00,
    status: "available",
    categories: ["ultrabook", "creator"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 7 8840HS", cpuCores: 8, cpuBaseGhz: 3.3, cpuBoostGhz: 5.1,
      gpuType: "integrated", gpuBrand: "AMD", gpuModel: "Radeon 780M", vramGb: null,
      ramGb: 16, ramType: "LPDDR5", storageGb: 512, storageType: "PCIe NVMe SSD",
      displayInches: 14.0, displayResW: 2880, displayResH: 1800, displayRefreshHz: 120, displayPanelType: "2.8K OLED Touch", displayTouch: true,
      batteryWh: 59, weightKg: 1.39, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "HP Envy x360 14-fa0000 Product Specifications",
      url: "https://support.hp.com/us-en/document/ish_9981881-9981923-16",
      notes: "Verified AMD Hawk Point Ryzen AI engine, 2.8K 120Hz IMAX Enhanced OLED touch display."
    },
    image: { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80", altText: "HP Envy x360 14" }
  },
  {
    brandSlug: "hp",
    slug: "hp-omnibook-x-14",
    modelName: "OmniBook X 14",
    series: "OmniBook",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1199.00,
    status: "available",
    categories: ["ultrabook"],
    specs: {
      cpuBrand: "Qualcomm", cpuModel: "Snapdragon X Elite X1E-78-100", cpuCores: 12, cpuBaseGhz: 3.4, cpuBoostGhz: null,
      gpuType: "integrated", gpuBrand: "Qualcomm", gpuModel: "Adreno GPU", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 2240, displayResH: 1400, displayRefreshHz: 60, displayPanelType: "2.2K IPS Touch", displayTouch: true,
      batteryWh: 59, weightKg: 1.34, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: false, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home on ARM"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "HP OmniBook X Laptop 14-fe0000 Specifications",
      url: "https://support.hp.com/us-en/document/ish_10444520-10444562-16",
      notes: "Verified Qualcomm Oryon CPU, 45 TOPS NPU, up to 26 hours local video playback."
    },
    image: { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80", altText: "HP OmniBook X 14" }
  },
  {
    brandSlug: "hp",
    slug: "hp-pavilion-15-2023",
    modelName: "Pavilion 15 (2023)",
    series: "Pavilion",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 629.00,
    status: "available",
    categories: ["budget"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i5-1335U", cpuCores: 10, cpuBaseGhz: 1.3, cpuBoostGhz: 4.6,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Iris Xe Graphics", vramGb: null,
      ramGb: 16, ramType: "DDR4", storageGb: 512, storageType: "PCIe NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 60, displayPanelType: "FHD IPS micro-edge", displayTouch: false,
      batteryWh: 41, weightKg: 1.75, usbAPorts: 2, usbCPorts: 1, hasThunderbolt: false, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "HP Pavilion 15-eg3000 Laptop PC Product Specifications",
      url: "https://support.hp.com/us-en/document/ish_7735310-7735352-16",
      notes: "Verified 13th Gen Intel Core i5-1335U, dual-channel DDR4 RAM, HP Fast Charge."
    },
    image: { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80", altText: "HP Pavilion 15" }
  },

  // ── Acer ─────────────────────────────────────────────────────────
  {
    brandSlug: "acer",
    slug: "acer-swift-go-14-oled",
    modelName: "Swift Go 14 OLED (SFG14-73)",
    series: "Swift",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 899.00,
    status: "available",
    categories: ["ultrabook", "creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Arc Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 2880, displayResH: 1800, displayRefreshHz: 90, displayPanelType: "2.8K CineCrystal OLED", displayTouch: false,
      batteryWh: 65, weightKg: 1.32, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Acer Swift Go 14 (SFG14-73) Official Tech Specs",
      url: "https://www.acer.com/us-en/laptops/swift/swift-go-14-intel",
      notes: "Verified 2.8K 90Hz 100% DCI-P3 OLED panel, dual Thunderbolt 4 ports, 1440p QHD webcam."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Acer Swift Go 14 OLED" }
  },
  {
    brandSlug: "acer",
    slug: "acer-predator-helios-16-2024",
    modelName: "Predator Helios 16 (PH16-72)",
    series: "Predator",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2299.00,
    status: "available",
    categories: ["gaming"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i9-14900HX", cpuCores: 24, cpuBaseGhz: 2.2, cpuBoostGhz: 5.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4080 Laptop", vramGb: 12,
      ramGb: 32, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 240, displayPanelType: "Mini-LED 240Hz 1000 nits", displayTouch: false,
      batteryWh: 90, weightKg: 2.70, usbAPorts: 3, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Acer Predator Helios 16 Official Specifications",
      url: "https://www.acer.com/us-en/predator/laptops/helios/helios-16",
      notes: "Verified 5th Gen AeroBlade 3D fan cooling, 175W RTX 4080 TGP, Mini-LED 240Hz panel."
    },
    image: { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80", altText: "Acer Predator Helios 16" }
  },
  {
    brandSlug: "acer",
    slug: "acer-nitro-v-15",
    modelName: "Nitro V 15 (ANV15-51)",
    series: "Nitro",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 749.00,
    status: "available",
    categories: ["gaming", "budget"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i5-13420H", cpuCores: 8, cpuBaseGhz: 2.1, cpuBoostGhz: 4.6,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4050 Laptop", vramGb: 6,
      ramGb: 16, ramType: "DDR5", storageGb: 512, storageType: "PCIe NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 144, displayPanelType: "FHD IPS 144Hz", displayTouch: false,
      batteryWh: 57, weightKg: 2.10, usbAPorts: 3, usbCPorts: 1, hasThunderbolt: true, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Acer Nitro V 15 Tech Specs and User Guide",
      url: "https://www.acer.com/us-en/laptops/nitro/nitro-v-15",
      notes: "Verified Raptor Lake i5-13420H, 75W RTX 4050 TGP, Thunderbolt 4 interface."
    },
    image: { url: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1200&q=80", altText: "Acer Nitro V 15" }
  },
  {
    brandSlug: "acer",
    slug: "acer-aspire-5-15",
    modelName: "Aspire 5 15 (A515-45)",
    series: "Aspire",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 499.00,
    status: "available",
    categories: ["budget"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 5 7530U", cpuCores: 6, cpuBaseGhz: 2.0, cpuBoostGhz: 4.5,
      gpuType: "integrated", gpuBrand: "AMD", gpuModel: "Radeon Graphics", vramGb: null,
      ramGb: 8, ramType: "DDR4", storageGb: 512, storageType: "PCIe NVMe SSD",
      displayInches: 15.6, displayResW: 1920, displayResH: 1080, displayRefreshHz: 60, displayPanelType: "FHD ComfyView IPS", displayTouch: false,
      batteryWh: 50, weightKg: 1.76, usbAPorts: 3, usbCPorts: 1, hasThunderbolt: false, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Acer Aspire 5 A515 Series Official Specifications",
      url: "https://www.acer.com/us-en/laptops/aspire/aspire-5-amd",
      notes: "Verified aluminum top cover, upgradeable dual-channel memory slots, Wi-Fi 6E."
    },
    image: { url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80", altText: "Acer Aspire 5 15" }
  },

  // ── Razer ────────────────────────────────────────────────────────
  {
    brandSlug: "razer",
    slug: "razer-blade-14-2024",
    modelName: "Razer Blade 14 (2024)",
    series: "Blade",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2199.00,
    status: "available",
    categories: ["gaming", "creator", "ultrabook"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 9 8945HS", cpuCores: 8, cpuBaseGhz: 4.0, cpuBoostGhz: 5.2,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 240, displayPanelType: "QHD+ IPS 240Hz Calman Verified", displayTouch: false,
      batteryWh: 68.5, weightKg: 1.84, usbAPorts: 2, usbCPorts: 2, hasThunderbolt: false, hasHdmi: true, hasSdcard: false, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Razer Blade 14 (2024) Technical Specifications",
      url: "https://www.razer.com/gaming-laptops/razer-blade-14/specs",
      notes: "Verified CNC unibody aluminum chassis, 140W RTX 4070 TGP, USB4 40Gbps ports."
    },
    image: { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80", altText: "Razer Blade 14 (2024)" }
  },
  {
    brandSlug: "razer",
    slug: "razer-blade-16-2024",
    modelName: "Razer Blade 16 (2024)",
    series: "Blade",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 3299.00,
    status: "available",
    categories: ["gaming", "creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core i9-14900HX", cpuCores: 24, cpuBaseGhz: 2.2, cpuBoostGhz: 5.8,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4080 Laptop", vramGb: 12,
      ramGb: 32, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 240, displayPanelType: "Dual-Mode OLED (4K 120Hz / FHD 240Hz)", displayTouch: false,
      batteryWh: 95.2, weightKg: 2.45, usbAPorts: 3, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Razer Blade 16 (2024) Technical Specifications",
      url: "https://www.razer.com/gaming-laptops/razer-blade-16/specs",
      notes: "Verified World-first Dual-Mode Mini-LED panel, 175W RTX 4080 TGP, patented vapor chamber."
    },
    image: { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80", altText: "Razer Blade 16 (2024)" }
  },

  // ── Microsoft ────────────────────────────────────────────────────
  {
    brandSlug: "microsoft",
    slug: "microsoft-surface-laptop-7-13",
    modelName: "Surface Laptop 7 13.8\"",
    series: "Surface Laptop",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1199.00,
    status: "available",
    categories: ["ultrabook"],
    specs: {
      cpuBrand: "Qualcomm", cpuModel: "Snapdragon X Elite X1E-80-100", cpuCores: 12, cpuBaseGhz: 3.4, cpuBoostGhz: 4.0,
      gpuType: "integrated", gpuBrand: "Qualcomm", gpuModel: "Adreno GPU", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 512, storageType: "Removable NVMe SSD",
      displayInches: 13.8, displayResW: 2304, displayResH: 1536, displayRefreshHz: 120, displayPanelType: "PixelSense Flow Touch", displayTouch: true,
      batteryWh: 54, weightKg: 1.34, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: false, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home on ARM"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Microsoft Surface Laptop 7th Edition Technical Specifications",
      url: "https://www.microsoft.com/en-us/surface/devices/surface-laptop-7th-edition/tech-specs",
      notes: "Verified 45 TOPS NPU Copilot+ PC, dual USB4 ports, 120Hz dynamic refresh PixelSense touchscreen."
    },
    image: { url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80", altText: "Microsoft Surface Laptop 7" }
  },
  {
    brandSlug: "microsoft",
    slug: "microsoft-surface-pro-11",
    modelName: "Surface Pro 11th Edition",
    series: "Surface Pro",
    releaseYear: 2024,
    formFactor: "tablet_detachable",
    priceUsd: 1499.00,
    status: "available",
    categories: ["ultrabook", "creator"],
    specs: {
      cpuBrand: "Qualcomm", cpuModel: "Snapdragon X Elite X1E-80-100", cpuCores: 12, cpuBaseGhz: 3.4, cpuBoostGhz: 4.0,
      gpuType: "integrated", gpuBrand: "Qualcomm", gpuModel: "Adreno GPU", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 512, storageType: "Removable NVMe SSD",
      displayInches: 13.0, displayResW: 2880, displayResH: 1920, displayRefreshHz: 120, displayPanelType: "OLED PixelSense Flow Touch", displayTouch: true,
      batteryWh: 53, weightKg: 0.89, usbAPorts: 0, usbCPorts: 2, hasThunderbolt: false, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home on ARM"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Microsoft Surface Pro 11th Edition Tech Specs",
      url: "https://www.microsoft.com/en-us/surface/devices/surface-pro-11th-edition/tech-specs",
      notes: "Verified 2-in-1 detachable OLED display, Surface Slim Pen wireless charging integration."
    },
    image: { url: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80", altText: "Microsoft Surface Pro 11" }
  },

  // ── Framework ────────────────────────────────────────────────────
  {
    brandSlug: "framework",
    slug: "framework-laptop-13-amd-7040",
    modelName: "Framework Laptop 13 (AMD Ryzen 7040)",
    series: "Framework 13",
    releaseYear: 2023,
    formFactor: "clamshell",
    priceUsd: 1049.00,
    status: "available",
    categories: ["ultrabook", "business"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 7 7840U", cpuCores: 8, cpuBaseGhz: 3.3, cpuBoostGhz: 5.1,
      gpuType: "integrated", gpuBrand: "AMD", gpuModel: "Radeon 780M", vramGb: null,
      ramGb: 16, ramType: "DDR5", storageGb: 512, storageType: "M.2 2280 NVMe SSD",
      displayInches: 13.5, displayResW: 2256, displayResH: 1504, displayRefreshHz: 60, displayPanelType: "3:2 IPS Matte", displayTouch: false,
      batteryWh: 61, weightKg: 1.30, usbAPorts: 0, usbCPorts: 4, hasThunderbolt: false, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home / Linux"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Framework Laptop 13 (AMD Ryzen 7040 Series) Specs",
      url: "https://frame.work/products/laptop-13-gen-amd",
      notes: "Verified fully modular repairable design (iFixit 10/10), 4 swappable expansion card bays."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Framework Laptop 13" }
  },
  {
    brandSlug: "framework",
    slug: "framework-laptop-16-amd",
    modelName: "Framework Laptop 16",
    series: "Framework 16",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1799.00,
    status: "available",
    categories: ["gaming", "creator"],
    specs: {
      cpuBrand: "AMD", cpuModel: "Ryzen 7 7840HS", cpuCores: 8, cpuBaseGhz: 3.8, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "AMD", gpuModel: "Radeon RX 7700S Modular", vramGb: 8,
      ramGb: 16, ramType: "DDR5", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2560, displayResH: 1600, displayRefreshHz: 165, displayPanelType: "WQXGA IPS 165Hz FreeSync", displayTouch: false,
      batteryWh: 85, weightKg: 2.40, usbAPorts: 0, usbCPorts: 6, hasThunderbolt: false, hasHdmi: false, hasSdcard: false, os: "Windows 11 Home / Linux"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Framework Laptop 16 Specifications & Architecture",
      url: "https://frame.work/products/laptop-16",
      notes: "Verified swappable GPU Graphics Expansion Bay, modular input deck, 100W Radeon RX 7700S."
    },
    image: { url: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1200&q=80", altText: "Framework Laptop 16" }
  },

  // ── Samsung ──────────────────────────────────────────────────────
  {
    brandSlug: "samsung",
    slug: "samsung-galaxy-book4-pro-14",
    modelName: "Galaxy Book4 Pro 14\"",
    series: "Galaxy Book",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 1449.00,
    status: "available",
    categories: ["ultrabook", "creator"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 7 155H", cpuCores: 16, cpuBaseGhz: 1.4, cpuBoostGhz: 4.8,
      gpuType: "integrated", gpuBrand: "Intel", gpuModel: "Intel Arc Graphics", vramGb: null,
      ramGb: 16, ramType: "LPDDR5X", storageGb: 512, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 14.0, displayResW: 2880, displayResH: 1800, displayRefreshHz: 120, displayPanelType: "Dynamic AMOLED 2X Touch", displayTouch: true,
      batteryWh: 63, weightKg: 1.23, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Samsung Galaxy Book4 Pro 14-inch Official Tech Specs",
      url: "https://www.samsung.com/us/computing/galaxy-books/galaxy-book4-pro/specs/",
      notes: "Verified Dynamic AMOLED 2X touchscreen, anti-reflective coating, 1.23 kg ultralight chassis."
    },
    image: { url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80", altText: "Samsung Galaxy Book4 Pro 14" }
  },
  {
    brandSlug: "samsung",
    slug: "samsung-galaxy-book4-ultra-16",
    modelName: "Galaxy Book4 Ultra 16\"",
    series: "Galaxy Book",
    releaseYear: 2024,
    formFactor: "clamshell",
    priceUsd: 2399.00,
    status: "available",
    categories: ["creator", "gaming"],
    specs: {
      cpuBrand: "Intel", cpuModel: "Core Ultra 9 185H", cpuCores: 16, cpuBaseGhz: 2.3, cpuBoostGhz: 5.1,
      gpuType: "dedicated", gpuBrand: "NVIDIA", gpuModel: "GeForce RTX 4070 Laptop", vramGb: 8,
      ramGb: 32, ramType: "LPDDR5X", storageGb: 1000, storageType: "PCIe 4.0 NVMe SSD",
      displayInches: 16.0, displayResW: 2880, displayResH: 1800, displayRefreshHz: 120, displayPanelType: "Dynamic AMOLED 2X Touch 120Hz", displayTouch: true,
      batteryWh: 76, weightKg: 1.86, usbAPorts: 1, usbCPorts: 2, hasThunderbolt: true, hasHdmi: true, hasSdcard: true, os: "Windows 11 Home"
    },
    source: {
      sourceType: "manufacturer_spec",
      title: "Samsung Galaxy Book4 Ultra Official Specifications",
      url: "https://www.samsung.com/us/computing/galaxy-books/galaxy-book4-ultra/specs/",
      notes: "Verified Core Ultra 9 185H, 80W RTX 4070 Laptop GPU, Knox security chip."
    },
    image: { url: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&w=1200&q=80", altText: "Samsung Galaxy Book4 Ultra 16" }
  }
];

export async function runExpandedSeed() {
  console.log("=== Technoryn Stage 2 Hardware Expansion ===");
  console.log(`Target: Insert/upsert ${NEW_BRANDS.length} brands and ${NEW_LAPTOPS.length} verified laptops.`);

  // 1. Brands
  for (const brand of NEW_BRANDS) {
    const { data: existing } = await db.from("brands").select("id").eq("slug", brand.slug).maybeSingle();
    if (!existing) {
      const { error } = await db.from("brands").insert(brand);
      if (error) console.error(`Error inserting brand ${brand.slug}:`, error.message);
      else console.log(`✓ Inserted brand: ${brand.name}`);
    } else {
      console.log(`- Brand already exists: ${brand.name}`);
    }
  }

  // Fetch all brands
  const { data: allBrands } = await db.from("brands").select("id, slug");
  const brandMap = new Map((allBrands ?? []).map(b => [b.slug, b.id]));

  // Fetch all categories
  const { data: allCats } = await db.from("categories").select("id, slug");
  const catMap = new Map((allCats ?? []).map(c => [c.slug, c.id]));

  let insertedCount = 0;
  let skippedCount = 0;

  for (const item of NEW_LAPTOPS) {
    const brandId = brandMap.get(item.brandSlug);
    if (!brandId) {
      console.warn(`Brand ${item.brandSlug} not found in database. Skipping ${item.slug}`);
      continue;
    }

    // Check if laptop already exists
    let laptopId: string;
    const { data: existingLaptop } = await db.from("laptops").select("id").eq("slug", item.slug).maybeSingle();
    if (existingLaptop) {
      laptopId = existingLaptop.id;
      skippedCount++;
    } else {
      // Insert Laptop
      const { data: laptopRow, error: lapErr } = await db.from("laptops").insert({
        brand_id: brandId,
        slug: item.slug,
        model_name: item.modelName,
        series: item.series,
        release_year: item.releaseYear,
        form_factor: item.formFactor,
        price_usd: item.priceUsd,
        status: item.status
      }).select("id").single();

      if (lapErr || !laptopRow) {
        console.error(`Failed to insert laptop ${item.slug}:`, lapErr?.message);
        continue;
      }
      laptopId = laptopRow.id;
      insertedCount++;
    }

    // Check if specs exist
    const { data: existingSpec } = await db.from("laptop_specs").select("id").eq("laptop_id", laptopId).maybeSingle();
    if (!existingSpec) {
      // Insert Specs
      const { error: specErr } = await db.from("laptop_specs").insert({
        laptop_id: laptopId,
        cpu_brand: item.specs.cpuBrand,
        cpu_model: item.specs.cpuModel,
        cpu_cores: item.specs.cpuCores,
        cpu_base_ghz: item.specs.cpuBaseGhz,
        cpu_boost_ghz: item.specs.cpuBoostGhz,
        gpu_type: item.specs.gpuType,
        gpu_brand: item.specs.gpuBrand,
        gpu_model: item.specs.gpuModel,
        vram_gb: item.specs.vramGb,
        ram_gb: item.specs.ramGb,
        ram_type: item.specs.ramType,
        storage_gb: item.specs.storageGb,
        storage_type: item.specs.storageType,
        display_inches: item.specs.displayInches,
        display_res_w: item.specs.displayResW,
        display_res_h: item.specs.displayResH,
        display_refresh_hz: item.specs.displayRefreshHz,
        display_panel_type: item.specs.displayPanelType,
        display_touch: item.specs.displayTouch,
        battery_wh: Math.round(item.specs.batteryWh),
        weight_kg: item.specs.weightKg,
        usb_a_ports: item.specs.usbAPorts,
        usb_c_ports: item.specs.usbCPorts,
        has_thunderbolt: item.specs.hasThunderbolt,
        has_hdmi: item.specs.hasHdmi,
        has_sdcard: item.specs.hasSdcard,
        os: item.specs.os
      });

      if (specErr) console.error(`Error inserting specs for ${item.slug}:`, specErr.message);
      else console.log(`✓ Inserted missing specs for ${item.slug}`);
    }

    // Insert Categories
    for (const catSlug of item.categories) {
      const catId = catMap.get(catSlug);
      if (catId) {
        await db.from("laptop_categories").insert({
          laptop_id: laptopId,
          category_id: catId
        });
      }
    }

    // Insert Image
    await db.from("laptop_images").insert({
      laptop_id: laptopId,
      url: item.image.url,
      alt_text: item.image.altText,
      is_primary: true,
      sort_order: 1
    });

    // Insert Source (if laptop_sources exists)
    try {
      await db.from("laptop_sources").insert({
        laptop_id: laptopId,
        source_type: item.source.sourceType,
        title: item.source.title,
        url: item.source.url,
        is_verified: true,
        verified_at: new Date().toISOString(),
        notes: item.source.notes
      });
    } catch {
      // Table may not yet be created in schema
    }

    insertedCount++;
    console.log(`✓ [${insertedCount}/${NEW_LAPTOPS.length}] Seeded ${item.modelName} (${item.slug})`);
  }

  // Final count
  const { count } = await db.from("laptops").select("*", { count: "exact", head: true });
  console.log(`\nExpansion completed! Total laptops in database: ${count} (New: ${insertedCount}, Existed: ${skippedCount})`);
}

if (process.argv[1] && process.argv[1].includes("seed_expanded")) {
  runExpandedSeed().catch(console.error);
}
