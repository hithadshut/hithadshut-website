#!/usr/bin/env node
/**
 * Acceptance gate for the growth run of 2026-12-25. Reads the prerendered HTML
 * in .next/server/app, so run `npm run build` first.
 *   node scripts/growth-gate.mjs --baseline   write the baseline (once, Phase 0)
 *   node scripts/growth-gate.mjs              all checks
 *   node scripts/growth-gate.mjs --only=N2    one check, full list
 * Exit code 0 = every check passed.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const APP = join(process.cwd(), ".next", "server", "app");
const BASE = process.env.GATE_BASELINE || "reports/growth-2026-12/baseline.json";
const ORIGIN = "https://hithadshut.co.il";
const only = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7);
const CITIES = {
  jerusalem: "ירושלים", "ramat-gan": "רמת גן", "tel-aviv": "תל אביב יפו", haifa: "חיפה",
  netanya: "נתניה", "bat-yam": "בת ים", "petah-tikva": "פתח תקוה", holon: "חולון",
  herzliya: "הרצליה", hadera: "חדרה", ashdod: "אשדוד", "beer-sheva": "באר שבע",
};
const CHECK_PAGE = "/hithadshut-ironit/bdikat-binyan";
const cityPath = (s) => `/pinui-binui/${s}`;
const PROTECTED = ["/pinui-binui", "/pinui-binui/temurot", "/pinui-binui/machshvon-temurot", "/guides/mamad-specifications-2026"];
// Title may change only here. H1 may change only on H1_MAY_CHANGE.
const TITLE_MAY_CHANGE = ["/projects", "/pinui-binui/yorshim", "/pinui-binui/eravut", "/pinui-binui/yazam", "/pinui-binui/yorshim-mechira", "/guides/mamad-cost", "/guides/migun-solutions", "/madrichim/tax-meturgam-pinui-binui-2026", "/madrichim/luach-zmanim-pinui-binui-2026", "/projects/migunit-backyard-finished"];
const H1_MAY_CHANGE = ["/projects", "/madrichim/tax-meturgam-pinui-binui-2026", "/madrichim/luach-zmanim-pinui-binui-2026", "/projects/migunit-backyard-finished"];
const MAY_SHRINK = /^\/(madrichim\/|projects|hashvaa\/migun-vs-pinui$)/;
const LOW_LINK_OK = /^\/(press|privacy|terms|accessibility|contact|projects\/.+|services\/(private-construction|renovations|extensions))$/;
const VISUAL_PAGES = ["/", "/hithadshut-ironit", "/hithadshut-ironit/mapa", CHECK_PAGE, "/pinui-binui", "/pinui-binui/temurot", "/pinui-binui/chok-67", "/pinui-binui/sarvan", "/pinui-binui/yazam", "/pinui-binui/kshishim", "/pinui-binui/mechirat-dira", "/chalufat-shaked", "/memad", ...Object.keys(CITIES).map(cityPath)];
const FALSE_CLAIMS = [
  [/ניתוח 200\+/, "invented sample of 200+ projects"],
  [/52,000%/, "invented return on investment"],
  [/ב-90% מההסכמים/, "invented share of agreements"],
  [/חוק מס רכישה/, "there is no such law, it is חוק מיסוי מקרקעין"],
  [/חוק הסכמים מסחריים/, "there is no such law"],
  [/mst-2026|גילוי דעת 4-2024/, "unverified tax paper number"],
  [/65,652|5,471/, "outdated rent-income ceiling"],
  [/פטור[^.]{0,60}ממע״מ/, "unverified VAT exemption"],
  [/80-150 אלף|80,000-150,000|280-450 אלף|160-450 אלף/, "price that contradicts pricing.ts"],
  [/מחיר ממ״ד 2026: 120,000/, "price in the title contradicts pricing.ts"],
  [/תקן פיקוד העורף 4422|קונסטרוקטיבי[^.]{0,20}לפי תקן 4422/, "ת״י 4422 covers doors, windows and steel items, not the walls"],
  [/(דלת|חלון)[^.]{0,25}(הדף)?[^.]{0,12}תקן 4570/, "ת״י 4570 covers ventilation and filtration, not the door"],
  [/תכניות החלות\s*(?:[^.]{0,60})תמ״א 38/, "TAMA 38 listed as a plan in force"],
  [/בוצע על ידי הצוות שלנו|פרויקט(ים)? שביצענו|פרויקט של התחדשות/, "photos are ADRK's work"],
];

if (!existsSync(APP)) { console.error("No build output. Run npm run build first."); process.exit(2); }
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? walk(join(d, f.name)) : f.name.endsWith(".html") ? [join(d, f.name)] : []);
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const text = (h) => decode(h.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (h, re) => decode((h.match(re) || [])[1] || "");
const norm = (s) => s.replace(/["'״׳`]/g, "").replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").trim();
const hrefs = (h) => [...h.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => decode(m[1]));
const local = (h) => h.replace(ORIGIN, "").split(/[?#]/)[0].replace(/\/$/, "") || "/";

const pages = new Map();
for (const f of walk(APP)) {
  let p = "/" + relative(APP, f).replace(/\\/g, "/").replace(/\.html$/, "");
  if (p === "/index") p = "/";
  if (/^\/(_|admin)/.test(p)) continue;
  const html = readFileSync(f, "utf8");
  const main = (html.match(/<main[\s\S]*<\/main>/) || [""])[0];
  pages.set(p, {
    html, main, mainText: text(main),
    title: attr(html, /<title>([^<]*)/), desc: attr(html, /<meta name="description" content="([^"]*)/),
    noindex: /<meta name="robots" content="[^"]*noindex/.test(html),
    h1: text((html.match(/<h1[\s\S]*?<\/h1>/) || [""])[0]),
  });
}
const sm = join(APP, "sitemap.xml.body");
const sitemap = new Set(existsSync(sm) ? [...readFileSync(sm, "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => local(m[1])) : []);
const indexable = [...pages].filter(([, v]) => !v.noindex);
const words = (v) => v.mainText.split(" ").length;
const inbound = new Map();
for (const [q, v] of indexable) for (const t of new Set(hrefs(v.main).filter((h) => h.startsWith("/") || h.startsWith(ORIGIN)).map(local)))
  if (t !== q) inbound.set(t, (inbound.get(t) || 0) + 1);

if (process.argv.includes("--baseline")) {
  mkdirSync(dirname(BASE), { recursive: true });
  writeFileSync(BASE, JSON.stringify(Object.fromEntries(indexable.map(([p, v]) => [p, { title: v.title, h1: v.h1, words: words(v) }])), null, 1));
  console.log(`baseline: ${indexable.length} indexable pages written to ${BASE}`);
  process.exit(0);
}

const data = JSON.parse(readFileSync("src/data/urban-renewal.json", "utf8"));
const ofCity = (s) => data.compounds.filter((c) => c.city === CITIES[s]);
const shingles = (t) => { const w = norm(t).split(" "); const s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(" ")); return s; };

const checks = {
  N1_city_pages() {
    const e = [];
    for (const s of Object.keys(CITIES)) {
      const p = cityPath(s), v = pages.get(p);
      if (!v) { e.push(`${p}: missing`); continue; }
      if (v.noindex) e.push(`${p}: noindex`);
      if (!sitemap.has(p)) e.push(`${p}: not in sitemap`);
      if (v.title.length > 60) e.push(`${p}: title ${v.title.length}`);
      if (v.desc.length < 110 || v.desc.length > 165) e.push(`${p}: description ${v.desc.length}`);
      const list = ofCity(s), t = norm(v.mainText);
      if (!t.includes(String(list.length))) e.push(`${p}: compound count ${list.length} not on page`);
      const lost = list.filter((c) => !t.includes(norm(c.name)));
      if (lost.length) e.push(`${p}: ${lost.length} compounds missing from the HTML, first: ${lost[0].name}`);
      const links = hrefs(v.main);
      if (!links.some((h) => h.includes("data.gov.il"))) e.push(`${p}: no link to data.gov.il`);
      if (links.filter((h) => h.includes("govmap.gov.il")).length < list.length) e.push(`${p}: map links missing`);
      if (!links.some((h) => h.endsWith("/about#eich-anachnu-marvichim"))) e.push(`${p}: no revenue disclosure`);
    }
    return e;
  },
  N2_city_pages_differ() {
    const e = [], sets = Object.keys(CITIES).filter((s) => pages.has(cityPath(s))).map((s) => [s, shingles(pages.get(cityPath(s)).mainText)]);
    if (sets.length !== 12) return [`${sets.length} of 12 city pages exist`];
    for (const [s, a] of sets) {
      const others = new Set(sets.filter(([o]) => o !== s).flatMap(([, b]) => [...b]));
      const share = [...a].filter((x) => others.has(x)).length / a.size;
      if (share > 0.65) e.push(`${cityPath(s)}: ${(share * 100).toFixed(0)}% of the text repeats on other city pages (max 65%)`);
    }
    return e;
  },
  N3_real_map() {
    const v = pages.get("/hithadshut-ironit/mapa"); if (!v) return ["map page missing"];
    const n = (v.main.match(/data-map-city="/g) || []).length, cities = new Set(data.compounds.map((c) => c.city)).size, e = [];
    if (n !== cities) e.push(`map shows ${n} places, data has ${cities}`);
    const l = new Set(hrefs(v.main).map(local));
    for (const s of Object.keys(CITIES)) if (!l.has(cityPath(s))) e.push(`no link to ${cityPath(s)}`);
    return e;
  },
  N4_building_check() {
    const v = pages.get(CHECK_PAGE), e = []; if (!v) return [`${CHECK_PAGE}: missing`];
    if (!sitemap.has(CHECK_PAGE)) e.push("not in sitemap");
    if (words(v) < 500) e.push(`${words(v)} words < 500`);
    if (!/<form/.test(v.main)) e.push("no form");
    if ((inbound.get(CHECK_PAGE) || 0) < 10) e.push(`${inbound.get(CHECK_PAGE) || 0} pages link here, need 10`);
    if (!/<form[^>]*action="\/hithadshut-ironit\/bdikat-binyan"/.test(pages.get("/").main)) e.push("homepage hero has no form that opens the check");
    return e;
  },
  N5_false_claims() {
    const e = [];
    for (const [p, v] of pages) for (const [re, why] of FALSE_CLAIMS) if (re.test(v.title + " " + v.desc + " " + v.mainText)) e.push(`${p}: ${why}`);
    const tax = pages.get("/madrichim/tax-meturgam-pinui-binui-2026");
    if (tax && !/49כב/.test(tax.mainText)) e.push("tax guide does not cite סעיף 49כב");
    return e;
  },
  N6_inbound_links() {
    return indexable.filter(([p]) => p !== "/" && sitemap.has(p)).map(([p]) => [p, inbound.get(p) || 0, LOW_LINK_OK.test(p) ? 1 : 3])
      .filter(([, n, min]) => n < min).map(([p, n, min]) => `${p}: ${n} inbound links from page bodies, need ${min}`);
  },
  N7_titles() {
    return indexable.filter(([p, v]) => !PROTECTED.includes(p) && v.title.length > 62).map(([p, v]) => `${p}: title ${v.title.length} > 62`);
  },
  N8_visuals() {
    const e = [];
    for (const p of VISUAL_PAGES) {
      const v = pages.get(p); if (!v) { e.push(`${p}: missing`); continue; }
      const imgs = [...v.main.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
      const ok = imgs.filter((t) => (attr(t, /alt="([^"]*)"/).length >= 20) && /width="\d+"/.test(t) && /height="\d+"/.test(t));
      if (!ok.length) e.push(`${p}: no content image with alt of 20+ characters and fixed size`);
    }
    return e;
  },
  N9_photo_credit() {
    return [...pages].filter(([, v]) => /projects(%2F|\/)[a-z-]+\.jpg/.test(v.main) && !v.mainText.includes("ע.ד.ר.כ")).map(([p]) => `${p}: ADRK photo without credit`);
  },
  N10_nothing_lost() {
    if (!existsSync(BASE)) return [`${BASE} missing, run --baseline in Phase 0`];
    const b = JSON.parse(readFileSync(BASE, "utf8")), e = [];
    for (const [p, o] of Object.entries(b)) {
      const v = pages.get(p);
      if (!v) { e.push(`${p}: page is gone`); continue; }
      if (v.noindex) e.push(`${p}: became noindex`);
      if (v.title !== o.title && !TITLE_MAY_CHANGE.includes(p)) e.push(`${p}: title changed`);
      if (v.h1 !== o.h1 && !H1_MAY_CHANGE.includes(p)) e.push(`${p}: h1 changed`);
      const min = PROTECTED.includes(p) ? 0.93 : MAY_SHRINK.test(p) ? 0.3 : 0.85;
      if (words(v) < o.words * min) e.push(`${p}: ${o.words} words became ${words(v)}`);
    }
    return e;
  },
  N11_page_weight() {
    return [...pages].filter(([, v]) => v.html.length > 600 * 1024).map(([p, v]) => `${p}: HTML ${Math.round(v.html.length / 1024)} KB > 600`);
  },
  N12_no_dashes() {
    return [...Object.keys(CITIES).map(cityPath), CHECK_PAGE].filter((p) => /[\u2013\u2014]/.test(pages.get(p)?.mainText || "")).map((p) => `${p}: en dash or em dash in the text`);
  },
};

let failed = 0;
for (const [name, fn] of Object.entries(checks)) {
  if (only && !name.startsWith(only + "_")) continue;
  const e = fn();
  if (e.length) failed++;
  console.log(`${e.length ? "FAIL" : "PASS"}  ${name}${e.length ? `  (${e.length})` : ""}`);
  e.slice(0, only ? 500 : 6).forEach((x) => console.log(`        ${x}`));
}
console.log(`\npages ${pages.size}, indexable ${indexable.length}, sitemap ${sitemap.size}`);
process.exit(failed ? 1 : 0);
