import { site } from "@/content/profile";

/**
 * The site's absolute origin, for metadata, the sitemap and robots.txt.
 * Server-only (reads build-time environment variables).
 *
 * 1. SITE_URL, if set (e.g. in Vercel's project settings).
 * 2. On Vercel, the production domain (the custom domain once one is added,
 *    the .vercel.app address until then), so share previews always point
 *    at an address that exists.
 * 3. Otherwise, the intended domain from the site content.
 */
export const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : site.url);
