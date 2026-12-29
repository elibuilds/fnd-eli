"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Scene = { id: string; label: string; scene: string };

/** Desktop scene index. Highlights the scene currently on screen. */
export function SceneNav({ scenes }: { scenes: readonly Scene[] }) {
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
    <nav aria-label="Scenes" className="hidden lg:block">
      <ol className="mt-16 w-max">
        {scenes.map((s) => {
          const isActive = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                className="group flex items-center gap-4 py-3"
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
