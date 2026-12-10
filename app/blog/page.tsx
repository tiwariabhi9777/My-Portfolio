import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Learning Journey & Blog",
  description:
    "Technical articles, AI experiments, Python tutorials, and cybersecurity learning notes by Abhinav Tiwari.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Knowledge Sharing"
        title="Learning Journey & Notes"
        description="Technical articles, AI experiments, Python tutorials, cybersecurity study notes, and project case studies. Add posts cleanly in data/blog.ts."
      />
      <BlogList />
    </div>
  );
}
