import { about, profile, stack } from "@/content/profile";

export function About() {
  const heading = about.heading.trim();

  return (
    <div className="max-w-prose">
      {heading && (
        <h3 className="mb-4 text-2xl leading-snug font-medium tracking-tight text-reel">
          {heading}
        </h3>
      )}
      <p className="leading-relaxed">{about.body}</p>

      <dl className="mt-10 space-y-4 text-sm">
        {stack.map(({ group, items }) => (
          <div
            key={group}
            className="sm:grid sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4"
          >
            <dt className="text-reel-faint">{group}</dt>
            <dd>
              <ul className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-0">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-reel/[0.06] px-3 py-1 text-xs font-medium text-reel"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <a
        href={profile.resume}
        className="mt-10 inline-block font-medium text-reel underline decoration-cel/50 underline-offset-4 transition-colors hover:decoration-cel"
      >
        Download CV (PDF)
      </a>
    </div>
  );
}
