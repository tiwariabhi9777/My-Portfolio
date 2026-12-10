import { CTASection } from "@/components/home/CTASection";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { SkillsPreview } from "@/components/home/SkillsPreview";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <SkillsPreview />
      <FeaturedProjects />
      <CTASection />
    </>
  );
}
