#!/usr/bin/env node
/**
 * Acceptance gate of the site. Reads the prerendered HTML in .next/server/app,
 * so run `npm run build` first.
 *   node scripts/site-gate.mjs --baseline   write the baseline (once, from master, before any change)
 *   node scripts/site-gate.mjs              all checks
 *   node scripts/site-gate.mjs --only=S13   one check, full list
 * Exit code 0 = every check passed.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";

const APP = join(process.cwd(), ".next", "server", "app");
const BASE = process.env.GATE_BASELINE || "reports/site-2026-12/baseline.json";
const ORIGIN = "https://hithadshut.co.il";
const only = (process.argv.find((a) => a.startsWith("--only=")) || "").slice(7);

const CITIES = {
  jerusalem: "ירושלים", "ramat-gan": "רמת גן", "tel-aviv": "תל אביב יפו", haifa: "חיפה", netanya: "נתניה", "bat-yam": "בת ים",
  "petah-tikva": "פתח תקוה", holon: "חולון", herzliya: "הרצליה", givatayim: "גבעתים", hadera: "חדרה", "rishon-lezion": "ראשון לציון",
  ashdod: "אשדוד", "kiryat-ono": "קרית אונו", ramla: "רמלה", rehovot: "רחובות", yavne: "יבנה", "beer-sheva": "באר שבע",
};
/** Pages without clicks that repeat another page. Each one becomes a permanent redirect to the page that owns the question. */
const MERGED = {
  "/madrichim/10-shealot-le-yazam": "/pinui-binui/yazam",
  "/madrichim/sheelot-shalemot-leyazam-pinui-binui": "/pinui-binui/yazam",
  "/madrichim/hashvaa-yazamim-mobililim-2026": "/pinui-binui/yazam",
  "/madrichim/zechut-baalut-vs-zechut-yorshim": "/pinui-binui/yorshim",
  "/pinui-binui/yorshim-mechira": "/pinui-binui/yorshim",
  "/madrichim/mechirat-dira-beyerusha": "/pinui-binui/yorshim",
  "/tama-38/pkia-2026": "/tama-38",
  "/madrichim/sof-tama-38-ma-laasot": "/tama-38",
  "/madrichim/eravut-bankait-vs-chok-mehor": "/pinui-binui/eravut",
  "/madrichim/luach-zmanim-pinui-binui-2026": "/pinui-binui",
};
const CHECK_PAGE = "/hithadshut-ironit/bdikat-binyan", CALC = "/pinui-binui/machshvon-temurot";
const cityPath = (s) => `/pinui-binui/${s}`;
const cityPages = Object.keys(CITIES).map(cityPath);
const PROTECTED = ["/pinui-binui", "/pinui-binui/temurot", CALC, "/guides/mamad-specifications-2026"];
/** Clicks in the last three months: no change of title or H1, and no loss of text. */
const EARNING = [...PROTECTED, "/guides/home-front-command-approval", "/memad/tat-karkai", "/services/room-reinforcement", "/areas/nahariya", "/areas/rishon-lezion", "/pinui-binui/chok-67"];
const TITLE_MAY_CHANGE = ["/mechira", "/mechira/binyan-shalem", "/pinui-binui/diur-mugan", "/pinui-binui/yorshim", "/pinui-binui/yazam", "/tama-38", "/pinui-binui/eravut", "/compare/mamad-vs-miggun-vs-migunit"];
const H1_MAY_CHANGE = ["/pinui-binui/yorshim", "/tama-38", "/hithadshut-ironit/bdikat-binyan"];
const LONG_META_OK = ["/guides/mamad-specifications-2026"];
const MAY_SHRINK = /^\/areas(\/|$)/;
const LOW_LINK_OK = /^\/(press|privacy|terms|accessibility|contact|projects\/.+|services\/(private-construction|renovations|extensions))$/;
const VISUAL_PAGES = ["/", "/hithadshut-ironit", "/hithadshut-ironit/mapa", CHECK_PAGE, "/pinui-binui", "/pinui-binui/temurot", "/pinui-binui/chok-67", "/pinui-binui/sarvan", "/pinui-binui/yazam", "/pinui-binui/kshishim", "/pinui-binui/mechirat-dira", "/pinui-binui/eravut", "/pinui-binui/yorshim", "/tama-38", "/mechira", "/chalufat-shaked", "/memad", ...cityPages];
const FALSE_CLAIMS = [
  [/ניתוח 200\+|52,000%|ב-90% מההסכמים/, "invented number"],
  [/חוק מס רכישה|חוק הסכמים מסחריים/, "there is no such law"],
  [/mst-2026|גילוי דעת 4-2024/, "unverified tax paper number"],
  [/65,652|5,471/, "outdated rent-income ceiling"],
  [/פטור[^.]{0,60}ממע״מ/, "unverified VAT exemption"],
  [/80-150 אלף|80,000-150,000|280-450 אלף|160-450 אלף|מחיר ממ״ד 2026: 120,000/, "price that contradicts pricing.ts"],
  [/תקן פיקוד העורף 4422|קונסטרוקטיבי[^.]{0,20}לפי תקן 4422/, "ת״י 4422 covers doors, windows and steel items, not the walls"],
  [/(דלת|חלון)[^.]{0,25}(הדף)?[^.]{0,12}תקן 4570/, "ת״י 4570 covers ventilation and filtration, not the door"],
  [/תכניות החלות\s*(?:[^.]{0,60})תמ״א 38/, "TAMA 38 listed as a plan in force"],
  [/בוצע על ידי הצוות שלנו|פרויקט(ים)? שביצענו|פרויקט של התחדשות|התחדשות (מבצעת|בונה) [^.]{0,20}ממ״ד/, "building work is done by ADRK"],
  [/אנחנו לא יזם|אנחנו לא היזם|עובדים בשבילכם ולא|ליווי אובייקטיבי/, "contradicts how the company earns"],
  [/info@hithadshut/, "dead mailbox"],
  [/מקום ראשון בגוגל|מספר 1 בישראל|(?<!לא )מובטח/, "promise without proof"],
];

