import React, { useEffect, useId, useMemo, useRef, useState } from "react";

export interface GaugeZone {
  from: number;
  to: number;
  color: string;
}

export interface GaugeRulerLabelOptions {
  show?: "majors" | "ends" | boolean;
  min?: number;
  max?: number;
  format?: (value: number) => string;
  color?: string;
}

export interface GaugeRulerOptions {
  position?: "inside" | "outside";
  ticks?: number;
  majorEvery?: number;
  color?: string;
  majorLength?: number;
  minorLength?: number;
  gap?: number;
  highlightActive?: boolean;
  labels?: boolean | "majors" | "ends" | GaugeRulerLabelOptions;
}

export type GaugeNeedleVariant = "line" | "gradient" | "triangle" | "polygon";

export interface GaugeNeedleOptions {
  variant?: GaugeNeedleVariant;
  color?: string;
  width?: number;
  length?: number;
  pivot?: boolean;
  tip?: "inner" | "outer" | "edge";
}

export interface GaugeGlowOptions {
  blur?: number;
  intensity?: number;
}

export interface GaugeCenterDiscOptions {
  radius?: number;
  fill?: string;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}

export interface GaugeProps {
  orientation?: "arc" | "linear";
  /** Fill level from 0 to 100 */
  value: number;
  /** Numerical value shown in the center (defaults to value) */
  centerValue?: number;
  /** Center label / caption */
  defaultLabel?: string;
  /** Suffix appended to center value (e.g. " FPS", "%", " km/h") */
  suffix?: string;
  /** Prefix prepended to center value */
  prefix?: string;
  /** Total notch count (default: 48) */
  totalNotches?: number;
  /** Percentage gap between notches */
  spacing?: number;
  /** Notch depth as % of default (5–100) */
  notchLengthPercent?: number;
  /** Notch corner fillet in px */
  notchCornerRadius?: number;
  /** Arc start angle in degrees (default: 140) */
  startAngle?: number;
  /** Arc end angle in degrees (default: 400) */
  endAngle?: number;
  /** Arc styling: discrete notches, solid arc stroke, or none */
  arcStyle?: "notches" | "solid" | "none";
  /** Solid stroke thickness as fraction of size (default: 0.04) */
  arcThickness?: number;
  /** Scale ruler options */
  ruler?: boolean | GaugeRulerOptions;
  /** Pointer needle */
  needle?: boolean | GaugeNeedleVariant | GaugeNeedleOptions;
  /** Colored performance ranges on the 0-100 scale */
  zones?: GaugeZone[];
  /** How zones render: thin band, notch fill, or both */
  zoneDisplay?: "band" | "fill" | "both";
  /** Glow bloom effect */
  glow?: boolean | GaugeGlowOptions;
  /** Disc behind the center label */
  centerDisc?: boolean | GaugeCenterDiscOptions;
  /** Active fill color or hex */
  activeFill?: string;
  /** Inactive track fill color */
  inactiveFill?: string;
  /** Active fill opacity (default: 1) */
  activeFillOpacity?: number;
  /** Inactive track opacity (default: 0.25) */
  inactiveFillOpacity?: number;
  /** Linear height in px when orientation="linear" (default: 24) */
  linearHeight?: number;
  /** Whether the sweep animation is enabled (default: true) */
  animated?: boolean;
  /** Animation sweep duration in ms (default: 900) */
  duration?: number;
  /** Stagger delay in ms before sweep begins (default: 60) */
  staggerDelay?: number;
  /** Fixed width in px (omit for responsive) */
  width?: number;
  /** Fixed height in px (omit for responsive) */
  height?: number;
  /** Root wrapper classes */
  className?: string;
  /** Custom SVG children / defs */
  children?: React.ReactNode;
}

function polarToCartesian(cx: number, cy: number, r: number, angleInDegrees: number) {
  const radians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(radians),
    y: cy + r * Math.sin(radians),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", start.x, start.y, "A", r, r, 0, largeArcFlag, 0, end.x, end.y].join(" ");
}

/**
 * Spring-like zero-bounce interpolation hook.
 * Follows target value continuously from current progress without resetting to 0.
 */
