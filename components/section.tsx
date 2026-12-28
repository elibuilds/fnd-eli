import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  label: string;
  scene: string;
  children: ReactNode;
};

/**
 * A "scene" on the right-hand scroll column. On mobile the heading sticks
 * to the top like a slate; on desktop the left column nav takes over.
 */
export function Section({ id, label, scene, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-ink/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <p className="font-mono text-xs tracking-widest text-marquee uppercase">
          {scene}
        </p>
        <h2 className="font-display text-xl tracking-wide text-reel uppercase">
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}
