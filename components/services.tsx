import { services } from "@/content/profile";

/** Service tiles. Hovering one pulls focus to it (rack focus, globals.css). */
export function Services() {
  return (
    <ul className="rack grid gap-4 sm:grid-cols-2">
      {services.map(({ title, description }) => (
        <li
          key={title}
          className="rack-item group rounded-lg bg-ink-raised p-6 ring-1 ring-reel/5 ring-inset hover:bg-[#191920] hover:ring-cel/30"
        >
          <h3 className="font-medium text-reel transition-colors group-hover:text-cel">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed">{description}</p>
        </li>
      ))}
    </ul>
  );
}
