import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "brand" | "success" | "warn" | "accent";
  className?: string;
}

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  const variantStyles = {
    default: "bg-[#F0F0F2] text-[#474752] border border-[#E2E2E5]",
    brand: "bg-[#F7F7F8] text-[#111112] font-semibold border border-[#D5D5DC]",
    accent: "bg-[#EFF6FF] text-[#1A56DB] border border-[#BFDBFE]",
    success: "bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0]",
    warn: "bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs uppercase tracking-wider font-medium rounded-[3px] ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
