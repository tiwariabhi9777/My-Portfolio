import type { Metadata } from "next";
import { SkillCategoryDashboard } from "@/components/skills/SkillCategory";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Skills & Technologies",
  description:
    "Explore Abhinav Tiwari's skills across Programming, Artificial Intelligence, Cybersecurity, and Cloud & Web Development.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Skills Dashboard"
        title="Technologies & Learning Matrix"
        description="Skills organized by domain using honest proficiency labels (Learning, Familiar, Intermediate, Advanced) — easily editable in data/skills.ts."
      />
      <SkillCategoryDashboard />
    </div>
  );
}
