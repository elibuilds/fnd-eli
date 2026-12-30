"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Scene = { id: string; label: string; scene: string };

/**
 * Desktop scene index. Highlights the scene currently on screen. TitleCard
 * decides when it's revealed; its space is always reserved, so nothing
 * shifts when it fades in.
 */
export function SceneNav({
  scenes,
  revealed,
}: {
  scenes: readonly Scene[];
  revealed: boolean;
}) {
  const [active, setActive] = useState(scenes[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band ~40% down the viewport decides which scene is "playing".
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of scenes) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [scenes]);

  return (
    <nav
      aria-label="Scenes"
      className={cn(
        "hidden translate-y-2 opacity-0 transition duration-500 ease-out lg:block",
        revealed && "translate-y-0 opacity-100",
      )}
    >
      <ol className="mt-12 w-max short:mt-8">
        {scenes.map((s) => {
          const isActive = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                aria-label={`${s.scene}: ${s.label}`}
                className="group flex items-center gap-4 py-2.5 short:py-2"
              >
                <span
                  className={cn(
                    "w-14 text-xs text-reel-faint tabular-nums transition-colors",
                    isActive && "text-cel",
                  )}
                >
                  {s.scene}
                </span>
                <span
                  className={cn(
                    "h-px w-8 bg-reel-faint transition-all duration-300 group-hover:w-16 group-hover:bg-reel motion-reduce:transition-none",
                    isActive && "w-16 bg-cel group-hover:bg-cel",
                  )}
                />
                <span
                  className={cn(
                    "text-sm font-medium text-reel-faint transition-colors group-hover:text-reel",
                    isActive && "text-reel",
                  )}
                >
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
