import { Github, Globe, Instagram, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { navigationLinks } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  mail: Mail,
  globe: Globe,
};

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-charcoal/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identity */}
          <div className="space-y-3">
            <Link
              href="/"
              className="font-mono text-base font-bold tracking-wider text-white"
            >
              {personalInfo.brandLogo}
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-grey">
              {personalInfo.heroSubtitle}
            </p>
            <p className="font-mono text-xs text-electric-green">
              {personalInfo.availability.status}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-grey transition-colors hover:text-electric-green"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-white">
              Connect
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.iconName];
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-surface/70 px-3 py-2 text-xs text-muted-grey transition-colors hover:border-electric-green/50 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-electric-green" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-muted-grey">
              All content is centrally managed in <code className="font-mono text-white/80">data/</code>.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 pr-0 text-xs text-muted-grey sm:flex-row sm:pr-14">
          <p>
            © {new Date().getFullYear()} {personalInfo.name}. Designed & built
            with Next.js, TypeScript & Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">
            Press <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white">Ctrl+K</kbd> to navigate
          </p>
        </div>
      </div>
    </footer>
  );
}
