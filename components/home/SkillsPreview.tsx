import {
  ArrowRight,
  BrainCircuit,
  Cloud,
  Code2,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";
import { PROFICIENCY_META } from "@/lib/constants";

const categoryHighlights = [
  {
    name: "Programming",
    icon: Code2,
    accent: "text-electric-green",
    glow: "green" as const,
  },
  {
    name: "Artificial Intelligence",
    icon: BrainCircuit,
    accent: "text-violet",
    glow: "violet" as const,
  },
  {
    name: "Cybersecurity",
    icon: ShieldCheck,
    accent: "text-subtle-blue",
    glow: "blue" as const,
  },
  {
    name: "Cloud & Development",
    icon: Cloud,
    accent: "text-electric-green",
    glow: "green" as const,
  },
] as const;

export function SkillsPreview() {
  return (
    <section className="border-y border-white/[0.06] bg-charcoal/30 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="Core Domains & Technical Stack"
            description="Organized transparently by category and current proficiency label—without inflated percentages."
          />
          <Button href="/skills" variant="outline" size="md">
            <span>View Full Skills Matrix</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categoryHighlights.map((cat, idx) => {
            const Icon = cat.icon;
            const catSkills = skills.filter((s) => s.category === cat.name);
            return (
              <Reveal key={cat.name} delay={idx * 0.06}>
                <Card glow={cat.glow} className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-surface ${cat.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-xs text-muted-grey">
                        {catSkills.length} skills
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {cat.name}
                    </h3>

                    <ul className="mt-4 space-y-2.5">
                      {catSkills.map((skill) => {
                        const meta = PROFICIENCY_META[skill.proficiency];
                        return (
                          <li
                            key={skill.id}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-white/90">{skill.name}</span>
                            <Badge className={meta.colorClass}>
                              {meta.label}
                            </Badge>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
