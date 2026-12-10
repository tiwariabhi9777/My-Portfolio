import type { ProjectCategory, ProjectItem } from "@/types";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "AI / ML",
  "Python",
  "Web Development",
  "Cybersecurity",
  "Other",
];

/**
 * SAMPLE PLACEHOLDER PROJECTS
 * Every entry below has `isSample: true` and is clearly labelled in the UI as
 * sample template content so nothing is misrepresented as completed personal work.
 * Replace these entries with your real builds in data/projects.ts.
 */
export const projects: ProjectItem[] = [
  {
    slug: "sample-ai-study-assistant",
    title: "[Sample] AI Study & Notes Assistant",
    shortDescription:
      "Sample placeholder showcasing how an LLM-powered study summarizer and Q&A project will be presented here.",
    overview:
      "This is a sample project entry demonstrating the full case-study layout for an AI / ML application. Replace this entry with your own AI or Generative AI project once built.",
    problemStatement:
      "Students and developers often accumulate scattered lecture PDFs and markdown notes that are hard to search and revise quickly before exams or interviews.",
    solution:
      "Design a lightweight retrieval-augmented Q&A workflow that chunks local study notes, generates concise summaries, and cites source paragraphs.",
    category: "AI / ML",
    technologies: ["Python", "Next.js", "TypeScript", "LLM APIs", "Tailwind CSS"],
    features: [
      "Document upload and chunked text indexing (Sample Feature)",
      "Context-aware Q&A with source citations (Sample Feature)",
      "Flashcard & quick-revision summary export (Sample Feature)",
    ],
    thumbnail: "/images/projects/sample-ai.svg",
    screenshots: [
      {
        src: "/images/projects/sample-ai.svg",
        alt: "Sample AI Study Assistant preview graphic",
        caption: "Sample placeholder graphic — replace with actual project screenshot.",
      },
    ],
    githubUrl: "https://github.com/your-github-username/sample-ai-assistant",
    demoUrl: "#demo-placeholder",
    featured: true,
    isSample: true,
    year: "Template",
    status: "Template Placeholder",
  },
  {
    slug: "sample-python-network-scanner",
    title: "[Sample] Python Network Audit CLI",
    shortDescription:
      "Sample placeholder for a Python & Cybersecurity fundamentals tool focused on authorized local port and header checks.",
    overview:
      "A sample template entry demonstrating how Python CLI utilities and Cybersecurity learning projects can be documented with clear problem statements and architecture.",
    problemStatement:
      "Beginners learning network security need safe, transparent utilities to inspect their own local lab services, open ports, and HTTP security headers.",
    solution:
      "Build a clean Python CLI utility for authorized lab environments that checks common ports, TLS certificates, and HTTP security headers with readable terminal reports.",
    category: "Cybersecurity",
    technologies: ["Python", "Sockets", "HTTP/TLS", "CLI", "JSON"],
    features: [
      "Authorized localhost / lab port inspection (Sample Feature)",
      "HTTP security header checklist report (Sample Feature)",
      "Exportable JSON & Markdown audit logs (Sample Feature)",
    ],
    thumbnail: "/images/projects/sample-cyber.svg",
    screenshots: [
      {
        src: "/images/projects/sample-cyber.svg",
        alt: "Sample Python Network Audit CLI preview graphic",
        caption: "Sample placeholder graphic — replace with actual terminal output capture.",
      },
    ],
    githubUrl: "https://github.com/your-github-username/sample-network-audit",
    demoUrl: "#demo-placeholder",
    featured: true,
    isSample: true,
    year: "Template",
    status: "Template Placeholder",
  },
  {
    slug: "sample-python-automation-suite",
    title: "[Sample] Python Task & File Organizer",
    shortDescription:
      "Sample placeholder demonstrating a Python automation script for sorting downloads, logs, and study resources.",
    overview:
      "Template card for a practical Python project. Swap in your own Python scripts, data analysis notebooks, or automation tools here.",
    problemStatement:
      "Manual organization of study files, datasets, and project assets wastes time and creates cluttered directories.",
    solution:
      "Create a configurable rule-based Python watcher that classifies files by extension, date, or pattern with dry-run safety checks.",
    category: "Python",
    technologies: ["Python", "Pathlib", "CLI", "YAML", "Logging"],
    features: [
      "Dry-run preview mode before moving files (Sample Feature)",
      "Customizable rule definitions (Sample Feature)",
      "Structured audit log of every action (Sample Feature)",
    ],
    thumbnail: "/images/projects/sample-python.svg",
    screenshots: [
      {
        src: "/images/projects/sample-python.svg",
        alt: "Sample Python Task Organizer preview graphic",
        caption: "Sample placeholder graphic — replace with your actual project media.",
      },
    ],
    githubUrl: "https://github.com/your-github-username/sample-python-organizer",
    demoUrl: "#demo-placeholder",
    featured: false,
    isSample: true,
    year: "Template",
    status: "Template Placeholder",
  },
  {
    slug: "sample-cloud-developer-portfolio",
    title: "[Sample] Modular Developer Portfolio Architecture",
    shortDescription:
      "Sample placeholder for a performance-focused Next.js + TypeScript web architecture with data-driven content.",
    overview:
      "Represents a modern full-stack web project built with Next.js App Router, TypeScript, Tailwind CSS, and modular content schemas.",
    problemStatement:
      "Many developer websites couple content directly inside UI components, making updates slow and maintenance error-prone.",
    solution:
      "Separate strongly typed content modules from presentational components, enabling fast iteration, strong SEO metadata, and 90+ Lighthouse targets.",
    category: "Web Development",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Data-driven content architecture (Sample Feature)",
      "Keyboard-accessible Ctrl+K command palette (Sample Feature)",
      "Responsive layout with reduced-motion support (Sample Feature)",
    ],
    thumbnail: "/images/projects/sample-web.svg",
    screenshots: [
      {
        src: "/images/projects/sample-web.svg",
        alt: "Sample Web Architecture preview graphic",
        caption: "Sample placeholder graphic — replace with your own screenshot.",
      },
    ],
    githubUrl: "https://github.com/your-github-username/sample-web-architecture",
    demoUrl: "#demo-placeholder",
    featured: true,
    isSample: true,
    year: "Template",
    status: "Template Placeholder",
  },
];
