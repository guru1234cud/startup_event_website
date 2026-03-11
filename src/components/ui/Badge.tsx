import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "accent";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-muted text-tertiary",
    outline: "border border-border text-tertiary",
    accent: "bg-accent/10 border border-accent/20 text-accent",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[10px] font-medium tracking-widest uppercase transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
