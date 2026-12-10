import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="gradient-border relative overflow-hidden rounded-3xl bg-charcoal p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-electric-green/15 blur-[90px]"
            />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-electric-green">
              Let&apos;s Connect
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Interested in collaborating or discussing tech?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-grey sm:text-base">
              Whether it&apos;s software development, AI experiments, cybersecurity
              learning, or internship opportunities—feel free to reach out.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="primary" size="lg">
                <Mail className="h-4 w-4" />
                <span>Send a Message</span>
              </Button>
              <Button href="/blog" variant="secondary" size="lg">
                <span>Read Learning Notes</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
