"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

/** The page plays as a feature of this length; the timecode maps to it. */
const RUNTIME_SECONDS = 1 * 3600 + 52 * 60; // 01:52:00

const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const timecode = (s: number) =>
  `${pad(s / 3600)}:${pad((s % 3600) / 60)}:${pad(s % 60)}`;

/**
 * A strip of film down the right edge (desktop). Scrolling runs the film:
 * the sprocket holes slide past, a gold playhead marks how far through the
 * page you are, and a timecode reads out the position in the "runtime".
 * Purely decorative, so it's hidden from assistive tech.
 */
export function ReelStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const update = (progress: number) => {
      strip.current!.style.setProperty(
        "--reel-shift",
        `${-window.scrollY * 0.5}px`,
      );
      head.current!.style.setProperty("--reel-progress", String(progress));
      code.current!.textContent = timecode(progress * RUNTIME_SECONDS);
    };

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
    });
    update(st.progress);
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 right-3 z-40 hidden lg:block"
    >
      <div ref={strip} className="reel-strip h-full w-3.5" />
      <div
        ref={head}
        className="absolute top-2 right-0 flex translate-y-[calc(var(--reel-progress,0)*(100dvh-1rem-100%))] items-center"
      >
        <span
          ref={code}
          className="mr-2 text-[10px] text-reel-faint tabular-nums [writing-mode:vertical-rl]"
        >
          00:00:00
        </span>
        <span className="h-6 w-3.5 rounded-[1px] bg-cel/80 shadow-[0_0_12px_rgb(244_185_66/0.5)]" />
      </div>
    </div>
  );
}
