import React from "react";
import { cn } from "@/lib/utils";

interface TechnicalBadgeProps {
  children: React.ReactNode;
  variant?: "olive" | "oxide" | "ink" | "paper" | "outline";
  className?: string;
  size?: "sm" | "md";
}

export const TechnicalBadge: React.FC<TechnicalBadgeProps> = ({
  children,
  variant = "paper",
  className,
  size = "sm",
}) => {
  const variantStyles = {
    olive: "bg-olive-faint/80 text-olive border-olive-border/50",
    oxide: "bg-oxide-faint/80 text-oxide border-oxide-border/50",
    ink: "bg-ink text-paper-archive border-ink",
    paper: "bg-paper-aged/60 text-ink/80 border-ink/15",
    outline: "bg-transparent text-ink/70 border-ink/20",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2.5 py-0.5",
    md: "text-xs px-3 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-sans border rounded-full transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {children}
    </span>
  );
};
