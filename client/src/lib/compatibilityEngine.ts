export type WorkloadCategory = "game" | "creative" | "development" | "engineering";

export interface WorkloadRequirement {
  id: string;
  title: string;
  category: WorkloadCategory;
  developer: string;
  year: string;
  version: string;
  coverCode: string;
  coverImage?: string;
  genre: string;
  minCpu: string;
  minCpuCores: number;
  recCpu: string;
  recCpuCores: number;
  minGpu: string;
  recGpu: string;
  minVramGb: number;
  recVramGb: number;
  minRamGb: number;
  recRamGb: number;
  storageGb: number;
  supportedOs: string[];
  sourceUrl: string;
  verificationDate: string;
  targetPreset: string;
}

export interface CompatibilityAnalysis {
  status: "recommended" | "minimum" | "below_minimum" | "os_incompatible";
  headline: string;
  summary: string;
  fitTag: string;
  expectedExperience: string;
  estimatedFpsOrPace: string;
  confidence: "High Confidence" | "Medium Confidence" | "Experimental";
  bottlenecks: string[];
  upgradeSuggestions: string[];
  checks: {
    cpu: { passMin: boolean; passRec: boolean; detail: string };
    gpu: { passMin: boolean; passRec: boolean; detail: string };
    ram: { passMin: boolean; passRec: boolean; detail: string };
    storage: { passMin: boolean; passRec: boolean; detail: string };
    os: { compatible: boolean; detail: string };
  };
}