function useGaugeSpring({
  targetValue,
  targetCenter,
  duration = 900,
  staggerDelay = 60,
  enabled = true,
}: {
  targetValue: number;
  targetCenter: number;
  duration?: number;
  staggerDelay?: number;
  enabled?: boolean;
}) {
  const [val, setVal] = useState(0);
  const [center, setCenter] = useState(0);

  const currentValRef = useRef(0);
  const currentCenterRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) {
      setVal(targetValue);
      setCenter(targetCenter);
      currentValRef.current = targetValue;
      currentCenterRef.current = targetCenter;
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVal(targetValue);
      setCenter(targetCenter);
      currentValRef.current = targetValue;
      currentCenterRef.current = targetCenter;
      return;
    }

    const startVal = currentValRef.current;
    const startCenter = currentCenterRef.current;
    const startTime = performance.now() + staggerDelay;

    // Cubic ease-out curve (zero-bounce spring feel)
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const step = (now: number) => {
      if (now < startTime) {
        animFrameRef.current = requestAnimationFrame(step);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, Math.max(0, elapsed / duration));
      const eased = easeOutCubic(progress);

      const nextVal = startVal + (targetValue - startVal) * eased;
      const nextCenter = startCenter + (targetCenter - startCenter) * eased;

      currentValRef.current = nextVal;
      currentCenterRef.current = nextCenter;

      setVal(nextVal);
      setCenter(nextCenter);

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setVal(targetValue);
        setCenter(targetCenter);
        currentValRef.current = targetValue;
        currentCenterRef.current = targetCenter;
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [targetValue, targetCenter, duration, staggerDelay, enabled]);

  return { animatedValue: val, animatedCenter: center };
}

