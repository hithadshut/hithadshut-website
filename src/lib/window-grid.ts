/**
 * The drawing language of the site: a window is a home. This file holds the
 * geometry only, so the pages (WindowGrid.tsx) and the image files
 * (scripts/render-visuals.mjs) draw the same buildings.
 */
export type GridBuilding = {
  /** Windows in the building. */
  windows: number;
  /** How many of them are lit (gold). */
  lit: number;
  /** Two short lines under the building. */
  value: string;
  label: string;
  cols?: number;
};

const STEPS = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000];

/** How many homes one window stands for, so that the larger building stays readable. */
export const homesPerWindow = (homes: number, max = 110) =>
  STEPS.find((s) => homes / s <= max) ?? STEPS[STEPS.length - 1];

export const colsFor = (windows: number) => Math.max(3, Math.round(Math.sqrt(windows / 1.5)));

/** Windows fill from the bottom floor up, the first in each floor on the right. */
export function buildingShape(b: GridBuilding, cell: number) {
  const cols = b.cols ?? colsFor(b.windows);
  const rows = Math.ceil(b.windows / cols);
  const pad = cell * 0.4;
  const width = cols * cell + pad * 2, height = rows * cell + pad * 2;
  const size = cell * 0.6, inset = pad + cell * 0.2;
  const r1 = (n: number) => Math.round(n * 10) / 10;
  return {
    width: r1(width), height: r1(height), size: r1(size), rows, cols,
    cells: Array.from({ length: b.windows }, (_, i) => ({
      x: r1(width - inset - size - (i % cols) * cell),
      y: r1(height - inset - size - Math.floor(i / cols) * cell),
      lit: i < b.lit,
    })),
  };
}

/** Homes today against homes planned, one window for a fixed number of homes. */
export function homesBuildings(today: number, planned: number) {
  const per = homesPerWindow(planned);
  const lit = Math.max(1, Math.round(today / per));
  const n = (v: number) => v.toLocaleString("en-US");
  return {
    per,
    buildings: [
      { windows: lit, lit, value: n(today), label: "דירות היום" },
      { windows: Math.round(planned / per), lit, value: n(planned), label: "דירות בתוכנית" },
    ] satisfies GridBuilding[],
  };
}

/** Example compound: 3 buildings of 20 homes, 40 owners who agreed, at least 12 in each building. */
export const SIGNATURES: GridBuilding[] = [
  { windows: 20, lit: 14, cols: 4, value: "14 מתוך 20", label: "בניין א׳" },
  { windows: 20, lit: 14, cols: 4, value: "14 מתוך 20", label: "בניין ב׳" },
  { windows: 20, lit: 12, cols: 4, value: "12 מתוך 20", label: "בניין ג׳" },
];
