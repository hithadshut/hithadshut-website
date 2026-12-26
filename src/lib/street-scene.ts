/**
 * The street: one illustration language for the whole site. The same plot is
 * drawn today, during construction and after it, and a private house is drawn
 * with and without a mamad. Pure functions that return SVG markup, so that the
 * pages and scripts/render-visuals.mjs share one source. Flat colors, grouped
 * paths, no text inside, no outside files.
 */
export const SCENE_WIDTH = 680;
export const SCENE_HEIGHT = 438;
/** Top of the pavement. Below it: 14 units of pavement, then the road. */
const G = 394;

const C = {
  wall: "#E3DCCB", wallShade: "#D2C8B2", wall2: "#D9D4C8", wall2Shade: "#C6C0B1", dark: "#33475E", shut: "#B9B2A0", col: "#BDB5A3", hollow: "#8D8878",
  fresh: "#F6F3EC", freshShade: "#E2DCCF", glass: "#7FA3BF", lobby: "#5A83A3", rail: "#BFD6E4", gold: "#C8A97E", navy: "#14304F", panel: "#27405C",
  tree: "#4F7A4B", treeDark: "#3F6640", trunk: "#7A5E3E", pavement: "#CFCAB9", road: "#5B6470", metal: "#6E7885", concrete: "#B7B4AC", concreteDark: "#9A978F",
  tile: "#B5553C", tileDark: "#9A4530", grass: "#8FAE7C", white: "#FFFFFF",
} as const;

const n = (v: number) => +v.toFixed(1);
const r = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${-n(w)}z`;
const p = (d: string, fill: string, more = "") => (d ? `<path d="${d}" fill="${fill}"${more}/>` : "");
const line = (d: string, stroke: string, w: number) => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none"/>`;

/** Solar water heater: a tilted panel and a white tank, on every old roof in Israel. */
const boiler = (x: number, y: number) =>
  `<path d="M${n(x)} ${n(y)}l13 -11h3l-13 11z" fill="${C.panel}"/>` +
  line(`M${n(x + 2)} ${n(y)}v-2M${n(x + 14)} ${n(y)}v-11`, C.metal, 1.2) +
  `<rect x="${n(x + 11)}" y="${n(y - 17)}" width="13" height="6.5" rx="3" fill="${C.white}" stroke="#B8BDC4" stroke-width=".7"/>`;

/** A housing block of the 1960s on columns, with half-closed shutters. */
function oldBlock(x: number, w = 176, floors = 4, alt = 0) {
  const fh = 27, pil = 22, h = floors * fh, y = G - pil - h;
  const wall = alt ? C.wall2 : C.wall, shade = alt ? C.wall2Shade : C.wallShade;
  const cols = Array.from({ length: 6 }, (_, i) => r(x + (i * (w - 7)) / 5, G - pil, 7, pil)).join("");
  const mid = x + w / 2 - 9;
  let glass = "", shut = "", lines = "", vent = "", balcony = "";
  for (let f = 0; f < floors; f++) {
    const fy = y + f * fh;
    lines += r(x, fy + fh - 1.4, w, 1.4);
    [x + 7, mid + 24].forEach((bx, k) => {
      const bw = w / 2 - 22, open = (f * 3 + k * 2 + alt) % 4, big = bw * 0.56;
      balcony += r(bx - 2, fy + 15.5, big + 4, 8.5);
      if (open !== 1) glass += r(bx, fy + 5, big, 10.5);
      if (open !== 0) shut += r(bx, fy + 5, big * [0, 1, 0.5, 0.75][open], 10.5);
      const wx = bx + big + 7;
      glass += r(wx, fy + 7, bw * 0.44 - 7, 11);
      if ((f + k + alt) % 2) shut += r(wx, fy + 7, bw * 0.44 - 7, f % 2 ? 5 : 8);
    });
    vent += r(mid + 5, fy + 5, 8, 15);
  }
  return (
    p(r(x + 6, G - pil, w - 12, pil), C.hollow) + p(cols, C.col) + p(r(x, y, w, h), wall) + p(r(x, y - 4, w, 4) + lines + balcony, shade) +
    p(glass, C.dark) + p(shut, C.shut) + p(r(mid, y, 18, h), shade) + p(vent, C.dark, ' opacity=".75"') +
    [14, 40, w - 52, w - 28].filter((_, i) => !(alt && i === 1)).map((o) => boiler(x + o, y - 4)).join("") +
    line(`M${n(x + w / 2)} ${n(y - 4)}v-22M${n(x + w / 2 - 7)} ${n(y - 24)}h14M${n(x + w / 2 - 5)} ${n(y - 19)}h10`, C.metal, 1.2)
  );
}

