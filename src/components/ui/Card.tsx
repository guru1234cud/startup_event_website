import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
}

export function Card({ className, glow = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl bg-surface border border-border overflow-hidden",
        glow && "shadow-[0_0_40px_-15px_rgba(94,106,210,0.3)]",
        className
      )}
      {...props}
    />
  );
}
