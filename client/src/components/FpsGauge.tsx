import { useState } from "react";
import Gauge, { type GaugeZone } from "./Gauge";

export interface FpsGaugeProps {
  /** Numeric FPS (e.g. 75, 60, 120) or raw estimate text (e.g. "60–90+ FPS") */
  fps: number | string;
  /** Maximum FPS scale domain (default: 120) */
  maxFps?: number;
  /** Optional custom label (default: "Est. Frame Rate") */
  label?: string;
  /** Size in pixels (default: 250) */
  size?: number;
  /** Target resolution / preset subtitle (e.g. "1080p · Ultra") */
  preset?: string;
  className?: string;
}

/**
 * Extracts a numeric FPS value from estimate strings.
 * e.g. "60–90+ FPS" -> 75, "45–60 FPS" -> 52.5, "< 30 FPS" -> 22, "120 FPS" -> 120
 */
function parseFpsEstimate(raw: string | number): number {
  if (typeof raw === "number") return raw;
  if (!raw) return 0;

  const text = raw.trim();
  if (text.toLowerCase().includes("incompatible")) return 0;

  // Pattern: "60–90" or "60-90"
  const rangeMatch = text.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (rangeMatch) {
    const min = parseFloat(rangeMatch[1]);
    const max = parseFloat(rangeMatch[2]);
    return Math.round((min + max) / 2);
  }

  // Pattern: "< 30"
  const lessMatch = text.match(/<\s*(\d+)/);
  if (lessMatch) {
    return Math.max(15, parseFloat(lessMatch[1]) - 8);
  }

  // Pattern: "60+" or "120+"
  const plusMatch = text.match(/(\d+)\s*\+/);
  if (plusMatch) {
    return parseFloat(plusMatch[1]);
  }

  // Single number like "60 FPS"
  const singleMatch = text.match(/(\d+)/);
  if (singleMatch) {
    return parseFloat(singleMatch[1]);
  }

  // Generic fallback if text says "fluid" / "realtime"
  if (text.toLowerCase().includes("fluid") || text.toLowerCase().includes("realtime")) {
    return 60;
  }

  return 30;
}

/**
 * Categorizes FPS into gamer-recognized performance tiers
 */
function getFpsTier(fps: number): {
  name: string;
  color: string;
  badgeClass: string;
} {
  if (fps >= 90) {
    return {
      name: "High Refresh · Ultra",
      color: "#38bdf8",
      badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    };
  }
  if (fps >= 60) {
    return {
      name: "Smooth 60 FPS Target",
      color: "#10b981",
      badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    };
  }
  if (fps >= 30) {
    return {
      name: "Playable Standard",
      color: "#f59e0b",
      badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    };
  }
  return {
    name: "Sub-30 · Stutter Risk",
    color: "#ef4444",
    badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  };
}

/**
 * Specialized Bklit UI-style FPS Speedometer Gauge for hardware performance & game benchmarking
 */
export default function FpsGauge({
  fps,
  maxFps = 120,
  label = "Est. Frame Rate",
  size = 250,
  preset,
  className = "",
}: FpsGaugeProps) {
  const [replayKey, setReplayKey] = useState(0);
  const numericFps = parseFpsEstimate(fps);
  const tier = getFpsTier(numericFps);

  // Normalise 0–maxFps onto the 0–100 scale for the gauge sweep
  const gaugePercent = Math.min(100, Math.max(0, (numericFps / maxFps) * 100));

  // Define Bklit UI Zones mapped onto 0–100
  // 0-30 FPS = (30/120)*100 = 25% (Red)
  // 30-60 FPS = 25% to 50% (Amber)
  // 60-90 FPS = 50% to 75% (Green)
  // 90-120 FPS = 75% to 100% (Cyan)
  const zones: GaugeZone[] = [
    { from: 0, to: (30 / maxFps) * 100, color: "#ef4444" },
    { from: (30 / maxFps) * 100, to: (60 / maxFps) * 100, color: "#f59e0b" },
    { from: (60 / maxFps) * 100, to: (90 / maxFps) * 100, color: "#10b981" },
    { from: (90 / maxFps) * 100, to: 100, color: "#38bdf8" },
  ];

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div
        className="relative group cursor-pointer"
        onClick={() => setReplayKey((k) => k + 1)}
        title="Click to replay sweep animation"
      >
        <Gauge
          key={replayKey}
          animated={true}
          duration={950}
          staggerDelay={70}
          value={gaugePercent}
          centerValue={numericFps}
          suffix=" FPS"
          defaultLabel={label}
          totalNotches={64}
          spacing={22}
          notchLengthPercent={55}
          notchCornerRadius={1.5}
          startAngle={140}
          endAngle={400}
          arcStyle="notches"
          activeFill={tier.color}
          inactiveFill="currentColor"
          inactiveFillOpacity={0.18}
          glow={{ blur: 8, intensity: 0.9 }}
          zones={zones}
          zoneDisplay="both"
          ruler={{
            position: "outside",
            ticks: 25,
            majorEvery: 6,
            labels: {
              min: 0,
              max: maxFps,
              format: (v) => `${Math.round(v)}`,
            },
          }}
          needle={{
            variant: "triangle",
            length: 0.55,
            width: 7,
            color: tier.color,
            pivot: true,
          }}
          centerDisc={{
            radius: 0.22,
            stroke: tier.color,
            strokeOpacity: 0.25,
            strokeWidth: 2,
          }}
          width={size}
          height={size}
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-80 transition-opacity bg-black/40 backdrop-blur px-1.5 py-0.5 rounded text-[9px] font-mono text-slate-300">
          ↻ Replay
        </div>
      </div>

      <div className="mt-2 flex flex-col items-center gap-1">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border ${tier.badgeClass} transition-all duration-300`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: tier.color }}
          />
          {tier.name}
        </span>
        {preset && (
          <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
            {preset}
          </span>
        )}
      </div>
    </div>
  );
}