/** A new building: sun balconies on one side, a column of protected rooms on the other. */
function newBlock(x: number, floors: number, side: 1 | -1 = 1, w = 112) {
  const fh = 19, lob = 24, h = floors * fh, y = G - lob - h, bx = side > 0 ? x - 7 : x + w - 41;
  let glass = "", rail = "", slab = "", edge = "", safe = "", plants = "";
  for (let f = 0; f < floors; f++) {
    const fy = y + f * fh;
    glass += r(bx + 9, fy + 3, 34, 13) + r(side > 0 ? x + 48 : x + 25, fy + 5, 14, 10);
    slab += r(bx, fy + 16.5, 48, 2.4);
    edge += r(bx, fy + 18.9, 48, 0.9);
    rail += r(bx, fy + 9.5, 48, 7);
    safe += r(side > 0 ? x + w - 16 : x + 6, fy + 6, 10, 8.5);
    if ((f * 7 + side + 3) % 5 < 2) plants += r(bx + 4 + (f % 3) * 13, fy + 6.5, 7, 3.2);
  }
  return (
    p(r(x + 4, G - lob, w - 8, lob), C.lobby) + p(r(x + w / 2 - 8, G - lob + 5, 16, lob - 5), C.navy) + p(r(x, G - lob - 3, w, 4), C.gold) +
    p(r(x, y, w, h), C.fresh) + p(r(side > 0 ? x + w - 22 : x, y, 22, h) + r(x + w / 2 - 12, y - 14, 24, 11), C.freshShade) + p(r(x, y - 3, w, 3) + safe, C.navy) +
    p(glass, C.glass) + p(rail, C.rail, ' opacity=".75"') + p(plants, C.tree) + p(slab, C.white) + p(edge, C.wallShade) +
    p(r(x + 10, y - 7, 18, 2.4) + r(x + w - 30, y - 7, 18, 2.4), C.panel)
  );
}

/** A concrete frame, open floors and a crane. */
function frame(x: number, floors: number, w = 112) {
  const fh = 19, lob = 24, y = G - lob - floors * fh;
  let slabs = r(x, G - 3, w, 3), posts = "", dark = "";
  for (let f = 0; f <= floors; f++) slabs += r(x - 3, y + f * fh, w + 6, 3.4);
  for (let i = 0; i < 5; i++) posts += r(x + 3 + i * ((w - 10) / 4), y - 9, 4, G - y + 9);
  for (let f = 0; f < floors; f++) dark += r(x + w - 30, y + f * fh + 3.4, 27, fh - 3.4);
  return p(r(x, y, w, G - y), "#8E9AA8", ' opacity=".35"') + p(dark, C.concreteDark) + p(posts, C.concreteDark) + p(slabs, C.concrete);
}
const crane = (x: number, h: number) =>
  line(
    `M${x} ${G}V${G - h}M${x + 9} ${G}V${G - h}` +
      Array.from({ length: Math.floor(h / 14) }, (_, i) => `M${x} ${G - i * 14}l9 -14M${x + 9} ${G - i * 14}l-9 -14`).join("") +
      `M${x - 60} ${G - h}H${x + 170}M${x - 60} ${G - h - 9}H${x + 4}L${x + 170} ${G - h - 2}M${x + 4} ${G - h}v-24L${x + 120} ${G - h - 4}M${x + 4} ${G - h - 24}L${x - 52} ${G - h - 9}`,
    C.gold, 2,
  ) + line(`M${x + 128} ${G - h}v52`, C.metal, 1.2) + p(r(x + 112, G - h + 52, 32, 5) + r(x - 60, G - h, 18, 14), C.concreteDark);
