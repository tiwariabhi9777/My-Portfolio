import type { ExperienceItem } from "@/types";

/**
 * EDITABLE EXPERIENCE & INTERNSHIPS TIMELINE
 * Currently empty by default so no experience is fabricated.
 * When you complete an internship, open-source fellowship, or role,
 * add an object following the commented example below.
 *
 * Example:
 * {
 *   id: "internship-1",
 *   organization: "Organization Name",
 *   position: "Software Engineering Intern",
 *   duration: "May 2026 — July 2026",
 *   location: "Remote",
 *   type: "Internship",
 *   responsibilities: [
 *     "Built and tested backend API endpoints in Python.",
 *     "Collaborated with mentors on code reviews and documentation."
 *   ],
 *   technologies: ["Python", "Git", "REST APIs"],
 *   certificateUrl: "https://example.com/verify/123",
 *   proofLabel: "View Completion Certificate"
 * }
 */
export const experiences: ExperienceItem[] = [
  {
    id: "technoxian-volunteer-2026",
    organization: "TechnoXian (World Robotics Championship — National Level)",
    position: "Event Volunteer",
    duration: "2026",
    location: "National Level (Edit City / Venue)",
    type: "Volunteering",
    responsibilities: [
      "Volunteered at the national-level TechnoXian Robotics Championship in 2026.",
      "Add your specific coordination, technical, or arena support responsibilities in data/experience.ts.",
    ],
    technologies: ["Robotics Event Operations", "Team Coordination"],
  },
];
