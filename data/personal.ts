import type { PersonalInfo } from "@/types";

/**
 * EDITABLE PORTFOLIO PROFILE
 * Update your personal details, education milestones, and availability here.
 * None of the placeholder values below represent fabricated achievements.
 */
export const personalInfo: PersonalInfo = {
  name: "Abhinav Tiwari",
  brandLogo: "ABHINAV.TIWARI",
  headline:
    "Software Developer · Aspiring AI Engineer · Cybersecurity & Cloud Enthusiast",
  heroTitle: "Hey, I'm Abhinav Tiwari.",
  heroSubtitle: "Building Intelligent Experiences Through Code.",
  dynamicRoles: [
    "Software Developer",
    "AI Enthusiast",
    "Python Developer",
    "Cybersecurity Enthusiast",
  ],
  identities: [
    "Software Developer",
    "Aspiring AI Engineer",
    "Machine Learning Enthusiast",
    "Generative AI Enthusiast",
    "Cybersecurity Enthusiast",
    "Cloud Computing Enthusiast",
  ],
  shortBio:
    "I'm a B.Tech Computer Science & Engineering student at Galgotias University with a Non-Medical foundation, exploring software engineering, Python, machine learning, generative AI, cybersecurity, and cloud computing.",
  aboutIntro:
    "I'm Abhinav Tiwari, an undergraduate B.Tech Computer Science & Engineering student at Galgotias University passionate about understanding how intelligent software systems are built, secured, and scaled in the real world.",
  journeyStory:
    "My path into technology started with strong analytical fundamentals in my 12th Non-Medical stream and grew into pursuing a B.Tech in Computer Science & Engineering at Galgotias University. Today, I spend my time strengthening core programming in Python, C, and JavaScript while exploring Machine Learning, Generative AI workflows, Cybersecurity fundamentals, and Cloud platforms.",
  futureGoals:
    "My goal is to grow into an AI-focused Software Engineer capable of designing resilient, secure, and human-centric intelligent applications—bridging applied machine learning, clean software architecture, and cloud-native security.",
  availability: {
    status: "Open to Learning, Collaborations & Internships (Placeholder)",
    isOpen: true,
    note: "Edit availability status in data/personal.ts",
  },
  location: "India (Editable Location Placeholder)",
  email: "abhinav.tiwari.placeholder@example.com",
  profileImage: {
    src: "/images/profile/profile.jpg",
    alt: "Abhinav Tiwari portrait",
  },
  resumeUrl: "/resume/abhinav-tiwari-resume-placeholder.txt",
  technicalInterests: [
    "Python",
    "Machine Learning",
    "Artificial Intelligence",
    "Generative AI",
    "Cybersecurity",
    "Cloud Computing",
    "Software Development",
  ],
  education: [
    {
      id: "btech-current",
      degree: "Bachelor of Technology (B.Tech)",
      streamOrMajor: "Computer Science & Engineering",
      institution: "Galgotias University",
      period: "Present — Expected Graduation Year (Editable)",
      status: "Currently Pursuing",
      isPlaceholderDetails: false,
      highlights: [
        "Pursuing B.Tech in Computer Science & Engineering at Galgotias University.",
        "Building strong foundations in programming, data structures, and software design.",
        "Exploring Machine Learning, Generative AI, Cloud Computing, and Cybersecurity fundamentals.",
      ],
    },
    {
      id: "class-12-non-medical",
      degree: "Senior Secondary (12th Grade)",
      streamOrMajor: "Non-Medical Stream (Physics, Chemistry, Mathematics)",
      institution: "Your School Name (Editable Placeholder)",
      period: "Completed (Add Year)",
      status: "Completed",
      isPlaceholderDetails: true,
      highlights: [
        "Completed 12th standard in the Non-Medical stream, building analytical and mathematical problem-solving skills.",
        "Developed early curiosity for software systems and logical problem solving.",
      ],
    },
  ],
};
