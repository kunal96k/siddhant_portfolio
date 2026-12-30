# siddhant_portfolio

Interactive **Cyber Résumé & Portfolio** web application for **Siddhant Dadel** — Ethical Hacker, Cybersecurity Expert, Technology Trainer, and Director at TechnoKraft Services LLP.

## Overview

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, this portfolio presents cybersecurity work, cloud & Linux infrastructure experience, data analytics projects, corporate training programs, and alumni placement stories in a dark cyber-themed interface.

## Key Features

- **Multi-View Hash Router (`src/utils/router.ts`)**: Dedicated routes for Home (`#/`), About (`#/about`), Expertise (`#/expertise`), Work (`#/work`), Tech Arsenal (`#/arsenal`), Training (`#/training`), Reviews (`#/reviews`), Blog (`#/blog`), Gallery (`#/gallery`), Contact (`#/contact`), Privacy (`#/privacy`), Terms (`#/terms`), and a 404 fallback.
- **Interactive Terminal Console (`src/components/LinuxTerminalModal.tsx`)**: Simulated Linux/PowerShell/CMD shell supporting commands such as `whoami`, `ls -la`, `cat skills.txt`, `cat experience.txt`, `grep`, `tree`, `projects`, `resume`, and theme customization.
- **Résumé & Contact Workflows**: Interactive résumé modal, inquiry and assessment form validation (`src/utils/csumeLogic.ts`), and toast notifications (`src/components/StatusToast.tsx`).
- **SEO & Static Assets**: Dynamic route-level OpenGraph, Twitter Card, canonical, and JSON-LD metadata (`src/utils/seo.ts`), alongside `public/sitemap.xml`, `public/robots.txt`, `public/humans.txt`, and `public/site.webmanifest`.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Build & Tooling**: Vite 8, `tsc`, `tsx`
- **Testing**: Node.js test runner (`node:test` + `node:assert/strict`) executed via `tsx`

## Project Structure

```text
siddhant_portfolio/
├── public/                 # Favicon, manifest, sitemap, robots.txt, llms.txt, OG image
├── src/
│   ├── assets/images/      # Case study, blog, gallery, and testimonial images
│   ├── components/         # UI sections, Hero canvas, modals, terminal, preloader
│   ├── data/               # Portfolio profile, services, engagements, and community data
│   ├── utils/              # Router, SEO builder, terminal shell, typing engine, form logic & tests
│   ├── App.tsx             # Root application & page routing
│   ├── index.css           # Global styles & Tailwind theme rules
│   └── main.tsx            # React entry point
├── index.html              # HTML shell & base metadata
├── package.json            # Dependencies & npm scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite configuration
```

## Getting Started

**Prerequisites:** Node.js (v20+ recommended) and npm.

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app runs locally at `http://localhost:3000/`.

## Available Scripts

- `npm run dev` — Start the Vite development server on port `3000`
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type-checking (`tsc --noEmit`)
- `npm run clean` — Remove build outputs (`dist`)

## Running Unit Tests

Run all unit tests in `src/utils/` using `tsx`:

```bash
npx tsx --test src/utils/*.test.ts
```
