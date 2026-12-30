# buildwitheli

The portfolio of **Prince Elikplim Amuzu**, a software engineer in Accra, Ghana, who builds web applications and AI agents.

The site is told like a film. It opens on a title sequence, plays through a handful of scenes, rolls the credits, and saves the contact details for a post-credits scene. The cinema and anime touches are there to make it memorable, but the content stays plain and professional: who I am, what I do, where I've worked and what I've built.

## How it plays

**Title sequence.** On a first visit the projector lamp flickers on, the gate opens on my name, the credits settle in and the letterbox bars pull back. It plays once per session and can be skipped with a button or the Escape key.

**The scenes.** On desktop the title card stays pinned on the left like a poster, while the scenes scroll past on the right. A scene index fades in once you start scrolling and tracks where you are.

| Scene | Title       | What's in it                                                  |
| ----- | ----------- | ------------------------------------------------------------- |
| 01    | About       | A short bio and the tools I work with                         |
| 02    | What I Do   | AI agents, web development, backend and data, site management |
| 03    | Filmography | Work experience, one frame per company, on a film-strip rail  |
| 04    | Now Showing | Projects presented as cinema posters, drawn entirely in CSS   |

**The ending.** The title card lets go, "Thanks for watching" comes up between letterbox bars, and the end credits roll on a pinned screen, so a short scroll gets you through them. The credits are built from the same content as the scenes: the cast is my work history and the featured titles are the projects.

**Post-credits scene.** The contact section: an email link with a copy button, and the CV download designed as an admit-one cinema ticket.

## Design details

- **Screening-room palette.** Theatre black, projector-light cream for text, marquee red and anime cel gold for accents.
- **Type.** Anton for title-card headings, Geist for everything else.
- **Reel strip.** A film strip runs down the right edge of the screen, its sprocket holes sliding and a timecode counting up as you scroll.
- **Rack focus.** Hovering a card pulls focus to it and softens the others, like a camera shifting its focus between subjects.
- **Frame advance.** Each scene's heading drops into place with a flicker the first time it comes on screen, like a frame landing in the projector gate.
- **Film grain and vignette.** A faint moving grain and darkened corners give the page the texture of a projected image.
- **Share card.** Links shared on LinkedIn, X or WhatsApp show the site's own letterboxed title card.

## Built to be used by everyone

- Every animation turns off when the visitor's device asks for reduced motion; the page then lays out as a simple, static document.
- The whole site can be used by keyboard, with a skip link and visible focus on every control.
- Headings follow a clean outline for screen readers, and all text meets WCAG AA contrast.
- The page is prerendered as static HTML and scores 98 for performance and 100 for accessibility, best practices and SEO in Lighthouse on desktop.

## Built with

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, React Compiler)
- React 19 and TypeScript
- Tailwind CSS v4
- [GSAP](https://gsap.com) with ScrollTrigger for the scroll-driven motion
- Hosted on Vercel

## Running it locally

Requires Node 24 (see `.nvmrc`).

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). `npm run check` runs the type check, linter and formatter check.

All of the site's copy (bio, experience, projects and links) lives in [`content/profile.ts`](content/profile.ts); the components only read from it.

## Credits

Anton and Geist are used under the SIL Open Font License (see [`assets/fonts`](assets/fonts)).