export const WORKLOADS_DATABASE: WorkloadRequirement[] = [
  // ── AAA & Competitive Games ────────────────────────────────────────────────
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077: Phantom Liberty",
    category: "game",
    developer: "CD PROJEKT RED",
    year: "2023",
    version: "2.1+",
    coverCode: "77",
    coverImage: "/images/games/cyberpunk-2077.jpg",
    genre: "Open World / Action RPG",
    minCpu: "Intel Core i7-6700 / AMD Ryzen 5 1600",
    minCpuCores: 6,
    recCpu: "Intel Core i7-12700 / AMD Ryzen 7 7800X3D",
    recCpuCores: 8,
    minGpu: "GeForce GTX 1060 6GB / Radeon RX 580",
    recGpu: "GeForce RTX 2060 Super / Radeon RX 5700 XT",
    minVramGb: 6,
    recVramGb: 8,
    minRamGb: 12,
    recRamGb: 16,
    storageGb: 70,
    supportedOs: ["Windows"],
    sourceUrl: "https://support.cdprojektred.com/en/cyberpunk/pc/sp-technical/issue/1556/cyberpunk-2077-system-requirements",
    verificationDate: "2024-01-15",
    targetPreset: "High · 1080p · DLSS/FSR Quality",
  },
  {
    id: "black-myth-wukong",
    title: "Black Myth: Wukong",
    category: "game",
    developer: "Game Science",
    year: "2024",
    version: "1.0",
    coverCode: "WK",
    coverImage: "/images/games/black-myth-wukong.jpg",
    genre: "Action RPG · Unreal Engine 5",
    minCpu: "Intel Core i5-8400 / AMD Ryzen 5 1600",
    minCpuCores: 6,
    recCpu: "Intel Core i7-9700 / AMD Ryzen 5 5500",
    recCpuCores: 8,
    minGpu: "GeForce GTX 1060 6GB / Radeon RX 580",
    recGpu: "GeForce RTX 2060 / Radeon RX 5700 XT",
    minVramGb: 6,
    recVramGb: 8,
    minRamGb: 16,
    recRamGb: 16,
    storageGb: 130,
    supportedOs: ["Windows"],
    sourceUrl: "https://store.steampowered.com/app/2358720/Black_Myth_Wukong/",
    verificationDate: "2024-08-20",
    targetPreset: "Medium-High · 1080p · TSR / DLSS",
  },
  {
    id: "counter-strike-2",
    title: "Counter-Strike 2",
    category: "game",
    developer: "Valve",
    year: "2023",
    version: "Source 2 Engine",
    coverCode: "CS",
    coverImage: "/images/games/counter-strike-2.jpg",
    genre: "Tactical FPS · Esports",
    minCpu: "4 hardware CPU threads - Intel Core i5 750",
    minCpuCores: 4,
    recCpu: "Intel Core i5-12400 / AMD Ryzen 5 5600X",
    recCpuCores: 6,
    minGpu: "1GB VRAM, Shader Model 5.0",
    recGpu: "GeForce GTX 1660 / Radeon RX 580",
    minVramGb: 2,
    recVramGb: 6,
    minRamGb: 8,
    recRamGb: 16,
    storageGb: 85,
    supportedOs: ["Windows", "Linux"],
    sourceUrl: "https://store.steampowered.com/app/730/CounterStrike_2/",
    verificationDate: "2024-03-10",
    targetPreset: "High / Competitive · 1080p · 144Hz+",
  },
  {
    id: "elden-ring",
    title: "Elden Ring: Shadow of the Erdtree",
    category: "game",
    developer: "FromSoftware",
    year: "2024",
    version: "1.12+",
    coverCode: "ER",
    coverImage: "/images/games/elden-ring.jpg",
    genre: "Action RPG · Open World",
    minCpu: "Intel Core i5-8400 / AMD Ryzen 3 3300X",
    minCpuCores: 4,
    recCpu: "Intel Core i7-8700K / AMD Ryzen 5 3600X",
    recCpuCores: 6,
    minGpu: "GeForce GTX 1060 3GB / Radeon RX 580 4GB",
    recGpu: "GeForce GTX 1070 8GB / Radeon RX Vega 56",
    minVramGb: 4,
    recVramGb: 8,
    minRamGb: 12,
    recRamGb: 16,
    storageGb: 60,
    supportedOs: ["Windows"],
    sourceUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
    verificationDate: "2024-06-21",
    targetPreset: "Maximum · 1080p · 60 FPS Cap",
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    category: "game",
    developer: "Larian Studios",
    year: "2023",
    version: "Patch 7",
    coverCode: "BG",
    coverImage: "/images/games/baldurs-gate-3.jpg",
    genre: "Turn-based RPG",
    minCpu: "Intel Core i5-4690 / AMD FX 8350",
    minCpuCores: 4,
    recCpu: "Intel Core i7-8700K / AMD Ryzen 5 3600",
    recCpuCores: 6,
    minGpu: "GeForce GTX 970 / Radeon RX 480",
    recGpu: "GeForce RTX 2060 Super / Radeon RX 5700 XT",
    minVramGb: 4,
    recVramGb: 8,
    minRamGb: 8,
    recRamGb: 16,
    storageGb: 150,
    supportedOs: ["Windows", "macOS"],
    sourceUrl: "https://larian.com/support/faqs/system-requirements_47",
    verificationDate: "2024-09-05",
    targetPreset: "Ultra · 1080p / 1440p Native",
  },

  // ── Creative Software ───────────────────────────────────────────────────────
  {
    id: "blender-4",
    title: "Blender 4.2 LTS",
    category: "creative",
    developer: "Blender Foundation",
    year: "2024",
    version: "4.2 LTS",
    coverCode: "3D",
    coverImage: "/images/games/blender-4.png",
    genre: "3D Modeling, Animation & Cycles GPU Raytracing",
    minCpu: "64-bit quad-core with SSE4.2 support",
    minCpuCores: 4,
    recCpu: "64-bit 8-core CPU (Core i7 / Ryzen 7 / Apple M3)",
    recCpuCores: 8,
    minGpu: "OpenGL 4.3 compatible with 2GB VRAM",
    recGpu: "Hardware Ray Tracing (NVIDIA RTX with OptiX / Apple Metal)",
    minVramGb: 4,
    recVramGb: 8,
    minRamGb: 8,
    recRamGb: 32,
    storageGb: 5,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://www.blender.org/download/requirements/",
    verificationDate: "2024-07-16",
    targetPreset: "Cycles GPU Compute · Hardware OptiX/Metal",
  },
  {
    id: "davinci-resolve-19",
    title: "DaVinci Resolve Studio 19",
    category: "creative",
    developer: "Blackmagic Design",
    year: "2024",
    version: "19.0+",
    coverCode: "DV",
    coverImage: "/images/games/davinci-resolve-19.png",
    genre: "Color Grading, Editing & Fusion VFX",
    minCpu: "Intel Core i7 / AMD Ryzen 7 / Apple Silicon",
    minCpuCores: 8,
    recCpu: "Intel Core Ultra 9 / AMD Ryzen 9 / Apple M4 Pro/Max",
    recCpuCores: 12,
    minGpu: "4GB Discrete VRAM / Apple Unified Memory",
    recGpu: "8GB+ VRAM (NVIDIA RTX 4070+ / Apple 16-Core+ Metal)",
    minVramGb: 4,
    recVramGb: 12,
    minRamGb: 16,
    recRamGb: 32,
    storageGb: 10,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://www.blackmagicdesign.com/products/davinciresolve/techspecs",
    verificationDate: "2024-08-15",
    targetPreset: "4K DCI Timeline · Multi-Track ProRes Realtime",
  },
  {
    id: "premiere-pro-2024",
    title: "Adobe Premiere Pro 2024",
    category: "creative",
    developer: "Adobe Inc.",
    year: "2024",
    version: "24.5+",
    coverCode: "PR",
    coverImage: "/images/games/premiere-pro-2024.svg",
    genre: "Non-Linear Video Editing & AI Audio",
    minCpu: "Intel 6th Gen or AMD Ryzen 1000 Series",
    minCpuCores: 6,
    recCpu: "Intel 11th Gen+ with QuickSync / Apple Silicon M-series",
    recCpuCores: 8,
    minGpu: "4GB VRAM GPU",
    recGpu: "8GB+ VRAM (NVIDIA Studio / Apple Metal)",
    minVramGb: 4,
    recVramGb: 8,
    minRamGb: 16,
    recRamGb: 32,
    storageGb: 8,
    supportedOs: ["Windows", "macOS"],
    sourceUrl: "https://helpx.adobe.com/premiere/desktop/get-started/technical-requirements/adobe-premiere-pro-technical-requirements.html",
    verificationDate: "2024-06-10",
    targetPreset: "Mercury Playback Engine (GPU Accelerated)",
  },
  {
    id: "unreal-engine-5",
    title: "Unreal Engine 5.4",
    category: "creative",
    developer: "Epic Games",
    year: "2024",
    version: "5.4.3",
    coverCode: "UE",
    coverImage: "/images/games/unreal-engine-5.svg",
    genre: "Real-time 3D Creation & Virtual Production",
    minCpu: "Quad-Core Intel / AMD 2.5 GHz",
    minCpuCores: 4,
    recCpu: "12-Core Intel / AMD 3.6 GHz+ / Apple M-series",
    recCpuCores: 12,
    minGpu: "DirectX 11 / 12 compatible GPU with 4GB VRAM",
    recGpu: "GeForce RTX 4070+ (8GB+ VRAM) / Hardware Lumen",
    minVramGb: 4,
    recVramGb: 8,
    minRamGb: 16,
    recRamGb: 64,
    storageGb: 100,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://dev.epicgames.com/documentation/en-us/unreal-engine/hardware-and-software-specifications-for-unreal-engine",
    verificationDate: "2024-05-12",
    targetPreset: "Hardware Lumen & Nanite Real-time Viewport",
  },

  // ── Development & Engineering ───────────────────────────────────────────────
  {
    id: "docker-kubernetes",
    title: "Docker Desktop & Local Kubernetes",
    category: "development",
    developer: "Docker Inc.",
    year: "2024",
    version: "4.33+",
    coverCode: "DK",
    coverImage: "/images/games/docker-kubernetes.svg",
    genre: "Containerization, Microservices & WSL2",
    minCpu: "64-bit processor with Second Level Address Translation (SLAT)",
    minCpuCores: 4,
    recCpu: "8+ Physical Cores (Intel / AMD / Apple Silicon)",
    recCpuCores: 8,
    minGpu: "Integrated Display Graphics",
    recGpu: "Integrated or Dedicated",
    minVramGb: 0,
    recVramGb: 0,
    minRamGb: 8,
    recRamGb: 32,
    storageGb: 40,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://docs.docker.com/desktop/setup/install/windows-install/",
    verificationDate: "2024-04-18",
    targetPreset: "Multi-cluster local microservice runtime",
  },
  {
    id: "android-studio",
    title: "Android Studio (Ladybug) & Emulator",
    category: "development",
    developer: "Google",
    year: "2024",
    version: "2024.2+",
    coverCode: "AS",
    coverImage: "/images/games/android-studio.svg",
    genre: "Mobile IDE & Hardware-Accelerated AVD",
    minCpu: "Intel Core 2nd Gen / AMD with AMD-V / Apple Silicon",
    minCpuCores: 4,
    recCpu: "Intel Core Ultra / AMD Ryzen 7 / Apple M3/M4",
    recCpuCores: 8,
    minGpu: "Integrated with OpenGL 3.2 support",
    recGpu: "Discrete GPU for Emulator Hardware Acceleration",
    minVramGb: 1,
    recVramGb: 4,
    minRamGb: 8,
    recRamGb: 24,
    storageGb: 30,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://developer.android.com/studio",
    verificationDate: "2024-09-01",
    targetPreset: "Live Edit & Simultaneous Foldable AVD Testing",
  },
  {
    id: "matlab-r2024b",
    title: "MATLAB R2024b & Simulink",
    category: "engineering",
    developer: "MathWorks",
    year: "2024",
    version: "R2024b",
    coverCode: "ML",
    coverImage: "/images/games/matlab-r2024b.png",
    genre: "Scientific Computing, Matrix Crunching & DSP",
    minCpu: "Any Intel or AMD x86-64 processor with AVX2",
    minCpuCores: 4,
    recCpu: "8+ Cores with Parallel Computing Toolbox & Apple Silicon Native",
    recCpuCores: 8,
    minGpu: "Hardware accelerated OpenGL 3.3 with 1GB VRAM",
    recGpu: "NVIDIA CUDA GPU with Compute Capability 3.5+",
    minVramGb: 1,
    recVramGb: 6,
    minRamGb: 8,
    recRamGb: 32,
    storageGb: 25,
    supportedOs: ["Windows", "macOS", "Linux"],
    sourceUrl: "https://www.mathworks.com/support/requirements/matlab-system-requirements.html",
    verificationDate: "2024-09-12",
    targetPreset: "Parallel Monte Carlo & Neural Net Toolbox Acceleration",
  },
];

