"use client";

import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Frame advance: each scene's slate jumps and flickers in once as it
 * reaches the screen, like a frame landing in the projector gate. Slates already on
 * screen when the page loads are left alone (the title sequence covers
 * those). Lives in the page so it runs after the slates have hydrated.
 */
export function FrameAdvance() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION.motionOk, () => {
      const slates = gsap.utils.toArray<HTMLElement>("[data-slate]");
      for (const slate of slates) {
        if (slate.getBoundingClientRect().top < window.innerHeight) continue;

        // Opacity only (not autoAlpha/visibility): hidden slates stay in
        // the accessibility tree, so headings can be reached before they
        // have been scrolled to.
        gsap.set(slate, { opacity: 0 });
        ScrollTrigger.create({
          trigger: slate,
          start: "top 85%",
          once: true,
          onEnter: () =>
            // Film moves vertically through the gate: the frame drops in,
            // overshoots, settles, with a flash of the lamp as it lands.
            gsap.to(slate, {
              keyframes: {
                opacity: [0, 1, 0.3, 1, 0.65, 1],
                y: [-36, 8, -4, 2, 0, 0],
                filter: [
                  "brightness(2.4)",
                  "brightness(1.6)",
                  "brightness(1)",
                  "brightness(1.4)",
                  "brightness(1)",
                  "brightness(1)",
                ],
              },
              duration: 0.75,
              ease: "none",
              clearProps: "filter",
            }),
        });
      }
    });
  });

  return null;
}
