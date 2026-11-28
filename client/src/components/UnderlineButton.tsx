/*
From Uiverse.io by WhiteNervosa - https://uiverse.io/WhiteNervosa/popular-ladybug-27
MIT License, Copyright (c) WhiteNervosa (WhiteNervosa)
*/

import React from "react";
import "./UnderlineButton.css";

export interface UnderlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: React.ReactNode;
}

export default function UnderlineButton({
  active = false,
  className = "",
  children,
  onClick,
  ...props
}: UnderlineButtonProps) {
  return (
    <button
      className={`uiverse-underline-btn ${active ? "active" : ""} ${className}`.trim()}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
