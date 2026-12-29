import { CopyEmail } from "@/components/copy-email";
import { contact, profile } from "@/content/profile";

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
        <span className="flex items-center border-r-2 border-dashed border-ink/30 px-3">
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

export function PostCredits() {
  return (
    <div>
      <h3 className="text-2xl leading-snug font-medium tracking-tight text-reel sm:text-3xl">
        {contact.heading}
      </h3>
      {profile.openToWork && (
        <p className="mt-3 flex items-start gap-2 text-reel-faint">
          <span
            aria-hidden
            className="mt-[0.55em] size-2 shrink-0 rounded-full bg-marquee shadow-[0_0_8px_var(--color-marquee)]"
          />
          {contact.availability}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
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
    </div>
  );
}
