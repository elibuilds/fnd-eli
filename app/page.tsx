import type { ReactNode } from "react";
import { About } from "@/components/about";
import { Filmography } from "@/components/filmography";
import { Finale } from "@/components/finale";
import { FrameAdvance } from "@/components/frame-advance";
import { NowShowing } from "@/components/now-showing";
import { PersonSchema } from "@/components/person-schema";
import { Section } from "@/components/section";
import { Services } from "@/components/services";
import { TitleCard } from "@/components/title-card";
import { TitleSequence } from "@/components/title-sequence";
import { profile, sections } from "@/content/profile";

// What plays in each scene of the two-column "film". The last scene
// (contact) plays after the credits, in the Finale.
type MainSceneId = Exclude<(typeof sections)[number]["id"], "contact">;
const scenes: Record<MainSceneId, ReactNode> = {
  about: <About />,
  services: <Services />,
  experience: <Filmography />,
  projects: <NowShowing />,
};

const mainSections = sections.filter(
  (s): s is Extract<(typeof sections)[number], { id: MainSceneId }> =>
    s.id !== "contact",
);

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="fixed top-4 left-4 z-[70] -translate-y-24 rounded-sm bg-cel px-4 py-2 text-sm font-medium text-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto min-h-dvh max-w-7xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          {/* ── Left: the title card (sticky on desktop) ── */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[48%] lg:flex-col lg:justify-between lg:py-24 lg:short:py-12">
            <TitleCard scenes={sections}>
              <p data-intro="credit" className="text-sm text-reel-faint italic">
                A film by
              </p>
              <h1
                data-intro="title"
                className="mt-3 font-display text-5xl leading-none tracking-wide text-reel uppercase sm:text-6xl"
              >
                {profile.name}
              </h1>
              <p
                data-intro="credit"
                className="mt-10 text-lg font-medium tracking-tight text-reel sm:text-xl short:mt-6"
              >
                {profile.role}
              </p>
              <p data-intro="credit" className="mt-6 max-w-sm leading-relaxed">
                {profile.tagline}
              </p>

              <div
                data-intro="credit"
                className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-4 short:mt-8"
              >
                <a
                  href="#projects"
                  className="rounded-sm bg-cel px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-reel"
                >
                  View work
                </a>
                <a
                  href="#contact"
                  className="rounded-sm border border-reel/40 px-4 py-2 text-sm font-medium text-reel transition-colors hover:border-cel hover:text-cel"
                >
                  Get in touch
                </a>
                {profile.openToWork && (
                  <p className="flex items-center gap-2 text-sm text-reel-faint">
                    {/* A tally light: the camera is rolling. */}
                    <span
                      aria-hidden
                      className="size-2 rounded-full bg-marquee shadow-[0_0_8px_var(--color-marquee)]"
                    />
                    Open to work
                  </p>
                )}
              </div>
            </TitleCard>

            <ul
              data-intro="credit"
              aria-label="Social media"
              className="mt-8 flex items-center gap-5"
            >
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-reel-faint transition-colors hover:text-cel"
                  >
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </header>

          {/* ── Right: the reel (scrolling content) ── */}
          {/* On desktop the first scene starts level with the centred title card's
            first line (half the viewport minus half the card's height). */}
          <main
            id="content"
            tabIndex={-1}
            data-intro="reel"
            className="pt-24 outline-none lg:w-[52%] lg:pt-[calc(50dvh-12.75rem)] lg:pb-24 lg:short:pt-[calc(50dvh-11.75rem)]"
          >
            {mainSections.map((s) => (
              <Section key={s.id} id={s.id} label={s.label} scene={s.scene}>
                {scenes[s.id]}
              </Section>
            ))}
          </main>
        </div>
      </div>
      <Finale />
      {/* Live in the page (not the layout) so they run only after the page's
        elements have hydrated; they style them inline. */}
      <TitleSequence />
      <FrameAdvance />
      <PersonSchema />
    </>
  );
}
