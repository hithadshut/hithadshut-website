import coords from "@/data/city-coordinates.json";
import { cities, type CitySummary } from "@/lib/urban-renewal-stats";

/**
 * Positions for the compound map. Server only. The area of a circle follows the
 * number of compounds. Circles that would cover each other are moved apart a
 * little, so every place can be seen and tapped.
 */
export type MapDot = CitySummary & { x: number; y: number; r: number; share: 0 | 1 | 2 };
type Panel = { width: number; height: number; dots: MapDot[] };

export const PANEL_WIDTH = 340;
/** Circle radius for one compound, in map units. */
export const UNIT_RADIUS = 2.4;
/** Half of the smallest tap target, 24 by 24. */
const HIT = 12.5;

const points = coords.points as Record<string, { lat: number; lon: number }>;
export const coordinatesSource = { name: coords.sourceName, href: coords.source };

const METRO = { north: 32.33, south: 31.84, west: 34.72, east: 34.98 };
const isMetro = (p: { lat: number; lon: number }) =>
  p.lat <= METRO.north && p.lat >= METRO.south && p.lon >= METRO.west && p.lon <= METRO.east;

const KM_LAT = 111;
const KM_LON = 111 * Math.cos((32 * Math.PI) / 180);
const radius = (n: number) => UNIT_RADIUS * Math.sqrt(n);
const shareStep = (c: CitySummary): 0 | 1 | 2 => {
  const s = c.approved / c.compounds;
  return s <= 1 / 3 ? 0 : s <= 2 / 3 ? 1 : 2;
};

type Box = { x: number; y: number; w: number; h: number };
type View = { north: number; west: number; scale: number; left: number; top: number };
const project = (v: View, p: { lat: number; lon: number }) => ({
  x: v.left + (p.lon - v.west) * KM_LON * v.scale,
  y: v.top + (v.north - p.lat) * KM_LAT * v.scale,
});

function settle(list: CitySummary[], view: View, height: number, keepOut?: Box): MapDot[] {
  const dots = list.map((c) => {
    const at = project(view, points[c.city]);
    const r = radius(c.compounds);
    return { ...c, ...at, x0: at.x, y0: at.y, r, room: Math.max(r + 1.5, HIT), share: shareStep(c) };
  });
  for (let step = 0; step < 900; step++) {
    if (step < 700)
      for (const d of dots) {
        d.x += (d.x0 - d.x) * 0.04;
        d.y += (d.y0 - d.y) * 0.04;
      }
    for (let i = 0; i < dots.length; i++)
      for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const gap = Math.hypot(dx, dy) || 0.01;
        const over = a.room + b.room - gap;
        if (over <= 0) continue;
        // The larger circle moves less.
        const total = a.room ** 2 + b.room ** 2;
        const ma = (over * b.room ** 2) / total / gap, mb = (over * a.room ** 2) / total / gap;
        a.x -= dx * ma; a.y -= dy * ma;
        b.x += dx * mb; b.y += dy * mb;
      }
    for (const d of dots) {
      if (keepOut) {
        const l = keepOut.x - d.room, r = keepOut.x + keepOut.w + d.room;
        const t = keepOut.y - d.room, b = keepOut.y + keepOut.h + d.room;
        if (d.x > l && d.x < r && d.y > t && d.y < b) {
          const out = Math.min(d.x - l, r - d.x, d.y - t, b - d.y);
          if (out === d.x - l) d.x = l;
          else if (out === r - d.x) d.x = r;
          else if (out === d.y - t) d.y = t;
          else d.y = b;
        }
      }
      d.x = Math.min(PANEL_WIDTH - d.room, Math.max(d.room, d.x));
      d.y = Math.min(height - d.room, Math.max(d.room, d.y));
    }
  }
  const round = (n: number) => Math.round(n * 10) / 10;
  return dots.map((d) => ({
    city: d.city, compounds: d.compounds, units: d.units, added: d.added, approved: d.approved, share: d.share,
    x: round(d.x), y: round(d.y), r: round(d.r),
  }));
}

const EILAT = "אילת";
const countryView: View = { north: 33.26, west: 34.42, scale: 2.85, left: 8, top: 8 };
const metroView: View = { north: METRO.north, west: METRO.west, scale: 12.2, left: 22, top: 18 };

const metroCorner = project(countryView, { lat: METRO.north, lon: METRO.west });
const metroEnd = project(countryView, { lat: METRO.south, lon: METRO.east });
/** Where the enlarged area sits on the country panel. */
export const metroFrame: Box = {
  x: Math.round(metroCorner.x), y: Math.round(metroCorner.y),
  w: Math.round(metroEnd.x - metroCorner.x), h: Math.round(metroEnd.y - metroCorner.y),
};
/** Eilat is far to the south, so it has its own corner. */
export const eilatBox: Box = { x: 236, y: 650, w: 96, h: 62 };

const COUNTRY_HEIGHT = 720;
const METRO_HEIGHT = 700;
const country = settle(cities.filter((c) => c.city !== EILAT && !isMetro(points[c.city])), countryView, COUNTRY_HEIGHT, metroFrame);
const eilat = cities.filter((c) => c.city === EILAT).map((c) => ({
  ...c, x: eilatBox.x + 24, y: eilatBox.y + 31, r: Math.round(radius(c.compounds) * 10) / 10, share: shareStep(c),
}));

export const countryPanel: Panel = { width: PANEL_WIDTH, height: COUNTRY_HEIGHT, dots: [...country, ...eilat] };
export const metroPanel: Panel = {
  width: PANEL_WIDTH, height: METRO_HEIGHT,
  dots: settle(cities.filter((c) => isMetro(points[c.city])), metroView, METRO_HEIGHT),
};

const drawn = new Set([...countryPanel.dots, ...metroPanel.dots].map((d) => d.city));
if (drawn.size !== cities.length || countryPanel.dots.length + metroPanel.dots.length !== cities.length)
  throw new Error("renewal-map: every place must be drawn exactly once. Run scripts/fetch-city-coordinates.mjs.");
