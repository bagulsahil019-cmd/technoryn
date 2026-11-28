import { useId } from "react";

export interface BrandMarkProps {
  className?: string;
  /** When true, loops the drawing stroke animation */
  animated?: boolean;
  /** Color theme variant */
  variant?: "signature" | "aurora" | "monochrome";
}

/**
 * Technoryn Official Brand Mark
 * Ascending dynamic geometric wave representing forward technology movement and hardware intelligence.
 */
export function BrandMark({
  className = "w-7 h-5",
  animated = false,
  variant = "signature",
}: BrandMarkProps) {
  const gradientId = useId();

  // Gradients matching Technoryn's identity system:
  // - Signature: #38bdf8 (sky) -> #3b82f6 (blue) -> #1d4ed8 (deep blue)
  // - Aurora: #38bdf8 -> #35cdb2 -> #10b981
  // - Monochrome: #e2e8f0 -> #94a3b8 -> #475569
  return (
    <svg
      viewBox="0 0 240 155"
      className={`inline-block shrink-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {variant === "aurora" ? (
          <linearGradient
            id={gradientId}
            x1="20"
            y1="30"
            x2="225"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#38bdf8" />
            <stop offset="0.5" stopColor="#35cdb2" />
            <stop offset="1" stopColor="#10b981" />
          </linearGradient>
        ) : variant === "monochrome" ? (
          <linearGradient
            id={gradientId}
            x1="20"
            y1="30"
            x2="225"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#e2e8f0" />
            <stop offset="0.5" stopColor="#94a3b8" />
            <stop offset="1" stopColor="#475569" />
          </linearGradient>
        ) : (
          <linearGradient
            id={gradientId}
            x1="20"
            y1="30"
            x2="225"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#38bdf8" />
            <stop offset="0.5" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
        )}
      </defs>
      <path
        d="m31 119 65-83 45 83 68-83"
        stroke={`url(#${gradientId})`}
        strokeWidth="43"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? "technoryn-mark-animated" : "technoryn-mark"}
      />
    </svg>
  );
}

export interface BrandLogoProps {
  className?: string;
  markClassName?: string;
  textClassName?: string;
  animated?: boolean;
  variant?: "signature" | "aurora" | "monochrome";
  showTrademark?: boolean;
  onClick?: () => void;
}

/**
 * Full Technoryn Brand Logo with Mark and Typography
 */
export default function BrandLogo({
  className = "",
  markClassName = "h-5 w-auto",
  textClassName = "text-[21px] font-normal tracking-[0.5px]",
  animated = false,
  variant = "signature",
  showTrademark = true,
  onClick,
}: BrandLogoProps) {
  const content = (
    <div
      className={`inline-flex items-center gap-2.5 transition-opacity hover:opacity-95 ${className}`}
      onClick={onClick}
    >
      <BrandMark
        className={markClassName}
        animated={animated}
        variant={variant}
      />
      <span className={`font-brand select-none text-[var(--ink)] dark:text-white ${textClassName}`}>
        technoryn
        {showTrademark && (
          <span className="ml-0.5 align-top text-[10px] font-normal opacity-70">
            ®
          </span>
        )}
      </span>
    </div>
  );

  return content;
}
