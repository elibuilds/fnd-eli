import { cacheLife } from "next/cache";

/**
 * The current year, for the © line. Cached so the page stays prerendered
 * under Cache Components; refreshed daily, so it rolls over on its own.
 */
export async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