export function Gauge({
  orientation = "arc",
  value,
  centerValue,
  defaultLabel,
  suffix = "",
  prefix = "",
  totalNotches = 48,
  spacing = 20,
  notchLengthPercent = 100,
  notchCornerRadius = 1.5,
  startAngle = 140,
  endAngle = 400,
  arcStyle = "notches",
  arcThickness = 0.04,
  ruler,
  needle,
  zones = [],
  zoneDisplay = "band",
  glow,
  centerDisc,
  activeFill = "#38bdf8",
  inactiveFill = "currentColor",
  activeFillOpacity = 1,
  inactiveFillOpacity = 0.25,
  linearHeight = 24,
  animated = true,
  duration = 900,
  staggerDelay = 60,
  width,
  height,
  className = "",
  children,
}: GaugeProps) {
  const filterId = useId();
  const clampedTarget = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  const centerTarget = centerValue !== undefined ? centerValue : clampedTarget;

  // Spring animation hook
  const { animatedValue, animatedCenter } = useGaugeSpring({
    targetValue: clampedTarget,
    targetCenter: centerTarget,
    duration: animated ? duration : 0,
    staggerDelay: animated ? staggerDelay : 0,
    enabled: animated,
  });

  const activeValue = animated ? animatedValue : clampedTarget;
  const activeCenter = animated ? animatedCenter : centerTarget;

  // Compute arc dimensions & notches hook unconditionally before any early return
  const size = 300;
  const cx = size / 2;
  const cy = size / 2;
  const baseRadius = size * 0.38;

  const trackDepth = baseRadius * 0.18 * (notchLengthPercent / 100);
  const trackOuterR = baseRadius;
  const trackInnerR = baseRadius - trackDepth;

  const showZoneBand = zones.length > 0 && (zoneDisplay === "band" || zoneDisplay === "both");
  const showZoneFill = zones.length > 0 && (zoneDisplay === "fill" || zoneDisplay === "both");

  const notches = useMemo(() => {
    if (orientation === "linear" || arcStyle !== "notches") return [];
    const count = totalNotches || 48;
    const sweep = endAngle - startAngle;
    const items = [];

    for (let i = 0; i < count; i++) {
      const frac = count > 1 ? i / (count - 1) : 0;
      const angle = startAngle + frac * sweep;
      const isActive = frac * 100 <= activeValue;

      let color = isActive ? activeFill : inactiveFill;
      if (isActive && showZoneFill) {
        const currentScore = frac * 100;
        const matched = zones.find((z) => currentScore >= z.from && currentScore <= z.to);
        if (matched) color = matched.color;
      }

      const pOuter = polarToCartesian(cx, cy, trackOuterR, angle);
      const pInner = polarToCartesian(cx, cy, trackInnerR, angle);

      items.push({
        id: i,
        angle,
        pOuter,
        pInner,
        isActive,
        color,
      });
    }
    return items;
  }, [
    orientation,
    arcStyle,
    totalNotches,
    startAngle,
    endAngle,
    activeValue,
    activeFill,
    inactiveFill,
    showZoneFill,
    zones,
    cx,
    cy,
    trackOuterR,
    trackInnerR,
  ]);

  // -------------------------------------------------------------
  // LINEAR GAUGE RENDER
  // -------------------------------------------------------------
  if (orientation === "linear") {
    const notchCount = totalNotches || 40;
    return (
      <div className={`w-full flex flex-col gap-2 ${className}`}>
        {defaultLabel && (
          <div className="flex justify-between items-baseline text-xs">
            <span className="text-slate-400 font-medium">{defaultLabel}</span>
            <span className="font-mono font-semibold text-slate-200">
              {prefix}
              {Math.round(activeCenter)}
              {suffix}
            </span>
          </div>
        )}
        <div
          className="w-full flex items-center gap-[2px] rounded overflow-hidden"
          style={{ height: `${linearHeight}px` }}
        >
          {Array.from({ length: notchCount }).map((_, i) => {
            const pct = (i / (notchCount - 1)) * 100;
            const isActive = pct <= activeValue;
            let notchColor = isActive ? activeFill : inactiveFill;
            if (isActive && zones.length > 0 && (zoneDisplay === "fill" || zoneDisplay === "both")) {
              const matchedZone = zones.find((z) => pct >= z.from && pct <= z.to);
              if (matchedZone) notchColor = matchedZone.color;
            }
            return (
              <div
                key={i}
                className="flex-1 h-full transition-all duration-150"
                style={{
                  backgroundColor: notchColor,
                  opacity: isActive ? activeFillOpacity : inactiveFillOpacity,
                  borderRadius: `${notchCornerRadius}px`,
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // ARC GAUGE RENDER (Dial / Tachometer / Speedometer)
  // -------------------------------------------------------------
  // Ruler config
  const rulerEnabled = Boolean(ruler);
  const rulerOpts: GaugeRulerOptions = typeof ruler === "object" ? ruler : {};
  const rulerPos = rulerOpts.position || "outside";
  const rulerTicks = rulerOpts.ticks || 25;
  const rulerMajorEvery = rulerOpts.majorEvery || 5;
  const rulerHighlight = rulerOpts.highlightActive !== false;
  const rulerR =
    rulerPos === "outside"
      ? trackOuterR + size * (rulerOpts.gap || 0.035)
      : trackInnerR - size * (rulerOpts.gap || 0.035);
  const rulerMajorLen = size * (rulerOpts.majorLength || 0.038);
  const rulerMinorLen = size * (rulerOpts.minorLength || 0.02);

  // Ruler labels config
  const rulerLabels = rulerOpts.labels;
  const hasLabels = Boolean(rulerLabels);
  const labelMin = typeof rulerLabels === "object" && rulerLabels.min !== undefined ? rulerLabels.min : 0;
  const labelMax = typeof rulerLabels === "object" && rulerLabels.max !== undefined ? rulerLabels.max : 100;
  const labelFormat =
    typeof rulerLabels === "object" && rulerLabels.format
      ? rulerLabels.format
      : (v: number) => String(Math.round(v));
  const labelR = rulerPos === "outside" ? rulerR + rulerMajorLen + 12 : rulerR - rulerMajorLen - 12;

  // Zones config
  const zoneBandR = trackOuterR + 4;

  // Needle config
  const needleEnabled = Boolean(needle);
  const needleOpts: GaugeNeedleOptions = typeof needle === "object" ? needle : {};
  const needleVariant = typeof needle === "string" ? needle : needleOpts.variant || "line";
  const needleColor = needleOpts.color || activeFill;
  const needleLengthFraction = needleOpts.length !== undefined ? needleOpts.length : 0.6;
  const needleWidth = needleOpts.width || (needleVariant === "triangle" ? 8 : 3);
  const needleAngle = startAngle + (activeValue / 100) * (endAngle - startAngle);

  // Glow config
  const glowEnabled = Boolean(glow);
  const glowBlur = typeof glow === "object" && glow.blur !== undefined ? glow.blur : 8;

  // Center Disc config
  const discEnabled = Boolean(centerDisc);
  const discOpts: GaugeCenterDiscOptions = typeof centerDisc === "object" ? centerDisc : {};
  const discR = size * (discOpts.radius || 0.22);

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{
        width: width ? `${width}px` : "100%",
        height: height ? `${height}px` : undefined,
        maxWidth: "100%",
        aspectRatio: height ? undefined : "1 / 1",
      }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full overflow-visible select-none"
        aria-label={`${defaultLabel || "Gauge"}: ${Math.round(activeCenter)}${suffix}`}
      >
        <defs>
          {glowEnabled && (
            <filter id={`glow-${filterId}`} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation={glowBlur} result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          )}
          {children}
        </defs>

        {/* 1. ZONE BANDS */}
        {showZoneBand && (
          <g className="zones-band" opacity={0.85}>
            {zones.map((zone, idx) => {
              const zStart = startAngle + (zone.from / 100) * (endAngle - startAngle);
              const zEnd = startAngle + (zone.to / 100) * (endAngle - startAngle);
              return (
                <path
                  key={idx}
                  d={describeArc(cx, cy, zoneBandR, zStart, zEnd)}
                  fill="none"
                  stroke={zone.color}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {/* 2. SOLID ARC STYLE */}
        {arcStyle === "solid" && (
          <g className="solid-arc">
            {/* Background track */}
            <path
              d={describeArc(cx, cy, (trackOuterR + trackInnerR) / 2, startAngle, endAngle)}
              fill="none"
              stroke={inactiveFill}
              strokeWidth={size * arcThickness}
              strokeOpacity={inactiveFillOpacity}
              strokeLinecap="round"
            />
            {/* Active sweep */}
            {activeValue > 0 && (
              <path
                d={describeArc(
                  cx,
                  cy,
                  (trackOuterR + trackInnerR) / 2,
                  startAngle,
                  startAngle + (activeValue / 100) * (endAngle - startAngle)
                )}
                fill="none"
                stroke={activeFill}
                strokeWidth={size * arcThickness}
                strokeOpacity={activeFillOpacity}
                strokeLinecap="round"
                filter={glowEnabled ? `url(#glow-${filterId})` : undefined}
              />
            )}
          </g>
        )}

        {/* 3. NOTCHES STYLE */}
        {arcStyle === "notches" && (
          <g
            className="notches-track"
            filter={glowEnabled ? `url(#glow-${filterId})` : undefined}
          >
            {notches.map((n) => {
              const strokeW = Math.max(
                2,
                (2 * Math.PI * trackInnerR) / notches.length * ((100 - spacing) / 100)
              );
              return (
                <line
                  key={n.id}
                  x1={n.pInner.x}
                  y1={n.pInner.y}
                  x2={n.pOuter.x}
                  y2={n.pOuter.y}
                  stroke={n.color}
                  strokeWidth={strokeW}
                  strokeLinecap={notchCornerRadius > 0 ? "round" : "butt"}
                  strokeOpacity={n.isActive ? activeFillOpacity : inactiveFillOpacity}
                  className="transition-opacity duration-150"
                />
              );
            })}
          </g>
        )}

        {/* 4. RULER TICKS & LABELS */}
        {rulerEnabled && (
          <g className="gauge-ruler text-slate-400">
            {Array.from({ length: rulerTicks }).map((_, idx) => {
              const frac = rulerTicks > 1 ? idx / (rulerTicks - 1) : 0;
              const angle = startAngle + frac * (endAngle - startAngle);
              const isMajor = idx % rulerMajorEvery === 0;
              const len = isMajor ? rulerMajorLen : rulerMinorLen;
              const isActive = frac * 100 <= activeValue;

              const r1 = rulerR;
              const r2 = rulerPos === "outside" ? rulerR + len : rulerR - len;
              const p1 = polarToCartesian(cx, cy, r1, angle);
              const p2 = polarToCartesian(cx, cy, r2, angle);

              const tickColor =
                rulerOpts.color ||
                (isActive && rulerHighlight
                  ? activeFill
                  : "currentColor");
              const tickOpacity = isActive && rulerHighlight ? 0.95 : 0.35;

              // Numeric label
              let labelNode = null;
              if (hasLabels && isMajor) {
                const labelVal = labelMin + frac * (labelMax - labelMin);
                const pLabel = polarToCartesian(cx, cy, labelR, angle);
                labelNode = (
                  <text
                    x={pLabel.x}
                    y={pLabel.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="currentColor"
                    className="font-mono text-[9px] font-semibold tracking-tight transition-opacity duration-200"
                    opacity={isActive && rulerHighlight ? 0.95 : 0.45}
                  >
                    {labelFormat(labelVal)}
                  </text>
                );
              }

              return (
                <React.Fragment key={idx}>
                  <line
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke={tickColor}
                    strokeWidth={isMajor ? 1.8 : 1.2}
                    strokeOpacity={tickOpacity}
                    strokeLinecap="round"
                    className="transition-all duration-200"
                  />
                  {labelNode}
                </React.Fragment>
              );
            })}
          </g>
        )}

        {/* 5. NEEDLE POINTER */}
        {needleEnabled && (
          <g className="gauge-needle">
            {(() => {
              const tipP = polarToCartesian(cx, cy, trackInnerR * (1 + 0.05), needleAngle);
              const reach = trackInnerR * needleLengthFraction;
              const startP = polarToCartesian(cx, cy, trackInnerR - reach, needleAngle);

              if (needleVariant === "triangle") {
                const perpAngle1 = needleAngle + 90;
                const perpAngle2 = needleAngle - 90;
                const halfW = needleWidth / 2;
                const b1 = polarToCartesian(startP.x, startP.y, halfW, perpAngle1);
                const b2 = polarToCartesian(startP.x, startP.y, halfW, perpAngle2);
                return (
                  <polygon
                    points={`${b1.x},${b1.y} ${tipP.x},${tipP.y} ${b2.x},${b2.y}`}
                    fill={needleColor}
                    opacity={0.95}
                    filter={glowEnabled ? `url(#glow-${filterId})` : undefined}
                  />
                );
              }

              return (
                <line
                  x1={startP.x}
                  y1={startP.y}
                  x2={tipP.x}
                  y2={tipP.y}
                  stroke={needleColor}
                  strokeWidth={needleWidth}
                  strokeLinecap="round"
                  opacity={0.95}
                  filter={glowEnabled ? `url(#glow-${filterId})` : undefined}
                />
              );
            })()}

            {needleOpts.pivot && (
              <circle cx={cx} cy={cy} r={needleWidth * 1.5} fill={needleColor} />
            )}
          </g>
        )}

        {/* 6. CENTER DISC */}
        {discEnabled && (
          <circle
            cx={cx}
            cy={cy}
            r={discR}
            fill={discOpts.fill || "var(--color-bg, #09090d)"}
            stroke={discOpts.stroke || "currentColor"}
            strokeOpacity={discOpts.strokeOpacity !== undefined ? discOpts.strokeOpacity : 0.15}
            strokeWidth={discOpts.strokeWidth || 1.5}
          />
        )}

        {/* 7. CENTER VALUE READOUT (Live Rolling Counter) */}
        <g className="gauge-center-text text-center select-none pointer-events-none">
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            className="text-[34px] font-bold tracking-tight font-mono fill-slate-900 dark:fill-white"
          >
            {prefix}
            {Math.round(activeCenter)}
            <tspan className="text-[14px] font-medium font-sans opacity-70 ml-1">
              {suffix}
            </tspan>
          </text>
          {defaultLabel && (
            <text
              x={cx}
              y={cy + 24}
              textAnchor="middle"
              dominantBaseline="central"
              fill="currentColor"
              className="text-[11px] font-medium uppercase tracking-[0.14em] fill-slate-400 dark:fill-slate-400"
            >
              {defaultLabel}
            </text>
          )}
        </g>
      </svg>
    </div>
  );
}

export default Gauge;
