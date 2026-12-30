import { profile } from "@/content/profile";

/**
 * The closing title card. RollingCredits brings it up and hands over to the
 * credits; on its own (no motion) it is simply a full-screen card.
 */
export function ThanksForWatching() {
  return (
    <div className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <h2
          id="thanks-heading"
          data-thanks
          className="font-display text-6xl leading-none tracking-wide text-reel uppercase sm:text-8xl"
        >
          Thanks for watching
        </h2>
        <p data-thanks className="mt-6 text-reel-faint italic">
          A film by {profile.name}
        </p>
      </div>
    </div>
  );
}
