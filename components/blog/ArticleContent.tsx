"use client";

import { ArrowLeft, Calendar, Check, Clock, Copy, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

function CodeBlock({
  code,
  language,
  filename,
}: {
  code: string;
  language: string;
  filename?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-surface/80 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-mono text-muted-grey">
          <span className="rounded bg-electric-green/15 px-2 py-0.5 text-[10px] uppercase text-electric-green">
            {language}
          </span>
          {filename && <span>{filename}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-muted-grey transition-colors hover:bg-white/10 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-electric-green" />
              <span className="text-electric-green">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-200 sm:text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function ArticleContent({ post }: { post: BlogPost }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm text-muted-grey transition-colors hover:text-electric-green"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Learning Journey</span>
      </Link>

      <header className="mt-8 space-y-4 border-b border-white/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="violet">{post.category}</Badge>
          {post.isPlaceholder && (
            <Badge variant="warning">Sample Note</Badge>
          )}
        </div>

        <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {post.title}
        </h1>

        <p className="text-base leading-relaxed text-muted-grey">
          {post.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs text-muted-grey">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-subtle-blue" />
            {formatDate(post.publishedAt)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-electric-green" />
            {post.readTime}
          </span>
        </div>
      </header>

      <div className="mt-8 space-y-5">
        {post.blocks.map((block, index) => {
          if (block.type === "heading") {
            return (
              <h2
                key={index}
                className="pt-4 font-display text-2xl font-semibold text-white"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === "paragraph") {
            return (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-grey"
              >
                {block.text}
              </p>
            );
          }

          if (block.type === "list") {
            return (
              <ul
                key={index}
                className="space-y-2.5 rounded-2xl border border-white/[0.08] bg-charcoal/70 p-5 text-sm text-muted-grey sm:text-base"
              >
                {block.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-green" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }

          if (block.type === "callout") {
            return (
              <div
                key={index}
                className="rounded-2xl border border-subtle-blue/30 bg-subtle-blue/10 p-5"
              >
                <div className="flex items-center gap-2 font-display text-sm font-semibold text-subtle-blue">
                  <Info className="h-4 w-4" />
                  <span>{block.title}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {block.text}
                </p>
              </div>
            );
          }

          return (
            <CodeBlock
              key={index}
              code={block.code}
              language={block.language}
              filename={block.filename}
            />
          );
        })}
      </div>

      <footer className="mt-12 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
        {post.tags.map((tag) => (
          <Badge key={tag} variant="default">
            #{tag}
          </Badge>
        ))}
      </footer>
    </article>
  );
}
