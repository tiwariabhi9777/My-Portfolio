import type { SkillCategoryName, SkillItem } from "@/types";

export const skillCategories: SkillCategoryName[] = [
  "Programming",
  "Artificial Intelligence",
  "Cybersecurity",
  "Cloud & Development",
];

/**
 * EDITABLE SKILLS LIST
 * Proficiency levels use honest labels ("Learning" | "Familiar" | "Intermediate" | "Advanced")
 * instead of arbitrary percentages. Update each item in data/skills.ts as you grow.
 */
export const skills: SkillItem[] = [
  // Programming
  {
    id: "python",
    name: "Python",
    category: "Programming",
    proficiency: "Intermediate",
    iconName: "Terminal",
    description:
      "Primary language for scripting, problem solving, automation, and AI/ML experimentation.",
    focusAreas: ["Core Syntax", "Data Structures", "Scripting", "API Integration"],
  },
  {
    id: "c-lang",
    name: "C",
    category: "Programming",
    proficiency: "Familiar",
    iconName: "Cpu",
    description:
      "Foundational understanding of memory concepts, pointers, and algorithmic logic.",
    focusAreas: ["Procedural Logic", "Pointers", "Memory Basics", "Algorithms"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Programming",
    proficiency: "Familiar",
    iconName: "Code2",
    description:
      "Building interactive browser experiences and modern web application logic.",
    focusAreas: ["ES6+", "DOM Manipulation", "Async/Await", "TypeScript Basics"],
  },

  // Artificial Intelligence
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "Artificial Intelligence",
    proficiency: "Learning",
    iconName: "BrainCircuit",
    description:
      "Exploring supervised/unsupervised workflows, feature engineering, and model evaluation.",
    focusAreas: ["Regression & Classification", "Scikit-Learn", "Data Preprocessing"],
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    category: "Artificial Intelligence",
    proficiency: "Learning",
    iconName: "Sparkles",
    description:
      "Studying foundation models, prompt design, and practical generative AI workflows.",
    focusAreas: ["Prompt Engineering", "Multimodal APIs", "RAG Concepts"],
  },
  {
    id: "llms",
    name: "LLMs",
    category: "Artificial Intelligence",
    proficiency: "Learning",
    iconName: "Bot",
    description:
      "Learning how Large Language Models process context, tools, and structured outputs.",
    focusAreas: ["Context Windows", "Embeddings", "Structured Outputs"],
  },
  {
    id: "ai-app-dev",
    name: "AI Application Development",
    category: "Artificial Intelligence",
    proficiency: "Learning",
    iconName: "Workflow",
    description:
      "Connecting LLM APIs with clean software interfaces and developer tooling.",
    focusAreas: ["API Orchestration", "Streaming UI", "Evaluation Mindset"],
  },

  // Cybersecurity
  {
    id: "cybersecurity-fundamentals",
    name: "Cybersecurity Fundamentals",
    category: "Cybersecurity",
    proficiency: "Learning",
    iconName: "ShieldCheck",
    description:
      "Understanding core security principles including CIA triad, threat modeling, and hygiene.",
    focusAreas: ["CIA Triad", "Threat Basics", "Auth & Access Concepts"],
  },
  {
    id: "network-security",
    name: "Network Security",
    category: "Cybersecurity",
    proficiency: "Learning",
    iconName: "Network",
    description:
      "Studying TCP/IP, DNS, firewalls, TLS/HTTPS, and traffic inspection concepts.",
    focusAreas: ["TCP/IP", "HTTPS/TLS", "Ports & Protocols"],
  },
  {
    id: "ethical-hacking",
    name: "Ethical Hacking Fundamentals",
    category: "Cybersecurity",
    proficiency: "Learning",
    iconName: "TerminalSquare",
    description:
      "Learning reconnaissance, vulnerability awareness, and responsible defensive testing.",
    focusAreas: ["OWASP Basics", "Reconnaissance", "Secure Coding Habits"],
  },

  // Cloud & Development
  {
    id: "cloud-computing",
    name: "Cloud Computing",
    category: "Cloud & Development",
    proficiency: "Learning",
    iconName: "Cloud",
    description:
      "Understanding cloud service models (IaaS/PaaS/SaaS), compute, storage, and deployment.",
    focusAreas: ["Cloud Architecture", "Serverless Basics", "Deployment"],
  },
  {
    id: "git",
    name: "Git",
    category: "Cloud & Development",
    proficiency: "Familiar",
    iconName: "GitBranch",
    description:
      "Version control workflows including branching, committing, and clean history management.",
    focusAreas: ["Branching", "Commits", "Conflict Resolution"],
  },
  {
    id: "github",
    name: "GitHub",
    category: "Cloud & Development",
    proficiency: "Familiar",
    iconName: "FolderGit2",
    description:
      "Collaborating on repositories, pull requests, issues, and open-source documentation.",
    focusAreas: ["Repositories", "Pull Requests", "Documentation"],
  },
  {
    id: "apis",
    name: "APIs",
    category: "Cloud & Development",
    proficiency: "Familiar",
    iconName: "Webhook",
    description:
      "Designing and consuming RESTful JSON APIs with proper validation and error handling.",
    focusAreas: ["REST Principles", "JSON Schemas", "Status Codes"],
  },
  {
    id: "web-development",
    name: "Web Development",
    category: "Cloud & Development",
    proficiency: "Familiar",
    iconName: "Globe",
    description:
      "Creating responsive, accessible interfaces using modern React, Next.js, and Tailwind CSS.",
    focusAreas: ["Responsive UI", "Next.js App Router", "Accessibility"],
  },
];
