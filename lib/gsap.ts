// Shared GSAP entry point. Import from here (in Client Components only)
// so plugins are registered exactly once.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Media queries for `gsap.matchMedia()`. Animations should only run under
 * `motionOk`. Globals.css disables CSS motion, but GSAP is JS and needs this.
 */
export const MOTION = {
  motionOk: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
