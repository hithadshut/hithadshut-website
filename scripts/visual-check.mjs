#!/usr/bin/env node
/**
 * Opens the pages in a real browser, on a phone and on a computer.
 *   node scripts/visual-check.mjs http://localhost:3000            checks only
 *   node scripts/visual-check.mjs http://localhost:3000 --shots=/tmp/shots   also saves screenshots
 * Never sends a lead: requests to /api/lead are blocked.
 */
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const shots = (process.argv.find((a) => a.startsWith("--shots=")) || "").slice(8);
const PAGES = ["/", "/pinui-binui", "/hithadshut-ironit", "/hithadshut-ironit/mapa", "/hithadshut-ironit/bdikat-binyan", "/pinui-binui/machshvon-temurot", "/pinui-binui/temurot", "/pinui-binui/yazam",
  "/pinui-binui/yorshim", "/pinui-binui/eravut", "/pinui-binui/jerusalem", "/pinui-binui/ramla", "/tama-38", "/chalufat-shaked", "/mechira", "/memad", "/guides/mamad-cost", "/areas/nahariya", "/areas/ramat-gan/building-mamad",
  "/projects", "/about", "/contact", "/yazamim", "/madrichim", "/hashvaa", "/privacy", "/no-such-page"];
/** The first field of each tool, in pixels from the top: the visitor must see it without scrolling. */
const FIRST_FIELD = { "/": 760, "/hithadshut-ironit/bdikat-binyan": 760, "/pinui-binui/machshvon-temurot": 760 };
const failures = [];
const fail = (where, what) => { failures.push(where); console.log(`FAIL  ${where}: ${what}`); };

if (shots) mkdirSync(shots, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const [device, width, height] of [["phone", 390, 844], ["computer", 1440, 900]]) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, locale: "he-IL" });
  await context.addInitScript(() => { try { localStorage.setItem("hithadshut_consent", "denied"); } catch {} });
  await context.route("**/api/lead", (r) => r.abort());
  const page = await context.newPage();
  let errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const path of PAGES) {
    errors = [];
    const where = `${device} ${path}`;
    const res = await page.goto(base + path, { waitUntil: "load" });
    await page.waitForTimeout(400);
    const want = path === "/no-such-page" ? 404 : 200;
    if (res.status() !== want) fail(where, `status ${res.status()}`);
    const m = await page.evaluate(() => {
      const box = (s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY : null; };
      const small = [...document.querySelectorAll("main p, main li, main td")].filter((e) => e.offsetParent && e.textContent.trim().length > 60 && parseFloat(getComputedStyle(e).fontSize) < 14).length;
      return { over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll("h1").length, h1Top: box("h1"), field: box("main form select, main form input:not([type=hidden])"), long: document.documentElement.scrollHeight,
        broken: [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.currentSrc.slice(-60)), css: getComputedStyle(document.body).fontFamily.includes("eebo"), small };
    });
    if (m.over > 0) fail(where, `${m.over}px wider than the screen`);
    if (m.h1 !== 1) fail(where, `${m.h1} H1`);
    if (m.h1Top > height * 0.7) fail(where, `the H1 starts at ${Math.round(m.h1Top)}px`);
    if (!m.css) fail(where, "Heebo is not applied");
    if (m.broken.length) fail(where, `broken image ${m.broken[0]}`);
    if (errors.length && want === 200) fail(where, `page error: ${errors[0].slice(0, 160)}`);
    if (FIRST_FIELD[path] && !(m.field < FIRST_FIELD[path])) fail(where, `the first question is at ${Math.round(m.field ?? -1)}px, limit ${FIRST_FIELD[path]}`);
    if (m.small) console.log(`note  ${where}: ${m.small} long texts under 14px`);
    console.log(`ok    ${where}: ${m.long}px`);
    if (shots) await page.screenshot({ path: `${shots}/${device}${path.replace(/\//g, "_")}.png`, fullPage: true });
  }

  // The before and after picture answers to the keyboard.
  await page.goto(`${base}/pinui-binui`, { waitUntil: "load" });
  await page.waitForTimeout(400);
  const slider = page.locator(".before-after input[type=range]").first();
  const before = await slider.inputValue();
  await slider.focus();
  await page.keyboard.press("ArrowLeft");
  if ((await slider.inputValue()) === before) fail(`${device} /pinui-binui`, "the before and after slider does not move");

  // The building check answers without contact details.
  await page.goto(`${base}/hithadshut-ironit/bdikat-binyan?ir=${encodeURIComponent("ירושלים")}&dirot=24-plus&shchenim=ken&heter=lifnei-1980`, { waitUntil: "load" });
  await page.waitForTimeout(600);
  if (!(await page.locator("[data-check-result]").count())) {
    await page.selectOption("main form select", { index: 1 });
    for (const name of ["dirot", "shchenim", "heter"]) await page.locator(`main form label:has(input[name=${name}])`).first().click();
    await page.locator("main form button[type=submit]").first().click();
    await page.waitForTimeout(400);
  }
  if (!(await page.locator("[data-check-result]").count())) fail(`${device} building check`, "no answer");

  // The offer check gives a score without contact details.
  await page.goto(`${base}/pinui-binui/machshvon-temurot`, { waitUntil: "load" });
  await page.waitForTimeout(400);
  await page.selectOption("#offer-region", { index: 2 });
  await page.fill("#offer-meters", "18");
  for (const [name, value] of [["parking", "yes"], ["storage", "no"], ["age", "under-70"]]) await page.locator(`label:has(input[name=${name}][value="${value}"])`).click();
  await page.locator("#offer-check button[type=submit]").click();
  await page.waitForTimeout(400);
  const score = await page.locator("[data-offer-result]").first().innerText().catch(() => "");
  if (!/^60/.test(score)) fail(`${device} offer check`, `expected a score of 60, got "${score.slice(0, 20)}"`);
  if (shots) await page.screenshot({ path: `${shots}/${device}_offer-result.png` });
  await context.close();
}
await browser.close();
console.log(failures.length ? `\n${failures.length} problems` : "\nPASS  visual-check");
process.exit(failures.length ? 1 : 0);
