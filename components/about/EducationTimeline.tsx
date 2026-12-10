"use client";

import { CheckCircle2, Clock, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

export function EducationTimeline() {
  const [selectedId, setSelectedId] = useState<string>(
    personalInfo.education[0]?.id ?? ""
  );

  return (
    <section className="space-y-8">
      <SectionHeading
        eyebrow="Education & Learning Journey"
        title="Academic Timeline"
        description="Select a milestone to inspect focus areas. Update institution names, dates, and highlights in data/personal.ts."
      />

      <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/10 sm:before:left-6">
        {personalInfo.education.map((edu) => {
          const isSelected = selectedId === edu.id;
          const isPursuing = edu.status === "Currently Pursuing";

          return (
            <div key={edu.id} className="relative pl-14 sm:pl-16">
              <span
                className={cn(
                  "absolute left-2.5 top-5 flex h-6 w-6 items-center justify-center rounded-full border sm:left-3.5",
                  isPursuing
                    ? "border-electric-green bg-electric-green/15 text-electric-green"
                    : "border-subtle-blue bg-subtle-blue/15 text-subtle-blue"
                )}
              >
                <GraduationCap className="h-3.5 w-3.5" />
              </span>

              <button
                type="button"
                onClick={() => setSelectedId(edu.id)}
                className={cn(
                  "w-full rounded-2xl border p-6 text-left transition-all duration-200",
                  isSelected
                    ? "border-electric-green/45 bg-charcoal shadow-glow-green"
                    : "border-white/[0.08] bg-charcoal/60 hover:border-white/20"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <Badge variant={isPursuing ? "green" : "blue"}>
                        {isPursuing ? (
                          <Clock className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {edu.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm font-medium text-subtle-blue">
                      {edu.streamOrMajor}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-grey">
                      {edu.institution}
                    </p>
                  </div>

                  <span className="rounded-lg border border-white/10 bg-obsidian/70 px-3 py-1 font-mono text-xs text-muted-grey">
                    {edu.period}
                  </span>
                </div>

                {isSelected && (
                  <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4 text-sm text-muted-grey">
                    {edu.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-green" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
