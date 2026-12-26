/**
 * Draws the image files in public/visuals from the site's own data.
 *
 *   node scripts/render-visuals.mjs            all of them
 *   node scripts/render-visuals.mjs bat-yam    only names that contain "bat-yam"
 *
 * 1200x675 WebP, up to 90 KB. Run it after scripts/fetch-urban-renewal.mjs, and
 * look at every file before you commit it. Alt texts are in src/lib/visuals.ts.
 */
import { registerHooks } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/visuals");
const MAX_BYTES = 90 * 1024;

// The site's TypeScript files import with "@/" and without an extension.
registerHooks({
  resolve(spec, ctx, next) {
    const path = spec.startsWith("@/") ? join(root, "src", spec.slice(2))
      : spec.startsWith(".") && ctx.parentURL ? fileURLToPath(new URL(spec, ctx.parentURL)) : null;
    const hit = path && ["", ".ts", ".json"].map((e) => path + e).find((p) => /\.\w+$/.test(p) && existsSync(p));
    return hit ? { url: pathToFileURL(hit).href, shortCircuit: true } : next(spec, ctx);
  },
  load(url, ctx, next) {
    if (!url.endsWith(".json")) return next(url, ctx);
    return { format: "module", source: `export default ${readFileSync(fileURLToPath(url), "utf8")}`, shortCircuit: true };
  },
});
const lib = (p) => import(pathToFileURL(join(root, "src", p)).href);
const { VISUALS, cityVisual, visualCities } = await lib("lib/visuals.ts");
const { national, renewalCity } = await lib("content/renewal-cities.ts");
const { buildingShape, homesBuildings, SIGNATURES } = await lib("lib/window-grid.ts");
const { STATUS_LABEL, fmt, siteCityName } = await lib("lib/urban-renewal.ts");
const { cities } = await lib("lib/urban-renewal-stats.ts");
const { PINUI_STAGES } = await lib("lib/pinui-stages.ts");
const map = await lib("lib/renewal-map.ts");
const { SCENE_WIDTH, SCENE_HEIGHT, SPOT_VIEW, streetToday, streetAfter, house, spots } = await lib("lib/street-scene.ts");

const NAVY = "#0A1628", NAVY2 = "#14304F", GOLD = "#C8A97E", GOLD_TEXT = "#7A5E2E", LINE = "#D5DAE1";

/** One building: gold windows are lit, white ones are not. */
function building(b, cell) {
  const s = buildingShape(b, cell);
  const squares = (lit) => s.cells.filter((c) => c.lit === lit).map((c) => `M${c.x} ${c.y}h${s.size}v${s.size}h-${s.size}z`).join("");
  return `<div class="b"><svg width="${s.width}" height="${s.height}"><rect width="${s.width}" height="${s.height}" rx="5" fill="${NAVY2}"/>
    <path fill="${GOLD}" d="${squares(true)}"/><path fill="#fff" d="${squares(false)}"/></svg><strong>${b.value}</strong><span>${b.label}</span></div>`;
}
function buildings(list, height = 300) {
  const base = list.map((b) => buildingShape(b, 10));
  const cell = Math.min(56, height / (Math.max(...base.map((s) => s.height)) / 10), (1080 - list.length * 60) / (base.reduce((t, s) => t + s.width, 0) / 10));
  return `<div class="row">${list.map((b) => building(b, cell)).join("")}</div>`;
}
const legend = (lit, plain) =>
  `<p class="legend"><i style="background:${GOLD}"></i>${lit}${plain ? `<i class="w"></i>${plain}` : ""}</p>`;

