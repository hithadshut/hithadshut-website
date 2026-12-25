/**
 * Which business line a path belongs to. Shared by the forms, the sticky
 * mobile bar and the exit modal, so all of them agree on what to offer.
 */
export type PageKind = "urban" | "mamad" | "general";

const MAMAD =
  /^\/(memad(\/|$)|guides\/|services\/(building-mamad|room-reinforcement|prefab-mamad)(\/|$)|compare\/|areas\/[^/]+\/|madrichim\/(tosefet-mamad-binyan-kayam|matey-shipur-migun-adif)(\/|$))/;

const URBAN =
  /^\/($|pinui-binui|tama-38|chalufat-shaked|hithadshut-ironit|yazamim|mechira|madrichim|hashvaa)/;

export function pageKind(path: string): PageKind {
  if (MAMAD.test(path)) return "mamad";
  if (URBAN.test(path)) return "urban";
  return "general";
}
