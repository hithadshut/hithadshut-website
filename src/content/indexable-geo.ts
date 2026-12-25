/**
 * Index gate for city×service pages.
 *
 * The /areas/[city]/[service] template renders one page per city and service
 * from the same skeleton. That is the doorway-pages pattern Google penalizes,
 * so a pair is indexed only when it has hand-written, city-specific content.
 *
 * Owner decision 2026-12-25: the gate is back in force. The pairs below are
 * indexed, the other 73 pages are `noindex, follow` and stay out of the
 * sitemap. The 28 city pages stay indexed. This ends the override of
 * 2026-07-17, which had indexed every pair.
 *
 * Adding a pair:
 *   1. Write real, verifiable, city-specific geoIntros and extendedNotes.
 *   2. Add "<city-slug>/<service-slug>" to INDEXABLE_GEO_PAIRS.
 *   3. Log the promotion in seo/AREA_PAGES.md.
 */
export const INDEXABLE_GEO_PAIRS = new Set<string>([
  // Promoted 2026-05-03 after content-lead pair-by-pair sign-off.
  // Each pair has hand-authored geoIntros + city extendedNotes rendering
  // via src/app/areas/[city]/[service]/page.tsx (commit 0c8d1c0).
  "ramat-gan/building-mamad",
  "ramat-gan/room-reinforcement",
  "givatayim/building-mamad",
  "givatayim/room-reinforcement",
  "herzliya/building-mamad",
  "herzliya/prefab-mamad",
  "modiin/room-reinforcement",
  "modiin/building-mamad",
  // Promoted 2026-07-19, cycle "doorway insurance" (EXP-AREAS-DIFF-
  // 2026-07-19): the 3 highest-impression non-promoted pairs per the
  // 2026-07-13 GSC export, given genuine hand-authored geoIntros +
  // extendedNotes expanding areas.ts's pre-existing localNote facts.
  "jerusalem/building-mamad",
  "jerusalem/prefab-mamad",
  "petah-tikva/prefab-mamad",
]);

export function isGeoPairIndexable(citySlug: string, serviceSlug: string): boolean {
  return INDEXABLE_GEO_PAIRS.has(`${citySlug}/${serviceSlug}`);
}