const fence = (x: number, w: number) => p(r(x, G - 19, w, 19), C.navy) + p(Array.from({ length: Math.floor(w / 34) }, (_, i) => r(x + 8 + i * 34, G - 15, 18, 3)).join(""), C.gold);

const tree = (x: number, k = 1, dark = false, g = G) =>
  p(r(x - 1.6 * k, g - 22 * k, 3.2 * k, 22 * k), C.trunk) +
  `<circle cx="${x}" cy="${n(g - 32 * k)}" r="${n(15 * k)}" fill="${dark ? C.treeDark : C.tree}"/><circle cx="${n(x - 10 * k)}" cy="${n(g - 25 * k)}" r="${n(10 * k)}" fill="${C.treeDark}"/><circle cx="${n(x + 9 * k)}" cy="${n(g - 26 * k)}" r="${n(10.5 * k)}" fill="${C.tree}"/>`;
const cypress = (x: number, k = 1) =>
  p(`M${x} ${n(G - 62 * k)}c${n(9 * k)} ${n(22 * k)} ${n(9 * k)} ${n(44 * k)} ${n(5 * k)} ${n(58 * k)}v${n(4 * k)}h${n(-10 * k)}v${n(-4 * k)}c${n(-4 * k)} ${n(-14 * k)} ${n(-4 * k)} ${n(-36 * k)} ${n(5 * k)} ${n(-58 * k)}z`, C.treeDark);
const person = (x: number, color: string, g = G + 9) =>
  `<circle cx="${x}" cy="${g - 17}" r="2.7" fill="#6B4E37"/>` + p(`M${x - 3} ${g - 13.5}h6l1 8h-1.6v5.5h-4.8v-5.5h-1.6z`, color);
const car = (x: number, color: string, g = G + 15) =>
  p(`M${x} ${g - 4}v-5q0 -2 3 -2.4l5 -.8 5 -5.6q1 -1 3 -1h11q2 0 3 1l4 5.2 5 1.2q2 .5 2 2.6v4.8z`, color) +
  p(`M${x + 11} ${g - 12.5}l3.6 -4h5v4zM${x + 21.5} ${g - 12.5}v-4h6l3 4z`, "#D5E3ED") +
  `<circle cx="${x + 9}" cy="${g - 3.6}" r="3.8" fill="#222B36"/><circle cx="${x + 32}" cy="${g - 3.6}" r="3.8" fill="#222B36"/>`;
const ground = p(r(0, G, SCENE_WIDTH, 14), C.pavement) + p(r(0, G + 14, SCENE_WIDTH, SCENE_HEIGHT - G - 14), C.road) +
  p(Array.from({ length: 9 }, (_, i) => r(20 + i * 80, G + 28, 36, 2.4)).join(""), "#E9E5DA");

/** Three old blocks on columns. */
export const streetToday = () =>
  cypress(12, 1.1) + oldBlock(34) + oldBlock(252, 176, 4, 1) + oldBlock(470) + cypress(231, 1.25) + tree(448, 0.8, true) + tree(664, 0.9) + ground +
  car(70, "#F2F2EF") + car(330, "#8B3A34") + car(540, "#9AA5B1") + person(236, "#33475E");

/**
 * The same plot after pinui-binui. `ratio` = planned homes for each home today,
 * so a city page draws its own street. Heights stay between 6 and 17 floors.
 */
export function streetAfter(ratio = 3.8) {
  const f = (k: number) => Math.round(Math.min(17, Math.max(6, ratio * k)));
  return (
    newBlock(44, f(2.2)) + newBlock(292, f(3.8)) + newBlock(520, f(2.8), -1) + tree(20, 0.9) + tree(186, 1.05) + tree(222, 0.8, true) + tree(262, 0.95) + tree(438, 1, true) +
    tree(478, 0.85) + tree(660) + ground + person(206, "#7A5E2E") + person(214, "#33475E") + person(456, "#8B3A34") + car(560, "#F2F2EF")
  );
}

