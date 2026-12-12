/*
From Uiverse.io by WhiteNervosa - https://uiverse.io/WhiteNervosa/popular-ladybug-27
MIT License, Copyright (c) WhiteNervosa (WhiteNervosa)
*/

import React from "react";
import "./UnderlineButton.css";

export interface UnderlineButtonProps {
  active?: boolean;
  href?: string;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLElement>;
  "aria-current"?: React.AriaAttributes["aria-current"];
}

export default function UnderlineButton({
  active = false,
  href,
  className = "",
  children,
  onClick,
  ...props
}: UnderlineButtonProps) {
  const classes = `uiverse-underline-btn ${active ? "active" : ""} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
