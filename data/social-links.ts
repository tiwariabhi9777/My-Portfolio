import type { SocialLinkItem } from "@/types";

/**
 * EDITABLE SOCIAL LINKS
 * Replace the placeholder handles and URLs with your actual profiles.
 */
export const socialLinks: SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@your-github-handle",
    href: "https://github.com/your-github-username",
    iconName: "github",
    isPlaceholder: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/abhinav-tiwari-placeholder",
    href: "https://linkedin.com/in/your-linkedin-username",
    iconName: "linkedin",
    isPlaceholder: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@your-instagram-handle",
    href: "https://instagram.com/your-instagram-username",
    iconName: "instagram",
    isPlaceholder: true,
  },
  {
    id: "email",
    label: "Email",
    handle: "abhinav.tiwari.placeholder@example.com",
    href: "mailto:abhinav.tiwari.placeholder@example.com",
    iconName: "mail",
    isPlaceholder: true,
  },
];
