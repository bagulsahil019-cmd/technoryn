import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { trackEvent } from "./lib/analytics";
import { useCurrency } from "./context/CurrencyContext";
import CurrencySelector from "./components/CurrencySelector";
import {
  useLaptops,
  useLaptopDetail,
  useLaptopCompare,
  useBrands,
  useFilterOptions,
  useEcommerceListings,
  useEcommerceListing,
} from "./lib/queries";
import {
  adaptLaptopSummary,
  adaptLaptopDetail,
  type AdaptedLaptop,
} from "./lib/laptopAdapter";
import type { LaptopSource } from "@technoryn/shared";
import { SeoMeta } from "./components/SeoMeta";
import Loader from "./components/Loader";
import { NotFoundView } from "./components/Animated404Face";
import { BrandMark } from "./components/BrandLogo";
import FpsGauge from "./components/FpsGauge";
import UnderlineButton from "./components/UnderlineButton";
import {
  WORKLOADS_DATABASE,
  evaluateCompatibility,
  type WorkloadCategory,
} from "./lib/compatibilityEngine";
import { LAPTOP_HARDWARE_METADATA } from "./lib/laptopMetadata";

type Page = "home" | "laptops" | "details" | "compare" | "run" | "hardware" | "articles" | "notfound";

const PAGE_PATHS: Record<Page, string> = {
  home: "/",
  laptops: "/laptops",
  details: "/laptops",
  compare: "/compare",
  run: "/will-it-run",
  hardware: "/hardware",
  articles: "/explained",
  notfound: "/404",
};

function shouldHandleClientNav(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}

export type Laptop = {
  id?: string;
  slug: string;
  brand: string;
  name: string;
  eyebrow: string;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  display: string;
  price: number;
  tone: string;
  image?: string;
  oemCode?: string;
  cpuArch?: string;
  gpuArch?: string;
  sources?: LaptopSource[];
  rawSummary?: any;
  rawDetail?: any;
};

const laptops: Laptop[] = [
  {
    slug: "apple-macbook-air-13-m3",
    brand: "Apple",
    name: "MacBook Air 13-inch (M3)",
    eyebrow: "2024 · 13.6-inch",
    cpu: "Apple M3 · 8-core",
    gpu: "Apple M3 · 10-core GPU",
    ram: "16 GB unified",
    storage: "512 GB SSD",
    display: "2560 × 1664 · 60 Hz",
    price: 1299,
    tone: "#d9d9d6",
    image: "/images/laptops/macbook-air-m3.jpg",
    oemCode: "A3113",
    cpuArch: "Apple Silicon 3nm // 100GB/s",
    gpuArch: "10-Core Apple GPU // Hardware AV1",
  },
  {
    slug: "apple-macbook-pro-14-m4-pro",
    brand: "Apple",
    name: "MacBook Pro 14 (M4 Pro)",
    eyebrow: "2024 · 14.2-inch",
    cpu: "Apple M4 Pro · 14-core",
    gpu: "Apple M4 Pro · 20-core GPU",
    ram: "24 GB unified",
    storage: "1 TB SSD",
    display: "3024 × 1964 · 120 Hz ProMotion",
    price: 1999,
    tone: "#2b2b2b",
    image: "/images/laptops/macbook-pro-14-m4.jpg",
    oemCode: "A2992-M4",
    cpuArch: "TSMC 3nm (N3E) // 273GB/s",
    gpuArch: "16-Core GPU // Dynamic Caching RT",
  },
  {
    slug: "dell-xps-13-9340-2024",
    brand: "Dell",
    name: "XPS 13 9340 (2024)",
    eyebrow: "2024 · 13.4-inch",
    cpu: "Core Ultra 7 155H",
    gpu: "Intel Arc 8-core",
    ram: "16 GB LPDDR5x",
    storage: "512 GB PCIe 4.0",
    display: "1920 × 1200 · 120 Hz",
    price: 1299,
    tone: "#c9c8c5",
    image: "/images/laptops/dell-xps-16-real.jpg",
    oemCode: "9340-MTL",
    cpuArch: "Intel 4 (7nm) // 28W Meteor Lake",
    gpuArch: "Intel Arc 8-Xe Cores // XeSS",
  },
  {
    slug: "dell-xps-15-9530",
    brand: "Dell",
    name: "XPS 15 9530",
    eyebrow: "2023 · 15.6-inch",
    cpu: "Core i7-13700H",
    gpu: "GeForce RTX 4060",
    ram: "32 GB DDR5",
    storage: "1 TB PCIe 4.0",
    display: "3456 × 2160 · 60 Hz 3.5K OLED",
    price: 2199,
    tone: "#a8a8aa",
    image: "/images/laptops/dell-xps-15-9530-real.jpg",
    oemCode: "9530-RPL",
    cpuArch: "Intel 7 (10nm) // 45W Raptor Lake",
    gpuArch: "RTX 4060 8GB // Ada Lovelace 50W",
  },
  {
    slug: "dell-inspiron-15-3535",
    brand: "Dell",
    name: "Inspiron 15 3535",
    eyebrow: "2023 · 15.6-inch",
    cpu: "Ryzen 5 7530U",
    gpu: "Radeon RX Vega 7",
    ram: "16 GB DDR4",
    storage: "512 GB SSD",
    display: "1920 × 1080 · 120 Hz",
    price: 549,
    tone: "#2b2b2b",
    image: "/images/laptops/dell-xps-new.jpg",
    oemCode: "3535-BAR",
    cpuArch: "TSMC 7nm // 15W Barcelo Zen 3",
    gpuArch: "Radeon RX Vega 7 Cores",
  },
  {
    slug: "lenovo-thinkpad-x1-carbon-gen12",
    brand: "Lenovo",
    name: "ThinkPad X1 Carbon Gen 12",
    eyebrow: "2024 · 14-inch",
    cpu: "Core Ultra 7 155U",
    gpu: "Intel Graphics",
    ram: "32 GB LPDDR5x",
    storage: "1 TB PCIe 4.0",
    display: "2880 × 1800 · 120 Hz",
    price: 1899,
    tone: "#24272a",
    image: "/images/laptops/thinkpad.jpg",
    oemCode: "21KC-MTL",
    cpuArch: "Intel 4 // 15W Enterprise vPro NPU",
    gpuArch: "Intel Arc 4-Xe Cores",
  },
  {
    slug: "lenovo-thinkpad-e14-gen6-amd",
    brand: "Lenovo",
    name: "ThinkPad E14 Gen 6 (AMD)",
    eyebrow: "2024 · 14-inch",
    cpu: "Ryzen 7 7735HS",
    gpu: "Radeon 680M",
    ram: "16 GB DDR5",
    storage: "512 GB SSD",
    display: "1920 × 1200 · 60 Hz",
    price: 849,
    tone: "#3a3a3a",
    image: "/images/laptops/thinkpad.jpg",
    oemCode: "21M3-ZEN",
    cpuArch: "TSMC 6nm // 35W Rembrandt-R Zen 3+",
    gpuArch: "RDNA 2 12 CUs // FSR 3",
  },
  {
    slug: "lenovo-ideapad-slim5-gen9",
    brand: "Lenovo",
    name: "IdeaPad Slim 5 Gen 9",
    eyebrow: "2024 · 14-inch",
    cpu: "Ryzen 7 8745HS",
    gpu: "Radeon 780M",
    ram: "16 GB LPDDR5x",
    storage: "512 GB SSD",
    display: "1920 × 1200 · 60 Hz IPS",
    price: 649,
    tone: "#d0d0d5",
    image: "/images/laptops/lenovo-yoga-9i-real.jpg",
    oemCode: "83DB-HAWK",
    cpuArch: "TSMC 4nm // 45W Hawk Point Zen 4",
    gpuArch: "Radeon 780M 12 RDNA 3 Cores",
  },
  {
    slug: "asus-rog-zephyrus-g14-2024",
    brand: "ASUS",
    name: "ROG Zephyrus G14 (2024)",
    eyebrow: "GA403 · 14-inch",
    cpu: "Ryzen 9 8945HS",
    gpu: "GeForce RTX 4070",
    ram: "32 GB LPDDR5x",
    storage: "1 TB PCIe 4.0",
    display: "2880 × 1800 · 120 Hz OLED",
    price: 1999,
    tone: "#e8e8e5",
    image: "/images/laptops/asus-rog-g14-real.jpg",
    oemCode: "GA403UI",
    cpuArch: "TSMC 4nm // 45W Hawk Point Zen 4",
    gpuArch: "RTX 4070 8GB // 90W TGP Ada Lovelace",
  },
  {
    slug: "asus-zenbook-14-oled-2024",
    brand: "ASUS",
    name: "ZenBook 14 OLED UX3405",
    eyebrow: "2024 · 14-inch",
    cpu: "Core Ultra 7 155H",
    gpu: "Intel Arc Graphics",
    ram: "16 GB LPDDR5x",
    storage: "1 TB SSD",
    display: "2880 × 1800 · 120 Hz OLED",
    price: 1049,
    tone: "#1c2438",
    image: "/images/laptops/asus-zenbook-14-real.jpg",
    oemCode: "UX3405MA",
    cpuArch: "Intel 4 // 28W Meteor Lake with NPU",
    gpuArch: "Intel Arc 8-Xe Cores // XeSS",
  },
  {
    slug: "asus-tuf-gaming-a15-2024",
    brand: "ASUS",
    name: "TUF Gaming A15 (2024)",
    eyebrow: "2024 · 15.6-inch",
    cpu: "Ryzen 7 7735HS",
    gpu: "GeForce RTX 4060",
    ram: "16 GB DDR5",
    storage: "1 TB SSD",
    display: "1920 × 1080 · 144 Hz",
    price: 1099,
    tone: "#2e3033",
    image: "/images/laptops/asus-tuf-a15-real.jpg",
    oemCode: "FA507NV",
    cpuArch: "TSMC 6nm // 35W Rembrandt-R Zen 3+",
    gpuArch: "RTX 4060 8GB // 140W Max TGP",
  },
  {
    slug: "asus-vivobook-15-2024",
    brand: "ASUS",
    name: "VivoBook 15 (2024)",
    eyebrow: "2024 · 15.6-inch",
    cpu: "Core i5-1335U",
    gpu: "Intel Iris Xe",
    ram: "16 GB DDR4",
    storage: "512 GB SSD",
    display: "1920 × 1080 · 60 Hz",
    price: 599,
    tone: "#c0c0c5",
    image: "/images/laptops/asus-zenbook-14-real.jpg",
    oemCode: "X1504VA",
    cpuArch: "Intel 7 // 15W Raptor Lake 10C/12T",
    gpuArch: "Intel Iris Xe 80 EUs",
  },
  {
    slug: "hp-spectre-x360-14-2024",
    brand: "HP",
    name: "Spectre x360 14 (2024)",
    eyebrow: "2024 · 14-inch 2-in-1",
    cpu: "Core Ultra 7 155H",
    gpu: "Intel Arc Graphics",
    ram: "16 GB LPDDR5x",
    storage: "1 TB SSD",
    display: "2880 × 1800 · 120 Hz 2.8K OLED Touch",
    price: 1599,
    tone: "#1a1f2c",
    image: "/images/laptops/hp-spectre-x360-real.jpg",
    oemCode: "14-eu0000",
    cpuArch: "Intel 4 // 28W Meteor Lake EVO",
    gpuArch: "Intel Arc 8-Xe Cores // XeSS AI",
  },
  {
    slug: "hp-elitebook-840-g11",
    brand: "HP",
    name: "EliteBook 840 G11",
    eyebrow: "2024 · 14-inch",
    cpu: "Core Ultra 7 165U vPro",
    gpu: "Intel Graphics",
    ram: "32 GB DDR5",
    storage: "1 TB PCIe 4.0",
    display: "1920 × 1200 · 60 Hz 400-nit",
    price: 1749,
    tone: "#e0e0e0",
    image: "/images/laptops/hp-spectre-x360-real.jpg",
    oemCode: "840G11-VPRO",
    cpuArch: "Intel 4 // 15W Meteor Lake vPro",
    gpuArch: "Intel Graphics 4-Xe Cores",
  },
  {
    slug: "hp-victus-15-amd-2024",
    brand: "HP",
    name: "Victus 15 (AMD, 2024)",
    eyebrow: "2024 · 15.6-inch",
    cpu: "Ryzen 5 8645HS",
    gpu: "GeForce RTX 4050",
    ram: "16 GB DDR5",
    storage: "512 GB PCIe 4.0",
    display: "1920 × 1080 · 144 Hz IPS",
    price: 849,
    tone: "#111112",
    image: "/images/laptops/hp-victus-15-real.jpg",
    oemCode: "15-fb2000",
    cpuArch: "TSMC 4nm // 45W Hawk Point Zen 4",
    gpuArch: "RTX 4050 6GB // 75W TGP Ada Lovelace",
  },
];

const articles = [
  {
    category: "Processors",
    title: "What an NPU actually does in a modern laptop",
    excerpt:
      "A practical guide to local AI acceleration, shared memory, and the workloads that benefit.",
    time: "8 min read",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=84",
  },
  {
    category: "Displays",
    title: "OLED vs mini-LED: choosing the right laptop display",
    excerpt:
      "Contrast, brightness, burn-in, battery life, and color accuracy—without the marketing haze.",
    time: "11 min read",
    image:
      "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&w=1200&q=84",
  },
  {
    category: "Buying guides",
    title: "How much memory do you need in 2025?",
    excerpt: "A workload-first way to choose between 16, 24, 32, and 64 GB.",
    time: "6 min read",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=84",
  },
];

const hardwareData: Record<string, string[][]> = {
  Processors: [
    ["Apple M4 Pro", "14 cores (10P + 4E)", "TSMC 3nm (N3E)", "2024"],
    ["Apple M3", "8 cores (4P + 4E)", "TSMC 3nm (N3B)", "2023"],
    ["Intel Core Ultra 7 155H", "16 cores (6P + 8E + 2LPE)", "Intel 4 (7nm)", "2023"],
    ["AMD Ryzen 9 8945HS", "8 cores (16 threads)", "TSMC 4nm Hawk Point", "2024"],
    ["Qualcomm Snapdragon X Elite", "12 Oryon cores (up to 4.2 GHz)", "TSMC 4nm", "2024"],
    ["Intel Core Ultra 7 155U", "12 cores (2P + 8E + 2LPE)", "Intel 4", "2024"],
    ["AMD Ryzen 7 7735HS", "8 cores (16 threads)", "TSMC 6nm Zen 3+", "2023"],
  ],
  Graphics: [
    ["NVIDIA GeForce RTX 4070 Laptop", "4608 CUDA cores", "8 GB GDDR6 // Ada", "2023"],
    ["NVIDIA GeForce RTX 4060 Laptop", "3072 CUDA cores", "8 GB GDDR6 // Ada", "2023"],
    ["NVIDIA GeForce RTX 4050 Laptop", "2560 CUDA cores", "6 GB GDDR6 // Ada", "2023"],
    ["Apple M4 Pro 20-Core GPU", "20 GPU cores // Dynamic Caching", "Unified Memory", "2024"],
    ["AMD Radeon 780M", "12 CUs (768 shaders)", "RDNA 3 Shared", "2023"],
    ["Intel Arc 8-Core Graphics", "8 Xe Cores (128 Vector Engines)", "Shared Xe-LPG", "2023"],
  ],
  Memory: [
    ["LPDDR5X-7467", "Soldered dual-channel", "Up to 59.7 GB/s per channel", "2022"],
    ["DDR5-5600 SO-DIMM", "Replaceable dual-channel", "44.8 GB/s per channel", "2021"],
    ["Apple Unified Memory", "On-package wide bus", "Up to 273 GB/s", "2024"],
    ["DDR4-3200 SO-DIMM", "Dual-channel standard", "25.6 GB/s per channel", "2014"],
  ],
  Storage: [
    ["Samsung 990 Pro", "PCIe 4.0 x4 NVMe", "7,450 MB/s read", "2022"],
    ["WD Black SN850X", "PCIe 4.0 x4 NVMe", "7,300 MB/s read", "2022"],
    ["Crucial T700", "PCIe 5.0 x4 NVMe", "12,400 MB/s read", "2023"],
    ["Apple Custom NVMe", "PCIe 4.0 Integrated", "Up to 7,400 MB/s read", "2023"],
  ],
  Displays: [
    ["Tandem OLED ProMotion", "120 Hz Variable", "1000 nits sustained // Infinite:1", "2024"],
    ["Liquid Retina XDR Mini-LED", "120 Hz ProMotion", "1600 nits HDR // 10,000 zones", "2023"],
    ["3.5K OLED Touch", "60 Hz", "400 nits // 100% DCI-P3", "2023"],
    ["2.8K 120Hz OLED", "120 Hz", "500 nits HDR // 0.2ms response", "2024"],
    ["Anti-Glare IPS 144Hz", "144 Hz Fast IPS", "300 nits // FreeSync Premium", "2023"],
  ],
  "Wi‑Fi": [
    ["Wi‑Fi 7 (802.11be)", "2.4 / 5 / 6 GHz", "Up to 320 MHz channels (5.8 Gbps)", "2024"],
    ["Wi‑Fi 6E (802.11ax)", "2.4 / 5 / 6 GHz", "Up to 160 MHz channels (2.4 Gbps)", "2021"],
    ["Wi‑Fi 6 (802.11ax)", "2.4 / 5 GHz", "Up to 160 MHz channels (1.8 Gbps)", "2019"],
  ],
  Cameras: [
    ["1080p FHD + Windows Hello IR", "1920 × 1080", "Biometric facial recognition", "2023"],
    ["1080p FaceTime HD ISP", "1920 × 1080", "Neural Engine computational video", "2023"],
    ["1440p QHD Studio Webcam", "2560 × 1440", "3.7 MP Wide Dynamic Range", "2024"],
  ],
};

