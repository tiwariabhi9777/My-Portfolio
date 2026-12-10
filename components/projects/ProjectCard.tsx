import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { ProjectItem } from "@/types";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const isPlaceholderDemo = project.demoUrl.startsWith("#");

  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-surface"
      >
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">{project.category}</Badge>
            {project.isSample && (
              <Badge variant="warning">Sample Content</Badge>
            )}
          </div>

          <h3 className="mt-3 font-display text-lg font-semibold text-white">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-electric-green transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted-grey">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-obsidian/70 px-2 py-0.5 font-mono text-[11px] text-muted-grey"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-electric-green hover:underline"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub repository for ${project.title}`}
              className="inline-flex items-center gap-1 text-xs text-muted-grey hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            {isPlaceholderDemo ? (
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 text-xs text-muted-grey hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Demo</span>
              </Link>
            ) : (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${project.title}`}
                className="inline-flex items-center gap-1 text-xs text-muted-grey hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
