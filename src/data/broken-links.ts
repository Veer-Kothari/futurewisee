/**
 * Outside web addresses that stopped working (bug hunt, 16 Nov 2026): the
 * domain doesn't exist, or browsers show a certificate warning. Resources
 * with one of these addresses are left off the Resources page and the Useful
 * Links panels (src/data/resources.ts); in Industry Insights articles the
 * link shows as plain text (the organisation's name stays). When Veer supplies an organisation's current address, put it where
 * the link is (src/data/resources.ts or src/content/industries/<industry>.md)
 * and remove the old host from this list.
 */
const BROKEN_HOSTS = new Set([
  "www.nlg.om", // National Life & General Insurance (Resources): no such domain
  "www.almadinainsurance.com", // Al Madina Insurance (Resources): no such domain
  "www.muscatinsurance.com", // Muscat Insurance (Resources): certificate expired
  "www.riyada.gov.om", // Riyada (Entrepreneurship article): no such domain
  "www.cma.gov.om", // Capital Market Authority (Investment Banking & Trading and Finance articles): certificate warning
  "www.chamberoman.om", // Oman Chamber of Commerce and Industry (Law article): certificate warning
]);

/** True when the link points at one of the addresses above. */
export function isBrokenLink(href: string): boolean {
  try {
    return BROKEN_HOSTS.has(new URL(href).hostname.toLowerCase());
  } catch {
    return false;
  }
}
