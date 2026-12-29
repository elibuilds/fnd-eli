import { about, profile, stack } from "@/content/profile";

export function About() {
  return (
    <div className="max-w-prose">
      <h3 className="text-2xl leading-snug font-medium tracking-tight text-reel">
        {about.heading}
      </h3>
      <p className="mt-4 leading-relaxed">{about.body}</p>

      <dl className="mt-10 space-y-3 border-t border-ink-line pt-8 text-sm">
        {stack.map(({ group, items }) => (
          <div key={group} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="font-medium text-reel">{group}</dt>
            <dd className="mt-0.5 sm:mt-0">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>

      <a
        href={profile.resume}
        className="mt-8 inline-block font-medium text-reel underline decoration-cel/50 underline-offset-4 transition-colors hover:decoration-cel"
      >
        Download CV (PDF)
      </a>
    </div>
  );
}
