import { SceneNav } from "@/components/scene-nav";
import { Section } from "@/components/section";
import { TitleSequence } from "@/components/title-sequence";
import { profile, sections } from "@/content/profile";

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-7xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* ── Left: the title card (sticky on desktop) ── */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <p data-intro="credit" className="text-sm text-reel-faint italic">
              A film by
            </p>
            <h1
              data-intro="title"
              className="mt-2 font-display text-5xl leading-none tracking-wide text-reel uppercase sm:text-6xl"
            >
              {profile.name}
            </h1>
            <h2
              data-intro="credit"
              className="mt-4 text-lg font-medium tracking-tight text-reel sm:text-xl"
            >
              {profile.role}
            </h2>
            <p data-intro="credit" className="mt-4 max-w-xs leading-normal">
              {profile.tagline}
            </p>

            <div data-intro="credit">
              <SceneNav scenes={sections} />
            </div>
          </div>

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
                </a>
              </li>
            ))}
          </ul>
        </header>

        {/* ── Right: the reel (scrolling content) ── */}
        <main data-intro="reel" className="pt-24 lg:w-[52%] lg:py-24">
          {sections.map((s) => (
            <Section key={s.id} id={s.id} label={s.label} scene={s.scene}>
              <p className="text-reel-faint">
                {s.label}: coming in a later batch.
              </p>
            </Section>
          ))}
        </main>
      </div>
      {/* Lives in the page (not the layout) so it runs only after the page's
          elements have hydrated; it styles them inline. */}
      <TitleSequence />
    </div>
  );
}
