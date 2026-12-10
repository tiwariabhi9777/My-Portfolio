import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Experience & Internships",
  description:
    "Work experience and internship timeline for Abhinav Tiwari.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Experience"
        title="Experience & Internships Timeline"
        description="A transparent record of internships, engineering collaborations, and practical roles—editable in data/experience.ts."
      />
      <ExperienceTimeline />
    </div>
  );
}