/** Five rows, one for each stage. Approved stages are gold. */
function stages(f, per) {
  const rows = ["initial", "statutory", "approved", "permitted", "building"].map((k) => [STATUS_LABEL[k], f[k], !["initial", "statutory"].includes(k)]);
  const max = Math.max(...rows.map((r) => Math.ceil(r[1] / per)));
  const width = 555, rowH = 80;
  let size = 44;
  while (Math.ceil(max / Math.floor(width / size)) * size > rowH) size -= 1;
  return `<div class="stages">${rows.map(([label, n, ok]) =>
    `<div class="l">${label}</div><div class="w" style="width:${width}px">${`<i style="width:${size * 0.72}px;height:${size * 0.72}px;margin:${size * 0.14}px;background:${ok ? GOLD : "#fff"}"></i>`.repeat(n ? Math.max(1, Math.round(n / per)) : 0)}</div><div class="n">${n}</div>`).join("")}</div>
    ${legend("התוכנית אושרה", "עוד בתכנון").replace('class="legend"', 'class="legend light"')}`;
}

function mapPanel(panel, title, side) {
  const FILL = ["#fff", GOLD, NAVY2], f = map.metroFrame;
  const text = (x, y, anchor, t) => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="35" font-weight="800" fill="${NAVY}" stroke="#fff" stroke-width="7" paint-order="stroke">${t}</text>`;
  const dots = [...panel.dots].sort((a, b) => b.compounds - a.compounds).map((d) => ({ ...d, r: d.r * 1.25 }));
  const labels = dots.filter((d) => side[d.city]).map((d) => side[d.city] === "under"
    ? text(d.x, d.y + d.r + 34, "middle", siteCityName(d.city))
    : text(d.x + (side[d.city] === "right" ? d.r + 8 : -d.r - 8), d.y + 11, side[d.city] === "right" ? "start" : "end", siteCityName(d.city)));
  return `<div class="panel"><p>${title}</p><svg direction="ltr" viewBox="0 0 ${panel.width} ${panel.height}" width="246" height="500">
    ${panel === map.countryPanel ? `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" rx="6" fill="none" stroke="${GOLD_TEXT}" stroke-width="3" stroke-dasharray="9 6"/>${text(f.x - 10, f.y + f.h / 2, "end", "המרכז")}` : ""}
    ${dots.map((d) => `<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="${FILL[d.share]}" stroke="${NAVY}" stroke-width="2"/>`).join("")}${labels.join("")}</svg></div>`;
}
const topCities = cities.slice(0, 7).map((c) => `<li>${siteCityName(c.city)}<b>${c.compounds}</b></li>`).join("");

const meters = (n, label) => building({ windows: n, lit: n, cols: 5, value: `${n} מ״ר`, label }, 44);
const homes = homesBuildings(national.homes.today, national.homes.planned);

/** The street of the page heroes, before and after. */
const twoScenes = (list) => `<div class="scenes">${list.map(([t, svg]) => `<div><svg viewBox="0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}">${svg}</svg><b>${t}</b></div>`).join("")}</div>`;

const drawings = {
  rehov: ["פינוי בינוי: לפני ואחרי", twoScenes([["לפני", streetToday()], ["אחרי", streetAfter()]])],
  bayit: ["בית פרטי: לפני ואחרי ממ״ד", twoScenes([["לפני", house(false)], ["אחרי", house(true)]])],
  home: ["דירות במתחמי פינוי בינוי בישראל", buildings(homes.buildings, 270) + legend("דירות קיימות", "דירות שנוספות").replace("</p>", `<span style="margin-inline-start:36px">כל חלון: כ-${fmt(homes.per)} דירות</span></p>`)],
  ironit: ["990 מתחמים בישראל, לפי שלב".replace("990", national.n), stages(national, 10)],
  mapa: ["מתחמי פינוי בינוי, לפי עיר", `<div class="maps">${mapPanel(map.countryPanel, "כל הארץ", { "ירושלים": "under", "חיפה": "left", "באר שבע": "left", "אילת": "right" })}${mapPanel(map.metroPanel, "המרכז, בהגדלה", { "נתניה": "left", "תל אביב יפו": "left", "בת ים": "left", "פתח תקוה": "right" })}<ol>${topCities}</ol></div>`],
  check: ["כמה דירות יש בבניין?", buildings([
    { windows: 3, lit: 3, cols: 1, value: "עד 3", label: "מצטרפים לשכנים" },
    { windows: 8, lit: 8, cols: 2, value: "4 עד 23", label: "חלופת שקד" },
    { windows: 24, lit: 24, cols: 6, value: "24 ומעלה", label: "פינוי בינוי" },
  ], 260)],
  pinui: ["11 השלבים של פינוי בינוי", `<div class="axis">${[PINUI_STAGES.slice(0, 6), PINUI_STAGES.slice(6)].map((col, c) => `<ol>${col.map((s, i) => `<li><b>${c * 6 + i + 1}</b><span>${s.title}<small>${s.time}</small></span></li>`).join("")}</ol>`).join("")}</div>`],
  eravut: ["מתי כל ערבות בתוקף", (() => {
    const bar = (label, from, to) => `<div class="g"><b>${label}</b><div><i style="margin-inline-start:${from * 33.33}%;width:${(to - from) * 33.33}%"></i></div></div>`;
    return `<div class="gantt"><div class="g head"><b></b><div><span>פינוי</span><span>מסירה</span><span>רישום</span></div></div>${bar("חוק מכר, על שווי הדירה", 0, 3)}${bar("שכר דירה", 0, 2)}${bar("רישום בטאבו", 2, 3)}</div>`;
  })()],
  yorshim: ["ירשתם דירה במתחם: מה הסדר", `<ol class="steps wide tall">${["צו ירושה או צו קיום צוואה", "רישום היורשים בטאבו", "ההסכם המלא ושלב הפרויקט", "בדיקת מס, לפני שחותמים"].map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>`],
  tama: ["תמ״א 38: מה הוגש לעירייה?", `<table class="two">${[["היתר בתוקף", "ממשיכים", 1], ["בקשה שהוגשה בזמן", "ממשיכים", 1], ["הסכם, בלי בקשה", "מסלול אחר", 0], ["רק שיחות עם יזם", "מסלול אחר", 0]].map(([t, r, on]) => `<tr><th class="t">${t}</th><td><i class="${on ? "on" : ""}"></i>${r}</td></tr>`).join("")}</table>`],
  mechira: ["מה אפשר למכור", `<div class="scenes three">${[["בניין שלם", SPOT_VIEW, spots.old()], ["קרקע עם היתר", SPOT_VIEW, spots.land()], ["נחלה", "250 118 448 319", house(false)]].map(([t, v, svg]) => `<div><svg viewBox="${v}">${svg}</svg><b>${t}</b></div>`).join("")}</div>`],
  temurot: ["כמה מטרים מוסיפים לדירה", `<div class="row">${meters(15, "הצד הנמוך")}${meters(25, "הממוצע")}${meters(35, "הצד הגבוה")}</div><p class="legend"><i style="background:${GOLD}"></i>כל ריבוע הוא מ״ר אחד. הערכת שוק, מרכז הארץ</p>`],
  chok67: ["צריך 40 מתוך 60 דירות", buildings(SIGNATURES, 250) + `<p class="legend"><i style="background:${GOLD}"></i>בעלים שהסכימו. בכל בניין צריך 12 לפחות</p>`],
  sarvan: ["7 מצבים שבהם החוק מגן על המסרב", `<ol class="steps wide">${["העסקה לא כדאית", "אין דיור חלופי", "אין ערבויות", "נסיבות אישיות", "מוגבלות בלי התאמה", "גיל 70, בלי חלופה", "גיל 75, בלי בחירה"].map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>`],
  yazam: ["שלוש הצעות, אותו דף", (() => {
    // The same example as the table on /pinui-binui/yazam. Change both together.
    const rows = [["פרויקטים שנמסרו", "4", "1", "3"], ["מכתב מבנק מלווה", 1, 0, 1], ["ערבות על הדירה החדשה", 1, 0.5, 0], ["פיצוי קבוע על איחור", 1, 0, 1], ["תוספת שטח, מ״ר", "25", "20", "30"]];
    const cell = (x) => typeof x === "string" ? `<b>${x}</b>` : `<i class="${{ 1: "on", 0.5: "half", 0: "" }[x]}"></i>`;
    return `<table><tr><td></td>${["יזם א׳", "יזם ב׳", "יזם ג׳"].map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map(([t, ...v]) => `<tr><th class="t">${t}</th>${v.map((x) => `<td>${cell(x)}</td>`).join("")}</tr>`).join("")}</table><p class="legend"><i class="on" style="background:${GOLD}"></i>כן<i class="half" style="margin-inline-start:36px"></i>חלקי<i class="w"></i>לא</p>`;
  })()],
  kshishim: ["הזכויות משתנות לפי הגיל", `<div class="cards"><div><b>גיל 70 עד 74</b><p>דירה חדשה</p><p>ועוד חלופה אחת לפחות</p><strong>היזם בוחר איזו</strong></div><div class="on"><b>גיל 75 ומעלה</b><p>דירה חדשה, או:</p><p>בית הורים, דירה אחרת, או כסף לדירה</p><strong>אתם בוחרים</strong></div></div>`],
  mechiratDira: ["הוודאות עולה עם השלבים", buildings([
    { windows: 24, lit: 8, cols: 4, value: "יזם נבחר", label: "יש הסכם" },
    { windows: 24, lit: 16, cols: 4, value: "תוכנית אושרה", label: "ידוע כמה בונים" },
    { windows: 24, lit: 24, cols: 4, value: "יש היתר", label: "אפשר לבנות" },
  ], 280) + `<p class="legend"><i style="background:${GOLD}"></i>כל שתי קומות זהב הן שלב שהושלם</p>`],
  shaked: ["חלופת שקד: עד פי 4 מהשטח", buildings([
    { windows: 8, lit: 8, cols: 4, value: "100%", label: "הבניין היום" },
    { windows: 32, lit: 8, cols: 4, value: "עד 400%", label: "בהריסה ובנייה" },
  ], 330) + legend("השטח הקיים", "מה שאפשר להוסיף")],
  memad: ["מה הופך חדר לממ״ד", `<div class="plan"><svg viewBox="50 25 380 370" height="470">
    <rect x="70" y="60" width="340" height="280" fill="${NAVY2}"/><rect x="104" y="94" width="272" height="212" fill="#fff"/>
    <rect x="190" y="60" width="100" height="34" fill="#fff"/><rect x="190" y="60" width="100" height="10" fill="${GOLD_TEXT}"/><rect x="190" y="80" width="100" height="5" fill="#8FB3D9"/>
    <rect x="286" y="306" width="66" height="34" fill="#fff"/><path d="M352 340 V384" stroke="${GOLD_TEXT}" stroke-width="9" stroke-linecap="round"/>
    <rect x="112" y="102" width="46" height="34" rx="4" fill="#6B7280"/><path d="M120 112H150M120 119H150M120 126H150" stroke="#fff" stroke-width="2"/>
    ${[[87, 200], [240, 46], [386, 362], [184, 142], [250, 222]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="20" fill="${GOLD}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25" font-weight="900" fill="${NAVY}">${i + 1}</text>`).join("")}</svg>
    <ol>${["קירות בטון מזוין", "חלון הדף", "דלת הדף", "מערכת סינון", "9 מ״ר לפחות"].map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol></div>`],
};

const jobs = [
  ...Object.entries(VISUALS).map(([k, v]) => ({ src: v.src, draw: drawings[k], key: k })),
  ...visualCities.map((slug) => {
    const c = renewalCity(slug);
    return { src: cityVisual(slug).src, key: slug, draw: [`פינוי בינוי ב${c.name}: ${c.f.n} מתחמים`, stages(c.f, 1)] };
  }),
].filter((j) => !process.argv[2] || j.src.includes(process.argv[2]));
for (const j of jobs) if (!j.draw) throw new Error(`render-visuals: no drawing for "${j.key}"`);

const css = `*{box-sizing:border-box;margin:0;padding:0}body{width:1200px;height:675px;background:#fff;color:${NAVY};font-family:Heebo;direction:rtl;display:flex;flex-direction:column;overflow:hidden}
h1{background:${NAVY};color:#fff;font-size:52px;font-weight:900;line-height:1;padding:28px 56px;display:flex;justify-content:space-between;align-items:center}
h1 small{font-size:28px;font-weight:700;color:${GOLD}}
main{flex:1;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:14px 56px;min-height:0}
.row{display:flex;justify-content:space-evenly;align-items:flex-end}.b{display:flex;flex-direction:column;align-items:center;text-align:center}
.b strong{font-size:48px;font-weight:900;line-height:1.1;margin-top:14px}.b span{font-size:36px;font-weight:500;line-height:1.2}
.legend{font-size:32px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:14px}.legend i{width:30px;height:30px;border:3px solid ${NAVY2}}.legend i.w{background:#fff;margin-inline-start:36px}
.stages{display:grid;grid-template-columns:1fr auto 110px;row-gap:8px;align-items:center}.stages .l{font-size:31px;font-weight:700;line-height:1.1}.stages .w{background:${NAVY2};border-radius:6px;display:flex;flex-wrap:wrap;align-content:center;height:84px;padding:0 8px;box-sizing:content-box}.stages .w i{display:block}.stages .n{font-size:46px;font-weight:900;text-align:center}
.steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:16px 20px}.steps li{display:flex;align-items:center;gap:16px;font-size:36px;font-weight:700;line-height:1.1;border:3px solid ${LINE};border-radius:12px;padding:14px 16px;min-height:104px}.steps.wide{grid-template-columns:repeat(2,1fr)}
.steps b,.plan b{flex:none;width:58px;height:58px;border-radius:8px;background:${GOLD};color:${NAVY};font-size:36px;font-weight:900;display:flex;align-items:center;justify-content:center}.steps li.on{background:${NAVY2};color:#fff;border-color:${NAVY2}}
table{border-collapse:collapse;width:100%}th{font-size:38px;font-weight:800;padding:8px}th.t{text-align:start;font-size:36px;font-weight:700}td{text-align:center;padding:7px}tr+tr{border-top:3px solid ${LINE}}td i{display:inline-block;width:50px;height:50px;border:5px solid ${NAVY2};background:#fff;vertical-align:middle}td i.on{background:${GOLD}}i.half{background:linear-gradient(to top,${GOLD} 50%,#fff 50%)!important}td b{font-size:44px;font-weight:900;line-height:50px}
.cards{display:grid;grid-template-columns:1fr 1fr;gap:32px}.cards>div{border:4px solid ${LINE};border-radius:16px;padding:30px 32px;font-size:40px;line-height:1.25;font-weight:500;display:flex;flex-direction:column;gap:14px;min-height:420px}.cards b{font-size:50px;font-weight:900}.cards strong{margin-top:auto;font-size:46px;font-weight:900;color:${GOLD_TEXT}}.cards .on{background:${NAVY2};color:#fff;border-color:${NAVY2}}.cards .on strong{color:${GOLD}}
.axis{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:start}.axis ol{list-style:none;position:relative}.axis ol::before{content:"";position:absolute;inset-block:40px;inset-inline-start:26px;width:6px;background:${GOLD}}
.axis li{display:flex;align-items:center;gap:20px;height:88px;position:relative}.axis b{flex:none;width:58px;height:58px;border-radius:8px;background:${NAVY2};color:#fff;font-size:34px;font-weight:900;display:flex;align-items:center;justify-content:center}.axis span{font-size:36px;font-weight:800;line-height:1.1}.axis small{display:block;font-size:29px;font-weight:500;color:${GOLD_TEXT}}
.maps{display:flex;justify-content:space-between;align-items:center;padding-inline:70px 0}.maps ol{list-style:none;width:300px}.maps li{display:flex;justify-content:space-between;font-size:36px;font-weight:700;line-height:1.2;padding:10px 0;border-top:3px solid ${LINE}}.maps b{font-weight:900}.panel{text-align:center}.panel p{font-size:32px;font-weight:800;line-height:1;margin-bottom:6px}.panel svg{overflow:visible}
.scenes{overflow:hidden;display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-inline:-28px}.scenes svg{display:block;width:100%;background:#DCE9F2;border-radius:12px}.scenes b{display:block;text-align:center;font-size:52px;font-weight:900;line-height:1;margin-top:26px}
.scenes.three{grid-template-columns:repeat(3,1fr)}.scenes.three b{font-size:44px}
.gantt{display:grid;gap:30px}.g{display:grid;grid-template-columns:400px 1fr;gap:24px;align-items:center}.g>b{font-size:38px;font-weight:800;line-height:1.1}.g>div{background:${LINE};border-radius:10px;height:72px;overflow:hidden}.g i{display:block;height:72px;background:${GOLD}}.g.head>div{background:none;height:46px;position:relative;font-size:38px;font-weight:900;line-height:1.1}.g.head span{position:absolute;inset-inline-start:0}.g.head span:nth-child(2){inset-inline-start:66.66%;transform:translateX(50%)}.g.head span:nth-child(3){inset-inline:auto 0}
.steps.tall li{min-height:190px;font-size:44px;padding:20px 28px}
.two th.t{font-size:46px;font-weight:800;padding:22px 8px}.two td{text-align:start;font-size:46px;font-weight:900}.two td i{margin-inline-end:20px;vertical-align:-10px}
.plan{display:flex;align-items:center;justify-content:space-between}.plan ol{list-style:none;display:grid;gap:20px;font-size:46px;font-weight:800}.plan li{display:flex;align-items:center;gap:22px}`;

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Heebo:wght@500;700;800;900&display=block"><style>${css}</style><body></body>`, { waitUntil: "networkidle" });
const encoder = await browser.newPage();
let failed = 0;
for (const { src, draw: [title, body] } of jobs) {
  await page.evaluate(([t, b]) => { document.body.innerHTML = `<h1><span>${t}</span><small>hithadshut.co.il</small></h1><main>${b}</main>`; return document.fonts.ready; }, [title, body]);
  const cut = await page.evaluate(() => {
    if (!document.fonts.check("900 20px Heebo", "א")) return "Heebo did not load";
    const m = document.querySelector("main"), h = document.querySelector("h1");
    return m.scrollHeight > m.clientHeight + 1 || m.scrollWidth > m.clientWidth + 1 || h.scrollHeight > 112 ? "does not fit" : "";
  });
  const png = (await page.screenshot()).toString("base64");
  const webp = await encoder.evaluate(async ([data, max]) => {
    const img = new Image(); img.src = `data:image/png;base64,${data}`; await img.decode();
    const c = document.createElement("canvas"); c.width = 1200; c.height = 675; c.getContext("2d").drawImage(img, 0, 0);
    for (let q = 0.9; q > 0.4; q -= 0.1) { const s = c.toDataURL("image/webp", q).split(",")[1]; if (s.length * 0.75 <= max) return s; }
    return "";
  }, [png, MAX_BYTES]);
  const bytes = Buffer.from(webp, "base64");
  if (cut || !bytes.length) failed++;
  if (bytes.length) writeFileSync(join(root, "public", src), bytes);
  console.log(`${src} ${Math.round(bytes.length / 1024)} KB ${cut}`);
}
await browser.close();
if (failed) { console.error(`${failed} files need work`); process.exit(1); }