function inferCpuCoreCount(cpuName: string, cpuArch?: string): { cores: number; inferred: boolean } {
  const combined = `${cpuName} ${cpuArch ?? ""}`;
  const explicitMatch = combined.match(/(\d+)\s*(?:cores?|\bC\/)/i);
  if (explicitMatch) {
    return { cores: parseInt(explicitMatch[1], 10), inferred: false };
  }

  const normalized = cpuName.toLowerCase();
  if (normalized.includes("i9-14900") || normalized.includes("ultra 9")) return { cores: 16, inferred: true };
  if (normalized.includes("ultra 7 155h") || normalized.includes("i7-13700h")) return { cores: 14, inferred: true };
  if (normalized.includes("ultra 7 155u") || normalized.includes("ultra 7 165u")) return { cores: 12, inferred: true };
  if (normalized.includes("m4 max")) return { cores: 14, inferred: true };
  if (normalized.includes("m4 pro")) return { cores: 12, inferred: true };
  if (normalized.includes("m4")) return { cores: 10, inferred: true };
  if (normalized.includes("m3") || normalized.includes("m2")) return { cores: 8, inferred: true };
  if (normalized.includes("snapdragon x elite") || normalized.includes("x1e")) return { cores: 12, inferred: true };
  if (normalized.includes("snapdragon x plus")) return { cores: 10, inferred: true };
  if (normalized.includes("i5-1335u") || normalized.includes("i5-13420h")) return { cores: 8, inferred: true };
  if (normalized.includes("ryzen 9") || normalized.includes("ryzen ai 9") || normalized.includes("ryzen 7")) return { cores: 8, inferred: true };
  if (normalized.includes("ryzen 5 7520u")) return { cores: 4, inferred: true };
  if (normalized.includes("ryzen 5")) return { cores: 6, inferred: true };

  return { cores: 4, inferred: true };
}

