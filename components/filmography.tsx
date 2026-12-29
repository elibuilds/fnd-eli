import { experience, profile, type Role } from "@/content/profile";

/** Width of the period ("timecode") column on sm+; the company name aligns past it. */
const PERIOD_COL = "sm:grid-cols-[7.5rem_1fr]";

function ExternalIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="ml-1 inline-block size-3.5 translate-y-px transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

function RoleRow({ role }: { role: Role }) {
  return (
    <div className={`sm:grid ${PERIOD_COL} sm:gap-6`}>
      <p className="text-xs text-reel-faint tabular-nums sm:pt-1">
        {role.period}
      </p>
      <div className="mt-1 sm:mt-0">
        <h4 className="font-medium text-reel">{role.title}</h4>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
          {role.highlights.map((h) => (
            <li key={h} className="relative pl-4">
              <span
                aria-hidden
                className="absolute top-[0.6em] left-0 size-1 rounded-full bg-cel/70"
              />
              {h}
            </li>
          ))}
        </ul>
        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-1.5">
          {role.tags.map((t) => (
            <li
              key={t}
              className="rounded-full bg-cel/10 px-2.5 py-0.5 text-xs font-medium text-cel"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Experience as frames on a strip of film: a sprocket rail runs down the
 * left, one frame per company. Hovering a frame lights it and pulls focus
 * to it (rack focus); the rest fall soft.
 */
export function Filmography() {
  return (
    <>
      <div className="relative sm:pl-8">
        <span
          aria-hidden
          className="reel-strip absolute inset-y-0 left-0 hidden w-3.5 opacity-60 sm:block"
        />
        <ol className="rack space-y-14 sm:space-y-4">
          {experience.map(({ company, href, roles }) => (
            <li
              key={company}
              className="rack-item group rounded-lg ring-1 ring-transparent ring-inset hover:bg-ink-raised hover:ring-cel/30 sm:p-6"
            >
              <h3 className="font-display text-2xl tracking-wide text-reel uppercase sm:ml-[calc(7.5rem+1.5rem)]">
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group/link transition-colors hover:text-cel"
                  >
                    {company}
                    <ExternalIcon />
                  </a>
                ) : (
                  company
                )}
              </h3>
              <div className="mt-4 space-y-8">
                {roles.map((role) => (
                  <RoleRow key={role.title} role={role} />
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <a
        href={profile.resume}
        className="mt-10 inline-block font-medium text-reel underline decoration-cel/50 underline-offset-4 transition-colors hover:decoration-cel sm:ml-8"
      >
        View full CV (PDF)
      </a>
    </>
  );
}
