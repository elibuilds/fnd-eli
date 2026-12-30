"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

/**
 * The ending on one pinned, full-screen "projection": the title card comes up
 * as you arrive, holds for a beat, then lifts away as the credits roll in
 * from below, so the screen is never empty. The roll covers more distance
 * than you scroll, so a short scroll gets you through.
 *
 * Without motion (reduced-motion setting, or before/without JS) the card and
 * credits are simply laid out in the page; GSAP adds the pinned layout inline
 * and matchMedia reverts it if the setting changes.
 */
export function RollingCredits({
  card,
  children,
}: {
  card: ReactNode;
  children: ReactNode;
}) {
  const stage = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const reel = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.motionOk, () => {
        const el = stage.current!;
        const credits = reel.current!;

        // Soft top and bottom edges, like light falling off the screen.
        const fade =
          "linear-gradient(to bottom, transparent, #000 14%, #000 86%, transparent)";
        gsap.set(el, {
          height: "100dvh",
          overflow: "hidden",
          paddingBlock: 0,
          maskImage: fade,
          webkitMaskImage: fade,
        });
        gsap.set(title.current, { position: "absolute", inset: 0 });
        gsap.set(credits, {
          position: "absolute",
          insetInline: 0,
          top: "100%",
        });

        // Arrival: the card fades up and settles (a transform, so scrolling
        // doesn't re-lay out the text each frame).
        // Opacity, not autoAlpha, here and below: the card's heading stays
        // in the accessibility tree while it is faded out.
        gsap.from("[data-thanks]", {
          opacity: 0,
          scale: 1.08,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "top top",
            scrub: 0.5,
          },
        });

        // Pinned: hold the card, then hand over to the credits.
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${credits.offsetHeight * 0.9}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        tl.to({}, { duration: 0.25 })
          .addLabel("roll")
          .to(
            title.current,
            { opacity: 0, y: -120, duration: 0.3, ease: "power1.in" },
            "roll",
          )
          // Stop with the last credit just past mid-screen: the post-credits scene
          // follows right behind it once the pin lets go.
          .to(
            credits,
            {
              y: () => -(credits.offsetHeight + el.offsetHeight * 0.15),
              duration: 1,
            },
            "roll",
          );
      });
    },
    { scope: stage },
  );

  return (
    <section
      ref={stage}
      data-ending="thanks"
      aria-labelledby="thanks-heading"
      className="relative pb-24"
    >
      <div ref={title}>{card}</div>
      <div ref={reel}>{children}</div>
    </section>
  );
}
