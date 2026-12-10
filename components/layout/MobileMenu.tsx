"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigationLinks } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />
      <nav className="fixed right-0 top-0 flex h-full w-72 max-w-[85vw] flex-col border-l border-white/10 bg-charcoal p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-sm font-bold tracking-wider text-white">
            {personalInfo.brandLogo}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="rounded-lg border border-white/10 p-2 text-muted-grey hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="mt-6 flex-1 space-y-1.5 overflow-y-auto">
          {navigationLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-electric-green/10 text-electric-green border border-electric-green/30"
                      : "text-muted-grey hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-electric-green" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="border-t border-white/10 pt-4">
          <p className="font-mono text-xs text-muted-grey">
            {personalInfo.availability.status}
          </p>
        </div>
      </nav>
    </div>
  );
}
