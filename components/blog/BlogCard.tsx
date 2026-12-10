import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="violet">{post.category}</Badge>
          {post.isPlaceholder && (
            <Badge variant="warning">Sample Note</Badge>
          )}
        </div>

        <h3 className="mt-3 font-display text-lg font-semibold text-white">
          <Link
            href={`/blog/${post.slug}`}
            className="block transition-colors hover:text-electric-green"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-grey">
          {post.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/[0.08] bg-obsidian/70 px-2 py-0.5 font-mono text-[11px] text-muted-grey"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-muted-grey">
        <div className="flex items-center gap-3 font-mono">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-subtle-blue" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-electric-green" />
            {post.readTime}
          </span>
        </div>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 font-medium text-electric-green hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Read</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </Card>
  );
}