/** Evacuated, demolished and being built: one block still stands. */
export const streetBuilding = () =>
  crane(236, 330) + frame(70, 7) + frame(286, 11) + oldBlock(480, 170) + fence(24, 430) + tree(664, 0.9) + ground + person(462, "#33475E") + car(560, "#9AA5B1") + car(120, "#C8A97E");

/** A private house. With `mamad`, a concrete room stands against it. */
export function house(mamad: boolean) {
  const lawn = p(r(0, G, SCENE_WIDTH, SCENE_HEIGHT - G), C.grass) + p(r(0, G + 24, SCENE_WIDTH, SCENE_HEIGHT - G - 24), C.pavement);
  const body =
    p(r(300, 214, 300, 180), C.fresh) + p(r(300, 214, 34, 180), C.freshShade) + p("M282 218L450 118L618 218z", C.tile) + p("M282 218h336v9h-336z", C.tileDark) +
    p(r(360, 256, 70, 56) + r(500, 256, 60, 56), C.glass) + p(r(394, 256, 3, 56) + r(529, 256, 3, 56) + r(354, 312, 82, 4) + r(494, 312, 72, 4), C.white) +
    p(r(452, 300, 40, 94), C.navy) + p(r(484, 346, 3, 10), C.gold) + p(r(440, 390, 64, 4), C.wallShade) + boiler(520, 168);
  const yard = mamad ? tree(60, 1.5, true) + tree(110, 1) : tree(60, 1.5, true) + tree(150, 1.8) + tree(236, 1.1) + line("M196 394v-70M196 330h60v64", C.metal, 2);
  const room = mamad
    ? p(r(150, 250, 162, 144), C.concrete) + p(r(150, 250, 162, 16) + r(150, 250, 26, 144), C.concreteDark) + p(r(204, 296, 66, 52), C.navy) + p(r(210, 302, 54, 40), C.glass) +
      p(r(272, 292, 30, 60), C.panel) + p(r(275, 298, 3, 48) + r(296, 298, 3, 48), C.gold) + p(r(182, 362, 14, 14), C.navy) + line("M186 366h6M186 370h6", C.white, 1)
    : "";
  return yard + body + room + tree(640, 1.3) + lawn + person(mamad ? 124 : 210, "#33475E", G + 14) + person(mamad ? 134 : 220, "#8B3A34", G + 14);
}

/** Small drawings for the four audiences. Same plot, 300 by 190, ground at the bottom. */
export type SpotName = "old" | "sale" | "land" | "crane";
export const SPOT_VIEW = "0 208 300 214";
const strip = p(r(0, G, 300, 14), C.pavement) + p(r(0, G + 14, 300, 14), C.road);
export const spots: Record<SpotName, () => string> = {
  old: () => cypress(30, 1.1) + oldBlock(62) + tree(268, 1.05) + strip + person(48, "#33475E") + person(250, "#8B3A34"),
  sale: () => cypress(30, 1.1) + oldBlock(62, 176, 4, 1) + tree(268, 1.05) + p(r(86, 290, 44, 26), C.gold) + p(r(92, 297, 32, 3) + r(92, 304, 22, 3), C.navy) + strip + person(254, "#7A5E2E"),
  land: () => p(r(0, G - 6, 300, 6), C.grass) + p(r(24, G - 34, 252, 3) + r(24, G - 20, 252, 3) + Array.from({ length: 13 }, (_, i) => r(24 + i * 20.7, G - 40, 3, 40)).join(""), C.metal) +
    tree(60, 1.5) + tree(236, 1.25, true) + tree(204, 0.9) + p(r(118, G - 82, 58, 34), C.gold) + p(r(126, G - 73, 42, 4) + r(126, G - 63, 28, 4), C.navy) + p(r(144, G - 48, 5, 48), C.trunk) + strip,
  crane: () => crane(150, 176) + frame(60, 6, 84) + frame(182, 4, 84) + strip + person(38, "#33475E"),
};
