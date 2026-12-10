export type ProficiencyLevel =
  | "Learning"
  | "Familiar"
  | "Intermediate"
  | "Advanced";

export type SkillCategoryName =
  | "Programming"
  | "Artificial Intelligence"
  | "Cybersecurity"
  | "Cloud & Development";

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryName;
  proficiency: ProficiencyLevel;
  iconName: string;
  description: string;
  focusAreas: string[];
}

export type ProjectCategory =
  | "AI / ML"
  | "Python"
  | "Web Development"
  | "Cybersecurity"
  | "Other";

export interface ProjectItem {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  solution: string;
  category: ProjectCategory;
  technologies: string[];
  features: string[];
  thumbnail: string;
  screenshots: {
    src: string;
    alt: string;
    caption: string;
  }[];
  githubUrl: string;
  demoUrl: string;
  featured: boolean;
  isSample: boolean;
  year: string;
  status: "Template Placeholder" | "In Progress" | "Completed";
}

export interface ExperienceItem {
  id: string;
  organization: string;
  position: string;
  duration: string;
  location?: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
  certificateUrl?: string;
  proofLabel?: string;
}

export type AchievementCategory =
  | "Technical Certifications"
  | "Online Courses"
  | "Hackathons"
  | "Competitions"
  | "Awards"
  | "Academic Achievements";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: AchievementCategory;
  description: string;
  imageUrl?: string;
  verificationUrl?: string;
  credentialId?: string;
  isPlaceholder?: boolean;
}

export type BlogCategory =
  | "Technical Article"
  | "AI Experiment"
  | "Python Tutorial"
  | "Cybersecurity Notes"
  | "Dev Experience"
  | "Case Study";

export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "code"; language: string; filename?: string; code: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  isPlaceholder: boolean;
  blocks: ArticleBlock[];
}

export interface EducationItem {
  id: string;
  degree: string;
  streamOrMajor: string;
  institution: string;
  period: string;
  status: "Completed" | "Currently Pursuing";
  highlights: string[];
  isPlaceholderDetails?: boolean;
}

export interface PersonalInfo {
  name: string;
  brandLogo: string;
  headline: string;
  heroTitle: string;
  heroSubtitle: string;
  dynamicRoles: string[];
  identities: string[];
  shortBio: string;
  aboutIntro: string;
  journeyStory: string;
  futureGoals: string;
  availability: {
    status: string;
    isOpen: boolean;
    note: string;
  };
  location: string;
  email: string;
  profileImage: {
    src: string;
    alt: string;
  };
  resumeUrl: string;
  technicalInterests: string[];
  education: EducationItem[];
}

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  iconName: "github" | "linkedin" | "instagram" | "mail" | "globe";
  isPlaceholder?: boolean;
}
