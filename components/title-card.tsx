"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SceneNav } from "@/components/scene-nav";
import { cn } from "@/lib/cn";

type Scene = { id: string; label: string; scene: string };

/** How far the page must scroll before the title card lifts. */
const LIFT_AFTER_PX = 80;

/**
 * The sticky title card (desktop). On the opening screen it sits vertically
 * centred in the column with the scene index hidden. Once you scroll, or tab
 * into the scene index, it glides up and the index fades in beneath it.
 *
 * Centring is pure CSS (50dvh minus half the block's own height minus the
 * column's top padding), so it's correct on the very first frame.
 */
export function TitleCard({
  children,
  scenes,
}: {
  children: ReactNode;
  scenes: readonly Scene[];
}) {
  const [scrolled, setScrolled] = useState(false);
  const [navFocused, setNavFocused] = useState(false);
  const lifted = scrolled || navFocused;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > LIFT_AFTER_PX);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <div
        className={cn(
          "lg:transition-[translate] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)]",
          !lifted &&
            "lg:translate-y-[calc(50dvh-50%-6rem)] lg:short:translate-y-[calc(50dvh-50%-3rem)]",
        )}
      >
        {children}
      </div>

      <div
        data-intro="credit"
        onFocus={() => setNavFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setNavFocused(false);
        }}
      >
        <SceneNav scenes={scenes} revealed={lifted} />
      </div>
    </div>
  );
}
