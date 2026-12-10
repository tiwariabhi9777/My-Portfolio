"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories, skills } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { ProficiencyLevel, SkillCategoryName } from "@/types";
import { SkillCard } from "./SkillCard";

export function SkillCategoryDashboard() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | SkillCategoryName
  >("All");
  const [activeLevel, setActiveLevel] = useState<"All" | ProficiencyLevel>(
    "All"
  );

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const catMatch =
        activeCategory === "All" || skill.category === activeCategory;
      const lvlMatch =
        activeLevel === "All" || skill.proficiency === activeLevel;
      return catMatch && lvlMatch;
    });
  }, [activeCategory, activeLevel]);

  const categoriesToDisplay = useMemo(() => {
    if (activeCategory !== "All") return [activeCategory];
    return skillCategories;
  }, [activeCategory]);

  return (
    <div className="space-y-10">
      {/* Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-charcoal/80 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
          {(["All", ...skillCategories] as const).map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={cn(
                "rounded-xl px-3.5 py-2 text-xs font-medium transition-colors",
                activeCategory === category
                  ? "bg-electric-green text-obsidian font-semibold"
                  : "border border-white/10 bg-surface/80 text-muted-grey hover:text-white"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-muted-grey">Level:</span>
          {(["All", "Learning", "Familiar", "Intermediate", "Advanced"] as const).map(
            (lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setActiveLevel(lvl)}
                className={cn(
                  "rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors",
                  activeLevel === lvl
                    ? "bg-violet/20 text-violet border border-violet/40"
                    : "text-muted-grey hover:bg-white/5 hover:text-white"
                )}
              >
                {lvl}
              </button>
            )
          )}
        </div>
      </div>

      {/* Category Sections */}
      {filteredSkills.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-charcoal p-10 text-center text-sm text-muted-grey">
          No skills match the selected filter combination.
        </div>
      ) : (
        <div className="space-y-12">
          {categoriesToDisplay.map((category) => {
            const categoryItems = filteredSkills.filter(
              (s) => s.category === category
            );
            if (categoryItems.length === 0) return null;

            return (
              <section key={category} className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {category}
                  </h3>
                  <span className="font-mono text-xs text-muted-grey">
                    {categoryItems.length} technologies
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryItems.map((skill, idx) => (
                    <Reveal key={skill.id} delay={idx * 0.04}>
                      <SkillCard skill={skill} />
                    </Reveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