const navItems: { page: Page; label: string }[] = [
  { page: "compare", label: "Compare" },
  { page: "run", label: "Will It Run?" },
  { page: "hardware", label: "Hardware" },
  { page: "articles", label: "Tech Explained" },
];

function Icon({
  name,
  size = 20,
}: {
  name:
  | "search"
  | "arrow"
  | "laptop"
  | "phone"
  | "compare"
  | "game"
  | "menu"
  | "close"
  | "check"
  | "plus"
  | "chevron"
  | "filter"
  | "sun"
  | "moon"
  | "cpu"
  | "gpu"
  | "ram"
  | "display"
  | "storage";
  size?: number;
}) {
  const paths: Record<string, React.ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.2 4.2" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    laptop: (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M2.5 19h19" />
      </>
    ),
    phone: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </>
    ),
    compare: (
      <>
        <path d="M8 7h12m0 0-3-3m3 3-3 3M16 17H4m0 0 3-3m-3 3 3 3" />
      </>
    ),
    game: (
      <>
        <path d="M8 8h8a5 5 0 0 1 4.5 3l1 4.5a3 3 0 0 1-5 3l-2-2h-5l-2 2a3 3 0 0 1-5-3l1-4.5A5 5 0 0 1 8 8Z" />
        <path d="M7 11v4m-2-2h4m7-1h.01m2 2h.01" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    chevron: <path d="m9 7 5 5-5 5" />,
    filter: <path d="M4 6h16M7 12h10M10 18h4" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    moon: <path d="M20 15.3A8 8 0 0 1 8.7 4a8 8 0 1 0 11.3 11.3Z" />,
    cpu: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
      </>
    ),
    gpu: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="8" cy="12" r="2.5" />
        <circle cx="16" cy="12" r="2.5" />
        <path d="M2 15h20M7 18v2M17 18v2" />
      </>
    ),
    ram: (
      <>
        <path d="M2 7h20v10H2zM6 17v2M10 17v2M14 17v2M18 17v2M5 10h3M5 13h3M11 10h8M11 13h8" />
      </>
    ),
    display: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
    storage: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <circle cx="7" cy="12" r="1.5" />
        <path d="M12 12h5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Header({
  page,
  setPage,
  dark,
  toggleTheme,
}: {
  page: Page;
  setPage: (page: Page) => void;
  dark: boolean;
  toggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);
  const navigate = (next: Page) => {
    setPage(next);
    setOpen(false);
  };
  return (
    <header className="site-header">
      <div className="nav-shell">
        <a
          className="brand"
          href={PAGE_PATHS.home}
          onClick={(e) => {
            if (!shouldHandleClientNav(e)) return;
            e.preventDefault();
            navigate("home");
          }}
          aria-label="Technoryn home"
        >
          <BrandMark animated className="brand-mark-svg" />
          <span>technoryn</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <UnderlineButton
              key={item.page}
              href={PAGE_PATHS[item.page]}
              active={page === item.page}
              aria-current={page === item.page ? "page" : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate(item.page);
              }}
            >
              {item.label}
            </UnderlineButton>
          ))}
        </nav>
        <div className="nav-actions">
          <CurrencySelector compact align="right" />
          <button
            className="icon-button theme-toggle"
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
            title={`Switch to ${dark ? "light" : "dark"} mode`}
            onClick={toggleTheme}
          >
            <Icon name={dark ? "sun" : "moon"} size={20} />
          </button>
          <a
            href={PAGE_PATHS.laptops}
            className={`icon-button header-search-btn ${page === "laptops" ? "active" : ""}`}
            aria-label="Browse laptops directory"
            title="Laptops directory"
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              navigate("laptops");
            }}
          >
            <Icon name="search" size={20} />
          </a>
          <button
            type="button"
            className="menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-currency">
            <span>Region &amp; Currency:</span>
            <CurrencySelector align="left" />
          </div>
          <UnderlineButton
            href={PAGE_PATHS.laptops}
            active={page === "laptops"}
            aria-current={page === "laptops" ? "page" : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigate("laptops");
            }}
          >
            Laptops Directory
          </UnderlineButton>
          {navItems.map((item) => (
            <UnderlineButton
              key={item.page}
              href={PAGE_PATHS[item.page]}
              active={page === item.page}
              aria-current={page === item.page ? "page" : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate(item.page);
              }}
            >
              {item.label}
            </UnderlineButton>
          ))}
        </nav>
      )}
    </header>
  );
}

const STUDIO_APPLE_GREY_IMAGES = ["macbook-pro-14-m4"];
const STUDIO_WHITE_IMAGES = [
  "macbook-air-m3",
  "lenovo-legion-slim-5-real",
  "lenovo-yoga-9i-real",
  "dell-xps-new",
];
const TRANSPARENT_CUTOUT_IMAGES = [
  "alienware-m16-r2",
  "razer-blade-14-real",
  "hp-omen-16-real",
];

function DeviceArt({
  tone = "#d9d9d6",
  compact = false,
  image,
}: {
  tone?: string;
  compact?: boolean;
  image?: string;
}) {
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
  }, [image]);

  const isAppleGrey = image ? STUDIO_APPLE_GREY_IMAGES.some((c) => image.includes(c)) : false;
  const isStudioWhite = image ? STUDIO_WHITE_IMAGES.some((c) => image.includes(c)) : false;
  const isTransparent = image ? TRANSPARENT_CUTOUT_IMAGES.some((c) => image.includes(c)) : false;
  const isCutout = isAppleGrey || isStudioWhite || isTransparent;

  const surfaceClass = isAppleGrey
    ? "bg-[#f5f5f7] p-2"
    : isStudioWhite
      ? "bg-white p-2"
      : isTransparent
        ? "bg-[#f4f4f6] dark:bg-[#1e1e22] p-2"
        : "bg-[#111112]";

  if (image && !error) {
    return (
      <div
        className={`device-art device-art-img ${compact ? "compact" : ""} flex items-center justify-center overflow-hidden ${surfaceClass}`}
        aria-hidden="true"
      >
        <img
          src={image}
          alt="Laptop product photo"
          decoding="async"
          className={`w-full h-full transition-transform duration-300 ease-out hover:scale-[1.03] ${
            isCutout ? "object-contain" : "object-cover"
          }`}
          loading="lazy"
          onError={() => setError(true)}
        />
      </div>
    );
  }
  return (
    <div className={`device-art ${compact ? "compact" : ""} flex items-center justify-center p-2.5 bg-[#fbfbfd] dark:bg-[#18181b] border border-[#e2e2e5] dark:border-[#2e2e32] rounded-[8px]`} aria-hidden="true">
      <svg
        viewBox="0 0 160 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-h-[85px] max-w-[130px]"
      >
        <rect x="25" y="10" width="110" height="70" rx="6" fill="#1c1c1f" stroke="#333338" strokeWidth="2" />
        <rect x="30" y="15" width="100" height="60" rx="3" fill={tone} fillOpacity="0.25" />
        <circle cx="80" cy="12.5" r="1.5" fill="#55555e" />
        <rect x="10" y="80" width="140" height="8" rx="3" fill="#2c2c30" stroke="#44444c" strokeWidth="1.5" />
        <rect x="68" y="82" width="24" height="4" rx="1" fill="#18181a" />
      </svg>
    </div>
  );
}

function SearchBox({
  onSearch,
  placeholder = "Search laptops, phones, CPUs, GPUs…",
}: {
  onSearch: (q: string) => void;
  placeholder?: string;
}) {
  const [val, setVal] = useState("");
  return (
    <form
      className="hero-search"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(val);
      }}
    >
      <Icon name="search" size={20} />
      <input
        id="hero-search-input"
        name="heroSearch"
        placeholder={placeholder}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        aria-label="Search"
      />
      <button type="submit">Search</button>
    </form>
  );
}

function SectionHead({
  eyebrow,
  title,
  action,
  actionHref,
  onAction,
}: {
  eyebrow?: string;
  title: string;
  action?: string;
  actionHref?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {action && actionHref && (
        <a
          href={actionHref}
          className="text-link"
          onClick={(e) => {
            if (!shouldHandleClientNav(e) || !onAction) return;
            e.preventDefault();
            e.stopPropagation();
            onAction();
          }}
          aria-label={action}
        >
          {action} <Icon name="arrow" size={16} />
        </a>
      )}
      {action && !actionHref && onAction && (
        <button
          type="button"
          className="text-link"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAction();
          }}
          aria-label={action}
        >
          {action} <Icon name="arrow" size={16} />
        </button>
      )}
    </div>
  );
}

