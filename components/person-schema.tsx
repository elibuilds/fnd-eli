import { education, profile, stack } from "@/content/profile";
import { siteUrl } from "@/lib/site-url";

/**
 * Structured data (schema.org Person) so search engines can tell who the
 * site is about. `<` is escaped so the JSON can't close the script tag.
 */
export function PersonSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.shortName,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    jobTitle: profile.role,
    description: profile.tagline,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Accra",
      addressCountry: "GH",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.school,
    },
    knowsAbout: stack.flatMap((row) => row.items),
    sameAs: profile.socials.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
