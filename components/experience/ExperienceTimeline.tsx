import { Briefcase, Calendar, ExternalLink, MapPin, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { experiences } from "@/data/experience";

export function ExperienceTimeline() {
  if (experiences.length === 0) {
    return (
      <Reveal>
        <Card hover={false} className="p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-green/30 bg-electric-green/10 text-electric-green">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2 className="mt-5 font-display text-2xl font-bold text-white">
            Focused on B.Tech Foundations &amp; Open to Opportunities
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-grey sm:text-base">
            No formal work experience or internship entries are listed yet—this
            portfolio strictly avoids fabricating roles. Currently building
            technical foundations in Python, AI/ML, Cybersecurity, and Cloud
            Computing while pursuing B.Tech.
          </p>

          <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-white/[0.08] bg-obsidian/70 p-5 text-left text-xs text-muted-grey">
            <p className="font-mono text-electric-green">
              {"// Ready to grow — editable schema in data/experience.ts"}
            </p>
            <p className="mt-2 leading-relaxed">
              Fields ready for future internships &amp; roles: Organization,
              Position, Duration, Responsibilities, Technologies Used, and
              Verification / Certificate Links.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="primary">
              Discuss Internship / Collaboration
            </Button>
            <Button href="/certifications" variant="outline">
              View Certifications
            </Button>
          </div>
        </Card>
      </Reveal>
    );
  }

  return (
    <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-white/10">
      {experiences.map((item, idx) => (
        <Reveal key={item.id} delay={idx * 0.06}>
          <div className="relative pl-14">
            <span className="absolute left-2.5 top-6 flex h-6 w-6 items-center justify-center rounded-full border border-electric-green bg-electric-green/15 text-electric-green">
              <Briefcase className="h-3.5 w-3.5" />
            </span>

            <Card>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Badge variant="green">{item.type}</Badge>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {item.position}
                  </h3>
                  <p className="text-sm font-medium text-subtle-blue">
                    {item.organization}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1 text-xs text-muted-grey sm:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-electric-green" />
                    {item.duration}
                  </span>
                  {item.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-violet" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-muted-grey">
                {item.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-green" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-obsidian/70 px-2.5 py-0.5 font-mono text-[11px] text-muted-grey"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {item.certificateUrl && (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-electric-green hover:underline"
                  >
                    <span>{item.proofLabel || "View Proof"}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Card>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
