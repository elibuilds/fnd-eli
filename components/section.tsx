import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  scene: string;
  children: ReactNode;
};

/**
 * A "scene" on the right-hand scroll column, opened by a slate: the scene
 * number, then its title set like a title card. On mobile the slate sticks
 * to the top as you read; on desktop it sits at the head of the scene.
 */
export function Section({ id, label, scene, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div
        data-slate
        className="sticky top-0 z-20 -mx-6 mb-6 bg-ink/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-10 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
      >
        <p className="text-xs text-cel tabular-nums">{scene}</p>
        <h2 className="mt-1 font-display text-2xl tracking-wide text-reel uppercase lg:text-4xl">
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}
