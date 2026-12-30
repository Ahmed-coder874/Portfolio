# Sheik Ahmed — Developer Portfolio

A minimalist, responsive personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Lucide React, Framer Motion, and next-themes.

**Live site:** https://portfolio-sable-ten-20.vercel.app/

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run typecheck` | Run TypeScript checks |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Configuration

All portfolio content lives in `src/data/portfolio.ts`:

- **`profile.email`** — currently `null`. Set your email address to enable the `mailto:` link in the Contact section.
- **`profile.resumeUrl`** — points to `/resume.pdf`. Replace `public/resume.pdf` with your own resume file when ready.
- **Projects, experience, skills, education, and programs** — sourced from the information you provided and verified against public GitHub repositories and READMEs.

## Design tokens

Colors and typography tokens are defined in `src/app/globals.css` (`:root` for light mode, `.dark` for dark mode). Spacing uses Tailwind's default scale with a consistent `max-w-[1040px]` container.
