"use client";

import { Command, Menu, Terminal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigationLinks } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { CommandPalette } from "./CommandPalette";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const scrollProgress = useScrollProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-obsidian/80 backdrop-blur-xl">
        {/* Scroll progress bar */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-gradient-to-r from-electric-green via-violet to-subtle-blue transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-green rounded-lg px-1"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-electric-green/35 bg-electric-green/10 text-electric-green transition-transform group-hover:scale-105">
              <Terminal className="h-4 w-4" />
            </span>
            <span className="font-mono text-sm font-bold tracking-wider text-white">
              {personalInfo.brandLogo}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navigationLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "text-electric-green"
                          : "text-muted-grey hover:text-white hover:bg-white/5"
                      )}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-electric-green" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open command menu (Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-surface/80 px-2.5 py-1.5 text-xs text-muted-grey transition-colors hover:border-electric-green/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-green"
            >
              <Command className="h-3.5 w-3.5 text-electric-green" />
              <span>Quick Jump</span>
              <kbd className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px]">
                Ctrl+K
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-surface/80 text-white lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-green"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
      />
    </>
  );
}
