#!/usr/bin/env node
/**
 * Acceptance gate for prompts/2026-12-25-urban-renewal.md.
 * Reads the prerendered HTML in .next/server/app, so run `npm run build` first.
 * Usage: node scripts/urban-gate.mjs            all checks
 *        node scripts/urban-gate.mjs --only=G2  one check
 * Exit code 0 = every check passed.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const APP = join(process.cwd(), ".next", "server", "app");
const ORIGIN = "https://hithadshut.co.il";
const ADRK = "adrk.co.il/mamad-takni";
const GMAIL = "hithadshutyazmut@gmail.com";
const DISCLOSURE = "/about#eich-anachnu-marvichim";
const only = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7);

const NEW_PAGES = { "/hithadshut-ironit": 1500, "/hithadshut-ironit/mapa": 800, "/memad": 1200, "/yazamim": 800 };
const PRIORITY = ["/", "/pinui-binui", "/pinui-binui/temurot", "/chalufat-shaked", "/tama-38", ...Object.keys(NEW_PAGES)];
const MAMAD = /^\/(memad(\/.*)?|guides\/.+|services\/(building-mamad|room-reinforcement|prefab-mamad)|compare\/(mamad-|katlan-).*|madrichim\/(tosefet-mamad-binyan-kayam|matey-shipur-migun-adif))$/;
const URBAN = /^\/(pinui-binui|tama-38|chalufat-shaked|hithadshut-ironit)(\/.*)?$/;
const FORBIDDEN = [
  [/לא בשביל היזם/, "independence claim that contradicts the revenue model"],
  [/אנחנו לא יזם/, "'we are not a developer' claim"],
  [/פוקעת|תפקע/, "TAMA 38 expiry in present or future tense"],
  [/שקד[^.<]{0,160}80%|80%[^.<]{0,160}שקד/, "80% consent next to Shaked"],
  [/אופק מזור|3246290|054-?671|546712130/, "personal name, licence or private phone"],
  [/info@hithadshut\.co\.il/, "inactive address info@ shown in public HTML"],
];

if (!existsSync(APP)) { console.error("No build output. Run npm run build first."); process.exit(2); }

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? walk(join(d, f.name)) : f.name.endsWith(".html") ? [join(d, f.name)] : []);
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const text = (h) => decode(h.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (h, re) => decode((h.match(re) || [])[1] || "");

const pages = new Map();
for (const f of walk(APP)) {
  let p = "/" + relative(APP, f).replace(/\\/g, "/").replace(/\.html$/, "");
  if (p === "/index") p = "/";
  if (/^\/(_|admin)/.test(p)) continue;
  const html = readFileSync(f, "utf8");
  const main = (html.match(/<main[\s\S]*<\/main>/) || [""])[0];
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  pages.set(p, {
    html, main, ld, mainText: text(main), allText: text(html) + " " + ld.join(" "),
    title: attr(html, /<title>([^<]*)/), desc: attr(html, /<meta name="description" content="([^"]*)/),
    canonical: attr(html, /<link rel="canonical" href="([^"]*)/),
    noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    h1: (html.match(/<h1[\s\S]*?<\/h1>/g) || []),
    links: (h) => [...h.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => decode(m[1])),
  });
}
const sm = join(APP, "sitemap.xml.body");
const sitemap = new Set(existsSync(sm) ? [...readFileSync(sm, "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "").replace(/\/$/, "") || "/") : []);
const indexable = [...pages].filter(([, v]) => !v.noindex);

const checks = {
  G1_head_basics() {
    const e = [];
    for (const [p, v] of indexable) {
      if (v.h1.length !== 1) e.push(`${p}: ${v.h1.length} h1`);
      if ((v.title.match(/התחדשות בינוי ויזמות/g) || []).length > 1) e.push(`${p}: brand twice in title`);
      if (v.canonical.replace(/\/$/, "") !== (ORIGIN + p).replace(/\/$/, "")) e.push(`${p}: canonical ${v.canonical}`);
      const max = PRIORITY.includes(p) ? 60 : 75;
      if (v.title.length > max) e.push(`${p}: title ${v.title.length} > ${max}`);
      if (PRIORITY.includes(p) && (v.desc.length < 110 || v.desc.length > 165)) e.push(`${p}: description ${v.desc.length}`);
    }
    return e;
  },
  G2_forbidden_claims() {
    const e = [];
    for (const [p, v] of pages) for (const [re, why] of FORBIDDEN) if (re.test(v.allText)) e.push(`${p}: ${why}`);
    return e;
  },
  G3_new_pages() {
    const e = [];
    for (const [p, min] of Object.entries(NEW_PAGES)) {
      const v = pages.get(p);
      if (!v) { e.push(`${p}: missing`); continue; }
      const w = v.mainText.split(" ").length;
      if (w < min) e.push(`${p}: ${w} words < ${min}`);
      if (v.noindex) e.push(`${p}: noindex`);
      if (!sitemap.has(p)) e.push(`${p}: not in sitemap`);
      const inbound = [...pages].filter(([q, x]) => q !== p && x.links(x.main).some((h) => h.replace(ORIGIN, "").split(/[?#]/)[0] === p)).length;
      if (inbound < 3) e.push(`${p}: ${inbound} inbound links from page bodies, need 3`);
    }
    return e;
  },
  G4_area_index_policy() {
    const pairs = [...pages].filter(([p]) => /^\/areas\/[^/]+\/[^/]+$/.test(p));
    const no = pairs.filter(([, v]) => v.noindex);
    const e = [];
    if (no.length !== 73 || pairs.length - no.length !== 11) e.push(`pairs noindex ${no.length} (want 73), indexable ${pairs.length - no.length} (want 11)`);
    for (const [p, v] of pages) if (v.noindex && sitemap.has(p)) e.push(`${p}: noindex but in sitemap`);
    return e;
  },
  G5_mamad_to_adrk() {
    return indexable.filter(([p, v]) => MAMAD.test(p) && !v.links(v.main).some((h) => h.includes(ADRK))).map(([p]) => `${p}: no link to ${ADRK}`);
  },
  G6_internal_links() {
    const cfg = readFileSync("next.config.ts", "utf8");
    const redirects = [...cfg.matchAll(/source:\s*"([^"]+)"/g)].map((m) => m[1]);
    const e = new Set();
    for (const [p, v] of pages) for (const h of v.links(v.html)) {
      const u = h.replace(ORIGIN, "");
      if (!u.startsWith("/") || u.startsWith("//")) continue;
      const path = u.split(/[?#]/)[0].replace(/\/$/, "") || "/";
      if (pages.has(path)) continue;
      if (redirects.includes(path)) { e.add(`${p} links to redirected ${path}`); continue; }
      if (existsSync(join("public", decodeURIComponent(path))) || /^\/(sitemap\.xml|llms\.txt|robots\.txt)$/.test(path)) continue;
      e.add(`${p} links to missing ${path}`);
    }
    return [...e];
  },
  G7_h1_visible_without_animation() {
    return indexable.filter(([, v]) => v.h1.some((h) => /class="[^"]*hero-in/.test(h))).map(([p]) => `${p}: h1 starts transparent (hero-in)`);
  },
  G8_revenue_disclosure() {
    const e = indexable.filter(([p, v]) => URBAN.test(p) && !v.links(v.main).some((h) => h.endsWith(DISCLOSURE))).map(([p]) => `${p}: no link to ${DISCLOSURE}`);
    if (!/id="eich-anachnu-marvichim"/.test(pages.get("/about")?.html || "")) e.push("/about: disclosure section id missing");
    return e;
  },
  G9_schema() {
    const e = [];
    for (const [p, v] of indexable) for (const raw of v.ld) {
      let j; try { j = JSON.parse(raw); } catch { e.push(`${p}: invalid JSON-LD`); continue; }
      for (const n of [j].flat()) if (n["@type"] === "FAQPage") for (const q of n.mainEntity || []) {
        if (!v.mainText.includes(String(q.name).replace(/\s+/g, " ").trim())) e.push(`${p}: FAQ in schema but not visible: ${q.name}`);
      }
    }
    return e;
  },
  G10_lead_email() {
    const r = readFileSync("src/app/api/lead/route.ts", "utf8"); const s = readFileSync("src/lib/site.ts", "utf8");
    const e = [];
    if (!r.includes("LEAD_TO_EMAIL")) e.push("route.ts does not read LEAD_TO_EMAIL");
    if (!(r + s).includes(GMAIL)) e.push(`default inbox ${GMAIL} not set`);
    if (/to:\s*\[site\.email\]/.test(r)) e.push("route.ts still sends to site.email");
    return e;
  },
};

let failed = 0;
for (const [name, fn] of Object.entries(checks)) {
  if (only && !name.startsWith(only + "_")) continue;
  const e = fn();
  if (e.length) failed++;
  console.log(`${e.length ? "FAIL" : "PASS"}  ${name}${e.length ? `  (${e.length})` : ""}`);
  e.slice(0, only ? 500 : 5).forEach((x) => console.log(`        ${x}`));
}
console.log(`\npages ${pages.size}, indexable ${indexable.length}, sitemap ${sitemap.size}`);
process.exit(failed ? 1 : 0);
