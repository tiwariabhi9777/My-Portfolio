"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { blogCategories, blogPosts } from "@/data/blog";
import { cn } from "@/lib/utils";
import type { BlogCategory } from "@/types";
import { BlogCard } from "./BlogCard";

export function BlogList() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogCategory
  >("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return blogPosts;
    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter blog posts by category"
      >
        {blogCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "rounded-xl px-3.5 py-2 text-xs font-medium transition-all sm:text-sm",
              selectedCategory === cat
                ? "bg-electric-green text-obsidian font-semibold shadow-glow-green"
                : "border border-white/10 bg-charcoal/80 text-muted-grey hover:border-white/25 hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-charcoal/70 p-10 text-center text-sm text-muted-grey">
          No articles published under &ldquo;{selectedCategory}&rdquo; yet.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, idx) => (
            <Reveal key={post.slug} delay={idx * 0.05}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
