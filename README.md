# Abhinav Tiwari — Personal Developer Portfolio

A modern, high-performance personal developer portfolio built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Type-check and build for production
npm run typecheck
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Content Management Guide (`data/`)

All portfolio content is strongly typed in `types/index.ts` and separated into clean files inside `data/`:

| File | What to Edit |
| :--- | :--- |
| `data/personal.ts` | Name, headline, bio, dynamic hero roles, availability status, location, email, profile image path, and education timeline (`12th Non-Medical`, `B.Tech`). |
| `data/social-links.ts` | GitHub, LinkedIn, Instagram, and email links. |
| `data/skills.ts` | Skills grouped by category (`Programming`, `Artificial Intelligence`, `Cybersecurity`, `Cloud & Development`) with honest proficiency labels (`Learning`, `Familiar`, `Intermediate`, `Advanced`). |
| `data/projects.ts` | Project cards and detailed case-study pages (`/projects/[slug]`). Sample entries are flagged with `isSample: true`. |
| `data/experience.ts` | Work experience & internship timeline. Left empty (`[]`) until you add real roles so no experience is fabricated. |
| `data/certifications.ts` | Verified certificates (including GUVI \| HCL credentials), online courses, hackathons, competitions, awards, and academic milestones. |
| `data/blog.ts` | Technical articles, AI experiments, Python tutorials, and cybersecurity notes (`/blog/[slug]`). |
| `data/navigation.ts` | Top navbar links. |

---

## Adding Images & Resume

- **Profile photo:** Replace `public/images/profile/profile.jpg` (or update `profileImage.src` in `data/personal.ts`).
- **Certificate images:** Place certificate images in `public/images/certificates/` and reference them via `imageUrl` in `data/certifications.ts`.
- **Project thumbnails/screenshots:** Place assets in `public/images/projects/` and reference them in `data/projects.ts`.
- **Resume:** Save your PDF resume in `public/resume/` and update `resumeUrl` in `data/personal.ts`.

---

## Contact Form Email Configuration

Copy `.env.example` to `.env.local` and configure your email provider credentials (for example, Resend):

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTACT_EMAIL_TO=your.email@example.com
CONTACT_EMAIL_FROM=portfolio@example.com
RESEND_API_KEY=re_xxxxxxxxx
```

Secrets remain strictly on the server inside `app/api/contact/route.ts`.
