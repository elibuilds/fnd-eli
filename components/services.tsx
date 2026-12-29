import { services } from "@/content/profile";

export function Services() {
  return (
    <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
      {services.map(({ title, description }) => (
        <li key={title} className="border-t border-ink-line pt-5">
          <h3 className="font-medium text-reel">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{description}</p>
        </li>
      ))}
    </ul>
  );
}
