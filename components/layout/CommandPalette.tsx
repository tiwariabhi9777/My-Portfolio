"use client";

import { ArrowRight, Command, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { navigationLinks } from "@/data/navigation";
import { projects } from "@/data/projects";

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const items = useMemo(() => {
    const pages = navigationLinks.map((n) => ({
      title: n.label,
      subtitle: n.description || n.href,
      href: n.href,
      group: "Pages",
    }));
    const projectItems = projects.map((p) => ({
      title: p.title,
      subtitle: `${p.category} · ${p.status}`,
      href: `/projects/${p.slug}`,
      group: "Projects",
    }));
    const all = [...pages, ...projectItems];
    if (!query.trim()) return all;
    const q = query.toLowerCase();
    return all.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command navigation"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-charcoal shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-electric-green" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page or project..."
            className="w-full bg-transparent text-sm text-white placeholder:text-muted-grey focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="rounded-md p-1 text-muted-grey hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {items.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-grey">
              No matching pages or projects found.
            </p>
          ) : (
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => {
                      router.push(item.href);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5 focus-visible:bg-white/5 focus-visible:outline-none"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-grey">{item.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-grey">
                        {item.group}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-electric-green" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[11px] text-muted-grey">
          <span className="inline-flex items-center gap-1">
            <Command className="h-3 w-3" /> Quick Navigate
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
