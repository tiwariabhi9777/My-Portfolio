import { Compass, Cpu, GraduationCap, Shield, Target } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";

export function AboutSection() {
  return (
    <div className="space-y-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <div className="gradient-border glass-panel relative mx-auto max-w-sm rounded-3xl p-4">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
              <Image
                src={personalInfo.profileImage.src}
                alt={personalInfo.profileImage.alt}
                fill
                sizes="(max-width: 768px) 90vw, 380px"
                className="object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-muted-grey">
              <span>Galgotias University</span>
              <span className="font-mono text-electric-green">B.Tech CSE</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
          <SectionHeading
            as="h1"
            eyebrow="About Me"
            title={`I'm ${personalInfo.name}`}
            description={personalInfo.aboutIntro}
          />

          <p className="text-sm leading-relaxed text-muted-grey sm:text-base">
            {personalInfo.journeyStory}
          </p>

          <div className="flex flex-wrap gap-2">
            {personalInfo.technicalInterests.map((interest) => (
              <Badge key={interest} variant="violet">
                {interest}
              </Badge>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/projects" variant="primary">
              Explore Projects
            </Button>
            <Button href="/contact" variant="outline">
              Get in Touch
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Pillars: AI, Software Dev, Cybersecurity & Future Goals */}
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal>
          <Card glow="green" className="h-full">
            <Cpu className="h-6 w-6 text-electric-green" />
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              AI &amp; Software Engineering
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-grey">
              Focused on Python, clean application architecture, Machine Learning
              fundamentals, and building practical Generative AI tools.
            </p>
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card glow="blue" className="h-full">
            <Shield className="h-6 w-6 text-subtle-blue" />
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              Cybersecurity &amp; Cloud
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-grey">
              Exploring network protocols, security principles, ethical hacking
              fundamentals, and how modern cloud platforms host resilient apps.
            </p>
          </Card>
        </Reveal>

        <Reveal delay={0.12}>
          <Card glow="violet" className="h-full">
            <Target className="h-6 w-6 text-violet" />
            <h3 className="mt-4 font-display text-lg font-semibold text-white">
              Future Goals
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-grey">
              {personalInfo.futureGoals}
            </p>
          </Card>
        </Reveal>
      </div>

      {/* Quick Snapshot */}
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-charcoal/70 px-6 py-4 text-xs text-muted-grey">
          <span className="inline-flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-electric-green" />
            12th Non-Medical Completed · B.Tech In Progress
          </span>
          <span className="inline-flex items-center gap-2 font-mono">
            <Compass className="h-4 w-4 text-subtle-blue" />
            Editable in data/personal.ts
          </span>
        </div>
      </Reveal>
    </div>
  );
}
