/*
From Uiverse.io by ZacharyCrespin - https://uiverse.io/ZacharyCrespin/grumpy-stingray-26
MIT License, Copyright (c) ZacharyCrespin (Zachary Crespin)
*/

import React from "react";
import "./Loader.css";

export interface LoaderProps {
  /** Size preset or scaling factor: 'sm' (48px), 'md' (96px, default), 'lg' (128px), or numeric multiplier */
  size?: "sm" | "md" | "lg" | number;
  /** Custom square color override */
  color?: string;
  /** Optional loading caption text displayed below the loader */
  label?: string;
  /** Extra class names for wrapper */
  className?: string;
}

export default function Loader({
  size = "md",
  color,
  label,
  className = "",
}: LoaderProps) {
  const scale =
    typeof size === "number" ? size : size === "sm" ? 0.5 : size === "lg" ? 1.33 : 1;
  const containerDimension = 96 * scale * 1.42; // Accounting for 45deg rotation bounding box

  const customStyle: React.CSSProperties = {
    ...(color ? ({ "--loader-square-bg": color } as React.CSSProperties) : {}),
  };

  return (
    <div
      className={`inline-flex flex-col items-center justify-center ${className}`}
      role="status"
      aria-label={label || "Loading..."}
      style={customStyle}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: containerDimension,
          height: containerDimension,
        }}
      >
        <div
          className="uiverse-loader"
          style={{
            transform: `scale(${scale}) rotate(45deg)`,
            transformOrigin: "center center",
          }}
        >
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
          <div className="uiverse-loader-square" />
        </div>
      </div>
      {label && (
        <p className="mt-4 text-xs font-mono tracking-wider text-[#6e6e73] dark:text-[#a1a1a6] text-center animate-pulse">
          {label}
        </p>
      )}
    </div>
  );
}

/**
 * Centered full-block loader for section or page loading states
 */
export function CenteredLoader({
  label = "Loading verified hardware intelligence...",
  size = "md",
  minHeight = "360px",
  color,
  className = "",
}: LoaderProps & { minHeight?: string }) {
  return (
    <div
      className={`w-full flex flex-col items-center justify-center py-16 ${className}`}
      style={{ minHeight }}
    >
      <Loader size={size} label={label} color={color} />
    </div>
  );
}
