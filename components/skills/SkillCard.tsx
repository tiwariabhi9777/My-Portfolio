import {
  Bot,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  FolderGit2,
  GitBranch,
  Globe,
  Network,
  ShieldCheck,
  Sparkles,
  Terminal,
  TerminalSquare,
  Webhook,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { PROFICIENCY_META } from "@/lib/constants";
import type { SkillItem } from "@/types";

const iconRegistry: Record<string, LucideIcon> = {
  Terminal,
  Cpu,
  Code2,
  BrainCircuit,
  Sparkles,
  Bot,
  Workflow,
  ShieldCheck,
  Network,
  TerminalSquare,
  Cloud,
  GitBranch,
  FolderGit2,
  Webhook,
  Globe,
};

export function SkillCard({ skill }: { skill: SkillItem }) {
  const Icon = iconRegistry[skill.iconName] ?? Code2;
  const meta = PROFICIENCY_META[skill.proficiency];

  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-electric-green">
            <Icon className="h-5 w-5" />
          </span>
          <Badge className={meta.colorClass}>
            <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
            {meta.label}
          </Badge>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-white">
          {skill.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-grey">
          {skill.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
        {skill.focusAreas.map((area) => (
          <span
            key={area}
            className="rounded-md border border-white/[0.08] bg-obsidian/70 px-2 py-0.5 font-mono text-[11px] text-muted-grey"
          >
            {area}
          </span>
        ))}
      </div>
    </Card>
  );
}
