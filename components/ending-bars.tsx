"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";

// Start collapsed via transform (not Tailwind scale-y-0, which sets the
// separate CSS scale property that GSAP's transform tween would not undo).
const HIDDEN = { transform: "scaleY(0)" } as const;

/**
 * Letterbox bars for the ending, fixed to the screen. They close in as
 * "Thanks for watching" arrives, hold through the rolling credits, and pull
 * back as the post-credits scene arrives (mirroring the opening). Tied to
 * scroll. Hidden entirely without motion (collapsed by default).
 */
export function EndingBars() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION.motionOk, () => {
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]");
        // Triggers live outside this component, and string selectors would be
        // scoped to `root`, so resolve them from the document.
        const thanks = document.querySelector("[data-ending='thanks']");
        const contact = document.getElementById("contact");
        if (!thanks || !contact) return;
        gsap.fromTo(
          bars,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: thanks,
              start: "top 75%",
              end: "top top",
              scrub: 0.5,
            },
          },
        );
        gsap.fromTo(
          bars,
          { scaleY: 1 },
          {
            scaleY: 0,
            ease: "power2.in",
            immediateRender: false,
            scrollTrigger: {
              trigger: contact,
              start: "top bottom",
              end: "top 35%",
              scrub: 0.5,
            },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[55]"
    >
      <div
        data-bar
        className="absolute inset-x-0 top-0 h-[12vh] origin-top border-b border-reel/20 bg-black shadow-[0_8px_24px_rgb(0_0_0/0.6)]"
        style={HIDDEN}
      />
      <div
        data-bar
        className="absolute inset-x-0 bottom-0 h-[12vh] origin-bottom border-t border-reel/20 bg-black shadow-[0_-8px_24px_rgb(0_0_0/0.6)]"
        style={HIDDEN}
      />
    </div>
  );
}
