# Modern Developer Portfolio Website

A sleek, high-performance, heavily animated personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

Designed with a dark-mode engineering aesthetic (`#09090B` background, `#18181B` elevated glass cards, subtle 1px borders with `white/10` opacity, and vibrant electric indigo/cyan accents).

---

## ⚡ Features

- **Personal & Project Data Hub:** Centralized [`src/data/portfolio.ts`](src/data/portfolio.ts) file holding all personal details, deployed Vercel projects, work-in-progress specs, and skills.
- **Interactive Cursor Spotlight & Dot-Grid:** Dynamic radial spotlight glow that smoothly tracks cursor coordinates, paired with an engineering dot-grid pattern.
- **Hero Section:** Staggered headline reveal, smooth bio fade-up, live pulsing availability badge (`"Available for opportunities"`), magnetic hover CTA buttons, and engineering HUD metric cards.
- **"Currently Building" Spotlight:** Dedicated featured card with an animated gradient border, milestone progress bar, pulsing amber status badge, and an interactive terminal-style live git commit feed.
- **Deployed Vercel Projects Grid:** Responsive Bento-style grid with 3D tilt effects, interactive spotlight cards, pulsing green `"Live on Vercel"` badges, tech pills, and micro-interactions on "Live Demo" and "Source Code" buttons.
- **Tech Stack & Infinite Marquee:** Smooth horizontal infinite marquee with pause-on-hover, paired with categorized skills cards (Frontend, Backend, Cloud & DevOps).
- **Interactive Contact & Quick Copy:** Elevated contact card with one-click "Copy Email" button (animated `"Copied to clipboard!"` toast feedback), direct mailto link, and social channels.
- **Floating Glassmorphic Navbar:** Animated active section indicator pill (`layoutId`), scroll-aware shrinking geometry, and mobile responsive drawer.
- **Performance & Accessibility:** GPU-accelerated 60fps animations (`transform`, `opacity`), full `prefers-reduced-motion` compliance, and 100% strict TypeScript.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally in Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 🛠️ Customizing Your Portfolio

All personal data, projects, links, and skills are organized in one file:

👉 **[`src/data/portfolio.ts`](src/data/portfolio.ts)**

### Update Personal Information
```typescript
personal: {
  name: "Your Name",
  title: "Your Title / Role",
  availability: "Available for opportunities",
  bio: "Your 1-2 sentence bio...",
  email: "your.email@domain.com",
  socials: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    twitter: "https://x.com/yourusername",
  },
}
```

### Add a New Vercel Deployed Project
Simply append an object to the `projects` array in `portfolio.ts`:
```typescript
{
  id: "my-new-app",
  title: "App Title",
  tagline: "Short one-liner about what it solves",
  description: "Comprehensive description...",
  tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
  liveUrl: "https://my-app.vercel.app",
  githubUrl: "https://github.com/yourusername/my-app",
  status: "live",
  metrics: "Sub-50ms TTFB • 10k users",
  role: "Lead Engineer",
}
```

### Update "Currently Building" Project
Modify the `currentlyBuilding` object in `portfolio.ts` with your active project's progress, milestones, and terminal commits.

---

## 🌐 Deploy to Vercel

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "feat: complete modern portfolio setup"
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Next.js — click **Deploy**!
