"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

const socialIconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  mail: Mail,
  globe: Globe,
};

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24 lg:py-28">
      {/* Lightweight ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-electric-green/10 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-subtle-blue/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="green" className="px-3 py-1">
                <span className="h-2 w-2 animate-pulse rounded-full bg-electric-green" />
                {personalInfo.availability.status}
              </Badge>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-subtle-blue">
                {"// Portfolio · Developer & AI Explorer"}
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {personalInfo.heroTitle}
              </h1>

              <p className="font-display text-xl font-medium text-white/90 sm:text-2xl">
                {personalInfo.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1 text-base sm:text-lg">
                <span className="font-mono text-muted-grey">&gt;_</span>
                <AnimatedText
                  phrases={personalInfo.dynamicRoles}
                  className="font-mono font-semibold text-electric-green"
                />
              </div>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-muted-grey sm:text-base">
              {personalInfo.shortBio}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/projects" variant="primary" size="lg">
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                <span>Contact Me</span>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="font-mono text-xs text-muted-grey">
                Connect:
              </span>
              {socialLinks.map((item) => {
                const Icon = socialIconMap[item.iconName];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={item.label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-charcoal/80 px-3 py-1.5 text-xs text-muted-grey transition-all hover:border-electric-green/50 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 text-electric-green" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Profile Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="gradient-border glass-panel relative mx-auto max-w-md rounded-3xl p-4 sm:p-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface">
                <Image
                  src={personalInfo.profileImage.src}
                  alt={personalInfo.profileImage.alt}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-base font-semibold text-white">
                        {personalInfo.name}
                      </p>
                      <p className="font-mono text-xs text-electric-green">
                        B.Tech CSE · Galgotias University
                      </p>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet/40 bg-violet/15 text-violet">
                      <Sparkles className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-white/[0.07] bg-obsidian/60 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
                    Focus
                  </p>
                  <p className="mt-1 font-medium text-white">
                    AI, Python & Cloud
                  </p>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-obsidian/60 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-grey">
                    Security
                  </p>
                  <p className="mt-1 font-medium text-white">
                    Cybersecurity Labs
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#introduction"
            aria-label="Scroll down to interactive introduction"
            className="inline-flex flex-col items-center gap-2 text-xs font-mono text-muted-grey transition-colors hover:text-electric-green"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-4 w-4 animate-bounce text-electric-green" />
          </a>
        </div>
      </div>
    </section>
  );
}
