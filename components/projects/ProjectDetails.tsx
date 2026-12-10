import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { ProjectItem } from "@/types";

export function ProjectDetails({ project }: { project: ProjectItem }) {
  const isPlaceholderDemo = project.demoUrl.startsWith("#");

  return (
    <article className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-muted-grey transition-colors hover:text-electric-green"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Badge variant="blue">{project.category}</Badge>
          <Badge variant="violet">{project.status}</Badge>
          {project.isSample && (
            <Badge variant="warning">Sample Template Content</Badge>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted-grey sm:text-lg">
          {project.overview}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={project.githubUrl} variant="primary" external>
            <Github className="h-4 w-4" />
            <span>GitHub Repository</span>
          </Button>
          {!isPlaceholderDemo ? (
            <Button href={project.demoUrl} variant="outline" external>
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </Button>
          ) : (
            <Button href="/contact" variant="outline">
              <ExternalLink className="h-4 w-4" />
              <span>Demo Placeholder (Request Walkthrough)</span>
            </Button>
          )}
        </div>
      </div>

      {/* Main Thumbnail */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/10 bg-surface">
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
      </div>

      {/* Problem & Solution */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card glow="blue">
          <div className="flex items-center gap-2 text-subtle-blue">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="font-display text-lg font-semibold text-white">
              Problem Statement
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-grey">
            {project.problemStatement}
          </p>
        </Card>

        <Card glow="green">
          <div className="flex items-center gap-2 text-electric-green">
            <Lightbulb className="h-5 w-5" />
            <h2 className="font-display text-lg font-semibold text-white">
              Solution Approach
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-grey">
            {project.solution}
          </p>
        </Card>
      </div>

      {/* Technologies & Features */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card hover={false}>
          <div className="flex items-center gap-2 text-violet">
            <Wrench className="h-5 w-5" />
            <h2 className="font-display text-lg font-semibold text-white">
              Technologies Used
            </h2>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="default" className="px-3 py-1">
                {tech}
              </Badge>
            ))}
          </div>
        </Card>

        <Card hover={false}>
          <div className="flex items-center gap-2 text-electric-green">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="font-display text-lg font-semibold text-white">
              Key Features
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-grey">
            {project.features.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-green" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Screenshots */}
      {project.screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">
            Screenshots &amp; Visuals
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src + shot.caption}
                className="overflow-hidden rounded-2xl border border-white/10 bg-charcoal"
              >
                <div className="relative aspect-[16/10] w-full bg-surface">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs text-muted-grey">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
