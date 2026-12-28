# buildwitheli

Portfolio of **Prince Elikplim Amuzu**, a software engineer based in Accra, Ghana. It's designed like a film: a sticky title card on the left, scenes on the right, with nods to cinema and anime.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, React Compiler)
- React 19 + TypeScript
- Tailwind CSS v4
- GSAP (`@gsap/react`, ScrollTrigger) for motion

## Getting started

Requires Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script              | What it does                    |
| ------------------- | ------------------------------- |
| `npm run dev`       | Start the dev server            |
| `npm run build`     | Production build                |
| `npm run typecheck` | Type-check without building     |
| `npm run lint`      | ESLint                          |
| `npm run format`    | Format everything with Prettier |
| `npm run check`     | Typecheck + lint + format check |

## Editing content

All copy (bio, experience, projects, links) lives in [`content/profile.ts`](content/profile.ts). Components only read from it. The CV download is served from `public/Prince-Elikplim-Amuzu-CV.pdf`.

## Project structure

```
app/          routes, root layout, global styles + design tokens
components/   UI building blocks
content/      site copy and data
lib/          helpers (cn, shared GSAP setup)
public/       static files (CV)
```

## Motion

All animation respects `prefers-reduced-motion`. CSS motion is disabled in `globals.css`, and GSAP animations should be wrapped in `gsap.matchMedia()` using `MOTION` from `lib/gsap.ts`.
