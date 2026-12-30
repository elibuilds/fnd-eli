import { ExternalIcon } from "@/components/external-icon";
import { cn } from "@/lib/cn";
import { profile, projects, type Project } from "@/content/profile";

/**
 * A typographic one-sheet drawn in CSS. Decorative (the card beside it
 * carries the same information as real text), so it's hidden from
 * assistive tech.
 */
function Poster({ project }: { project: Project }) {
  const title = project.posterTitle ?? project.title;
  return (
    <div
      aria-hidden
      className={cn(
        "poster relative flex aspect-[2/3] w-28 flex-col overflow-hidden rounded-sm p-2.5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.8)] ring-1 ring-black/40 transition-transform duration-500 group-hover:scale-[1.03] group-hover:-rotate-1 sm:w-32",
        `poster-${project.poster}`,
      )}
    >
      <p className="text-[6px] font-medium tracking-[0.18em] uppercase opacity-80">
        A buildwitheli production
      </p>
      <p
        className={cn(
          "mt-auto font-display leading-[0.85] uppercase",
          title.length > 8 ? "text-lg" : "text-2xl",
        )}
      >
        {title}
      </p>
      {/* The billing block: the fine print at the foot of a film poster. */}
      <p className="mt-2 border-t border-current/30 pt-1 font-display text-[5px] leading-[1.35] uppercase opacity-75">
        Starring {project.tags.join(", ")}. Written and directed by{" "}
        {profile.name}. {project.context}.
      </p>
    </div>
  );
}

function ProjectLinks({ links }: { links: Project["links"] }) {
  const items = [
    links.live && { label: "Live site", href: links.live },
    links.repo && { label: "Source code", href: links.repo },
  ].filter(Boolean) as { label: string; href: string }[];
  if (items.length === 0) return null;

  return (
    <ul className="mt-4 flex flex-wrap gap-4 text-sm">
      {items.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className="group/link font-medium text-reel transition-colors hover:text-cel"
          >
            {label}
            <ExternalIcon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/**
 * Projects as features on the bill: a poster, then category, title,
 * context, a short summary, the tech, and links. Hover lights the card and
 * pulls focus to it (rack focus).
 */
export function NowShowing() {
  const github = profile.socials.find((s) => s.label === "GitHub")?.href;

  return (
    <>
      <ol className="rack space-y-14 sm:space-y-4">
        {projects.map((project) => {
          const primary = project.links.live ?? project.links.repo;
          return (
            <li
              key={project.title}
              className="rack-item group rounded-lg ring-1 ring-transparent ring-inset hover:bg-ink-raised hover:ring-cel/30 sm:grid sm:grid-cols-[8rem_1fr] sm:gap-8 sm:p-6"
            >
              <Poster project={project} />

              <div className="mt-5 sm:mt-0">
                <p className="text-xs font-medium text-cel">
                  {project.category}
                </p>
                <h3 className="mt-1 text-lg font-medium text-reel">
                  {primary ? (
                    <a
                      href={primary}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/link transition-colors hover:text-cel"
                    >
                      {project.title}
                      <ExternalIcon />
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <p className="mt-0.5 text-sm text-reel-faint">
                  {project.context}
                  {project.period && <>, {project.period}</>}
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  {project.summary}
                </p>
                <ul
                  aria-label="Technologies"
                  className="mt-4 flex flex-wrap gap-1.5"
                >
                  {project.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-cel/10 px-2.5 py-0.5 text-xs font-medium text-cel"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <ProjectLinks links={project.links} />
              </div>
            </li>
          );
        })}
      </ol>

      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer noopener"
          className="group/link mt-10 inline-block font-medium text-reel underline decoration-cel/50 underline-offset-4 transition-colors hover:decoration-cel"
        >
          More on GitHub
          <ExternalIcon />
        </a>
      )}
    </>
  );
}
