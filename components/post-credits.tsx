import { CopyEmail } from "@/components/copy-email";
import { contact, profile, site } from "@/content/profile";
import { getYear } from "@/lib/get-year";

/** The CV download as an admit-one cinema ticket (shape in globals.css). */
function Ticket() {
  // The mask lives on the inner span: masking the link itself would also
  // clip its focus outline. The shadow sits on the link, so it follows the
  // notched shape.
  return (
    <a
      href={profile.resume}
      download
      className="group inline-block rounded-sm drop-shadow-[0_10px_24px_rgb(0_0_0/0.5)]"
    >
      <span className="ticket inline-flex items-stretch bg-cel text-ink transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-1 group-focus-visible:-translate-y-1">
        <span
          aria-hidden
          className="flex items-center border-r-2 border-dashed border-ink/30 px-3"
        >
          <span className="rotate-180 font-display text-xs tracking-widest uppercase [writing-mode:vertical-rl]">
            Admit one
          </span>
        </span>
        <span className="px-6 py-4">
          <span className="block font-display text-2xl leading-none uppercase">
            Download CV
          </span>
          <span className="mt-1 block text-xs font-medium text-ink/70">
            PDF, 2 pages
          </span>
        </span>
      </span>
    </a>
  );
}

/**
 * The scene after the credits: how to get in touch. Centred, full width,
 * the last thing in the film.
 */
export async function PostCredits() {
  const year = await getYear();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="flex min-h-dvh scroll-mt-0 flex-col items-center justify-center px-6 py-24 text-center"
    >
      <p data-slate className="text-xs text-cel">
        Post-credits scene
      </p>
      <h2
        id="contact-heading"
        className="mt-4 text-3xl leading-snug font-medium tracking-tight text-reel sm:text-4xl"
      >
        {contact.heading}
      </h2>
      {profile.openToWork && (
        <p className="mt-3 flex items-start gap-2 text-reel-faint">
          <span
            aria-hidden
            className="mt-[0.55em] size-2 shrink-0 rounded-full bg-marquee shadow-[0_0_8px_var(--color-marquee)]"
          />
          {contact.availability}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="text-xl font-medium break-all text-reel underline decoration-cel/50 underline-offset-[6px] transition-colors hover:text-cel hover:decoration-cel sm:text-2xl"
        >
          {profile.email}
        </a>
        <CopyEmail email={profile.email} />
      </div>

      <div className="mt-12">
        <Ticket />
      </div>

      <ul aria-label="Social media" className="mt-12 flex gap-6 text-sm">
        {profile.socials.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-reel-faint transition-colors hover:text-cel"
            >
              {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-16 text-xs text-reel-faint">
        © {year} {site.name}. No frames were harmed in the making of this site.
      </p>
    </section>
  );
}
