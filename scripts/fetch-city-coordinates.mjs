#!/usr/bin/env node
/**
 * Writes src/data/city-coordinates.json: one point for every place in
 * src/data/urban-renewal.json, from the locality file of the Central Bureau of
 * Statistics on data.gov.il. Never fill a point by hand. Run it again when a new
 * place enters the dataset: node scripts/fetch-city-coordinates.mjs
 */
import { readFileSync, writeFileSync } from "node:fs";

const RESOURCE = "d47a54ff-87f0-44b3-b33a-f284c0c38e5a";
const PAGE = "https://data.gov.il/dataset/localities-in-israel";

/** Places that the two official files spell differently: renewal data -> CBS. */
const ALIAS = {
  "בנימינה גבעת עדה": "בנימינה-גבעת עדה",
  "גבעתים": "גבעתיים",
  "הרצליה": "הרצלייה",
  "יהוד": "יהוד-מונוסון",
  "סחנין": "סח'נין",
  "פרדס חנה כרכור": "פרדס חנה-כרכור",
  "פתח תקוה": "פתח תקווה",
  "צורן קדימה": "קדימה-צורן",
  "תל אביב יפו": "תל אביב -יפו",
};

/** Israeli Transverse Mercator (GRS80) to latitude and longitude, by the standard series. */
function itmToLatLon(E, N) {
  const a = 6378137, f = 1 / 298.257222101, k0 = 1.0000067;
  const lat0 = ((31 + 44 / 60 + 3.817 / 3600) * Math.PI) / 180;
  const lon0 = ((35 + 12 / 60 + 16.261 / 3600) * Math.PI) / 180;
  const e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const arc = (p) =>
    a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p
      - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p)
      + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p)
      - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  const M = arc(lat0) + (N - 626907.39) / k0;
  let p = lat0;
  for (let i = 0; i < 8; i++) p += (M - arc(p)) / a;
  const s = Math.sin(p), c = Math.cos(p), t = Math.tan(p) ** 2, C = ep2 * c * c;
  const n = a / Math.sqrt(1 - e2 * s * s), r = (a * (1 - e2)) / (1 - e2 * s * s) ** 1.5;
  const d = (E - 219529.584) / (n * k0);
  const lat = p - ((n * Math.tan(p)) / r) * (d ** 2 / 2 - ((5 + 3 * t + 10 * C - 4 * C ** 2 - 9 * ep2) * d ** 4) / 24);
  const lon = lon0 + (d - ((1 + 2 * t + C) * d ** 3) / 6) / c;
  const deg = (x) => Number(((x * 180) / Math.PI).toFixed(4));
  return { lat: deg(lat), lon: deg(lon) };
}

const norm = (s) => s.replace(/[-–\s]+/g, " ").replace(/קריית/g, "קרית").replace(/נהרייה/g, "נהריה").trim();
const res = await fetch(`https://data.gov.il/api/3/action/datastore_search?limit=2000&resource_id=${RESOURCE}`);
if (!res.ok) throw new Error(`data.gov.il answered ${res.status}`);
const { records } = (await res.json()).result;
const byName = new Map(records.map((r) => [norm(r["שם יישוב"]), r]));

const places = [...new Set(JSON.parse(readFileSync("src/data/urban-renewal.json", "utf8")).compounds.map((c) => c.city))];
const missing = [], points = {};
for (const city of places.sort((a, b) => a.localeCompare(b, "he"))) {
  const row = byName.get(norm(ALIAS[city] ?? city));
  const grid = String(row?.["קואורדינטות"] ?? "");
  if (!/^\d{12}$/.test(grid)) { missing.push(`${city} (${grid || "no row"})`); continue; }
  points[city] = itmToLatLon(Number(grid.slice(0, 6)), Number(grid.slice(6)));
}
if (missing.length) throw new Error(`No official point for: ${missing.join(", ")}`);

const EXPECT = { "ירושלים": [31.78, 35.22], "תל אביב יפו": [32.08, 34.78], "חיפה": [32.79, 34.99], "באר שבע": [31.25, 34.79], "אילת": [29.56, 34.95] };
for (const [city, [lat, lon]] of Object.entries(EXPECT)) {
  const p = points[city];
  if (Math.abs(p.lat - lat) > 0.05 || Math.abs(p.lon - lon) > 0.05) throw new Error(`${city} is at ${p.lat}, ${p.lon}, expected ${lat}, ${lon}`);
}
writeFileSync("src/data/city-coordinates.json", JSON.stringify({
  source: PAGE,
  sourceName: "הלשכה המרכזית לסטטיסטיקה, קובץ היישובים 2023",
  points,
}, null, 1) + "\n");
console.log(`${Object.keys(points).length} of ${places.length} places written, 5 reference points within 0.05 degrees`);
