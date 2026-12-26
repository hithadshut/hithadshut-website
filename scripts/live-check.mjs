#!/usr/bin/env node
/**
 * After a release: reads every address of the sitemap from the live site.
 *   node scripts/live-check.mjs                          https://hithadshut.co.il
 *   node scripts/live-check.mjs http://localhost:3000    a local server
 *   --merged     also checks the permanent redirects of the merged pages
 */
import { readFileSync } from "node:fs";

const ORIGIN = "https://hithadshut.co.il";
const base = (process.argv.slice(2).find((a) => a.startsWith("http")) || ORIGIN).replace(/\/$/, "");
const get = (path, redirect = "manual") => fetch(`${base}${path}${path.includes("?") ? "&" : "?"}check=${Date.now()}`, { redirect, headers: { "cache-control": "no-cache", "user-agent": "hithadshut-live-check" } });
const errors = [];
const xml = await (await get("/sitemap.xml")).text();
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "") || "/");
if (paths.length < 120) errors.push(`sitemap has ${paths.length} addresses`);

const queue = [...paths];
async function worker() {
  for (let p = queue.shift(); p; p = queue.shift()) {
    const r = await get(p), h = await r.text();
    if (r.status !== 200) { errors.push(`${p}: status ${r.status}`); continue; }
    if ((h.match(/<h1/g) || []).length !== 1) errors.push(`${p}: not one H1`);
    const canonical = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canonical?.replace(/\/$/, "") !== `${ORIGIN}${p === "/" ? "" : p}`) errors.push(`${p}: canonical ${canonical}`);
    const robots = (h.match(/<meta name="robots" content="([^"]*)/) || [])[1] || "";
    if (robots.includes("noindex") || !robots.includes("max-image-preview:large")) errors.push(`${p}: robots "${robots}"`);
    for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { errors.push(`${p}: JSON-LD does not parse`); } }
    if (/info@hithadshut/.test(h)) errors.push(`${p}: dead mailbox`);
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const missing = await get("/no-such-page");
const body = await missing.text();
if (missing.status !== 404 || body.length < 5000) errors.push(`/no-such-page: status ${missing.status}, ${body.length} characters. Visitors must see the not-found page`);
for (const f of ["/robots.txt", "/llms.txt"]) if ((await get(f)).status !== 200) errors.push(`${f}: not 200`);
if (process.argv.includes("--merged")) {
  const gate = readFileSync("scripts/site-gate.mjs", "utf8").match(/const MERGED = \{([\s\S]*?)\};/)[1];
  for (const [, from, to] of gate.matchAll(/"([^"]+)": "([^"]+)"/g)) {
    const r = await get(from), where = (r.headers.get("location") || "").replace(ORIGIN, "").split(/[?#]/)[0];
    if (![301, 308].includes(r.status) || where !== to) errors.push(`${from}: status ${r.status} to "${where}", expected ${to}`);
  }
}
errors.slice(0, 40).forEach((e) => console.log(`FAIL  ${e}`));
console.log(errors.length ? `\n${errors.length} problems on ${paths.length} pages` : `\nPASS  live-check, ${paths.length} pages`);
process.exit(errors.length ? 1 : 0);
