#!/usr/bin/env node
/**
 * Refreshes src/data/urban-renewal.json from data.gov.il.
 *
 *   node scripts/fetch-urban-renewal.mjs
 *
 * Source: משרד הבינוי והשיכון, dataset `urban_renewal`. The as-of date is the
 * `last_modified` of the resource, not the day the script ran.
 *
 * What is cleaned, and logged:
 *  - a row whose columns are shifted (text where a number belongs) is dropped
 *  - a blank or negative number becomes null ("not recorded"), the row stays
 *  - when existing + additional is more than 50% away from the total that the
 *    same row states, the additional number becomes null and `conflict` is set,
 *    so it enters no sum and no ranking
 */
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const API = "https://data.gov.il/api/3/action";
const PACKAGE = "urban_renewal";
const RESOURCE = "f65a0daf-f737-49c5-9424-d378d52104f5";
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "../src/data/urban-renewal.json");

const STATUS = {
  "תכנון ראשוני": "initial",
  "תכנון סטטוטורי": "statutory",
  "תכנית מאושרת לפני מימוש": "approved",
  "תכנית מאושרת - אחרי רישוי": "permitted",
  "תכנית מאושרת במימוש": "building",
};

async function api(path) {
  const res = await fetch(`${API}/${path}`, { headers: { "user-agent": "datagov-external-client" } });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  const json = await res.json();
  if (!json.success) throw new Error(`${path}: ${JSON.stringify(json.error)}`);
  return json.result;
}

const text = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
const count = (v) => (/^\d+$/.test(text(v)) ? Number(text(v)) : null);
const isNumberLike = (v) => text(v) === "" || /^-?\d+$/.test(text(v));

const pkg = await api(`package_show?id=${PACKAGE}`);
const resource = pkg.resources.find((r) => r.id === RESOURCE);
if (!resource?.last_modified) throw new Error("resource not found, or it has no last_modified");

const records = [];
for (let total = Infinity; records.length < total; ) {
  const page = await api(`datastore_search?resource_id=${RESOURCE}&limit=1000&offset=${records.length}`);
  total = page.total;
  if (page.records.length === 0) break;
  records.push(...page.records);
}

const log = { shifted: [], unknownNumbers: [], conflicts: [] };
const compounds = [];
for (const r of records) {
  const status = STATUS[text(r.Status)];
  const name = text(r.ShemMitcham);
  const city = text(r.Yeshuv);
  if (!status || !city || !name || !isNumberLike(r.YachadKayam) || !isNumberLike(r.YachadTosafti)) {
    log.shifted.push(`${r.MisparMitham} ${city} ${name}`);
    continue;
  }
  const units = count(r.YachadKayam);
  let added = count(r.YachadTosafti);
  const total = count(r.YachadMutza);
  if (units === null || added === null) log.unknownNumbers.push(`${r.MisparMitham} ${city} ${name}`);
  const conflict =
    units !== null && added !== null && !!total && Math.abs(units + added - total) > total * 0.5;
  if (conflict) {
    log.conflicts.push(`${r.MisparMitham} ${city} ${name}: ${units} + ${added}, total ${total}`);
    added = null;
  }
  const plan = text(r.KishurLatar);
  compounds.push({
    id: r.MisparMitham,
    city,
    name,
    units,
    added,
    ...(conflict && { conflict: true }),
    status,
    track: text(r.Maslul) || null,
    declared: /^\d{2}\/\d{2}\/\d{4}$/.test(text(r.TaarichHachraza)) ? text(r.TaarichHachraza) : null,
    plan: text(r.MisparTochnit) || null,
    planUrl: /^https:\/\//.test(plan) ? plan : null,
    mapUrl: encodeURI(text(r.KishurLaMapa)),
  });
}
if (compounds.length < records.length * 0.9) {
  throw new Error(`only ${compounds.length} of ${records.length} rows are usable, the format has changed. Nothing written.`);
}
compounds.sort((a, b) => a.city.localeCompare(b.city, "he") || a.name.localeCompare(b.name, "he"));

const head = {
  asOf: resource.last_modified.slice(0, 10),
  source: `https://data.gov.il/dataset/${PACKAGE}`,
  read: records.length,
  dropped: log.shifted.length,
  unknownNumbers: log.unknownNumbers.length,
  conflicts: log.conflicts.length,
};
const body = compounds.map((c) => `    ${JSON.stringify(c)}`).join(",\n");
writeFileSync(OUT, `${JSON.stringify(head, null, 2).slice(0, -2)},\n  "compounds": [\n${body}\n  ]\n}\n`);

for (const [k, rows] of Object.entries(log)) process.stdout.write(`${k}: ${rows.length}\n${rows.map((x) => `  ${x}\n`).join("")}`);
process.stdout.write(`as of ${head.asOf}: read ${head.read}, dropped ${head.dropped}, wrote ${compounds.length} -> ${OUT}\n`);