if (!existsSync(APP)) { console.error("No build output. Run npm run build first."); process.exit(2); }
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? walk(join(d, f.name)) : f.name.endsWith(".html") ? [join(d, f.name)] : []);
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const text = (h) => decode(h.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (h, re) => decode((h.match(re) || [])[1] || "");
const norm = (s) => s.replace(/["'״׳`]/g, "").replace(/[\u2013\u2014]/g, "-").replace(/\s+/g, " ").trim();
const hrefs = (h) => [...h.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => decode(m[1]));
const isLocal = (h) => h.startsWith("/") || h.startsWith(ORIGIN);
const local = (h) => h.replace(ORIGIN, "").split(/[?#]/)[0].replace(/\/$/, "") || "/";

const pages = new Map();
for (const f of walk(APP)) {
  let p = "/" + relative(APP, f).replace(/\\/g, "/").replace(/\.html$/, "");
  if (p === "/index") p = "/";
  if (/^\/(_|admin)/.test(p)) continue;
  const html = readFileSync(f, "utf8");
  const main = (html.match(/<main[\s\S]*<\/main>/) || [""])[0];
  const robots = attr(html, /<meta name="robots" content="([^"]*)/);
  pages.set(p, {
    html, main, robots, mainText: text(main), title: attr(html, /<title>([^<]*)/), desc: attr(html, /<meta name="description" content="([^"]*)/),
    noindex: robots.includes("noindex"), h1: text((html.match(/<h1[\s\S]*?<\/h1>/) || [""])[0]),
  });
}
const body = (name) => { const f = join(APP, name); return existsSync(f) ? readFileSync(f, "utf8") : ""; };
const sitemap = new Set([...body("sitemap.xml.body").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => local(m[1])));
const llms = body("llms.txt.body");
const indexable = [...pages].filter(([, v]) => !v.noindex);
const words = (v) => v.mainText.split(" ").length;
const inbound = new Map(), out = new Map();
for (const [q, v] of indexable) {
  for (const t of new Set(hrefs(v.main).filter(isLocal).map(local))) if (t !== q) inbound.set(t, (inbound.get(t) || 0) + 1);
  out.set(q, new Set(hrefs(v.html).filter(isLocal).map(local)));
}

if (process.argv.includes("--baseline")) {
  mkdirSync(dirname(BASE), { recursive: true });
  writeFileSync(BASE, JSON.stringify(Object.fromEntries(indexable.map(([p, v]) => [p, { title: v.title, h1: v.h1, words: words(v) }])), null, 1));
  console.log(`baseline: ${indexable.length} indexable pages written to ${BASE}`);
  process.exit(0);
}

const data = JSON.parse(readFileSync("src/data/urban-renewal.json", "utf8"));
const terms = JSON.parse(readFileSync("data/target-terms.json", "utf8")).pages;
const ofCity = (s) => data.compounds.filter((c) => c.city === CITIES[s]);
const shingles = (t) => { const w = norm(t).split(" "), s = new Set(); for (let i = 0; i + 5 <= w.length; i++) s.add(w.slice(i, i + 5).join(" ")); return s; };
/** Share of the five-word runs of a page that also appear on another page of the list. */
function repeated(paths, max) {
  const sets = paths.filter((p) => pages.has(p)).map((p) => [p, shingles(pages.get(p).mainText)]);
  return sets.flatMap(([p, a]) => {
    const others = new Set(sets.filter(([o]) => o !== p).flatMap(([, b]) => [...b]));
    const share = [...a].filter((x) => others.has(x)).length / a.size;
    return share > max ? [`${p}: ${(share * 100).toFixed(0)}% of the text repeats on sister pages, max ${max * 100}%`] : [];
  });
}
const jsonLd = (v) => [...v.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);

const checks = {
  S1_city_pages() {
    const e = [];
    for (const s of Object.keys(CITIES)) {
      const p = cityPath(s), v = pages.get(p);
      if (!v) { e.push(`${p}: missing`); continue; }
      if (v.noindex) e.push(`${p}: noindex`);
      if (!sitemap.has(p)) e.push(`${p}: not in sitemap`);
      const list = ofCity(s), t = norm(v.mainText), links = hrefs(v.main);
      if (list.length < 14) e.push(`${p}: ${list.length} compounds, the rule is 14`);
      if (!t.includes(String(list.length))) e.push(`${p}: compound count ${list.length} not on page`);
      const lost = list.filter((c) => !t.includes(norm(c.name)));
      if (lost.length) e.push(`${p}: ${lost.length} compounds missing from the HTML, first: ${lost[0].name}`);
      if (!links.some((h) => h.includes("data.gov.il"))) e.push(`${p}: no link to data.gov.il`);
      if (links.filter((h) => h.includes("govmap.gov.il")).length < list.length) e.push(`${p}: map links missing`);
      if (!links.some((h) => h.endsWith("/about#eich-anachnu-marvichim"))) e.push(`${p}: no revenue disclosure`);
    }
    return e;
  },
  S2_pages_differ() { return [...repeated(cityPages, 0.65), ...repeated([...pages.keys()].filter((p) => /^\/areas\/[a-z-]+$/.test(p) && !pages.get(p).noindex), 0.79)]; },
  S3_real_map() {
    const v = pages.get("/hithadshut-ironit/mapa"); if (!v) return ["map page missing"];
    const n = (v.main.match(/data-map-city="/g) || []).length, cities = new Set(data.compounds.map((c) => c.city)).size, e = [];
    if (n !== cities) e.push(`map shows ${n} places, data has ${cities}`);
    const l = new Set(hrefs(v.main).map(local));
    for (const p of cityPages) if (!l.has(p)) e.push(`no link to ${p}`);
    return e;
  },
  S4_tools() {
    const e = [], c = pages.get(CHECK_PAGE), k = pages.get(CALC);
    if (!c || !k) return ["a tool page is missing"];
    for (const [p, v] of [[CHECK_PAGE, c], [CALC, k]]) {
      const form = v.main.indexOf("<form"), h2 = v.main.indexOf("<h2");
      if (form < 0) e.push(`${p}: no form`);
      else if (h2 >= 0 && form > h2) e.push(`${p}: the tool is not on the first screen`);
      if (/type="email"/.test(v.main)) e.push(`${p}: asks for an email address`);
    }
    if ((inbound.get(CHECK_PAGE) || 0) < 10) e.push(`${inbound.get(CHECK_PAGE) || 0} pages link to the building check, need 10`);
    if (!/<form[^>]*action="\/hithadshut-ironit\/bdikat-binyan"/.test(pages.get("/").main)) e.push("the homepage has no form that opens the check");
    return e;
  },
  S5_false_claims() {
    return [...pages].flatMap(([p, v]) => FALSE_CLAIMS.filter(([re]) => re.test(`${v.title} ${v.desc} ${text(v.html)}`)).map(([, why]) => `${p}: ${why}`));
  },
  S6_links() {
    const e = indexable.filter(([p]) => p !== "/" && sitemap.has(p)).map(([p]) => [p, inbound.get(p) || 0, LOW_LINK_OK.test(p) ? 1 : 3])
      .filter(([, n, min]) => n < min).map(([p, n, min]) => `${p}: ${n} inbound links from page bodies, need ${min}`);
    const depth = new Map([["/", 0]]), queue = ["/"];
    while (queue.length) { const q = queue.shift(); for (const t of out.get(q) || []) if (out.has(t) && !depth.has(t)) { depth.set(t, depth.get(q) + 1); queue.push(t); } }
    for (const [p] of indexable) if ((depth.get(p) ?? 99) > 3) e.push(`${p}: ${depth.has(p) ? `${depth.get(p)} clicks from the homepage` : "no path from the homepage"}`);
    for (const [q, links] of out) for (const t of links) if (!pages.has(t) && !MERGED[t] && !/^\/(api|_next|images|visuals|projects\/.*\.|[a-z-]+\.(xml|txt|png|svg|ico))/.test(t) && !/\.[a-z0-9]{2,5}$/.test(t)) e.push(`${q}: broken link ${t}`);
    return e;
  },
  S7_titles() {
    const e = [], seen = new Map();
    for (const [p, v] of indexable) {
      if (seen.has(v.title)) e.push(`${p}: same title as ${seen.get(v.title)}`);
      seen.set(v.title, p);
      if (LONG_META_OK.includes(p)) continue;
      if (v.title.length > 60) e.push(`${p}: title ${v.title.length} > 60`);
      if (v.desc.length < 110 || v.desc.length > 165) e.push(`${p}: description ${v.desc.length}, need 110 to 165`);
    }
    return e;
  },
  S8_images() {
    return VISUAL_PAGES.flatMap((p) => {
      const v = pages.get(p); if (!v) return [`${p}: missing`];
      const ok = [...v.main.matchAll(/<img [^>]*>/g)].some(([t]) => attr(t, /alt="([^"]*)"/).length >= 20 && /width="\d+"/.test(t) && /height="\d+"/.test(t));
      return ok ? [] : [`${p}: no content image with alt of 20+ characters and fixed size`];
    });
  },
  S9_photo_credit() {
    return [...pages].filter(([, v]) => /projects(%2F|\/)[a-z-]+\.jpg/.test(v.main) && !v.mainText.includes("ע.ד.ר.כ")).map(([p]) => `${p}: ADRK photo without credit`);
  },
  S10_nothing_lost() {
    if (!existsSync(BASE)) return [`${BASE} missing, run --baseline on master first`];
    const e = [];
    for (const [p, o] of Object.entries(JSON.parse(readFileSync(BASE, "utf8")))) {
      if (MERGED[p]) continue;
      const v = pages.get(p);
      if (!v) { e.push(`${p}: page is gone`); continue; }
      if (v.noindex) e.push(`${p}: became noindex`);
      if (v.title !== o.title && !TITLE_MAY_CHANGE.includes(p)) e.push(`${p}: title changed`);
      if (v.h1 !== o.h1 && !H1_MAY_CHANGE.includes(p)) e.push(`${p}: h1 changed`);
      const min = EARNING.includes(p) && !MAY_SHRINK.test(p) ? 0.93 : MAY_SHRINK.test(p) ? 0.5 : 0.85;
      if (words(v) < o.words * min) e.push(`${p}: ${o.words} words became ${words(v)}`);
    }
    return e;
  },
  S11_page_weight() { return [...pages].filter(([, v]) => v.html.length > 600 * 1024).map(([p, v]) => `${p}: HTML ${Math.round(v.html.length / 1024)} KB > 600`); },
  S12_no_long_dashes() { return indexable.filter(([, v]) => /[\u2013\u2014]/.test(v.title + v.desc + v.mainText)).map(([p]) => `${p}: en dash or em dash in the text`); },
  S13_merges() {
    const m = join(process.cwd(), ".next", "routes-manifest.json"), e = [];
    const redirects = JSON.parse(readFileSync(m, "utf8")).redirects;
    for (const [from, to] of Object.entries(MERGED)) {
      const r = redirects.find((x) => x.source === from);
      if (!r) e.push(`${from}: no redirect`);
      else if (r.destination.split("#")[0] !== to || ![301, 308].includes(r.statusCode)) e.push(`${from}: ${r.statusCode} to ${r.destination}, need a permanent redirect to ${to}`);
      if (pages.has(from)) e.push(`${from}: the page still exists`);
      if (sitemap.has(from)) e.push(`${from}: still in the sitemap`);
      if (llms.includes(from)) e.push(`${from}: still in llms.txt`);
      const linking = [...out].filter(([, l]) => l.has(from)).map(([q]) => q);
      if (linking.length) e.push(`${from}: ${linking.length} pages still link to it, first ${linking[0]}`);
    }
    return e;
  },
  S14_design() {
    const e = [];
    for (const [p, v] of indexable) {
      if (!/class="[^"]*\bhero\b/.test(v.main)) e.push(`${p}: not the shared page header`);
      if ((v.main.match(/<h1/g) || []).length !== 1) e.push(`${p}: ${(v.main.match(/<h1/g) || []).length} H1`);
    }
    for (const p of ["/", "/pinui-binui", "/hithadshut-ironit", "/hithadshut-ironit/mapa", "/memad", "/tama-38", "/mechira", "/yazamim", ...cityPages]) if (!/data-scene="/.test(pages.get(p)?.main || "")) e.push(`${p}: no street or house scene`);
    return e;
  },
  S15_structured_data() {
    const e = [];
    for (const [p, v] of indexable) {
      let n = 0;
      for (const s of jsonLd(v)) { try { JSON.parse(s); } catch { e.push(`${p}: JSON-LD does not parse`); } n += (s.match(/"@type":"BreadcrumbList"/g) || []).length; }
      if (n > 1) e.push(`${p}: ${n} BreadcrumbList blocks`);
      if (/^\/areas/.test(p) && jsonLd(v).some((s) => /"@type":"(LocalBusiness|GeneralContractor|HomeAndConstructionBusiness)"/.test(s))) e.push(`${p}: LocalBusiness without an office there`);
    }
    return e;
  },
  S16_robots() { return indexable.filter(([, v]) => !v.robots.includes("max-image-preview:large")).map(([p]) => `${p}: robots meta "${v_(p)}" has no max-image-preview:large`); },
  S17_owner_terms() {
    const e = [], seen = new Map(), has = (hay, term) => term.split(" ").every((w) => norm(hay).includes(norm(w).replace(/^ב(?=[א-ת]{4})/, "")));
    for (const { path, owner } of terms) {
      if (seen.has(owner)) e.push(`${owner}: owned by ${seen.get(owner)} and ${path}`);
      seen.set(owner, path);
      const v = pages.get(path);
      if (!v) { e.push(`${path}: in target-terms.json but not on the site`); continue; }
      if (!has(v.title, owner)) e.push(`${path}: "${owner}" is not in the title`);
      if (!has(v.h1, owner)) e.push(`${path}: "${owner}" is not in the H1`);
      if (!has(v.mainText.slice(0, 1500), owner)) e.push(`${path}: "${owner}" is not in the opening`);
    }
    return e;
  },
  S18_one_company_sentence() {
    const s = (readFileSync("src/lib/site.ts", "utf8").match(/entity:\s*"([^"]+)"/) || [])[1];
    if (!s) return ["site.entity is missing"];
    return [["/", pages.get("/").mainText], ["/about", pages.get("/about").mainText], ["llms.txt", llms], ["Organization markup", jsonLd(pages.get("/about")).join("")]].filter(([, t]) => !t.includes(s)).map(([w]) => `${w}: the company sentence is missing or different`);
  },
  S19_missing_page() {
    const root = JSON.parse(readFileSync(join(process.cwd(), ".next", "routes-manifest.json"), "utf8")).dynamicRoutes.filter((r) => /^\/\[/.test(r.page)).map((r) => r.page);
    return root.map((r) => `${r}: catches every unknown address, so visitors get a blank page instead of not-found.tsx`);
  },
};
function v_(p) { return pages.get(p).robots; }

let failed = 0;
for (const [name, fn] of Object.entries(checks)) {
  if (only && !name.startsWith(only + "_")) continue;
  const e = fn();
  if (e.length) failed++;
  console.log(`${e.length ? "FAIL" : "PASS"}  ${name}${e.length ? `  (${e.length})` : ""}`);
  e.slice(0, only ? 500 : 8).forEach((x) => console.log(`        ${x}`));
}
console.log(`\npages ${pages.size}, indexable ${indexable.length}, sitemap ${sitemap.size}`);
process.exit(failed ? 1 : 0);
