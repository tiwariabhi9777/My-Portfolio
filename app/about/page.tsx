import type { Metadata } from "next";
import { AboutSection } from "@/components/about/AboutSection";
import { EducationTimeline } from "@/components/about/EducationTimeline";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Learn about Abhinav Tiwari's background, Non-Medical 12th & B.Tech education, and journey into Software Development, AI, and Cybersecurity.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      <AboutSection />
      <EducationTimeline />
    </div>
  );
}
