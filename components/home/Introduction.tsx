"use client";

import { ArrowRight, Terminal } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

type TerminalCommand = "whoami" | "education" | "interests" | "goals";

const commandMeta: { id: TerminalCommand; label: string }[] = [
  { id: "whoami", label: "$ whoami" },
  { id: "education", label: "$ education" },
  { id: "interests", label: "$ interests" },
  { id: "goals", label: "$ goals" },
];

export function Introduction() {
  const [activeCmd, setActiveCmd] = useState<TerminalCommand>("whoami");

  return (
    <section id="introduction" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Narrative */}
          <Reveal className="space-y-6 lg:col-span-6">
            <SectionHeading
              eyebrow="Introduction"
              title="Curiosity-driven engineering from fundamentals to intelligent systems."
              description={personalInfo.aboutIntro}
            />

            <p className="text-sm leading-relaxed text-muted-grey sm:text-base">
              {personalInfo.journeyStory}
            </p>

            <div className="flex flex-wrap gap-2">
              {personalInfo.identities.map((identity) => (
                <Badge key={identity} variant="default">
                  {identity}
                </Badge>
              ))}
            </div>

            <div className="pt-2">
              <Button href="/about" variant="secondary">
                <span>Read Full Story & Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </Reveal>

          {/* Interactive Terminal Component */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-surface px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-electric-green/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-muted-grey">
                  <Terminal className="h-3.5 w-3.5 text-electric-green" />
                  <span>abhinav@portfolio:~</span>
                </div>
                <span className="font-mono text-[10px] text-muted-grey">
                  interactive
                </span>
              </div>

              {/* Command Tabs */}
              <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-obsidian/60 px-4 py-2.5">
                {commandMeta.map((cmd) => (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => setActiveCmd(cmd.id)}
                    className={cn(
                      "rounded-lg px-3 py-1.5 font-mono text-xs transition-colors",
                      activeCmd === cmd.id
                        ? "bg-electric-green/15 text-electric-green border border-electric-green/40"
                        : "text-muted-grey hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {cmd.label}
                  </button>
                ))}
              </div>

              {/* Output Panel */}
              <div className="min-h-[230px] p-5 font-mono text-xs sm:text-sm leading-relaxed">
                {activeCmd === "whoami" && (
                  <div className="space-y-2.5">
                    <p className="text-electric-green">$ whoami</p>
                    <p className="text-white">
                      Name: <span className="text-subtle-blue">{personalInfo.name}</span>
                    </p>
                    <p className="text-muted-grey">
                      Focus: Software Development · AI &amp; ML · Cybersecurity · Cloud
                    </p>
                    <p className="text-muted-grey">
                      Status: {personalInfo.availability.status}
                    </p>
                  </div>
                )}

                {activeCmd === "education" && (
                  <div className="space-y-3">
                    <p className="text-electric-green">$ cat education.json</p>
                    {personalInfo.education.map((edu) => (
                      <div
                        key={edu.id}
                        className="rounded-lg border border-white/[0.07] bg-obsidian/60 p-3"
                      >
                        <p className="font-semibold text-white">{edu.degree}</p>
                        <p className="text-subtle-blue">{edu.streamOrMajor}</p>
                        <p className="text-muted-grey">
                          {edu.status} · {edu.period}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeCmd === "interests" && (
                  <div className="space-y-2.5">
                    <p className="text-electric-green">$ ls ./technical-interests</p>
                    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {personalInfo.technicalInterests.map((interest) => (
                        <p key={interest} className="text-white">
                          <span className="text-violet">→</span> {interest}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {activeCmd === "goals" && (
                  <div className="space-y-2.5">
                    <p className="text-electric-green">$ cat future-goals.txt</p>
                    <p className="text-muted-grey">{personalInfo.futureGoals}</p>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
