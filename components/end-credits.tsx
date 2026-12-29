import { cacheLife } from "next/cache";
import { profile, site } from "@/content/profile";

/** Cached so the page stays prerendered; refreshed daily, so it rolls over. */
async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const credits: [role: string, name: string][] = [
  ["Directed by", profile.name],
  ["Built with", "Next.js, React, TypeScript"],
  ["Styled with", "Tailwind CSS"],
  ["Motion by", "GSAP"],
  ["Typefaces", "Anton, Geist"],
  ["Filmed on location in", profile.location],
];

/**
 * The footer as a film's closing credits: role right-aligned, name
 * left-aligned, either side of a centre gutter.
 */
export async function EndCredits() {
  const year = await getYear();

  return (
    <footer className="mt-8 pb-16 text-sm lg:mt-0">
      <dl className="grid grid-cols-[1fr_1fr] gap-x-4 gap-y-2">
        {credits.map(([role, name]) => (
          <div key={role} className="contents">
            <dt className="text-right text-reel-faint">{role}</dt>
            <dd className="text-reel">{name}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-10 text-center text-xs text-reel-faint">
        © {year} {site.name}. No frames were harmed in the making of this site.
      </p>
    </footer>
  );
}
