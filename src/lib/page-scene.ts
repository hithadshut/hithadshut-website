import { pageKind } from "@/lib/page-kind";

export type SceneName = "street" | "building" | "today" | "after" | "house";

/** Pages about the years of construction and the guarantees that cover them. */
const BUILDING = /^\/(pinui-binui\/(eravut|diur-mugan)|tama-38(\/|$)|yazamim$|services\/|projects(\/|$)|compare\/katlan)/;
/** Pages about selling the building or the apartment as it is. */
const TODAY = /^\/(mechira(\/|$)|pinui-binui\/(mechirat-dira|yorshim)|chalufat-shaked$)/;

/**
 * Which illustration a page opens with. Mamad pages: a house with and without
 * the room. Everything else: the street, at the moment the page is about.
 */
export function sceneFor(path: string): SceneName | null {
  if (/^\/(privacy|terms|accessibility|press)$/.test(path)) return null;
  if (/^\/services\/(building-mamad|room-reinforcement|prefab-mamad)$/.test(path)) return "house";
  if (BUILDING.test(path)) return "building";
  if (TODAY.test(path)) return "today";
  return pageKind(path) === "mamad" ? "house" : "street";
}
