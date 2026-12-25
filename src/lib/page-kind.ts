/**
 * Which business line a path belongs to. Shared by the forms, the sticky
 * mobile bar and the exit modal, so all of them agree on what to offer.
 */
export type PageKind = "urban" | "mamad" | "general";

const MAMAD =
  /^\/(memad(\/|$)|guides\/|services\/(building-mamad|room-reinforcement|prefab-mamad)(\/|$)|compare\/|areas(\/|$)|madrichim\/(tosefet-mamad-binyan-kayam|matey-shipur-migun-adif)(\/|$))/;

const URBAN =
  /^\/($|pinui-binui|tama-38|chalufat-shaked|hithadshut-ironit|yazamim|mechira|madrichim|hashvaa)/;

export function pageKind(path: string): PageKind {
  if (MAMAD.test(path)) return "mamad";
  if (URBAN.test(path)) return "urban";
  return "general";
}

/**
 * Urban-renewal pages whose button leads to the form and not to the building
 * check: developers, sellers, and the check itself.
 */
const FORM_FIRST = /^\/(yazamim|mechira|hithadshut-ironit\/bdikat-binyan)(\/|$)/;

/** Sellers, developers and the check itself: the button leads to the form on the page. */
export const hasFormFirst = (path: string) => FORM_FIRST.test(path);

export function opensBuildingCheck(path: string): boolean {
  return pageKind(path) === "urban" && !FORM_FIRST.test(path);
}
