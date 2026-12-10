"use client";

import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

interface ProjectFilterProps {
  categories: ("All" | ProjectCategory)[];
  selected: "All" | ProjectCategory;
  onSelect: (category: "All" | ProjectCategory) => void;
}

export function ProjectFilter({
  categories,
  selected,
  onSelect,
}: ProjectFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onSelect(category)}
          className={cn(
            "rounded-xl px-4 py-2 text-xs font-medium transition-all sm:text-sm",
            selected === category
              ? "bg-electric-green text-obsidian font-semibold shadow-glow-green"
              : "border border-white/10 bg-charcoal/80 text-muted-grey hover:border-white/25 hover:text-white"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
