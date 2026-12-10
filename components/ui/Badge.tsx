import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "green" | "violet" | "blue" | "warning";
  className?: string;
}

const badgeVariants = {
  default: "bg-white/5 text-muted-grey border-white/10",
  green: "bg-electric-green/10 text-electric-green border-electric-green/30",
  violet: "bg-violet/10 text-violet border-violet/30",
  blue: "bg-subtle-blue/10 text-subtle-blue border-subtle-blue/30",
  warning: "bg-amber-500/10 text-amber-300 border-amber-500/30",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
