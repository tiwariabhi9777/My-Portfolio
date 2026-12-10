import type { AchievementCategory, CertificationItem } from "@/types";

export const achievementCategories: AchievementCategory[] = [
  "Technical Certifications",
  "Online Courses",
  "Hackathons",
  "Competitions",
  "Awards",
  "Academic Achievements",
];

/**
 * EDITABLE CERTIFICATIONS & ACHIEVEMENTS
 * Verified certificates & academic milestones for Abhinav Tiwari.
 * Add new credentials, hackathons, competitions, or awards below.
 */
export const certifications: CertificationItem[] = [
  {
    id: "guvi-100-days-of-c",
    title: "100 Days of C",
    issuer: "GUVI | HCL (Google for Education Partner)",
    date: "December 3, 2026",
    category: "Online Courses",
    description:
      "Certificate of Completion awarded to Abhinav Tiwari for successfully completing the 100 Days of C programming track.",
    imageUrl: "/images/certificates/guvi-100-days-of-c.jpg",
    verificationUrl: "https://www.guvi.in/certificate?id=37JB0zzj5k6186i196",
    credentialId: "37JB0zzj5k6186i196",
    isPlaceholder: false,
  },
  {
    id: "guvi-computational-thinking",
    title: "Computational Thinking",
    issuer: "GUVI | HCL (Google for Education Partner)",
    date: "December 3, 2026",
    category: "Online Courses",
    description:
      "Certificate of Completion awarded to Abhinav Tiwari for successfully completing Computational Thinking.",
    imageUrl: "/images/certificates/guvi-computational-thinking.jpg",
    verificationUrl: "https://www.guvi.in/certificate?id=716Oy96Ysv037661w4",
    credentialId: "716Oy96Ysv037661w4",
    isPlaceholder: false,
  },
  {
    id: "guvi-c-programming-fundamentals",
    title: "C Programming for Beginners: Complete C Programming Fundamentals",
    issuer: "GUVI | HCL (Google for Education Partner)",
    date: "December 3, 2026",
    category: "Online Courses",
    description:
      "Certificate of Completion awarded to Abhinav Tiwari for successfully completing C Programming for Beginners: Complete C Programming Fundamentals.",
    imageUrl: "/images/certificates/guvi-c-programming-fundamentals.jpg",
    verificationUrl: "https://www.guvi.in/certificate?id=eS3C767HY181193U0o",
    credentialId: "eS3C767HY181193U0o",
    isPlaceholder: false,
  },
  {
    id: "hackathon-hackem-hex-2026",
    title: "Hackem'hex 2026 — Hackathon Participant",
    issuer: "Hackem'hex 2026",
    date: "2026",
    category: "Hackathons",
    description:
      "Participated in the Hackem'hex 2026 hackathon (add project built, team role, or repository details in data/certifications.ts).",
    isPlaceholder: false,
  },
  {
    id: "technoxian-volunteer-2026",
    title: "TechnoXian 2026 — National Level Robotics Championship Volunteer",
    issuer: "TechnoXian (World Robotics Championship)",
    date: "2026",
    category: "Competitions",
    description:
      "Volunteered at the national level of the TechnoXian Robotics Championship in 2026 (add certificate image or specific event responsibilities in data/certifications.ts).",
    isPlaceholder: false,
  },
  {
    id: "academic-12th-non-medical",
    title: "Completed 12th Grade — Non-Medical Stream",
    issuer: "Senior Secondary Education (Add School / Board Name)",
    date: "Completed",
    category: "Academic Achievements",
    description:
      "Successfully completed higher secondary education in the Non-Medical stream (Physics, Chemistry, Mathematics) before entering B.Tech.",
    isPlaceholder: false,
  },
  {
    id: "academic-btech-pursuing",
    title: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    issuer: "Galgotias University",
    date: "Currently Pursuing",
    category: "Academic Achievements",
    description:
      "Currently pursuing B.Tech in Computer Science & Engineering at Galgotias University with active focus on Software Development, Python, Artificial Intelligence, Cybersecurity, and Cloud Computing.",
    isPlaceholder: false,
  },
];
