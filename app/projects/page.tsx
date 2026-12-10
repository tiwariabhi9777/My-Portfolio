import type { Metadata } from "next";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore software development, Python, AI/ML, and cybersecurity project showcases and sample templates.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <SectionHeading
          as="h1"
          eyebrow="Projects"
          title="Engineering Showcase"
          description="Filter by domain to inspect architecture, problem statements, and implementation details. Sample entries are clearly labelled so you can swap in your real builds in data/projects.ts."
        />
        <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 px-4 py-3 text-xs text-amber-200/90">
          Note: Cards tagged <strong>Sample Content</strong> are editable
          template placeholders demonstrating the case-study layout—they are not
          presented as completed personal work.
        </div>
      </div>

      <ProjectGrid />
    </div>
  );
}
