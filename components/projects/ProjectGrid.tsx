"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { projectCategories, projects } from "@/data/projects";
import type { ProjectCategory } from "@/types";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilter } from "./ProjectFilter";

export function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      <ProjectFilter
        categories={projectCategories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-charcoal/70 p-12 text-center">
          <p className="font-display text-lg font-semibold text-white">
            No projects in &ldquo;{selectedCategory}&rdquo; yet
          </p>
          <p className="mt-2 text-sm text-muted-grey">
            Add projects for this category inside{" "}
            <code className="font-mono text-white">data/projects.ts</code>.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
