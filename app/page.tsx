import { Section } from "@/components/section";
import { profile, sections } from "@/content/profile";

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-7xl px-6 py-12 md:px-12 md:py-16 lg:py-0">
      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* ── Left: the title card (sticky on desktop) ── */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] text-reel-faint uppercase">
              A film by
            </p>
            <h1 className="mt-2 font-display text-5xl leading-none tracking-wide text-reel uppercase sm:text-6xl">
              {profile.name}
            </h1>
            <h2 className="mt-4 text-lg font-medium tracking-tight text-reel sm:text-xl">
              {profile.role}
            </h2>
            <p className="mt-4 max-w-xs leading-normal">{profile.tagline}</p>

            {/* Scene index: active-state + interactions arrive in Batch 2 */}
            <nav aria-label="In-page" className="hidden lg:block">
              <ul className="mt-16 w-max">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group flex items-center gap-4 py-3"
                    >
                      <span className="font-mono text-[10px] text-reel-faint">
                        {s.scene}
                      </span>
                      <span className="h-px w-8 bg-reel-faint transition-all group-hover:w-16 group-hover:bg-reel" />
                      <span className="text-xs font-bold tracking-widest text-reel-faint uppercase group-hover:text-reel">
                        {s.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <ul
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
        <main className="pt-24 lg:w-[52%] lg:py-24">
          {sections.map((s) => (
            <Section key={s.id} id={s.id} label={s.label} scene={s.scene}>
              <p className="text-reel-faint">
                {s.label}: coming in a later batch.
              </p>
            </Section>
          ))}
        </main>
      </div>
    </div>
  );
}
