/*
From Uiverse.io by Spacious74 - https://uiverse.io/Spacious74/horrible-horse-4
MIT License, Copyright (c) Spacious74 (VishalS)
*/

import React from "react";
import "./GlowButton.css";

export interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  containerClassName?: string;
  buttonClassName?: string;
  children: React.ReactNode;
}

export default function GlowButton({
  active = false,
  containerClassName = "",
  buttonClassName = "",
  children,
  onClick,
  ...props
}: GlowButtonProps) {
  return (
    <div
      className={`uiverse-glow-container ${active ? "is-active" : ""} ${containerClassName}`.trim()}
    >
      <button
        className={`uiverse-glow-button ${active ? "active" : ""} ${buttonClassName}`.trim()}
        onClick={onClick}
        {...props}
      >
        {children}
      </button>
    </div>
  );
}