function Home({
  setPage,
  onSelectLaptop,
}: {
  setPage: (page: Page, laptop?: Laptop) => void;
  onSelectLaptop?: (l: Laptop) => void;
}) {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  // Dynamic featured laptops from backend Supabase records
  const { data: featuredData } = useLaptops({ limit: 3, sort: "release_year_desc" });
  const { data: brandsData } = useBrands();
  const featuredList: Laptop[] = useMemo(() => {
    if (featuredData?.data && featuredData.data.length >= 3) {
      return featuredData.data.map(adaptLaptopSummary);
    }
    return laptops.slice(0, 3);
  }, [featuredData]);

  const verifiedLaptopCount = featuredData?.meta?.total ?? Object.keys(LAPTOP_HARDWARE_METADATA).length;
  const verifiedBrandCount = brandsData?.length ?? 10;
  const verifiedWorkloadCount = WORKLOADS_DATABASE.length;
  const hardwareSpecCount = useMemo(
    () => Object.values(hardwareData).reduce((total, rows) => total + rows.length, 0),
    []
  );

  const handleSearch = (term: string, source = "home_hero") => {
    const trimmed = term.trim();
    if (trimmed) {
      trackEvent("laptop_search", {
        search_term: trimmed.slice(0, 100),
        source,
      });
      navigate(`/laptops?q=${encodeURIComponent(trimmed)}`);
    } else {
      setPage("laptops");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const popularComparisons = [
    {
      a: "MacBook Air 13 M3",
      b: "Dell XPS 13 9340",
      type: "Laptops",
      slugs: "apple-macbook-air-13-m3,dell-xps-13-9340-2024",
    },
    {
      a: "MacBook Pro 14 (M4 Pro)",
      b: "ASUS ROG Zephyrus G14",
      type: "Power & Gaming",
      slugs: "apple-macbook-pro-14-m4-pro,asus-rog-zephyrus-g14-2024",
    },
    {
      a: "ThinkPad X1 Carbon Gen 12",
      b: "HP Spectre x360 14",
      type: "Premium Business",
      slugs: "lenovo-thinkpad-x1-carbon-gen12,hp-spectre-x360-14-2024",
    },
  ];

  return (
    <>
      <SeoMeta
        title="Technoryn — Understand Hardware. Make Better Tech Decisions."
        description="Research verified hardware specifications, compare devices side by side, and check workload compatibility with authoritative sources."
        canonicalPath="/"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Technoryn",
          url: "https://technoryn.me",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://technoryn.me/laptops?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">Independent hardware intelligence</p>
          <h1>
            Understand hardware.
            <br />
            <span>Make better tech decisions.</span>
          </h1>
          <p className="hero-sub">
            Research verified specifications, compare devices side by side, and understand what the
            numbers mean.
          </p>
          <SearchBox onSearch={(term) => handleSearch(term, "home_hero")} />
          <p className="search-hint">
            Try{" "}
            <a
              href="/laptops?q=RTX%204060"
              className="search-hint-link"
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                handleSearch("RTX 4060", "home_hint");
              }}
            >
              “RTX 4060 laptops”
            </a>{" "}
            or{" "}
            <a
              href="/laptops?q=Core%20Ultra%207"
              className="search-hint-link"
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                handleSearch("Core Ultra 7", "home_hint");
              }}
            >
              “Core Ultra 7”
            </a>
          </p>
        </div>
      </section>

      <section className="quick-tools shell">
        {[
          ["laptop", "Laptop Finder", "Filter verified models", "laptops"],
          ["cpu", "Hardware Finder", "Explore CPUs, GPUs & RAM", "hardware"],
          ["compare", "Compare", "See every difference clearly", "compare"],
          ["game", "Will It Run?", "Check game compatibility", "run"],
        ].map(([icon, title, text, target]) => (
          <a
            className="tool-card"
            key={title}
            href={PAGE_PATHS[target as Page]}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage(target as Page);
            }}
          >
            <span className="tool-icon">
              <Icon name={icon as "laptop"} size={22} />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{text}</small>
            </span>
            <Icon name="chevron" size={18} />
          </a>
        ))}
      </section>

      <main>
        <section className="section shell">
          <SectionHead eyebrow="Explore the database" title="Start with a category" />
          <div className="category-grid">
            {[
              ["Laptops", `${verifiedLaptopCount} configurations`, "laptops", "laptop"],
              ["Processors", `${hardwareData.Processors.length} top architectures`, "hardware", "cpu"],
              ["Graphics cards", `${hardwareData.Graphics.length} mobile GPUs`, "hardware", "gpu"],
              ["Memory", `${hardwareData.Memory.length} bus standards`, "hardware", "ram"],
              ["Displays", `${hardwareData.Displays.length} panel technologies`, "hardware", "display"],
              ["Storage", "PCIe 4.0 / 5.0 drives", "hardware", "storage"],
            ].map(([name, count, target, iconName], i) => (
              <a
                key={name}
                href={PAGE_PATHS[target as Page]}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return;
                  e.preventDefault();
                  setPage(target as Page);
                }}
              >
                <span className={`category-glyph glyph-${i + 1} flex items-center justify-center text-white`}>
                  <Icon name={iconName as any} size={20} />
                </span>
                <span>
                  <strong>{name}</strong>
                  <small>{count}</small>
                </span>
                <Icon name="chevron" size={18} />
              </a>
            ))}
          </div>
        </section>

        <section className="section section-tint">
          <div className="shell">
            <SectionHead
              eyebrow="Curated from the database"
              title="Noteworthy laptops"
              action="View all laptops"
              actionHref={PAGE_PATHS.laptops}
              onAction={() => setPage("laptops")}
            />
            <div className="featured-grid">
              {featuredList.map((item, i) => (
                <article
                  className={`featured-card ${i === 0 ? "featured-primary" : ""}`}
                  key={item.slug}
                >
                  <div className="card-art">
                    <DeviceArt tone={item.tone} compact={i !== 0} image={item.image} />
                  </div>
                  <p className="eyebrow">{i === 0 ? "Editor’s pick" : item.brand}</p>
                  <h3>{item.name}</h3>
                  <p>
                    {item.cpu} · {item.ram}
                    <br />
                    {item.display}
                  </p>
                  <div className="card-foot">
                    <span>From {formatPrice(item.price)}</span>
                    <a
                      href={`/laptops/${item.slug}`}
                      onClick={(e) => {
                        if (!shouldHandleClientNav(e)) return;
                        e.preventDefault();
                        if (onSelectLaptop) onSelectLaptop(item);
                        setPage("details", item);
                      }}
                    >
                      View details <Icon name="arrow" size={16} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <a
                href={PAGE_PATHS.laptops}
                className="text-link text-base px-6 py-3 rounded-lg border border-[#1a56db]/30 hover:bg-[#1a56db]/10 transition-all font-medium"
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return;
                  e.preventDefault();
                  setPage("laptops");
                }}
              >
                View all laptops in database →
              </a>
            </div>
          </div>
        </section>

        <section className="section shell">
          <SectionHead
            eyebrow="Most researched this week"
            title="Popular comparisons"
            action="Build a comparison"
            actionHref={PAGE_PATHS.compare}
            onAction={() => setPage("compare")}
          />
          <div className="comparison-list">
            {popularComparisons.map((item, index) => (
              <a
                key={item.slugs}
                href={`/compare?slugs=${item.slugs}`}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return;
                  e.preventDefault();
                  trackEvent("compare_devices", {
                    action: "open_popular",
                    device_count: 2,
                    device_slugs: item.slugs,
                  });
                  navigate(`/compare?slugs=${item.slugs}`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span className="comparison-rank">0{index + 1}</span>
                <span className="comparison-names">
                  <small>{item.type}</small>
                  <strong>
                    {item.a} <em>vs</em> {item.b}
                  </strong>
                </span>
                <span className="compare-cta">
                  Compare <Icon name="arrow" size={16} />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="section shell">
          <SectionHead
            eyebrow="Clear answers, no jargon"
            title="Latest from Tech Explained"
            action="See all articles"
            actionHref={PAGE_PATHS.articles}
            onAction={() => setPage("articles")}
          />
          <div className="article-grid">
            {articles.map((article) => (
              <article className="article-card" key={article.title}>
                <a
                  className="article-image"
                  href={PAGE_PATHS.articles}
                  onClick={(e) => {
                    if (!shouldHandleClientNav(e)) return;
                    e.preventDefault();
                    setPage("articles");
                  }}
                >
                  <img src={article.image} alt="" />
                </a>
                <p className="eyebrow">{article.category}</p>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <small>{article.time}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="stats shell">
          <div>
            <strong>{verifiedLaptopCount}</strong>
            <span>Verified laptops</span>
          </div>
          <div>
            <strong>{verifiedWorkloadCount}</strong>
            <span>Games &amp; apps profiled</span>
          </div>
          <div>
            <strong>{hardwareSpecCount}</strong>
            <span>Hardware specs indexed</span>
          </div>
          <div>
            <strong>{verifiedBrandCount}</strong>
            <span>Global OEM brands</span>
          </div>
        </section>
      </main>
    </>
  );
}

function LaptopDirectory({
  setPage,
  onSelectLaptop,
}: {
  setPage: (page: Page, laptop?: Laptop) => void;
  onSelectLaptop?: (l: Laptop) => void;
  onCompareLaptops?: (l: Laptop[]) => void;
}) {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read initial states from URL parameters so state persists across refresh
  const DEFAULT_MAX_PRICE = 3600;
  const urlQuery = searchParams.get("q") ?? "";
  const urlBrand = searchParams.get("brand") ?? "All";
  const urlRamMin = Number(searchParams.get("ram_min")) || 0;
  const urlGpuType = (searchParams.get("gpu_type") as "all" | "dedicated" | "integrated") || "all";
  const urlSort = searchParams.get("sort") ?? "Featured";
  const urlMaxPrice = Number(searchParams.get("max_price")) || DEFAULT_MAX_PRICE;
  const urlPage = Number(searchParams.get("page")) || 1;

  const [query, setQuery] = useState(urlQuery);
  const [brand, setBrand] = useState(urlBrand);
  const [ramMin, setRamMin] = useState(urlRamMin);
  const [gpuType, setGpuType] = useState<"all" | "dedicated" | "integrated">(urlGpuType);
  const [maxPrice, setMaxPrice] = useState(urlMaxPrice);
  const [sortBy, setSortBy] = useState(urlSort);
  const [page, setPageNum] = useState(urlPage);
  const [compare, setCompare] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const lastTrackedSearchRef = useRef(urlQuery.trim());

  // Helper to synchronize state with URL search params
  const updateUrlParams = (updates: Record<string, string | number | null>) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, val] of Object.entries(updates)) {
          if (
            val === null ||
            val === "" ||
            val === "All" ||
            val === "all" ||
            (key === "page" && val === 1) ||
            (key === "ram_min" && val === 0) ||
            (key === "max_price" && Number(val) >= DEFAULT_MAX_PRICE)
          ) {
            next.delete(key);
          } else {
            next.set(key, String(val));
          }
        }
        return next;
      },
      { replace: true }
    );
  };

  const latestSearchCtxRef = useRef({ brand, ramMin, gpuType, updateUrlParams });
  useEffect(() => {
    latestSearchCtxRef.current = { brand, ramMin, gpuType, updateUrlParams };
  });

  // Keep filter state synchronized when URL query params change externally (e.g. header Search click or back/forward)
  useEffect(() => {
    setQuery(urlQuery);
    setBrand(urlBrand);
    setRamMin(urlRamMin);
    setGpuType(urlGpuType);
    setSortBy(urlSort);
    setMaxPrice(urlMaxPrice);
    setPageNum(urlPage);
  }, [urlQuery, urlBrand, urlRamMin, urlGpuType, urlSort, urlMaxPrice, urlPage]);

  // Debounced search query update to URL only when user edits the input
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === urlQuery.trim()) return;
    const timer = setTimeout(() => {
      const ctx = latestSearchCtxRef.current;
      setPageNum(1);
      ctx.updateUrlParams({ q: trimmed || null, page: 1 });
      if (trimmed && trimmed !== lastTrackedSearchRef.current) {
        lastTrackedSearchRef.current = trimmed;
        trackEvent("laptop_search", {
          search_term: trimmed.slice(0, 100),
          source: "directory_input",
          brand_filter: ctx.brand !== "All" ? ctx.brand : undefined,
          ram_min: ctx.ramMin > 0 ? ctx.ramMin : undefined,
          gpu_type: ctx.gpuType !== "all" ? ctx.gpuType : undefined,
        });
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query, urlQuery]);

  // Map UI sort to API sort options
  const apiSortMap: Record<string, "price_asc" | "price_desc" | "name_asc" | "release_year_desc"> = {
    "Featured": "release_year_desc",
    "Price: low to high": "price_asc",
    "Price: high to low": "price_desc",
    "Name (A-Z)": "name_asc",
  };

  const { data: filterOptions } = useFilterOptions();
  const minPriceBound = filterOptions?.priceRange?.min ?? 450;
  const maxPriceBound = Math.max(
    DEFAULT_MAX_PRICE,
    Math.ceil((filterOptions?.priceRange?.max ?? DEFAULT_MAX_PRICE) / 100) * 100
  );

  // TanStack Query for dynamic data fetching
  const { data: laptopResponse, isLoading, isError, error, refetch } = useLaptops({
    page,
    limit: 9,
    q: query.trim() || undefined,
    brand: brand !== "All" ? brand.toLowerCase() : undefined,
    ram_min: ramMin > 0 ? ramMin : undefined,
    gpu_type: gpuType !== "all" ? gpuType : undefined,
    sort: apiSortMap[sortBy] || "release_year_desc",
    price_max: maxPrice < maxPriceBound ? maxPrice : undefined,
  });

  const { data: brandList } = useBrands();
  const { data: ecommerceListings } = useEcommerceListings();

  const ecommerceMap = useMemo(() => {
    const map: Record<string, any> = {};
    if (ecommerceListings) {
      ecommerceListings.forEach((item) => {
        map[item.slug] = item;
      });
    }
    return map;
  }, [ecommerceListings]);

  const dynamicLaptops: AdaptedLaptop[] = useMemo(() => {
    // API has responded (data is defined, even if empty array) — use it exclusively
    if (laptopResponse?.data !== undefined) {
      return laptopResponse.data.map(adaptLaptopSummary);
    }
    // API not yet responded (isLoading / initial state) — show static fallback to avoid blank screen
    return laptops.map((l) => ({
      id: l.slug,
      slug: l.slug,
      brand: l.brand,
      name: l.name,
      eyebrow: l.eyebrow,
      cpu: l.cpu,
      gpu: l.gpu,
      ram: l.ram,
      storage: l.storage,
      display: l.display,
      price: l.price,
      tone: l.tone,
      image: l.image || "",
      oemCode: l.oemCode,
      cpuArch: l.cpuArch,
      gpuArch: l.gpuArch,
      rawSummary: {
        id: l.slug,
        slug: l.slug,
        modelName: l.name,
        releaseYear: 2024,
        brand: { id: l.brand, name: l.brand, slug: l.brand.toLowerCase() },
        specs: {
          cpuModel: l.cpu,
          gpuType: l.gpu.includes("RTX") || l.gpu.includes("Dedicated") ? "dedicated" : "integrated",
          ramGb: parseInt(l.ram) || 16,
          storageGb: parseInt(l.storage) || 512,
          displayInches: 14,
        },
        categories: ["General"],
        priceUsd: l.price,
        hasFullSpecs: true,
      } as any,
    }));
  }, [laptopResponse]);

  const totalResults = laptopResponse?.meta.total ?? dynamicLaptops.length;
  const totalPages = laptopResponse?.meta.totalPages ?? Math.max(1, Math.ceil(dynamicLaptops.length / 9));

  const toggleCompare = (slug: string) =>
    setCompare((current) =>
      current.includes(slug)
        ? current.filter((x) => x !== slug)
        : current.length < 3
          ? [...current, slug]
          : current
    );

  const handleReset = () => {
    setBrand("All");
    setQuery("");
    setRamMin(0);
    setGpuType("all");
    setMaxPrice(maxPriceBound);
    setSortBy("Featured");
    setPageNum(1);
    updateUrlParams({
      brand: "All",
      q: null,
      ram_min: 0,
      gpu_type: "all",
      max_price: maxPriceBound,
      sort: null,
      page: 1,
    });
  };

  return (
    <main className="page shell">
      <SeoMeta
        title="Laptop Directory — Verified Hardware Configurations & Specs"
        description="Research verified laptop configurations across 10 major manufacturers. Compare processors, graphics, memory, and displays."
        canonicalPath="/laptops"
      />
      <div className="page-title">
        <p className="eyebrow">Product database</p>
        <h1>Laptop directory</h1>
        <p>
          Research verified configurations and compare specifications across major manufacturers.
        </p>
      </div>
      <div className="directory-toolbar">
        <label className="catalog-search">
          <Icon name="search" size={18} />
          <input
            id="directory-search-input"
            name="directorySearch"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search model, CPU, GPU, or OEM code..."
            aria-label="Search laptops"
          />
        </label>
        <button
          className="filter-toggle"
          onClick={() => setFiltersOpen(!filtersOpen)}
          aria-expanded={filtersOpen}
        >
          <Icon name="filter" size={18} /> Filters
        </button>
        <select
          aria-label="Sort laptops"
          value={sortBy}
          onChange={(e) => {
            setSortBy(e.target.value);
            setPageNum(1);
            updateUrlParams({ sort: e.target.value, page: 1 });
          }}
        >
          <option>Featured</option>
          <option>Price: low to high</option>
          <option>Price: high to low</option>
          <option>Name (A-Z)</option>
        </select>
      </div>
      <div className="directory-layout">
        <aside className={`filters ${filtersOpen ? "show" : ""}`}>
          <div className="filter-title">
            <strong>Filters</strong>
            <button onClick={handleReset}>Reset</button>
          </div>
          <FilterGroup title="Brand">
            <label className="check-row">
              <input
                type="radio"
                name="brand"
                checked={brand === "All"}
                onChange={() => {
                  setBrand("All");
                  setPageNum(1);
                  updateUrlParams({ brand: "All", page: 1 });
                }}
              />
              <span>All Brands</span>
            </label>
            {(brandList ?? [
              { id: "1", slug: "apple", name: "Apple", country: "US" },
              { id: "2", slug: "asus", name: "ASUS", country: "TW" },
              { id: "3", slug: "dell", name: "Dell", country: "US" },
              { id: "4", slug: "lenovo", name: "Lenovo", country: "CN" },
              { id: "5", slug: "hp", name: "HP", country: "US" },
            ]).map((b) => (
              <label className="check-row" key={b.slug}>
                <input
                  type="radio"
                  name="brand"
                  checked={
                    brand.toLowerCase() === b.name.toLowerCase() ||
                    brand.toLowerCase() === b.slug.toLowerCase()
                  }
                  onChange={() => {
                    setBrand(b.name);
                    setPageNum(1);
                    updateUrlParams({ brand: b.name, page: 1 });
                  }}
                />
                <span>{b.name}</span>
              </label>
            ))}
          </FilterGroup>
          <FilterGroup title="Max Price">
            <div className="range-labels">
              <span>{formatPrice(minPriceBound)}</span>
              <span>{formatPrice(Math.min(maxPrice, maxPriceBound))}</span>
            </div>
            <input
              className="range"
              type="range"
              min={minPriceBound}
              max={maxPriceBound}
              step="50"
              value={Math.min(maxPrice, maxPriceBound)}
              onChange={(e) => {
                const val = Number(e.target.value);
                setMaxPrice(val);
                setPageNum(1);
                updateUrlParams({ max_price: val, page: 1 });
              }}
              aria-label="Maximum price filter"
            />
          </FilterGroup>
          <FilterGroup title="Memory (RAM)">
            {[
              { label: "Any RAM", value: 0 },
              { label: "16 GB or higher", value: 16 },
              { label: "32 GB or higher", value: 32 },
            ].map((opt) => (
              <label className="check-row" key={opt.value}>
                <input
                  type="radio"
                  name="ramMin"
                  checked={ramMin === opt.value}
                  onChange={() => {
                    setRamMin(opt.value);
                    setPageNum(1);
                    updateUrlParams({ ram_min: opt.value, page: 1 });
                  }}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </FilterGroup>
          <FilterGroup title="Graphics (GPU)">
            {[
              { label: "All GPUs", value: "all" as const },
              { label: "Dedicated RTX / RX", value: "dedicated" as const },
              { label: "Integrated Graphics", value: "integrated" as const },
            ].map((opt) => (
              <label className="check-row" key={opt.value}>
                <input
                  type="radio"
                  name="gpuType"
                  checked={gpuType === opt.value}
                  onChange={() => {
                    setGpuType(opt.value);
                    setPageNum(1);
                    updateUrlParams({ gpu_type: opt.value, page: 1 });
                  }}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </FilterGroup>
        </aside>
        <div className="catalog">
          <div className="catalog-meta flex-wrap gap-2 justify-between">
            <div>
              <span>
                <strong>{isLoading ? "Loading" : totalResults}</strong> configurations match
              </span>{" "}
              <small>Specifications cross-checked against OEM technical datasheets</small>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-500/10 text-slate-600 dark:text-slate-300 border border-slate-500/20">
              OEM &amp; Retail Reference Catalog
            </span>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 min-h-[320px]" aria-busy="true" aria-label="Loading laptop listings">
              <Loader size="sm" label="Loading verified laptop configurations..." />
            </div>
          ) : isError ? (
            <div className="empty-state">
              <Icon name="laptop" size={36} />
              <h3 className="mt-3">Unable to connect to database</h3>
              <p>{(error as Error)?.message || "A network or API error occurred while retrieving laptop models."}</p>
              <button className="primary-button mt-4" onClick={() => refetch()}>
                Retry connection
              </button>
            </div>
          ) : dynamicLaptops.length > 0 ? (
            <>
              {dynamicLaptops.map((item) => (
                <article className="product-row" key={item.slug}>
                  <a
                    className="product-visual"
                    href={`/laptops/${item.slug}`}
                    onClick={(e) => {
                      if (!shouldHandleClientNav(e)) return;
                      e.preventDefault();
                      if (onSelectLaptop) onSelectLaptop(item);
                      setPage("details", item);
                    }}
                    aria-label={`View details for ${item.name}`}
                  >
                    <DeviceArt tone={item.tone} compact image={item.image} />
                  </a>
                  <div className="product-main">
                    <div className="flex items-center gap-2">
                      <p className="eyebrow">{item.eyebrow}</p>
                      {item.oemCode && (
                        <span className="text-[11px] font-mono text-[#8a8a92] dark:text-[#a1a1a6] bg-[#f0f0f4] dark:bg-[#252528] px-1.5 py-0.5 rounded">
                          {item.oemCode}
                        </span>
                      )}
                    </div>
                    <a
                      className="product-name text-left"
                      href={`/laptops/${item.slug}`}
                      onClick={(e) => {
                        if (!shouldHandleClientNav(e)) return;
                        e.preventDefault();
                        if (onSelectLaptop) onSelectLaptop(item);
                        setPage("details", item);
                      }}
                    >
                      {item.name}
                    </a>
                    <div className="spec-grid">
                      <SpecMini label="Processor" value={item.cpu} />
                      <SpecMini label="Graphics" value={item.gpu} />
                      <SpecMini label="Memory" value={item.ram} />
                      <SpecMini label="Storage" value={item.storage} />
                      <SpecMini label="Display" value={item.display} />
                    </div>
                  </div>
                  <div className="product-side">
                    <small>{ecommerceMap[item.slug]?.isLiveVerified ? "Live Retail Price" : "Reference MSRP"}</small>
                    <strong>
                      {formatPrice(
                        ecommerceMap[item.slug]?.isLiveVerified
                          ? ecommerceMap[item.slug].currentPrice
                          : item.price
                      )}
                    </strong>
                    {ecommerceMap[item.slug]?.isLiveVerified && ecommerceMap[item.slug]?.dealBadge && (
                      <span className="text-[10px] font-bold text-amber-500 leading-tight">
                        {ecommerceMap[item.slug].dealBadge}
                      </span>
                    )}
                    <button
                      className={`compare-check ${compare.includes(item.slug) ? "selected" : ""}`}
                      onClick={() => toggleCompare(item.slug)}
                      aria-pressed={compare.includes(item.slug)}
                    >
                      <span>{compare.includes(item.slug) && <Icon name="check" size={13} />}</span>{" "}
                      Compare
                    </button>
                  </div>
                </article>
              ))}

              {totalPages > 1 && (
                <nav className="pagination" aria-label="Laptop directory pagination">
                  <button
                    onClick={() => {
                      const next = Math.max(1, page - 1);
                      setPageNum(next);
                      updateUrlParams({ page: next });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    disabled={page <= 1}
                    aria-label="Previous page"
                    className={page <= 1 ? "opacity-40 cursor-not-allowed" : ""}
                  >
                    Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      onClick={() => {
                        setPageNum(num);
                        updateUrlParams({ page: num });
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className={num === page ? "current" : ""}
                      aria-current={num === page ? "page" : undefined}
                      aria-label={`Page ${num}`}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      const next = Math.min(totalPages, page + 1);
                      setPageNum(next);
                      updateUrlParams({ page: next });
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    className={page >= totalPages ? "opacity-40 cursor-not-allowed" : ""}
                  >
                    Next
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="empty-state">
              <h3>No matching laptops found</h3>
              <p>Try resetting filters or adjusting your max price slider.</p>
              <button className="primary-button mt-4" onClick={handleReset}>
                Reset all filters
              </button>
            </div>
          )}
        </div>
      </div>
      {compare.length > 0 && (
        <div className="compare-dock" role="region" aria-label="Comparison dock">
          <span>
            <strong>{compare.length} selected</strong>
            <small>Choose up to 3 devices</small>
          </span>
          <a
            href={`/compare?slugs=${compare.join(",")}`}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              trackEvent("compare_devices", {
                action: "open_from_directory",
                device_count: compare.length,
                device_slugs: compare.join(","),
              });
              navigate(`/compare?slugs=${compare.join(",")}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Compare now <Icon name="arrow" size={17} />
          </a>
        </div>
      )}
    </main>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="filter-group">
      <h3>{title}</h3>
      {children}
    </div>
  );
}
function SpecMini({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <small>{label}</small>
      <span>{value}</span>
    </div>
  );
}

function getDetailGroups(l: Laptop): [string, string[][]][] {
  const isDedicated =
    l.gpu.toLowerCase().includes("rtx") ||
    l.gpu.toLowerCase().includes("geforce") ||
    l.gpu.toLowerCase().includes("radeon rx") ||
    l.gpu.toLowerCase().includes("dedicated");
  return [
    [
      "Processor (CPU)",
      [
        ["Processor Model", l.cpu],
        ["Architecture & Node", l.cpuArch || "See OEM datasheet"],
        [
          "Platform",
          l.brand === "Apple"
            ? "Apple Silicon SoC"
            : l.cpu.toLowerCase().includes("ryzen")
              ? "AMD Ryzen Platform"
              : l.cpu.toLowerCase().includes("snapdragon")
                ? "Qualcomm Snapdragon Platform"
                : "Intel Core Platform",
        ],
      ],
    ],
    [
      "Graphics (GPU)",
      [
        ["Graphics Engine", l.gpu],
        ["GPU Type", isDedicated ? "Dedicated GPU" : "Integrated Graphics"],
        ["Architecture & Power Envelope", l.gpuArch || "Refer to OEM specification"],
      ],
    ],
    [
      "Memory & Storage",
      [
        ["Installed Memory", l.ram],
        ["Storage Configuration", l.storage],
        ["Expansion Details", "See official manufacturer configuration manual"],
      ],
    ],
    [
      "Display Panel",
      [
        ["Resolution & Refresh", l.display],
        ["Panel Technology", l.display.includes("OLED") ? "OLED" : l.display.includes("Mini-LED") ? "Mini-LED" : "See OEM specification"],
      ],
    ],
    [
      "Chassis & Reference",
      [
        ["Brand", l.brand],
        ["OEM Reference Code", l.oemCode || "Not specified"],
      ],
    ],
  ];
}

function LaptopDetails({
  setPage,
  slug,
  fallbackLaptop,
}: {
  setPage: (page: Page, laptop?: Laptop) => void;
  slug?: string;
  fallbackLaptop?: Laptop;
}) {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const activeSlug = slug || fallbackLaptop?.slug || "apple-macbook-air-13-m3";
  const { data: ecommerceData } = useEcommerceListing(activeSlug);

  // Query real joined database record from Supabase through the backend
  const {
    data: detailData,
    isLoading,
    isError,
    error,
    refetch,
  } = useLaptopDetail(activeSlug);

  const trackedDetailSlugRef = useRef<string | null>(null);
  useEffect(() => {
    if (!detailData || isLoading || isError) return;
    if (trackedDetailSlugRef.current === detailData.slug) return;
    trackedDetailSlugRef.current = detailData.slug;
    trackEvent("view_laptop_detail", {
      laptop_slug: detailData.slug,
      laptop_brand: detailData.brand.name,
      laptop_name: detailData.modelName,
      gpu_type: detailData.specs.gpuType,
      ram_gb: detailData.specs.ramGb,
      price_usd: detailData.priceUsd ?? undefined,
    });
  }, [detailData, isLoading, isError]);

  const active = useMemo(() => {
    if (detailData) return adaptLaptopDetail(detailData);
    if (fallbackLaptop) return fallbackLaptop;
    const found = laptops.find((l) => l.slug === activeSlug);
    return found || laptops[0];
  }, [detailData, fallbackLaptop, activeSlug]);

  const dynamicGroups = useMemo(() => {
    if (detailData?.specs) {
      const s = detailData.specs;
      return [
        [
          "Processor & Architecture",
          [
            ["Processor Model", s.cpuModel],
            ["Brand / Microarchitecture", s.cpuBrand],
            ["Physical Cores", `${s.cpuCores} Cores`],
            ["Base Clock Frequency", `${s.cpuBaseGhz} GHz`],
            [
              "Boost Clock Frequency",
              s.cpuBoostGhz ? `${s.cpuBoostGhz} GHz` : "Dynamic Power-Scaled Clock",
            ],
          ],
        ],
        [
          "Graphics & Display Engine",
          [
            [
              "Graphics Type",
              s.gpuType === "dedicated" ? "Dedicated Silicon" : "Integrated Architecture",
            ],
            [
              "Graphics Processor",
              s.gpuType === "dedicated"
                ? `${s.gpuBrand ?? ""} ${s.gpuModel ?? "Dedicated GPU"}`.trim()
                : `${s.cpuBrand} Integrated Engine`,
            ],
            [
              "Video Memory (VRAM)",
              s.vramGb ? `${s.vramGb} GB GDDR6 Dedicated` : "Shared System Memory",
            ],
            ["Screen Diagonal", `${s.displayInches} inches`],
            [
              "Native Resolution",
              s.displayResolutionW && s.displayResolutionH
                ? `${s.displayResolutionW} × ${s.displayResolutionH}`
                : "Standard Resolution",
            ],
            ["Refresh Rate", `${s.displayRefreshHz} Hz`],
            ["Panel Technology", s.displayPanelType || "IPS Technology"],
            ["Touchscreen Digitizer", s.displayTouch ? "Touchscreen Enabled" : "Non-Touch Screen"],
          ],
        ],
        [
          "Memory & Storage Subsystem",
          [
            ["Installed Capacity", `${s.ramGb} GB`],
            ["Memory Bus Architecture", s.ramType],
            ["Primary Storage", `${s.storageGb} GB`],
            ["Storage Interface", s.storageType],
          ],
        ],
        [
          "Physical Build & Connectivity",
          [
            ["System Weight", s.weightKg ? `${s.weightKg} kg` : "Not specified"],
            [
              "Battery Capacity",
              s.batteryWh ? `${s.batteryWh} Wh` : "Not specified",
            ],
            ["USB-C Ports", `${s.usbCPorts} ports`],
            ["USB-A Legacy Ports", `${s.usbAPorts} ports`],
            [
              "Thunderbolt / USB4",
              s.hasThunderbolt ? "Thunderbolt 4 / USB4 Certified" : "Standard USB-C",
            ],
            [
              "Display Video Out",
              s.hasHdmi ? "HDMI + DisplayPort over USB-C" : "DisplayPort over USB-C",
            ],
            ["SD Card Expansion", s.hasSdcard ? "SD Card Slot Included" : "Not Present"],
            ["Operating System", s.os || "Not specified"],
          ],
        ],
      ] as [string, string[][]][];
    }
    return getDetailGroups(active);
  }, [detailData, active]);

  const compareTargetSlug =
    active.slug === "dell-xps-13-9340-2024"
      ? "apple-macbook-air-13-m3"
      : "dell-xps-13-9340-2024";

  // Similar laptop recommendations from the database (prefer similar price bracket)
  const { data: similarResponse } = useLaptops({ limit: 15 });
  const similarLaptops = useMemo(() => {
    if (!similarResponse?.data) return laptops.filter((l) => l.slug !== active.slug).slice(0, 3);
    const candidates = similarResponse.data
      .filter((l) => l.slug !== activeSlug)
      .map(adaptLaptopSummary);
    candidates.sort(
      (a, b) => Math.abs(a.price - active.price) - Math.abs(b.price - active.price)
    );
    return candidates.slice(0, 3);
  }, [similarResponse, activeSlug, active.slug, active.price]);

  if (isLoading) {
    return (
      <main className="page shell flex flex-col items-center justify-center min-h-[460px] py-24">
        <Loader size="md" label="Loading verified hardware specifications..." />
      </main>
    );
  }

  if (isError) {
    return (
      <main className="page shell">
        <SeoMeta noIndex title="Configuration Not Found" description="The requested laptop configuration is not available in the Technoryn database." />
        <NotFoundView
          title="Configuration Not Found"
          message={
            (error as any)?.response?.data?.error?.message ||
            (error as Error)?.message ||
            "The requested laptop configuration is not available in the Technoryn database."
          }
          onRetry={() => refetch()}
          onBrowseLaptops={() => setPage("laptops")}
          onGoHome={() => setPage("home")}
        />
      </main>
    );
  }

  return (
    <main>
      <SeoMeta
        title={`${active.name} (${active.brand}) Full Specs & Hardware Details`}
        description={`Verified technical specifications for ${active.brand} ${active.name}: ${active.cpu}, ${active.gpu}, ${active.ram}, ${active.display}. Starting at $${active.price.toLocaleString()}.`}
        canonicalPath={`/laptops/${active.slug}`}
        ogType="product"
        ogImage={active.image}
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "Product",
          "name": `${active.brand} ${active.name}`,
          "brand": {
            "@type": "Brand",
            "name": active.brand,
          },
          "description": `${active.brand} ${active.name} configured with ${active.cpu}, ${active.gpu}, ${active.ram}, ${active.storage}, ${active.display}.`,
          "image": active.image,
          "sku": active.oemCode || active.slug,
          "offers": (ecommerceData?.isLiveVerified ? ecommerceData.currentPrice : active.price) > 0 ? {
            "@type": "Offer",
            "price": ecommerceData?.isLiveVerified ? ecommerceData.currentPrice : active.price,
            "priceCurrency": "USD",
            ...(ecommerceData?.isLiveVerified && ecommerceData?.inStock
              ? { "availability": "https://schema.org/InStock" }
              : {}),
            "url": `https://technoryn.me/laptops/${active.slug}`,
          } : undefined,
        }}
      />
      <div className="breadcrumbs shell">
        <a
          href={PAGE_PATHS.laptops}
          onClick={(e) => {
            if (!shouldHandleClientNav(e)) return;
            e.preventDefault();
            setPage("laptops");
          }}
        >
          Laptops
        </a>
        <span>/</span>
        <span>{active.name}</span>
      </div>
      <section className="detail-hero shell">
        <div className="detail-art">
          <DeviceArt tone={active.tone} image={active.image || ecommerceData?.primaryImage} />
        </div>
        <div className="detail-summary">
          <div className="flex items-center gap-2">
            <p className="eyebrow">{active.brand} · {active.oemCode || active.eyebrow}</p>
            {active.oemCode && (
              <span className="text-[11px] font-mono text-[#8a8a92] dark:text-[#a1a1a6] bg-[#f0f0f4] dark:bg-[#252528] px-1.5 py-0.5 rounded">
                OEM: {active.oemCode}
              </span>
            )}
          </div>
          <h1>{active.name}</h1>
          <p className="config">{active.cpu} · {active.gpu} · {active.ram} · {active.storage}</p>
          <div className="key-specs">
            <SpecMini label="Display" value={active.display} />
            <SpecMini label="Memory" value={active.ram} />
            <SpecMini label="Storage" value={active.storage} />
            <SpecMini label="Processor" value={active.cpu} />
          </div>
          <div className="price-box">
            <div className="price-box-meta">
              <div className="flex items-center gap-2">
                <small>{ecommerceData?.isLiveVerified ? "Live Retail Price" : "Reference Launch / Seed Price"}</small>
                {ecommerceData?.isLiveVerified && ecommerceData?.dealBadge && (
                  <span className="price-deal-badge text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    {ecommerceData.dealBadge}
                  </span>
                )}
              </div>
              <div className="price-amount-row">
                <strong>
                  {(ecommerceData?.isLiveVerified ? ecommerceData.currentPrice : active.price) > 0
                    ? formatPrice(ecommerceData?.isLiveVerified ? ecommerceData.currentPrice : active.price)
                    : "Price Unlisted"}
                </strong>
                {ecommerceData?.isLiveVerified &&
                  ecommerceData.originalPrice &&
                  ecommerceData.originalPrice > ecommerceData.currentPrice && (
                    <span className="price-original">
                      {formatPrice(ecommerceData.originalPrice)}
                    </span>
                  )}
              </div>
              <span className="price-seller">
                {ecommerceData?.isLiveVerified
                  ? `${ecommerceData.seller} · Live Verified`
                  : ecommerceData?.productUrl
                    ? `${ecommerceData.seller} · Reference listing (check current retail price)`
                    : "OEM launch / seed reference (USD eq.)"}
              </span>
            </div>
            <div className="price-actions">
              {ecommerceData?.productUrl && (
                <a
                  href={ecommerceData.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="amazon-cta-btn"
                  title={ecommerceData.retailer === "oem" ? "Open official store page" : "Open external product listing"}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <span>{ecommerceData.retailer === "oem" ? "View Official Store" : "View on Amazon"}</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              )}
              <a
                className="primary-button"
                href={`/compare?slugs=${active.slug},${compareTargetSlug}`}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return;
                  e.preventDefault();
                  trackEvent("compare_devices", {
                    action: "open_from_detail",
                    device_count: 2,
                    device_slugs: `${active.slug},${compareTargetSlug}`,
                  });
                  navigate(`/compare?slugs=${active.slug},${compareTargetSlug}`);
                  window.scrollTo({ top: 0, behavior: "auto" });
                }}
              >
                Compare with others <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
          <div className="verification">
            <Icon name="check" size={16} />
            <span>
              <strong>Specifications verified</strong> against manufacturer documentation · Updated
              Nov 2026
            </span>
          </div>

          {detailData?.sources && detailData.sources.length > 0 && (
            <div className="mt-5 p-3.5 rounded-lg border border-[#e2e2e5] dark:border-[#38383c] bg-[#f8f9fa] dark:bg-[#1a1a1e]">
              <div className="flex items-center gap-1.5 mb-2 font-semibold text-xs text-[#1a56db] dark:text-[#8ab4f8]">
                <Icon name="check" size={15} />
                <span>Verified OEM Documentation</span>
              </div>
              <div className="flex flex-col gap-2">
                {detailData.sources.map((src, i) => (
                  <div
                    key={i}
                    className="flex flex-wrap items-center justify-between text-xs gap-2 pt-1.5 border-t border-[#e2e2e5] dark:border-[#2d2d31]"
                  >
                    <div>
                      <strong className="block text-slate-800 dark:text-slate-200">{src.title}</strong>
                      <span className="text-[#6e6e73] dark:text-[#9e9ea3]">
                        {src.notes || "Official manufacturer specifications."} · Verified{" "}
                        {src.verifiedAt ? new Date(src.verifiedAt).toLocaleDateString() : "Nov 2026"}
                      </span>
                    </div>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1a56db] dark:text-[#8ab4f8] hover:underline shrink-0"
                    >
                      Spec Sheet <Icon name="arrow" size={12} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <div className="detail-nav">
        <div className="shell">
          <a href="#overview">Overview</a>
          <a href="#specifications">Full specifications</a>
          <a href="#similar">Similar laptops</a>
        </div>
      </div>
      <section id="overview" className="section shell detail-overview">
        <SectionHead eyebrow="Configuration overview" title="The essentials, at a glance" />
        <div className="overview-grid">
          <div className="overview-highlight">
            <span>CPU</span>
            <strong>{active.cpu}</strong>
            <small>{active.cpuArch || "High efficiency processing"}</small>
          </div>
          <div className="overview-highlight">
            <span>GPU</span>
            <strong>{active.gpu}</strong>
            <small>{active.gpuArch || "Hardware graphics acceleration"}</small>
          </div>
          <div className="overview-highlight">
            <span>RAM</span>
            <strong>{active.ram}</strong>
            <small>High throughput architecture</small>
          </div>
        </div>
      </section>
      <section id="specifications" className="section section-tint">
        <div className="shell specs-layout">
          <div className="specs-heading">
            <p className="eyebrow">Technical data</p>
            <h2>Full specifications</h2>
            <p>
              Values reflect the selected configuration. Manufacturer-rated claims are verified.
            </p>
          </div>
          <div className="spec-tables">
            {dynamicGroups.map(([group, rows]) => (
              <SpecTable key={group} title={group} rows={rows} />
            ))}
          </div>
        </div>
      </section>
      <section className="section shell">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl border border-[#e2e2e5] dark:border-[#2d2d31] bg-[#f9f9fb] dark:bg-[#1a1a1e] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#1a56db] dark:text-[#8ab4f8]">Compatibility Engine</span>
              <h3 className="text-base font-semibold mt-1 mb-2">Evaluate Software & Games</h3>
              <p className="text-xs text-[#6e6e73] dark:text-[#9e9ea3] leading-relaxed">
                Test whether this configuration meets system requirements for Cyberpunk, DaVinci Resolve, Docker, and 9+ professional workloads.
              </p>
            </div>
            <a
              href={PAGE_PATHS.run}
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                navigate("/will-it-run");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a56db] dark:text-[#8ab4f8] hover:underline"
            >
              Run compatibility analysis <Icon name="arrow" size={14} />
            </a>
          </div>

          <div className="p-5 rounded-xl border border-[#e2e2e5] dark:border-[#2d2d31] bg-[#f9f9fb] dark:bg-[#1a1a1e] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#1a56db] dark:text-[#8ab4f8]">Side-by-Side</span>
              <h3 className="text-base font-semibold mt-1 mb-2">Compare Specifications</h3>
              <p className="text-xs text-[#6e6e73] dark:text-[#9e9ea3] leading-relaxed">
                Compare {active.name} side-by-side with other laptops to inspect display matrices, memory channels, and GPU wattage.
              </p>
            </div>
            <a
              href={`/compare?slugs=${active.slug},${compareTargetSlug}`}
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                trackEvent("compare_devices", {
                  action: "open_from_detail",
                  device_count: 2,
                  device_slugs: `${active.slug},${compareTargetSlug}`,
                });
                navigate(`/compare?slugs=${active.slug},${compareTargetSlug}`);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a56db] dark:text-[#8ab4f8] hover:underline"
            >
              Open comparison matrix <Icon name="arrow" size={14} />
            </a>
          </div>

          <div className="p-5 rounded-xl border border-[#e2e2e5] dark:border-[#2d2d31] bg-[#f9f9fb] dark:bg-[#1a1a1e] flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#1a56db] dark:text-[#8ab4f8]">Hardware Architecture</span>
              <h3 className="text-base font-semibold mt-1 mb-2">Architecture Guides</h3>
              <p className="text-xs text-[#6e6e73] dark:text-[#9e9ea3] leading-relaxed">
                Read our in-depth guides covering neural processing units (NPUs), OLED vs Mini-LED displays, and RAM sizing.
              </p>
            </div>
            <a
              href={PAGE_PATHS.articles}
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                navigate("/explained");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a56db] dark:text-[#8ab4f8] hover:underline"
            >
              Read Tech Explained <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
      </section>
      <section id="similar" className="section shell">
        <SectionHead
          eyebrow="Comparable hardware"
          title="You may also consider"
          action="Browse all laptops"
          actionHref={PAGE_PATHS.laptops}
          onAction={() => setPage("laptops")}
        />
        <div className="similar-grid">
          {similarLaptops.map((item) => (
            <article key={item.slug}>
              <DeviceArt tone={item.tone} compact image={item.image} />
              <p className="eyebrow">{item.brand}</p>
              <h3>{item.name}</h3>
              <p>
                {item.cpu}
                <br />
                {item.display}
              </p>
              <a
                href={`/laptops/${item.slug}`}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return;
                  e.preventDefault();
                  setPage("details", item);
                }}
              >
                Details <Icon name="arrow" size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function SpecTable({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div className="spec-table">
      <h3>{title}</h3>
      {rows.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function Comparison({
  setPage: _setPageProp,
}: {
  setPage?: (page: Page, laptop?: Laptop) => void;
  _setPage?: (page: Page) => void;
  selected?: Laptop[];
  onAddDevice?: (laptop: Laptop) => void;
  onRemoveDevice?: (slug: string) => void;
}) {
  const { formatPrice } = useCurrency();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read slugs from URL parameter so links are fully shareable and reloadable
  const slugsParam =
    searchParams.get("slugs") ??
    "apple-macbook-air-13-m3,dell-xps-13-9340-2024";

  const currentSlugs = useMemo(() => {
    const list = slugsParam
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return list.length ? list : ["apple-macbook-air-13-m3", "dell-xps-13-9340-2024"];
  }, [slugsParam]);

  const [highlightDiff, setHighlightDiff] = useState(true);
  const [addOpen, setAddOpen] = useState(false);

  // Fetch real database records using TanStack Query
  const {
    data: compareLaptopsData,
    isLoading,
    isError,
    error,
    refetch,
  } = useLaptopCompare(currentSlugs);

  // Fetch available candidates for adding device
  const { data: allLaptopsResponse } = useLaptops({ limit: 50 });

  const compareItems: Laptop[] = useMemo(() => {
    if (compareLaptopsData && compareLaptopsData.length > 0) {
      return compareLaptopsData.map(adaptLaptopDetail);
    }
    return currentSlugs
      .map((s) => laptops.find((l) => l.slug === s))
      .filter((l): l is Laptop => l !== undefined);
  }, [compareLaptopsData, currentSlugs]);

  const allAvailableLaptops = useMemo(() => {
    if (allLaptopsResponse?.data) {
      return allLaptopsResponse.data.map(adaptLaptopSummary);
    }
    return laptops;
  }, [allLaptopsResponse]);

  const handleAddDevice = (candidateSlug: string) => {
    if (currentSlugs.includes(candidateSlug)) return;
    const nextSlugs = [...currentSlugs.slice(0, 2), candidateSlug];
    trackEvent("compare_devices", {
      action: "add_device",
      added_slug: candidateSlug,
      device_count: nextSlugs.length,
      device_slugs: nextSlugs.join(","),
    });
    setSearchParams({ slugs: nextSlugs.join(",") });
    setAddOpen(false);
  };

  const handleRemoveDevice = (targetSlug: string) => {
    if (currentSlugs.length <= 1) return;
    const nextSlugs = currentSlugs.filter((s) => s !== targetSlug);
    trackEvent("compare_devices", {
      action: "remove_device",
      removed_slug: targetSlug,
      device_count: nextSlugs.length,
      device_slugs: nextSlugs.join(","),
    });
    setSearchParams({ slugs: nextSlugs.join(",") });
  };

  const specRows: { group: string; label: string; values: string[] }[] = [
    {
      group: "General",
      label: "Starting Price",
      values: compareItems.map((l) => (l.price > 0 ? formatPrice(l.price) : "Unlisted")),
    },
    {
      group: "General",
      label: "Form Factor",
      values: compareItems.map((l) => l.eyebrow),
    },
    {
      group: "General",
      label: "OEM Code",
      values: compareItems.map((l) => l.oemCode || "Not specified"),
    },
    {
      group: "Processor",
      label: "Processor Model",
      values: compareItems.map((l) => l.cpu),
    },
    {
      group: "Processor",
      label: "Architecture",
      values: compareItems.map((l) => l.cpuArch || "Not specified"),
    },
    {
      group: "Graphics",
      label: "Graphics Engine",
      values: compareItems.map((l) => l.gpu),
    },
    {
      group: "Graphics",
      label: "GPU Architecture",
      values: compareItems.map((l) => l.gpuArch || "Not specified"),
    },
    {
      group: "Memory",
      label: "Memory (RAM)",
      values: compareItems.map((l) => l.ram),
    },
    {
      group: "Storage",
      label: "Primary Storage",
      values: compareItems.map((l) => l.storage),
    },
    {
      group: "Display",
      label: "Panel Specs",
      values: compareItems.map((l) => l.display),
    },
    {
      group: "Verified Sources",
      label: "Documentation Status",
      values: compareItems.map((l) =>
        l.sources && l.sources.length > 0 && l.sources[0].isVerified
          ? "✓ Manufacturer Verified"
          : "Standard OEM Spec"
      ),
    },
  ];

  const groups = Array.from(new Set(specRows.map((r) => r.group)));

  return (
    <main className="page shell">
      <SeoMeta
        title="Laptop Comparison Matrix — Side-by-Side Sourced Analysis"
        description="Compare laptop configurations side-by-side with verified database records and highlighted architectural differences."
        canonicalPath="/compare"
      />
      <div className="page-title">
        <p className="eyebrow">Side-by-side analysis</p>
        <h1>Laptop comparison</h1>
        <p>Every relevant difference, aligned and sourced from verified database records.</p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 min-h-[360px]">
          <Loader size="md" label="Assembling hardware comparison matrix..." />
        </div>
      ) : isError ? (
        <div className="empty-state">
          <Icon name="laptop" size={36} />
          <h3 className="mt-3">Unable to load comparison records</h3>
          <p>{(error as Error)?.message || "A network or API error occurred."}</p>
          <button className="primary-button mt-4" onClick={() => refetch()}>
            Retry comparison
          </button>
        </div>
      ) : (
        <div className="comparison-board">
          <div className="compare-products">
            <div className="compare-label-cell">
              <span>Comparing {compareItems.length} devices</span>
              <button
                onClick={() => {
                  const next = !highlightDiff;
                  setHighlightDiff(next);
                  trackEvent("compare_devices", {
                    action: "toggle_differences",
                    highlight_enabled: next,
                    device_count: compareItems.length,
                    device_slugs: currentSlugs.join(","),
                  });
                }}
                style={{
                  background: highlightDiff ? "#1a56db" : "transparent",
                  color: highlightDiff ? "#fff" : "inherit",
                  border: "1px solid #1a56db",
                  padding: "4px 8px",
                  borderRadius: "4px",
                  fontSize: "12px",
                }}
              >
                {highlightDiff ? "✓ Differences highlighted" : "Highlight differences"}
              </button>
            </div>
            {compareItems.map((item) => (
              <div className="compare-product" key={item.slug}>
                <DeviceArt tone={item.tone} compact image={item.image} />
                <small>{item.brand}</small>
                <h2>{item.name}</h2>
                {compareItems.length > 2 && (
                  <button
                    className="remove-link"
                    onClick={() => handleRemoveDevice(item.slug)}
                    aria-label={`Remove ${item.name} from comparison`}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {compareItems.length < 3 && (
              <div className="relative">
                <button
                  className="add-product"
                  onClick={() => setAddOpen(!addOpen)}
                  aria-expanded={addOpen}
                >
                  <span>
                    <Icon name="plus" />
                  </span>
                  Add device
                </button>
                {addOpen && (
                  <div className="absolute top-full left-0 z-50 w-72 mt-2 bg-white dark:bg-[#1f1f23] border border-[#e2e2e5] dark:border-[#38383c] rounded shadow-lg p-2 max-h-64 overflow-y-auto">
                    <p className="text-xs font-semibold px-2 py-1 text-[#6e6e73]">Select device:</p>
                    {allAvailableLaptops
                      .filter((l) => !currentSlugs.includes(l.slug))
                      .map((candidate) => (
                        <button
                          key={candidate.slug}
                          className="w-full text-left text-xs p-2 hover:bg-[#f0f0f4] dark:hover:bg-[#2c2c30] rounded flex items-center justify-between"
                          onClick={() => handleAddDevice(candidate.slug)}
                        >
                          <span className="truncate pr-2">{candidate.name}</span>
                          <span className="font-mono font-bold shrink-0">
                            {formatPrice(candidate.price)}
                          </span>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="verdict-strip">
            <div>
              <p className="eyebrow">At a glance</p>
              <strong>Different strengths, different priorities.</strong>
            </div>
            <p>
              <b>{compareItems[0]?.name}</b> ({compareItems[0]?.cpu}) excels at high efficiency.{" "}
              {compareItems[1] ? (
                <>
                  <b>{compareItems[1].name}</b> ({compareItems[1].gpu}) brings alternative capability.
                </>
              ) : null}
            </p>
          </div>
          <div className="compare-table">
            {groups.map((group) => (
              <div className="compare-group" key={group}>
                <h3>{group}</h3>
                {specRows
                  .filter((r) => r.group === group)
                  .map((row) => {
                    const isDiff = new Set(row.values).size > 1;
                    return (
                      <div
                        className="compare-row"
                        key={row.label}
                        style={
                          highlightDiff && isDiff
                            ? { background: "rgba(26, 86, 219, 0.04)" }
                            : {}
                        }
                      >
                        <span>{row.label}</span>
                        {row.values.map((val, idx) => (
                          <strong
                            key={idx}
                            className={highlightDiff && isDiff ? "different" : ""}
                          >
                            {val}
                          </strong>
                        ))}
                        <i />
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
          <p className="source-note">
            Specifications are verified against authoritative manufacturer source documentation.
            Differences highlight contrasting engineering parameters.
          </p>
        </div>
      )}
    </main>
  );
}

function WillItRun({ allLaptops }: { allLaptops?: Laptop[] }) {
  const { formatPrice } = useCurrency();
  // Query dynamic database laptops if available
  const { data: dynamicLaptopsResponse } = useLaptops({ limit: 60 });
  const list = useMemo(() => {
    if (dynamicLaptopsResponse?.data && dynamicLaptopsResponse.data.length > 0) {
      return dynamicLaptopsResponse.data.map(adaptLaptopSummary);
    }
    return allLaptops && allLaptops.length ? allLaptops : laptops;
  }, [dynamicLaptopsResponse, allLaptops]);

  const [selectedCategory, setSelectedCategory] = useState<"all" | WorkloadCategory>("all");
  const [selectedLaptopSlug, setSelectedLaptopSlug] = useState(list[8]?.slug || list[0].slug);
  const [selectedWorkloadId, setSelectedWorkloadId] = useState(WORKLOADS_DATABASE[0].id);
  const [analyzed, setAnalyzed] = useState(false);

  const filteredWorkloads = useMemo(() => {
    if (selectedCategory === "all") return WORKLOADS_DATABASE;
    return WORKLOADS_DATABASE.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const activeLaptop = list.find((l) => l.slug === selectedLaptopSlug) || list[0];
  const activeWorkload =
    WORKLOADS_DATABASE.find((w) => w.id === selectedWorkloadId) ||
    filteredWorkloads[0] ||
    WORKLOADS_DATABASE[0];

  const analysis = useMemo(() => {
    return evaluateCompatibility(activeLaptop, activeWorkload);
  }, [activeLaptop, activeWorkload]);

  return (
    <main className="page run-page">
      <SeoMeta
        title="Will It Run? — Laptop Workload & Game Compatibility Engine"
        description="Evaluate laptop hardware against developer-certified minimum and recommended system requirements. Check games, creative suites, and developer tools for hardware bottlenecks."
        canonicalPath="/will-it-run"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Technoryn Will It Run?",
          url: "https://technoryn.me/will-it-run",
          applicationCategory: "HardwareCompatibilityEvaluation",
          description: "Heuristic hardware compatibility evaluation against official developer requirements.",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }}
      />
      <div className="shell">
        <div className="page-title">
          <p className="eyebrow">Compatibility engine</p>
          <h1>Will it run?</h1>
          <p>
            Evaluate your laptop hardware against developer-certified minimum & recommended system
            requirements with heuristic bottleneck detection.
          </p>
        </div>

        <div className="run-builder">
          {/* Panel 1: Hardware Selection */}
          <section className="run-panel">
            <div className="panel-head">
              <span>01</span>
              <div>
                <h2>Your hardware</h2>
                <p>Select any verified laptop configuration from the database.</p>
              </div>
            </div>
            <label className="form-field">
              <span>Laptop</span>
              <select
                id="laptop-select"
                value={selectedLaptopSlug}
                onChange={(e) => {
                  setSelectedLaptopSlug(e.target.value);
                  setAnalyzed(false);
                }}
              >
                {list.map((l) => (
                  <option key={l.slug} value={l.slug}>
                    {l.brand} {l.name} ({formatPrice(l.price)})
                  </option>
                ))}
              </select>
            </label>
            <div className="hardware-summary">
              <SpecMini label="CPU" value={activeLaptop.cpu} />
              <SpecMini label="GPU" value={activeLaptop.gpu} />
              <SpecMini label="Memory" value={activeLaptop.ram} />
              <SpecMini label="Resolution" value={activeLaptop.display.split("·")[0] || activeLaptop.display} />
            </div>
          </section>

          {/* Panel 2: Workload Selection */}
          <section className="run-panel">
            <div className="panel-head">
              <span>02</span>
              <div>
                <h2>Workload & Software</h2>
                <p>Choose an application or game from our verified requirements database.</p>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-1.5 flex-wrap mb-3">
              {[
                { id: "all", label: "All Workloads" },
                { id: "game", label: "Games" },
                { id: "creative", label: "Creative" },
                { id: "development", label: "Development" },
                { id: "engineering", label: "Engineering" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    const nextCat = tab.id as "all" | WorkloadCategory;
                    setSelectedCategory(nextCat);
                    const matching =
                      nextCat === "all"
                        ? WORKLOADS_DATABASE
                        : WORKLOADS_DATABASE.filter((w) => w.category === nextCat);
                    if (matching.length > 0 && !matching.some((m) => m.id === selectedWorkloadId)) {
                      setSelectedWorkloadId(matching[0].id);
                    }
                    setAnalyzed(false);
                  }}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-full border transition-all ${selectedCategory === tab.id
                      ? "bg-[#111112] text-white border-[#111112] dark:bg-white dark:text-[#111112] dark:border-white"
                      : "bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#6e6e73] dark:text-[#a1a1a6] border-transparent hover:border-[#d2d2d7]"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <label className="form-field">
              <span>Title</span>
              <select
                id="workload-select"
                value={activeWorkload.id}
                onChange={(e) => {
                  setSelectedWorkloadId(e.target.value);
                  setAnalyzed(false);
                }}
              >
                {filteredWorkloads.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.title} ({w.genre})
                  </option>
                ))}
              </select>
            </label>

            <div className="selected-game">
              <div className="game-cover">
                {activeWorkload.coverImage ? (
                  <img
                    src={activeWorkload.coverImage}
                    alt={activeWorkload.title}
                    className={activeWorkload.coverImage.endsWith(".svg") ? "!object-contain p-3" : ""}
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = "none";
                      if (e.currentTarget.parentElement) {
                        e.currentTarget.parentElement.style.background = "#f1d847";
                        e.currentTarget.parentElement.style.color = "#191919";
                        e.currentTarget.parentElement.innerText = activeWorkload.coverCode;
                      }
                    }}
                  />
                ) : (
                  activeWorkload.coverCode
                )}
              </div>
              <div className="min-w-0">
                <small>
                  {activeWorkload.developer} · {activeWorkload.year} · v{activeWorkload.version}
                </small>
                <strong>{activeWorkload.title}</strong>
                <span>{activeWorkload.genre}</span>
              </div>
            </div>

            <button
              className="primary-button"
              onClick={() => {
                setAnalyzed(true);
                trackEvent("will_it_run_analyze", {
                  laptop_slug: activeLaptop.slug,
                  laptop_brand: activeLaptop.brand,
                  laptop_name: activeLaptop.name,
                  workload_id: activeWorkload.id,
                  workload_title: activeWorkload.title,
                  workload_category: activeWorkload.category,
                  compatibility_status: analysis.status,
                  confidence: analysis.confidence,
                });
              }}
            >
              Analyze compatibility <Icon name="arrow" size={17} />
            </button>
          </section>
        </div>

        {analyzed && (
          <section className="run-results">
            {/* Status Hero */}
            <div className="result-status">
              <span>
                <Icon
                  name={
                    analysis.status === "recommended"
                      ? "check"
                      : analysis.status === "minimum"
                        ? "compare"
                        : "close"
                  }
                  size={24}
                />
              </span>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="eyebrow !mb-0">Estimated Compatibility</p>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#e8f0fe] text-[#1a56db] dark:bg-[#1a2b40] dark:text-[#8ab4f8]">
                    Heuristic Model
                  </span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${analysis.confidence === "High Confidence"
                        ? "bg-[#e6f4ea] text-[#137333] dark:bg-[#14301d] dark:text-[#81c995]"
                        : "bg-[#fef7e0] text-[#b06000] dark:bg-[#38260e] dark:text-[#fdd663]"
                      }`}
                  >
                    {analysis.confidence}
                  </span>
                </div>
                <h2>{analysis.headline}</h2>
                <p>{analysis.summary}</p>

                {/* Sourced Reference */}
                <div className="mt-2 text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                  Verified Developer Source:{" "}
                  <a
                    href={activeWorkload.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0066cc] dark:text-[#2997ff] hover:underline"
                  >
                    Official Requirements Spec ↗
                  </a>{" "}
                  (Updated {activeWorkload.verificationDate})
                </div>
              </div>
              <strong>{analysis.fitTag}</strong>
            </div>

            {/* Bottlenecks and Upgrades if present */}
            {(analysis.bottlenecks.length > 0 || analysis.upgradeSuggestions.length > 0) && (
              <div className="mt-4 p-4 rounded-xl border border-[#fee2e2] bg-[#fff5f5] dark:border-[#4c1d1d] dark:bg-[#200f0f] text-sm space-y-3">
                {analysis.bottlenecks.length > 0 && (
                  <div>
                    <strong className="text-[#991b1b] dark:text-[#fca5a5] block mb-1.5 font-mono text-sm uppercase tracking-wider">
                      Hardware Bottlenecks Identified
                    </strong>
                    <ul className="list-disc list-inside text-[#7f1d1d] dark:text-[#f87171] space-y-1.5 text-[14.5px] leading-relaxed">
                      {analysis.bottlenecks.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {analysis.upgradeSuggestions.length > 0 && (
                  <div className="pt-2 border-t border-[#fecaca] dark:border-[#5c2424]">
                    <strong className="text-[#1e40af] dark:text-[#93c5fd] block mb-1.5 font-mono text-sm uppercase tracking-wider">
                      Configuration Suggestions
                    </strong>
                    <ul className="list-disc list-inside text-[#1e3a8a] dark:text-[#bfdbfe] space-y-1.5 text-[14.5px] leading-relaxed">
                      {analysis.upgradeSuggestions.map((u, idx) => (
                        <li key={idx}>{u}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Detailed Requirements Grid */}
            <div className="requirements-grid">
              <div>
                <h3>System specifications breakdown</h3>
                {[
                  [
                    "Processor",
                    activeWorkload.recCpu,
                    activeLaptop.cpu,
                    analysis.checks.cpu.passRec
                      ? "Recommended Passed"
                      : analysis.checks.cpu.passMin
                        ? "Minimum Met"
                        : "Below Minimum",
                  ],
                  [
                    "Graphics",
                    activeWorkload.recGpu,
                    activeLaptop.gpu,
                    analysis.checks.gpu.passRec
                      ? "Recommended VRAM"
                      : analysis.checks.gpu.passMin
                        ? "Minimum VRAM"
                        : "Limited VRAM",
                  ],
                  [
                    "Memory",
                    `${activeWorkload.recRamGb} GB recommended (Min: ${activeWorkload.minRamGb} GB)`,
                    activeLaptop.ram,
                    analysis.checks.ram.passRec
                      ? "Target Exceeded"
                      : analysis.checks.ram.passMin
                        ? "Capacity Met"
                        : "Memory Ceiling",
                  ],
                  [
                    "Storage",
                    `~${activeWorkload.storageGb} GB free space`,
                    activeLaptop.storage,
                    analysis.checks.storage.passRec
                      ? "Headroom Met"
                      : analysis.checks.storage.passMin
                        ? "Tight Space"
                        : "Insufficient Space",
                  ],
                  [
                    "Platform / OS",
                    activeWorkload.supportedOs.join(", "),
                    analysis.checks.os.detail,
                    analysis.checks.os.compatible ? "Supported Platform" : "OS Mismatch",
                  ],
                  [
                    "Target Preset",
                    activeWorkload.targetPreset,
                    "Estimated Heuristic Target",
                    "Heuristic Estimate",
                  ],
                ].map(([label, req, yours, tag]) => (
                  <div className="requirement-row" key={label}>
                    <span>
                      {label}
                      <small>Target: {req}</small>
                    </span>
                    <strong>{yours}</strong>
                    <i
                      className={
                        tag.includes("Passed") || tag.includes("Exceeded") || tag.includes("Supported") || tag.includes("Headroom")
                          ? "!text-[#137333] dark:!text-[#81c995]"
                          : tag.includes("Limited") || tag.includes("Ceiling") || tag.includes("Mismatch") || tag.includes("Insufficient")
                            ? "!text-[#c5221f] dark:!text-[#f28b82]"
                            : ""
                      }
                    >
                      {tag}
                    </i>
                  </div>
                ))}
              </div>

              {/* Performance & Limitations Card */}
              <div className="performance-card">
                <p className="eyebrow">Expected Experience (Estimate)</p>
                <h3>{analysis.expectedExperience}</h3>

                {/* Bklit UI FPS Performance Dial */}
                <div className="my-3 py-2 flex justify-center bg-black/5 dark:bg-white/[0.02] border border-black/5 dark:border-white/5 rounded-xl">
                  <FpsGauge
                    fps={analysis.estimatedFpsOrPace}
                    preset={activeWorkload.targetPreset}
                    size={210}
                  />
                </div>

                <strong>{analysis.estimatedFpsOrPace}</strong>
                <p className="mt-2 text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                  Preset Target: {activeWorkload.targetPreset}
                  <br />
                  Required Free Storage: ~{activeWorkload.storageGb} GB
                </p>

                <div className="confidence mt-4">
                  <span>Compatibility Tier</span>
                  <b>{analysis.fitTag}</b>
                </div>

                <div className="mt-4 p-3 rounded-lg bg-[#f0f0f2] dark:bg-[#1e1e20] text-[#6e6e73] dark:text-[#a1a1a6] text-[11px] leading-relaxed">
                  <strong>Notice:</strong> Performance expectations and frame rate brackets are
                  calculated using developer-published requirements, instruction set support, and OEM
                  thermal envelope heuristic models. They are not physical laboratory benchmark results.
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

function HardwareDatabase() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("Processors");
  const [query, setQuery] = useState("");
  const rows = (hardwareData[tab] || []).filter((r) =>
    r.join(" ").toLowerCase().includes(query.toLowerCase())
  );

  const getRowSearchTerm = (row: string[]) => {
    const rawTerm = row[0]
      .replace(/Laptop|SO-DIMM|Anti-Glare|Liquid Retina|Dynamic|\(.*?\)/gi, "")
      .trim();
    return rawTerm.split(/\s+/).slice(0, 3).join(" ") || row[0];
  };

  const handleRowSelect = (row: string[]) => {
    const searchTerm = getRowSearchTerm(row);
    trackEvent("laptop_search", {
      search_term: searchTerm.slice(0, 100),
      source: "hardware_table",
      hardware_category: tab,
    });
    navigate(`/laptops?q=${encodeURIComponent(searchTerm)}`);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <main className="page shell">
      <SeoMeta
        title="Hardware Database — Processors, GPUs & Memory Reference"
        description="Explore structured technical specifications for modern laptop processors, graphics chips, memory technologies, and displays."
        canonicalPath="/hardware"
      />
      <div className="page-title">
        <p className="eyebrow">Reference library</p>
        <h1>Hardware database</h1>
        <p>Structured specifications for the components and technologies inside modern devices. Select any entry to find matching laptops.</p>
      </div>
      <div className="hardware-categories">
        {["Processors", "Graphics", "Memory", "Storage", "Displays", "Wi‑Fi", "Cameras"].map(
          (item) => (
            <button
              className={tab === item ? "active" : ""}
              onClick={() => {
                setTab(item);
                setQuery("");
              }}
              key={item}
            >
              {item}
            </button>
          )
        )}
      </div>
      <div className="database-toolbar">
        <label className="catalog-search">
          <Icon name="search" size={18} />
          <input
            id="hardware-db-search"
            name="hardwareDbSearch"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${tab.toLowerCase()}...`}
            aria-label={`Search ${tab.toLowerCase()}`}
          />
        </label>
        <span className="text-sm font-mono text-[#6e6e73]">
          Showing {rows.length} entries
        </span>
      </div>
      {rows.length > 0 ? (
        <div className="data-table">
          <div className="data-head">
            <span>Name</span>
            <span>Configuration</span>
            <span>Key specification</span>
            <span>Introduced</span>
            <i />
          </div>
          {rows.map((row) => (
            <a
              key={row[0]}
              href={`/laptops?q=${encodeURIComponent(getRowSearchTerm(row))}`}
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return;
                e.preventDefault();
                handleRowSelect(row);
              }}
              title={`Search laptops featuring ${row[0]}`}
            >
              <strong>{row[0]}</strong>
              <span>{row[1]}</span>
              <span>{row[2]}</span>
              <span>{row[3]}</span>
              <Icon name="chevron" size={17} />
            </a>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No matching {tab.toLowerCase()} entries</h3>
          <p>No specifications in {tab} match "{query}".</p>
          <button type="button" className="primary-button mt-4" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      )}
      <div className="database-info">
        <div>
          <p className="eyebrow">Research standard</p>
          <h2>Data with context</h2>
        </div>
        <p>
          Our database separates manufacturer specifications, independently measured results, and
          informed estimates. Every entry includes source and update metadata so you can judge the
          evidence.
        </p>
      </div>
    </main>
  );
}

function TechExplained() {
  const [readingIndex, setReadingIndex] = useState<number | null>(null);
  const [heroIndex, setHeroIndex] = useState<number>(0);
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [transitioningOut, setTransitioningOut] = useState<boolean>(false);
  const [overviewKey, setOverviewKey] = useState<number>(0);
  const navigate = useNavigate();

  const openArticleWithTransition = (index: number) => {
    setTransitioningOut(true);
    window.setTimeout(() => {
      setReadingIndex(index);
      setTransitioningOut(false);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 320);
  };

  const closeArticleWithTransition = () => {
    setTransitioningOut(true);
    window.setTimeout(() => {
      setReadingIndex(null);
      setTransitioningOut(false);
      setOverviewKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }, 280);
  };

  const articlesData = [
    {
      category: "Processors",
      title: "What an NPU actually does in a modern laptop",
      excerpt: "A practical guide to local AI acceleration, shared memory, and the workloads that benefit.",
      time: "8 min read",
      image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=84",
      updated: "Updated Nov 2026",
      featuredDevices: [
        { slug: "apple-macbook-pro-14-m4-pro", name: "MacBook Pro 14 (M4 Pro)", brand: "Apple", note: "16-core Neural Engine · Up to 38 TOPS" },
        { slug: "lenovo-thinkpad-x1-carbon-gen12", name: "ThinkPad X1 Carbon Gen 12", brand: "Lenovo", note: "Intel Core Ultra 7 155U · Intel AI Boost NPU" },
        { slug: "asus-zenbook-14-oled-2024", name: "ZenBook 14 OLED UX3405", brand: "ASUS", note: "Intel Core Ultra 7 155H · Dual NPU engines" },
        { slug: "microsoft-surface-laptop-7-13", name: "Surface Laptop 7 13.8", brand: "Microsoft", note: "Snapdragon X Elite · 45 TOPS Hexagon NPU" },
      ],
      content: (
        <>
          <p className="lead">
            The neural processing unit has become a standard line item on laptop specification
            sheets. But its real role is narrower—and more useful—than the marketing often suggests.
          </p>
          <h2>First, what is an NPU?</h2>
          <p>
            An NPU is a specialized processor designed for the matrix-heavy calculations common in
            machine-learning tasks. Unlike a CPU, which handles a broad variety of sequential work,
            or a GPU, which excels at highly parallel graphics and compute, an NPU targets sustained
            AI workloads at low power.
          </p>
          <blockquote>
            Think of the NPU as an efficiency engine: it handles suitable background AI tasks
            without waking the more power-hungry CPU or GPU.
          </blockquote>
          <h2>Where it makes a measurable difference</h2>
          <p>
            Background effects in video calls are the clearest example. Subject isolation,
            eye-contact correction, and noise suppression can run continuously on an NPU while
            consuming less energy. Some creative tools also use it for image masking and local
            generation, though software support remains uneven.
          </p>
          <h2>What the TOPS figure leaves out</h2>
          <p>
            Trillions of operations per second (TOPS) is useful for understanding peak theoretical throughput,
            but it is not a complete performance measure. Memory bandwidth, supported precision formats (INT8 vs FP16),
            software runtime drivers (ONNX Runtime, DirectML, Apple Core ML), and thermal limits all dictate real-world efficiency.
          </p>
        </>
      ),
    },
    {
      category: "Displays",
      title: "OLED vs mini-LED: choosing the right laptop display",
      excerpt: "Contrast, brightness, burn-in, battery life, and color accuracy—without the marketing haze.",
      time: "11 min read",
      image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?auto=format&fit=crop&w=1200&q=84",
      updated: "Updated Nov 2026",
      featuredDevices: [
        { slug: "asus-zenbook-14-oled-2024", name: "ZenBook 14 OLED UX3405", brand: "ASUS", note: "2.8K 120Hz OLED · 500 nits HDR · 0.2ms" },
        { slug: "apple-macbook-pro-16-m4-max", name: "MacBook Pro 16 (M4 Max)", brand: "Apple", note: "Liquid Retina XDR Mini-LED · 1600 nits HDR" },
        { slug: "dell-xps-16-9640", name: "XPS 16 9640 (2024)", brand: "Dell", note: "4K+ OLED Touch · 100% DCI-P3 wide color" },
      ],
      content: (
        <>
          <p className="lead">
            Laptop panel choices have bifurcated between organic light-emitting diodes (OLED) and
            mini-LED full-array local dimming. Both solve the contrast deficiencies of traditional IPS,
            but their physical mechanisms create distinct tradeoffs.
          </p>
          <h2>The fundamental physics: Emissive vs. Transmissive</h2>
          <p>
            OLED is an emissive technology: every individual subpixel generates its own light. Turning a pixel off
            results in zero light emission—delivering true infinite contrast ratio without haloing.
            Mini-LED remains transmissive: a liquid crystal layer modulates light produced by thousands of microscopic
            LED backlights grouped into discrete local dimming zones.
          </p>
          <blockquote>
            For dark-room movie viewing, photo retouching, and true black levels, OLED has no rival.
            For outdoor daylight workflows and sustained 1,000+ nit HDR mastering, Mini-LED provides unchallenged continuous luminance.
          </blockquote>
          <h2>Power consumption and static burn-in</h2>
          <p>
            OLED power consumption scales directly with the average picture level (APL). A bright white document editor
            draws significantly more battery on OLED than a dark-mode IDE. Furthermore, while modern pixel-shifting and
            tandem OLED stacks have minimized burn-in, static menu bars remain safer on Mini-LED over 5+ year lifecycles.
          </p>
        </>
      ),
    },
    {
      category: "Buying guides",
      title: "How much memory do you need in 2025?",
      excerpt: "A workload-first way to choose between 16, 24, 32, and 64 GB.",
      time: "6 min read",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=84",
      updated: "Updated Nov 2026",
      featuredDevices: [
        { slug: "framework-laptop-13-amd-7040", name: "Framework Laptop 13 (AMD)", brand: "Framework", note: "User-upgradeable DDR5 SO-DIMM up to 64GB" },
        { slug: "lenovo-thinkpad-p1-gen7", name: "ThinkPad P1 Gen 7", brand: "Lenovo", note: "64GB LPCAMM2 Next-Gen High Bandwidth" },
        { slug: "apple-macbook-pro-14-m4-pro", name: "MacBook Pro 14 (M4 Pro)", brand: "Apple", note: "Unified Memory Architecture · Up to 273 GB/s" },
      ],
      content: (
        <>
          <p className="lead">
            RAM requirements are driven by concurrency rather than raw processing speed.
            Understanding how your operating system and application memory pools interact prevents expensive over-purchasing or debilitating swap file thrashing.
          </p>
          <h2>16 GB: The Modern Standard Baseline</h2>
          <p>
            In 2025, 16 GB has rightfully replaced 8 GB as the absolute minimum. Operating systems,
            modern Chromium-based browsers with 20+ tabs, background communication tools, and office suites comfortably consume 10–12 GB of memory.
          </p>
          <h2>32 GB: The Sweet Spot for Creators & Engineers</h2>
          <p>
            If your daily workflow involves Docker containers, multi-track 4K video timelines in DaVinci Resolve,
            local databases, or IDEs like IntelliJ and Android Studio, 32 GB provides the requisite headroom without relying on SSD swap.
          </p>
          <blockquote>
            Unified Memory on Apple Silicon shares the memory pool between CPU and GPU. A 24 GB or 36 GB MacBook
            allocates memory dynamically, enabling large AI weights and video frames to reside directly in fast cache.
          </blockquote>
          <h2>64 GB and Beyond: When is it mandatory?</h2>
          <p>
            Local large language model (LLM) inference (e.g. running 70B parameter models via Ollama or LM Studio),
            virtual machine clusters, and complex 3D engineering CAD assemblies are the primary drivers for 64 GB or more.
          </p>
        </>
      ),
    },
  ];

  if (readingIndex !== null) {
    const article = articlesData[readingIndex] || articlesData[0];
    return (
      <main
        key={`reading-${readingIndex}`}
        className={`reading-page reading-page-animate tech-explained-stage ${transitioningOut ? "is-leaving" : ""}`}
      >
        <SeoMeta
          title={`${article.title} — Tech Explained`}
          description={article.excerpt}
          canonicalPath="/explained"
          ogType="article"
          ogImage={article.image}
          schemaJson={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            image: article.image,
            author: {
              "@type": "Organization",
              name: "Technoryn Research Desk",
            },
            publisher: {
              "@type": "Organization",
              name: "Technoryn",
            },
          }}
        />
        <div className="article-hero shell">
          <button className="back-link" onClick={closeArticleWithTransition}>
            ← Back to Tech Explained
          </button>
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="article-deck">{article.excerpt}</p>
          <div className="byline">
            <span>Technoryn Research Desk</span>
            <span>{article.time}</span>
            <span>{article.updated}</span>
          </div>
        </div>
        <img className="article-hero-image" src={article.image} alt={article.title} />
        <article className="article-body">
          {article.content}

          {article.featuredDevices && article.featuredDevices.length > 0 && (
            <div className="mt-10 pt-6 border-t border-[#e2e2e5] dark:border-[#2d2d31]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-[#6e6e73] dark:text-[#a1a1a6] mb-3">
                Verified Hardware Configurations Featuring This Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {article.featuredDevices.map((dev) => (
                  <div
                    key={dev.slug}
                    className="p-3.5 rounded-lg border border-[#e2e2e5] dark:border-[#38383c] bg-[#f8f9fa] dark:bg-[#1e1e22] flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#1a56db] dark:text-[#8ab4f8]">
                        {dev.brand}
                      </span>
                      <strong className="block text-sm font-semibold mt-0.5">{dev.name}</strong>
                      <span className="text-xs text-[#6e6e73] dark:text-[#9e9ea3] mt-1 block">
                        {dev.note}
                      </span>
                    </div>
                    <a
                      href={`/laptops/${dev.slug}`}
                      onClick={(e) => {
                        if (!shouldHandleClientNav(e)) return;
                        e.preventDefault();
                        navigate(`/laptops/${dev.slug}`);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1a56db] dark:text-[#8ab4f8] hover:underline"
                    >
                      View Specs & Verification <Icon name="arrow" size={13} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
    );
  }

  const heroArticle = articlesData[heroIndex] || articlesData[0];
  const visibleArticles =
    selectedTopic === "All"
      ? articlesData.map((a, idx) => ({ ...a, originalIndex: idx }))
      : articlesData
          .map((a, idx) => ({ ...a, originalIndex: idx }))
          .filter((a) => a.category.toLowerCase() === selectedTopic.toLowerCase());

  return (
    <main
      key={`overview-${overviewKey}`}
      className={`tech-explained-stage ${transitioningOut ? "is-leaving" : ""}`}
    >
      <SeoMeta
        title="Technology Explained — In-Depth Laptop & Hardware Architecture Guides"
        description="Deep technical analysis and practical hardware guides on laptop NPUs, OLED displays, thermal architectures, and modern silicon."
        canonicalPath="/explained"
        ogType="article"
        schemaJson={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Technoryn Tech Explained",
          description: "Deep technical analysis and practical hardware guides on laptop NPUs, OLED displays, thermal architectures, and modern silicon.",
          url: "https://technoryn.me/explained",
        }}
      />
      <section className="shell">
        <div className="editorial-split-hero" key={`hero-slide-${heroIndex}-${overviewKey}`}>
          <div className="editorial-split-left">
            <div className="editorial-kicker-wrap">
              <span className="editorial-kicker-text">
                Technoryn Editorial · {heroArticle.category}
              </span>
              <div className="editorial-kicker-rule" />
            </div>

            <h1 className="editorial-split-heading">
              <span className="lead-thin">Technology,</span>
              <span className="lead-mid">Explained</span>
              <span className="lead-bold">Clearly.</span>
            </h1>

            <div className="editorial-info-drawer">
              <strong>{heroArticle.title}</strong>
              <p>{heroArticle.excerpt}</p>
            </div>

            <div className="editorial-split-actions">
              <button
                className="editorial-read-cta"
                onClick={() => openArticleWithTransition(heroIndex)}
              >
                Read More <Icon name="arrow" size={16} />
              </button>
              <div className="editorial-story-dots" role="tablist" aria-label="Featured articles">
                {articlesData.map((a, i) => (
                  <button
                    key={a.title}
                    type="button"
                    role="tab"
                    aria-selected={heroIndex === i}
                    className={heroIndex === i ? "active" : ""}
                    onClick={() => setHeroIndex(i)}
                    title={a.title}
                  >
                    0{i + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="editorial-split-right"
            onClick={() => openArticleWithTransition(heroIndex)}
            aria-label={`Read ${heroArticle.title}`}
          >
            <img src={heroArticle.image} alt={heroArticle.title} />
            <span className="editorial-split-badge">
              Featured 0{heroIndex + 1} · {heroArticle.category} · {heroArticle.time}
            </span>
          </button>
        </div>
      </section>
      <section className="topics shell">
        <span>Explore topics</span>
        {["All", "Processors", "Displays", "Buying guides"].map(
          (x) => (
            <button
              key={x}
              className={selectedTopic === x ? "!bg-[#111112] !text-white dark:!bg-white dark:!text-[#111112]" : ""}
              onClick={() => setSelectedTopic(x)}
            >
              {x}
            </button>
          )
        )}
      </section>
      <section className="section shell">
        <SectionHead eyebrow="Latest analysis" title="New in Tech Explained" />
        <div className="editorial-list">
          {visibleArticles.map((article) => (
            <article key={article.title}>
              <button
                className="editorial-thumb"
                onClick={() => openArticleWithTransition(article.originalIndex)}
              >
                <img src={article.image} alt={article.title} />
              </button>
              <div>
                <p className="eyebrow">{article.category}</p>
                <h2>
                  <button onClick={() => openArticleWithTransition(article.originalIndex)}>
                    {article.title}
                  </button>
                </h2>
                <p>{article.excerpt}</p>
                <span>
                  {article.time} · {article.updated}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-tint">
        <div className="shell guides">
          <SectionHead eyebrow="Build your foundation" title="Essential guides" />
          <div className="guide-grid">
            {[
              { title: "What an NPU actually does", desc: "Local AI acceleration, memory bandwidth, and TOPS metrics explained.", idx: 0 },
              { title: "OLED vs mini-LED displays", desc: "Contrast, peak HDR brightness, burn-in, and battery tradeoffs.", idx: 1 },
              { title: "How much RAM do you need?", desc: "A workload-first breakdown of 16 GB, 24 GB, 32 GB, and 64 GB tiers.", idx: 2 },
              { title: "Check CPU & GPU silicon specs", desc: "Browse verified laptop processor, GPU wattage, and PCIe SSD tables.", route: "/hardware" },
            ].map((guide, i) =>
              guide.route ? (
                <a
                  key={guide.title}
                  href={guide.route}
                  onClick={(e) => {
                    if (!shouldHandleClientNav(e)) return;
                    e.preventDefault();
                    navigate(guide.route!);
                  }}
                >
                  <span>0{i + 1}</span>
                  <strong>{guide.title}</strong>
                  <p>{guide.desc}</p>
                  <i>
                    Open reference <Icon name="arrow" size={15} />
                  </i>
                </a>
              ) : (
                <button
                  key={guide.title}
                  onClick={() => openArticleWithTransition(guide.idx ?? 0)}
                >
                  <span>0{i + 1}</span>
                  <strong>{guide.title}</strong>
                  <p>{guide.desc}</p>
                  <i>
                    Read guide <Icon name="arrow" size={15} />
                  </i>
                </button>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

type FooterDocKey =
  | "methodology"
  | "about"
  | "editorial"
  | "contact"
  | "privacy"
  | "terms"
  | "sources";

type FooterSection = {
  heading: string;
  paragraphs?: string[];
  listIntro?: string;
  bullets?: { label?: string; text: string }[];
  closing?: string;
};

type TeamMember = {
  label?: string;
  name: string;
  role: string;
  image: string;
};

type FooterDoc = {
  eyebrow: string;
  title: string;
  summary: string;
  paragraphs?: string[];
  points?: string[];
  sections?: FooterSection[];
  team?: TeamMember[];
  email?: {
    address: string;
    subject: string;
    ctaLabel: string;
  };
  cta?: { label: string; page: Page };
};

const footerDocs: Record<FooterDocKey, FooterDoc> = {
  methodology: {
    eyebrow: "Verification Protocol",
    title: "Hardware Benchmarking & Verification",
    summary:
      "Every laptop, GPU, CPU, and workload entry on Technoryn is cross-checked against manufacturer whitepapers, power-limit (TGP/TDP) tables, and sustained thermal curves.",
    points: [
      "CPU & GPU performance scores weight sustained multi-core clocks and real wattage rather than brief boost peaks.",
      "Will It Run? estimates model VRAM pressure, shader throughput, system RAM headroom, and display target resolution.",
      "Display entries track panel type, native resolution, refresh rate, color gamut coverage, and sustained nits.",
    ],
    cta: { label: "Test a Laptop in Will It Run?", page: "run" },
  },
  about: {
    eyebrow: "Technoryn",
    title: "About Technoryn",
    summary:
      "Technoryn is an independent technology platform built to make technology easier to understand and buying decisions easier to make.",
    paragraphs: [
      "Choosing a laptop, smartphone or other device can be confusing. Specifications, processor names, benchmarks, features and pricing often make it difficult to determine which product actually suits your needs. Technoryn aims to simplify that process.",
    ],
    sections: [
      {
        heading: "What We Do",
        paragraphs: [
          "We provide technology information, product comparisons, recommendations and guides designed to help users make informed decisions.",
        ],
        listIntro: "Our platform focuses on:",
        bullets: [
          {
            label: "Product discovery",
            text: "Find laptops and smartphones suited to your budget and requirements.",
          },
          {
            label: "Comparisons",
            text: "Compare specifications, features and hardware differences side by side.",
          },
          {
            label: "Performance insights",
            text: "Understand what processors, GPUs, memory and other components mean in real-world use.",
          },
          {
            label: "Compatibility",
            text: "Explore whether games and software are suitable for particular hardware configurations.",
          },
          {
            label: "Technology guides",
            text: "Learn about the technologies behind the devices you use.",
          },
        ],
      },
      {
        heading: "Our Approach",
        paragraphs: [
          "We believe technology information should be understandable, useful and transparent. Rather than focusing only on specifications or marketing claims, we aim to explain what those specifications mean and how they affect your everyday experience.",
          "Technoryn is an independently operated technology platform, continuously evolving to provide more useful tools, information and recommendations.",
        ],
        closing: "Our goal is simple: help you choose technology with confidence.",
      },
    ],
    team: [
      {
        label: "Built By",
        name: "Sahil Deepak Bagul",
        role: "Founder and Developer of Technoryn",
        image: "/images/team/sahil-bagul.jpg",
      },
      {
        label: "Co-Developer",
        name: "Pratham Bellam",
        role: "Co-Developer of Technoryn",
        image: "/images/team/pratham-bellam.jpg",
      },
    ],
    cta: { label: "Browse Laptop Directory", page: "laptops" },
  },
  editorial: {
    eyebrow: "Editorial Standards",
    title: "How We Write & Update Guides",
    summary:
      "Our Tech Explained deep dives and buyer guides separate silicon architecture facts from sponsor talking points.",
    points: [
      "Every specification claim links back to official ARK/AMD/NVIDIA datasheets, JEDEC memory standards, or PCIe revisions.",
      "When hardware revisions ship (new CPU steppings, BIOS wattage updates, or panel swaps), entries receive a dated verification update.",
      "Corrections and reader-reported OEM variant discrepancies are reviewed and patched within 48 hours.",
    ],
    cta: { label: "Read Tech Explained", page: "articles" },
  },
  contact: {
    eyebrow: "Get in Touch",
    title: "Contact Technoryn",
    summary:
      "Found an incorrect SKU code, missing spec, or want to reach out? Contact Sahil Deepak Bagul directly via email.",
    points: [
      "Direct Email: susbaka190@gmail.com",
      "Topics: Hardware spec corrections, OEM configuration feedback, & inquiries",
    ],
    email: {
      address: "susbaka190@gmail.com",
      subject: "Technoryn Inquiry",
      ctaLabel: "Send Email",
    },
  },
  privacy: {
    eyebrow: "Privacy Policy",
    title: "Minimal Preferences & Traffic Analytics",
    summary:
      "Technoryn stores essential UI preferences locally and uses Google Analytics for aggregate site traffic measurement.",
    points: [
      "Theme selection (dark/light) and preferred display currency stay in localStorage on your device.",
      "Google Analytics measures aggregate page visits and navigation performance without building ad-targeting profiles.",
    ],
  },
  terms: {
    eyebrow: "Terms of Use",
    title: "Specification & Compatibility Disclaimer",
    summary:
      "Hardware benchmarks, game FPS tiers, and retailer price snapshots are provided for informational comparison.",
    points: [
      "Retailer listings and live stock can change independently of OEM configuration sheets; verify exact SKU numbers before checkout.",
      "Simulated workload compatibility provides realistic expectations based on reference drivers and clean thermal conditions.",
    ],
  },
  sources: {
    eyebrow: "Primary Data Sources",
    title: "Verified OEM & Silicon References",
    summary:
      "Specifications and workload matrices aggregate documentation from primary silicon vendors, laptop OEMs, and open benchmark registries.",
    points: [
      "Silicon & API Docs: Intel ARK, AMD Product Specifications, NVIDIA GeForce Technical Briefs, Apple Platform Guides.",
      "Standards & Compliance: JEDEC LPDDR5x/DDR5 timings, PCI-SIG PCIe 4.0/5.0 lanes, USB-IF Power Delivery & DisplayPort specs.",
      "Retailer Normalization: OEM model identifiers (e.g. X1504VA, PH16-72, G634JZR) matched against verified storefront catalogs.",
    ],
    cta: { label: "Explore Hardware Database", page: "hardware" },
  },
};

function Footer({ setPage }: { setPage: (page: Page) => void }) {
  const [activeDoc, setActiveDoc] = useState<FooterDocKey | null>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDoc(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoc]);

  const doc = activeDoc ? footerDocs[activeDoc] : null;

  return (
    <footer>
      <div className="footer-main shell">
        <div className="footer-brand">
          <div className="brand">
            <BrandMark animated className="brand-mark-svg" />
            <span>technoryn</span>
          </div>
          <p>
            Understand hardware.
            <br />
            Make better tech decisions.
          </p>
        </div>
        <div>
          <strong>Research</strong>
          <a
            href={PAGE_PATHS.laptops}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage("laptops");
            }}
          >
            Laptops
          </a>
          <a
            href={PAGE_PATHS.hardware}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage("hardware");
            }}
          >
            Hardware database
          </a>
          <a
            href={PAGE_PATHS.compare}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage("compare");
            }}
          >
            Compare
          </a>
        </div>
        <div>
          <strong>Tools</strong>
          <a
            href={PAGE_PATHS.run}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage("run");
            }}
          >
            Will It Run?
          </a>
          <a
            href={PAGE_PATHS.articles}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return;
              e.preventDefault();
              setPage("articles");
            }}
          >
            Tech Explained
          </a>
          <button onClick={() => setActiveDoc("methodology")}>Methodology</button>
        </div>
        <div>
          <strong>Company</strong>
          <button onClick={() => setActiveDoc("about")}>About</button>
          <button onClick={() => setActiveDoc("editorial")}>Editorial standards</button>
          <button onClick={() => setActiveDoc("contact")}>Contact</button>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© 2026 Technoryn. Independent hardware intelligence.</span>
        <div className="footer-currency-container">
          <CurrencySelector align="left" />
        </div>
        <div className="footer-legal-links">
          <button onClick={() => setActiveDoc("privacy")}>Privacy</button>
          <span aria-hidden="true">·</span>
          <button onClick={() => setActiveDoc("terms")}>Terms</button>
          <span aria-hidden="true">·</span>
          <button onClick={() => setActiveDoc("sources")}>Sources</button>
        </div>
      </div>

      {doc && (
        <div
          className="footer-info-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-info-title"
          onClick={() => setActiveDoc(null)}
        >
          <div className="footer-info-modal" onClick={(e) => e.stopPropagation()}>
            <div className="footer-info-head">
              <div>
                <p className="eyebrow">{doc.eyebrow}</p>
                <h2 id="footer-info-title">{doc.title}</h2>
              </div>
              <button
                className="footer-info-close"
                onClick={() => setActiveDoc(null)}
                aria-label="Close modal"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
            <p className="footer-info-summary">{doc.summary}</p>
            {doc.paragraphs && doc.paragraphs.length > 0 && (
              <div className="footer-info-paragraphs">
                {doc.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
            {doc.points && doc.points.length > 0 && (
              <ul className="footer-info-points">
                {doc.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {doc.sections &&
              doc.sections.map((section) => (
                <div className="footer-info-section" key={section.heading}>
                  <h3>{section.heading}</h3>
                  {section.paragraphs &&
                    section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  {section.listIntro && <p className="footer-info-list-intro">{section.listIntro}</p>}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="footer-info-points">
                      {section.bullets.map((bullet) => (
                        <li key={bullet.text}>
                          {bullet.label && <strong>{bullet.label} — </strong>}
                          <span>{bullet.text}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.closing && (
                    <p className="footer-info-closing">
                      <strong>{section.closing}</strong>
                    </p>
                  )}
                </div>
              ))}
            {doc.team && doc.team.length > 0 && (
              <div className="footer-info-team">
                {doc.team.map((member) => (
                  <div className="footer-info-founder" key={member.name}>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="footer-info-founder-avatar"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="footer-info-founder-meta">
                      <span className="eyebrow">{member.label ?? "Team"}</span>
                      <strong>{member.name}</strong>
                      <p>{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="footer-info-actions">
              {doc.email && (
                <a
                  href={`mailto:${doc.email.address}?subject=${encodeURIComponent(doc.email.subject)}`}
                  className="primary-button"
                >
                  {doc.email.ctaLabel} <Icon name="arrow" size={15} />
                </a>
              )}
              {doc.cta && (
                <a
                  href={PAGE_PATHS[doc.cta.page]}
                  className="primary-button"
                  onClick={(e) => {
                    if (!shouldHandleClientNav(e)) return;
                    e.preventDefault();
                    const target = doc.cta!.page;
                    setActiveDoc(null);
                    setPage(target);
                  }}
                >
                  {doc.cta.label} <Icon name="arrow" size={15} />
                </a>
              )}
              <button className="footer-info-dismiss" onClick={() => setActiveDoc(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const getPageFromPath = (rawPath: string): Page => {
    const path = rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
    if (path === "/" || path === "/home") return "home";
    if (path.startsWith("/laptops/")) return "details";
    if (path === "/laptops") return "laptops";
    if (path.startsWith("/compare")) return "compare";
    if (path.startsWith("/will-it-run") || path.startsWith("/run")) return "run";
    if (path.startsWith("/hardware")) return "hardware";
    if (path.startsWith("/explained") || path.startsWith("/articles")) return "articles";
    return "notfound";
  };

  const [page, setPageState] = useState<Page>(() => getPageFromPath(location.pathname));
  const [selectedLaptop, setSelectedLaptop] = useState<Laptop>(laptops[0]);

  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("technoryn-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    localStorage.setItem("technoryn-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const newPage = getPageFromPath(location.pathname);
    setPageState(newPage);
    if (location.pathname.startsWith("/laptops/")) {
      const slug = location.pathname.replace("/laptops/", "");
      const found = laptops.find((l) => l.slug === slug);
      if (found) setSelectedLaptop(found);
    }
  }, [location.pathname]);

  const setPage = (next: Page, laptop?: Laptop) => {
    if (laptop) setSelectedLaptop(laptop);
    setPageState(next);
    const pathMap: Record<Page, string> = {
      home: "/",
      laptops: "/laptops",
      details: laptop?.slug ? `/laptops/${laptop.slug}` : "/laptops",
      compare: "/compare",
      run: "/will-it-run",
      hardware: "/hardware",
      articles: "/explained",
      notfound: "/404",
    };
    navigate(pathMap[next]);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const content = {
    home: <Home setPage={setPage} onSelectLaptop={(l) => setPage("details", l)} />,
    laptops: (
      <LaptopDirectory
        setPage={setPage}
        onSelectLaptop={(l) => setPage("details", l)}
        onCompareLaptops={(list) => {
          navigate(`/compare?slugs=${list.map((l) => l.slug).join(",")}`);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    ),
    details: (
      <LaptopDetails
        setPage={setPage}
        slug={
          location.pathname.startsWith("/laptops/") && location.pathname.length > 9
            ? location.pathname.replace("/laptops/", "")
            : selectedLaptop.slug
        }
        fallbackLaptop={selectedLaptop}
      />
    ),
    compare: <Comparison setPage={setPage} />,
    run: <WillItRun allLaptops={laptops} />,
    hardware: <HardwareDatabase />,
    articles: <TechExplained />,
    notfound: (
      <main className="page shell">
        <SeoMeta
          title="Page Not Found"
          description="The requested page or hardware configuration could not be found."
          canonicalPath="/404"
          noIndex
        />
        <NotFoundView
          title="Page Not Found"
          message="The page or hardware specification you requested could not be located in the Technoryn database."
          onGoHome={() => setPage("home")}
          onBrowseLaptops={() => setPage("laptops")}
        />
      </main>
    ),
  }[page];

  return (
    <>
      <Header
        page={page}
        setPage={setPage}
        dark={dark}
        toggleTheme={() => setDark((current) => !current)}
      />
      <div key={page} className="site-page-transition">
        {content}
      </div>
      <Footer setPage={setPage} />
    </>
  );
}
