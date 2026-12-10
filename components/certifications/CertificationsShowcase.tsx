"use client";

import { Award } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import {
  achievementCategories,
  certifications,
} from "@/data/certifications";
import { cn } from "@/lib/utils";
import type { AchievementCategory } from "@/types";
import { CertificateCard } from "./CertificateCard";

export function CertificationsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | AchievementCategory
  >("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return certifications;
    return certifications.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter certifications and achievements"
      >
        {(["All", ...achievementCategories] as const).map((cat) => {
          const count =
            cat === "All"
              ? certifications.length
              : certifications.filter((c) => c.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm",
                selectedCategory === cat
                  ? "bg-electric-green text-obsidian font-semibold shadow-glow-green"
                  : "border border-white/10 bg-charcoal/80 text-muted-grey hover:border-white/25 hover:text-white"
              )}
            >
              <span>{cat}</span>
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[10px]",
                  selectedCategory === cat
                    ? "bg-obsidian/15 text-obsidian"
                    : "bg-white/5 text-muted-grey"
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid or Clean Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-charcoal/70 p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-surface text-muted-grey">
            <Award className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-white">
            No entries in &ldquo;{selectedCategory}&rdquo; yet
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-grey">
            This category is ready for your future achievements. Add items to{" "}
            <code className="font-mono text-white">data/certifications.ts</code>{" "}
            whenever you earn one.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <CertificateCard item={item} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
