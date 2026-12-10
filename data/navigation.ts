import type { NavLinkItem } from "@/types";

export const navigationLinks: NavLinkItem[] = [
  { label: "Home", href: "/", description: "Landing page & overview" },
  { label: "About", href: "/about", description: "Background & education" },
  { label: "Skills", href: "/skills", description: "Technical capabilities" },
  { label: "Projects", href: "/projects", description: "Builds & case studies" },
  {
    label: "Experience",
    href: "/experience",
    description: "Timeline & internships",
  },
  {
    label: "Certifications",
    href: "/certifications",
    description: "Courses & achievements",
  },
  { label: "Blog", href: "/blog", description: "Learning notes & articles" },
  { label: "Contact", href: "/contact", description: "Get in touch" },
];
