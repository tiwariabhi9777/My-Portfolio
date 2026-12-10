function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  siteName: "ABHINAV.TIWARI",
  siteTitle: "Abhinav Tiwari — Software Developer & Aspiring AI Engineer",
  siteDescription:
    "Personal developer portfolio of Abhinav Tiwari — Software Developer, aspiring AI Engineer, and Cybersecurity & Cloud Computing enthusiast.",
  siteUrl: resolveSiteUrl(),
  author: "Abhinav Tiwari",
} as const;

export const PROFICIENCY_META = {
  Learning: {
    label: "Learning",
    colorClass: "text-subtle-blue border-subtle-blue/30 bg-subtle-blue/10",
    dotClass: "bg-subtle-blue",
  },
  Familiar: {
    label: "Familiar",
    colorClass: "text-violet border-violet/30 bg-violet/10",
    dotClass: "bg-violet",
  },
  Intermediate: {
    label: "Intermediate",
    colorClass:
      "text-electric-green border-electric-green/30 bg-electric-green/10",
    dotClass: "bg-electric-green",
  },
  Advanced: {
    label: "Advanced",
    colorClass:
      "text-electric-green border-electric-green/40 bg-electric-green/15",
    dotClass: "bg-electric-green",
  },
} as const;
