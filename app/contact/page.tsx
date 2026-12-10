import { ExternalLink, Github, Globe, Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import { socialLinks } from "@/data/social-links";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Abhinav Tiwari via email, GitHub, LinkedIn, or the secure contact form.",
};

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  mail: Mail,
  globe: Globe,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Get In Touch"
        title="Contact & Collaboration"
        description="Reach out for software development collaborations, AI/cybersecurity learning discussions, or internship opportunities."
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Card hover={false} className="space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-electric-green">
                Direct Email
              </p>
              <p className="mt-1 text-sm text-muted-grey">
                {personalInfo.email}
              </p>
              <div className="mt-4">
                <Button
                  href={`mailto:${personalInfo.email}`}
                  variant="primary"
                  size="md"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me Directly</span>
                </Button>
              </div>
            </div>

            <div className="border-t border-white/[0.07] pt-5">
              <p className="flex items-center gap-2 text-xs text-muted-grey">
                <MapPin className="h-4 w-4 text-subtle-blue" />
                <span>{personalInfo.location}</span>
              </p>
              <p className="mt-2 font-mono text-xs text-electric-green">
                {personalInfo.availability.status}
              </p>
            </div>
          </Card>

          <Card hover={false} className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-white">
              Profiles &amp; Links
            </h2>
            <div className="space-y-2.5">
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
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian/70 px-4 py-3 text-sm transition-colors hover:border-electric-green/50"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-electric-green" />
                      <div>
                        <p className="font-medium text-white">{social.label}</p>
                        <p className="font-mono text-xs text-muted-grey">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-grey" />
                  </a>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
