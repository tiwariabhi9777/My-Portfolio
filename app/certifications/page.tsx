import type { Metadata } from "next";
import { CertificationsShowcase } from "@/components/certifications/CertificationsShowcase";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Verified technical certifications, completed courses, academic milestones, and achievements of Abhinav Tiwari.",
};

export default function CertificationsPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Credentials"
        title="Certifications & Achievements"
        description="Verified course completions, certificate previews with official verification links, and academic milestones—editable in data/certifications.ts."
      />
      <CertificationsShowcase />
    </div>
  );
}