function parseStorageGb(storageText: string): { gb: number; inferred: boolean } {
  const tbMatch = storageText.match(/(\d+(?:\.\d+)?)\s*TB/i);
  if (tbMatch) return { gb: Math.round(parseFloat(tbMatch[1]) * 1000), inferred: false };
  const gbMatch = storageText.match(/(\d+)\s*GB/i);
  if (gbMatch) return { gb: parseInt(gbMatch[1], 10), inferred: false };
  return { gb: 0, inferred: true };
}

export function evaluateCompatibility(
  laptop: {
    slug: string;
    name: string;
    brand: string;
    cpu: string;
    gpu: string;
    ram: string;
    storage: string;
    price: number;
    os?: string;
    cpuArch?: string;
    gpuArch?: string;
  },
  workload: WorkloadRequirement
): CompatibilityAnalysis {
  const bottlenecks: string[] = [];
  const upgradeSuggestions: string[] = [];
  let hasInferredData = false;

  // 1. RAM Extraction & Verification
  const ramMatch = laptop.ram.match(/(\d+)\s*GB/i);
  const laptopRamGb = ramMatch ? parseInt(ramMatch[1], 10) : 0;
  if (!ramMatch) hasInferredData = true;
  const passRamMin = laptopRamGb >= workload.minRamGb;
  const passRamRec = laptopRamGb >= workload.recRamGb;

  if (!ramMatch) {
    bottlenecks.push("Missing Memory Data: Installed RAM capacity is unverified for this configuration.");
  } else if (!passRamMin) {
    bottlenecks.push(`Memory Limit: Laptop has ${laptopRamGb}GB RAM, but ${workload.title} requires at least ${workload.minRamGb}GB.`);
    upgradeSuggestions.push(`Choose a configuration with at least ${workload.recRamGb}GB RAM for stable multitasking headroom.`);
  } else if (!passRamRec) {
    bottlenecks.push(`Sub-optimal RAM: ${laptopRamGb}GB meets minimum specifications, while ${workload.recRamGb}GB is recommended for smooth operation.`);
  }

  // 2. GPU, VRAM & Power Limit (TGP) Evaluation
  const gpuCombined = `${laptop.gpu} ${laptop.gpuArch ?? ""}`.toLowerCase();
  const isDedicated =
    gpuCombined.includes("rtx") ||
    gpuCombined.includes("geforce") ||
    gpuCombined.includes("radeon rx") ||
    gpuCombined.includes("dedicated");

  const isAppleSilicon =
    laptop.cpu.toLowerCase().includes("m1") ||
    laptop.cpu.toLowerCase().includes("m2") ||
    laptop.cpu.toLowerCase().includes("m3") ||
    laptop.cpu.toLowerCase().includes("m4");
  const isAppleProOrMax =
    laptop.cpu.toLowerCase().includes("pro") || laptop.cpu.toLowerCase().includes("max");

  let vramEstimate = 0;
  const vramMatch = `${laptop.gpu} ${laptop.gpuArch ?? ""}`.match(/(\d+)\s*GB/i);
  if (vramMatch) {
    vramEstimate = parseInt(vramMatch[1], 10);
  } else if (isDedicated) {
    vramEstimate = 6;
    hasInferredData = true;
  } else if (isAppleSilicon && laptopRamGb > 0) {
    vramEstimate = Math.round(laptopRamGb * 0.65);
    hasInferredData = true;
  } else {
    vramEstimate = 2;
    hasInferredData = true;
  }

  const tgpMatch = (laptop.gpuArch ?? "").match(/(\d+)\s*W/i);
  const tgpWatts = tgpMatch ? parseInt(tgpMatch[1], 10) : null;
  const isLowWattageDgpu = isDedicated && tgpWatts !== null && tgpWatts <= 50;

  const passGpuMin =
    workload.minVramGb <= 2 ||
    isDedicated ||
    (isAppleSilicon && vramEstimate >= workload.minVramGb);

  const passGpuRec =
    workload.recVramGb === 0 ||
    (isDedicated && vramEstimate >= workload.recVramGb && !isLowWattageDgpu) ||
    (isAppleSilicon && isAppleProOrMax && vramEstimate >= workload.recVramGb) ||
    (!isDedicated && workload.recVramGb <= 2);

  if (!passGpuMin && workload.minVramGb > 2) {
    bottlenecks.push(`Graphics Bottleneck: Integrated graphics lacks dedicated VRAM; ${workload.title} lists a ${workload.minVramGb}GB VRAM baseline.`);
    upgradeSuggestions.push("Select a laptop equipped with a dedicated RTX / Radeon RX GPU.");
  } else if (isLowWattageDgpu && workload.recVramGb >= 6) {
    bottlenecks.push(`Power Limit Note: Discrete GPU operates in a thin-and-light ${tgpWatts}W TGP envelope, below full-power gaming chassis clocks.`);
  } else if (!passGpuRec && workload.recVramGb > 4) {
    bottlenecks.push(`Graphics Ceiling: ${vramEstimate}GB ${isAppleSilicon ? "shared Metal allocation" : "VRAM"} falls short of heavy ${workload.recVramGb}GB recommended GPU presets.`);
  }

  // 3. CPU Core Count Evaluation
  const { cores: laptopCores, inferred: cpuInferred } = inferCpuCoreCount(laptop.cpu, laptop.cpuArch);
  if (cpuInferred) hasInferredData = true;
  const passCpuMin = laptopCores >= workload.minCpuCores;
  const passCpuRec = laptopCores >= workload.recCpuCores;

  if (!passCpuMin) {
    bottlenecks.push(`Processor Core Count: Configuration (~${laptopCores} cores) is below the ${workload.minCpuCores}-core baseline.`);
  }

  // 4. Storage Headroom Evaluation
  const { gb: storageGb, inferred: storageInferred } = parseStorageGb(laptop.storage);
  if (storageInferred) hasInferredData = true;
  const passStorageMin = storageInferred ? false : storageGb >= workload.storageGb;
  const passStorageRec = storageInferred ? false : storageGb >= workload.storageGb + 60;

  if (storageInferred) {
    bottlenecks.push("Storage Data Unverified: Total SSD capacity could not be parsed cleanly.");
  } else if (!passStorageMin) {
    bottlenecks.push(`Storage Capacity: ${storageGb}GB SSD is insufficient for ~${workload.storageGb}GB installation footprint.`);
  } else if (!passStorageRec) {
    bottlenecks.push(`Storage Headroom: ${storageGb}GB SSD leaves tight free space after OS overhead for ~${workload.storageGb}GB workload size.`);
  }

  // 5. Operating System Compatibility
  let osCompatible = true;
  const laptopOs = laptop.os || (isAppleSilicon ? "macOS" : "Windows 11");
  if (!laptop.os) hasInferredData = true;
  const isWindowsLaptop = laptopOs.toLowerCase().includes("windows");
  const isMacLaptop = laptopOs.toLowerCase().includes("mac");

  if (isMacLaptop && !workload.supportedOs.includes("macOS")) {
    osCompatible = false;
    bottlenecks.push(`Platform Incompatibility: ${workload.title} has no native macOS release (${workload.supportedOs.join(" / ")} only).`);
    upgradeSuggestions.push("Requires CrossOver, Parallels, or a native Windows 11 laptop.");
  } else if (isWindowsLaptop && !workload.supportedOs.includes("Windows")) {
    osCompatible = false;
    bottlenecks.push(`Platform Incompatibility: ${workload.title} is not supported on Windows.`);
  }

  // 6. Overall Synthesis (Estimated — never guaranteed FPS)
  let status: CompatibilityAnalysis["status"] = "recommended";
  let headline = "";
  let summary = "";
  let fitTag = "";
  let expectedExperience = "";
  let estimatedFpsOrPace = "";
  let confidence: CompatibilityAnalysis["confidence"] = hasInferredData
    ? "Medium Confidence"
    : "High Confidence";

  if (!osCompatible) {
    status = "os_incompatible";
    headline = "Operating System Incompatible";
    summary = `${laptop.name} runs ${laptopOs}, whereas ${workload.title} officially supports ${workload.supportedOs.join(" or ")}.`;
    fitTag = "OS Mismatch";
    expectedExperience = "Not natively supported";
    estimatedFpsOrPace = "Incompatible OS";
  } else if (passRamRec && passGpuRec && passCpuRec && passStorageMin) {
    status = "recommended";
    headline = "Meets Recommended Spec Envelope (Est.)";
    summary = `${laptop.name} meets developer-published recommended thresholds for ${workload.title}. Real-world FPS varies by thermal headroom and driver tuning.`;
    fitTag = "Strong Fit (Est.)";
    expectedExperience = isDedicated ? "High Preset Target (Est.)" : "Smooth Native Workflow (Est.)";
    estimatedFpsOrPace = isDedicated ? "~60–85 FPS (Est.)" : "Smooth Realtime Pace (Est.)";
  } else if (passRamMin && passGpuMin && passCpuMin && passStorageMin) {
    status = "minimum";
    headline = "Meets Minimum Spec Envelope (Est.)";
    summary = `${laptop.name} meets published minimum requirements. Lower graphics presets or upscaling (DLSS/FSR/XeSS) are likely needed for consistent pacing.`;
    fitTag = "Minimum Tier (Est.)";
    expectedExperience = isDedicated ? "Medium / Balanced (Est.)" : "Low / Scaled Mode (Est.)";
    estimatedFpsOrPace = isDedicated ? "~40–55 FPS (Est.)" : "~30–40 FPS (Est.)";
    confidence = "Medium Confidence";
  } else {
    status = "below_minimum";
    headline = "Below Published Minimum Specs";
    summary = `${laptop.name} falls short of at least one baseline requirement for ${workload.title}. Expect low frame rates, stuttering, or storage/memory bottlenecks.`;
    fitTag = "Below Minimum";
    expectedExperience = "Low Settings / Heavy Bottleneck";
    estimatedFpsOrPace = "< 30 FPS (Est.)";
  }

  return {
    status,
    headline,
    summary,
    fitTag,
    expectedExperience,
    estimatedFpsOrPace,
    confidence,
    bottlenecks,
    upgradeSuggestions,
    checks: {
      cpu: {
        passMin: passCpuMin,
        passRec: passCpuRec,
        detail: `${laptop.cpu} (~${laptopCores}c${cpuInferred ? " est." : ""}, Target: ${workload.minCpuCores}c–${workload.recCpuCores}c)`,
      },
      gpu: {
        passMin: passGpuMin,
        passRec: passGpuRec,
        detail: `${laptop.gpu} (${tgpWatts ? `${tgpWatts}W TGP, ` : ""}~${vramEstimate}GB${vramMatch ? "" : " est."} vs ${workload.recVramGb}GB rec)`,
      },
      ram: {
        passMin: passRamMin,
        passRec: passRamRec,
        detail: laptopRamGb > 0
          ? `${laptopRamGb} GB (Min: ${workload.minRamGb}GB, Rec: ${workload.recRamGb}GB)`
          : `Unverified RAM (Min: ${workload.minRamGb}GB)`,
      },
      storage: {
        passMin: passStorageMin,
        passRec: passStorageRec,
        detail: `${laptop.storage} (~${workload.storageGb}GB required)`,
      },
      os: {
        compatible: osCompatible,
        detail: `${laptopOs} · Supported: ${workload.supportedOs.join(", ")}`,
      },
    },
  };
}
