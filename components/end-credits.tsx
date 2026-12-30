import { experience, profile, projects } from "@/content/profile";

type Credit = [role: string, name: string];

const groups: { heading: string; credits: Credit[] }[] = [
  {
    heading: "Cast",
    credits: experience.flatMap(({ company, roles }) =>
      roles.map((r): Credit => [r.title, company]),
    ),
  },
  {
    heading: "Featuring",
    credits: projects.map((p): Credit => [p.title, p.context]),
  },
  {
    heading: "Crew",
    credits: [
      ["Directed by", profile.name],
      ["Built with", "Next.js, React, TypeScript"],
      ["Styled with", "Tailwind CSS"],
      ["Motion by", "GSAP"],
      ["Typefaces", "Anton, Geist"],
      ["Filmed on location in", profile.location],
    ],
  },
  { heading: "Special thanks", credits: [["To you", "for watching"]] },
];

/**
 * The closing credits: role right-aligned, name left-aligned, either side
 * of a centre gutter. Plain content; RollingCredits makes it roll.
 */
export function EndCredits() {
  return (
    <div className="mx-auto max-w-2xl px-6 text-sm sm:text-base">
      <p className="text-center font-display text-4xl tracking-wide text-reel uppercase sm:text-5xl">
        {profile.name}
      </p>
      <p className="mt-2 text-center text-reel-faint italic">as</p>
      <p className="mt-2 text-center font-display text-2xl tracking-wide text-cel uppercase">
        {profile.role}
      </p>

      {groups.map(({ heading, credits }) => (
        <section key={heading} className="mt-20">
          <h3 className="text-center text-xs font-medium tracking-[0.3em] text-cel uppercase">
            {heading}
          </h3>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
            {credits.map(([role, name]) => (
              <div key={role + name} className="contents">
                <dt className="text-right text-reel-faint">{role}</dt>
                <dd className="text-reel">{name}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
