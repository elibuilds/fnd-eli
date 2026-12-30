"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { INTRO_KEY } from "@/lib/intro";

/**
 * The opening title: the projector lamp strikes (flicker), the gate opens on
 * the name, the credits settle in, then the letterbox bars retract.
 * Plays once per session; "Skip intro" or Escape jumps to the end.
 */
export function TitleSequence() {
  const overlay = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>(null);

  useGSAP(() => {
    const root = document.documentElement;
    if (!root.classList.contains("intro-pending")) return;

    const lamp = overlay.current!.querySelector("[data-lamp]");
    const bars = overlay.current!.querySelectorAll("[data-bar]");
    const title = document.querySelector("[data-intro='title']");
    const credits = document.querySelectorAll("[data-intro='credit']");
    const reel = document.querySelector("[data-intro='reel']");

    // Hand control from CSS to GSAP: set start states inline, then drop the gate.
    gsap.set([title, credits, reel], { autoAlpha: 0 });
    gsap.set(title, { clipPath: "inset(0% 100% 0% 0%)" });
    gsap.set(credits, { y: 8 });
    root.classList.replace("intro-pending", "intro-playing");

    let done = false;
    const finish = () => {
      done = true;
      root.classList.remove("intro-playing");
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {}
    };

    tl.current = gsap
      .timeline({ defaults: { ease: "power3.out" }, onComplete: finish })
      // Lamp strike: an uneven flicker before the light holds.
      .to(lamp, {
        keyframes: { opacity: [1, 0.55, 0.9, 0.25, 0.7, 0] },
        duration: 0.7,
        ease: "none",
      })
      // Gate opens on the title card.
      .to(
        title,
        {
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power4.inOut",
        },
        "-=0.25",
      )
      // The name settles as the gate opens. A transform, not letter-spacing,
      // so it doesn't re-lay out the page on every frame.
      .from(
        title,
        { scale: 1.06, transformOrigin: "left center", duration: 1.1 },
        "<",
      )
      .to(
        credits,
        { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08 },
        "-=0.45",
      )
      .to(reel, { autoAlpha: 1, duration: 0.6 }, "-=0.3")
      // Letterbox bars retract to full frame.
      .to(bars, { scaleY: 0, duration: 0.7, ease: "power2.inOut" }, "-=0.4")
      .to("[data-skip]", { autoAlpha: 0, duration: 0.3 }, "<");

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") tl.current?.progress(1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      // Torn down mid-play (React Strict Mode runs effects twice in dev, or a
      // fast unmount): useGSAP reverts the tweens, so re-arm the gate and the
      // next run starts the sequence from the top instead of leaving the
      // lamp overlay stuck on a black screen.
      if (!done) root.classList.replace("intro-playing", "intro-pending");
    };
  });

  return (
    <div
      ref={overlay}
      className="intro-overlay pointer-events-none fixed inset-0 z-70"
    >
      <div aria-hidden data-lamp className="absolute inset-0 bg-black" />
      <div
        aria-hidden
        data-bar
        className="absolute inset-x-0 top-0 h-[10vh] origin-top bg-black"
      />
      <div
        aria-hidden
        data-bar
        className="absolute inset-x-0 bottom-0 h-[10vh] origin-bottom bg-black"
      />
      <button
        type="button"
        data-skip
        onClick={() => tl.current?.progress(1)}
        className="pointer-events-auto absolute right-6 bottom-[calc(10vh+1rem)] rounded-sm border border-reel/40 bg-black/60 px-4 py-2 text-sm text-reel transition-colors hover:border-cel hover:text-cel"
      >
        Skip intro
      </button>
    </div>
  );
}
