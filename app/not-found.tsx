import { ArrowLeft, Compass, Terminal } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[72vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="relative mb-8 flex h-28 w-28 items-center justify-center rounded-3xl border border-electric-green/35 bg-charcoal shadow-glow-green">
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-ping rounded-3xl border border-electric-green/20"
        />
        <Terminal className="h-11 w-11 text-electric-green" />
      </div>

      <p className="font-mono text-sm uppercase tracking-[0.25em] text-subtle-blue">
        Error 404 · Route Missing
      </p>

      <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
        Oops! Page not found.
      </h1>

      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-grey sm:text-base">
        The route you requested doesn&apos;t exist or may have moved. Use the
        button below or press <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-white">Ctrl+K</kbd> to jump anywhere.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" variant="primary" size="lg">
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Button>
        <Button href="/projects" variant="outline" size="lg">
          <Compass className="h-4 w-4" />
          <span>Explore Projects</span>
        </Button>
      </div>
    </div>
  );
}
