import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "none" | "green" | "violet" | "blue";
}

const glowMap = {
  none: "",
  green: "hover:border-electric-green/40 hover:shadow-glow-green",
  violet: "hover:border-violet/40 hover:shadow-glow-violet",
  blue: "hover:border-subtle-blue/40 hover:shadow-glow-blue",
};

export function Card({
  children,
  className,
  hover = true,
  glow = "green",
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-charcoal/90 border border-white/[0.08] p-6 transition-all duration-300",
        hover && "hover:-translate-y-0.5",
        glowMap[glow],
        className
      )}
    >
      {children}
    </div>
  );
}
