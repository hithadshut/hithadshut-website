# Weekly SEO/GEO/AEO cycle log

Append-only. Each cycle gets one section, newest first.

---

## 2026-12-25 - growth run: city pages, building check, visuals, links (EXP-003)

Baseline, Search Console 2026-09-24 to 2026-12-23: 161 clicks, 15,203
impressions, "פינוי בינוי" at position 39.2.

| Release | What changed | Commits | Risk |
|---|---|---|---|
| R1 | Unsourced claims removed, one project timeline, 4422 for door and window and 4570 for ventilation, TAMA 38 in past tense on city pages, photos credited to ADRK, plain Organization schema, titles | `14946ea` to `cec1f41` | High |
| R2 | 12 pages `/pinui-binui/[city]` from the government compound list, a real map of 79 places, search and "ask" in the list | `b4db9b2` to `bdabb40` | Medium |
| R3 | `/hithadshut-ironit/bdikat-binyan`, four questions with an answer on the page; short form on the homepage; 3 second limit on the lead webhook | `670b9c7` to `abab9e2` | Medium |
| R4 | A window is a home: drawings from the data, 25 image files in `public/visuals`, a side column on long pages, two work photos on memad pages, at least 3 inbound links for every indexed page | `de566bc` on | Medium |

Events to watch, after consent only: `building_check_start`,
`building_check_result`, `compound_ask`, `adrk_click`.

After every `scripts/fetch-urban-renewal.mjs`, run
`node scripts/render-visuals.mjs` and look at the files. The texts and alts read
the numbers from the data; the image files do not change by themselves.

Verdict date: 2027-01-22, together with EXP-002.

---

## 2026-12-25 - urban renewal first, mamad leads to ADRK (EXP-002)

Baseline, Search Console 2026-09-24 to 2026-12-23:

| Query | Searches per month | Position | Target |
|---|---|---|---|
| פינוי בינוי | 14,267 | 39.2, 1 click | `/pinui-binui` |
| התחדשות עירונית | 8,033 | not in export | `/hithadshut-ironit` (new) |
| מפת התחדשות עירונית, מתחמי פינוי בינוי | 263 | not in export | `/hithadshut-ironit/mapa` (new) |
| חברת התחדשות עירונית | 107 | not in export | `/` |
| פרויקט פינוי בינוי, מה זה פינוי בינוי | 160 | 41.6, 38.7 | `/pinui-binui` |

| # | Change | Commit | Risk |
|---|---|---|---|
| 1 | Release 1: lead delivery, false claims removed, 73 templated city pages noindex | `acf307b` `487faa2` `5477bcc` | High |
| 2 | Lead falls back to the public inbox when Resend refuses the leads inbox | `e8d82e0` | Low |
| 3 | Release 2: visual system, homepage and navigation | `38b904d` `ac6ec5c` | High |
| 4 | New pages `/hithadshut-ironit`, `/hithadshut-ironit/mapa`, `/yazamim`, `/memad` | `d25d8d2` `ffe4d61` | Medium |
| 5 | Mamad calls to action go to ADRK, event `adrk_click` | `ffe4d61` | Medium |
| 6 | `/pinui-binui/temurot` and `/pinui-binui/yazam` rewritten answer first | `e37d49f` | Medium |

Gates: typecheck, lint, content-lint, build (196 pages), noindex-audit (120
URLs), `scripts/urban-gate.mjs` 10 of 10. Playwright on all pages at 360 and
1440, forms against a mocked `/api/lead`, zero console errors.

Known at release: Resend refuses the leads inbox until the sending domain is
verified and `LEAD_FROM_EMAIL` is set. Until then leads reach the public inbox.

Verdict date: 2027-01-22.

---

## 2026-09-22 - owner article: /madrichim/tosefet-mamad-binyan-kayam (EXP-001)

Precondition: `.vercel/project.json` = `prj_1rOa8XSuwPLI47jovGS11kfICq8V`;
last new page was 2026-07-22, so C6 (max 1 new page/week) holds. Both iform
targets checked live before any edit: `/mamad/tosefet-binyan/` 200,
`/projects/givat-shmuel/` 200, no redirect, no noindex, Hebrew H1.

| # | Change | Commit | Risk |
|---|---|---|---|
| 1 | New article `/madrichim/tosefet-mamad-binyan-kayam`, verbatim from `docs/sources/tosefet-mamad-binyan-kayam.source.md`; Article (inLanguage he) + BreadcrumbList JSON-LD; one static sitemap entry; 2 outbound iform links (noopener, _blank, followed); 3 internal links (`/memad/binyan-meshutaf`, `/guides/mamad-permit-exemption-2026`, `/guides/home-front-command-approval`) | `43f8462` | Medium |
| 2 | Inbound link from `/guides/mamad-permit-exemption-2026` ("לקריאה נוספת" list) | `e2580f0` | Low |

Owner-approved deviations: dropped "לסיכום," (banned phrase); sitemap entry
added manually (generator is a static list); accepted exceptions to CLAUDE.md
checklist: ~777 body words, no FAQ, no gov.il link, 1 inbound link.
Entity name read from `site.legalName` ("התחדשות בינוי ויזמות").

Gates: typecheck, lint, content-lint, build (199 routes, clean worktree),
noindex-audit (189 URLs), JSON-LD parse, canonical/sitemap, robots
(Googlebot + OAI-SearchBot), secret scan, BIDI, REVIEWER 8/8: all pass.
Post-deploy Playwright on production: 31/31 pass (desktop + mobile).
IndexNow: 200 for both URLs.

Deploy: GitHub deployment `6597052849`,
`hithadshut-website-g99aml432-hithadshuts-projects.vercel.app`.
Rollback: `git revert e2580f0 43f8462` + promote
`hithadshut-website-6wkyfcheo-hithadshuts-projects.vercel.app`
(tag `pre-article-tosefet-2026-09-22`).

Ledger: EXP-001 in `docs/ledger.json`, cluster "תוספת ממד לבניין קיים",
verdict 2026-10-20, KPI impressions + position (iform referral is not a KPI).

---

## Cycle 2026-07-28 — pinui-binui pillar deep-rescue + /mechira/ depth, authority & named-entity AEO

### Precondition + scope guard

`git remote -v` -> `hithadshut/hithadshut-website` only. `.vercel/project.json`
confirmed `projectId: prj_1rOa8XSuwPLI47jovGS11kfICq8V`, `projectName:
hithadshut-website` before pushing. Tag `pre-cycle-2026-07-28` created and
pushed at `1d70468` (the 07-21 report commit, `HEAD` at cycle start).

### Stage 0 - learning + debt check

Read the 2026-07-21 report in full. Confirmed live state matched it exactly:
`/mechira` hub + 3 pillars, persona bridge, `eravut` title fix, `diur-mugan`
in the pillar's children list. No uncommitted report and no unfired IndexNow
batch from that cycle remained. The 2026-08-11 six-page maturation window
(from cycle #2) does not block this cycle: the owner's decision record
explicitly unlocks the pillar for title/H1/meta this cycle.

**Working-tree note, not this cycle's debt to close:** a substantial amount
of uncommitted, untracked work already sat in the working tree at cycle
start and predates this session - `OPERATIONAL_MANDATE_V2.md`, several data
exports/zips, and, materially for this cycle, a fully-built but never-committed
`src/app/about/ofek-mazor/` page. That page is unrelated to this brief and
was left untouched **except** for one edit made mid-cycle and then reverted
(see Change 3 below) once it became clear that file was never committed and
would 404 in production if linked to. Flagged here for a future cycle to
either commit deliberately or discard; not touched further this cycle.

**Data**: newest export is still `data/gsc/2026-07-20/` (3-month aggregate,
2026-04-19 to 2026-07-18). No newer export exists; reused per the brief's own
fallback instruction. Parsed with a Node script (`utf8`, BOM-stripped), not
Excel, to keep Hebrew filenames and content intact.

**No external keyword export was provided this cycle** (confirmed - brief
states this explicitly). Stage A below is GSC + live WebSearch only, as
instructed.

### Stage A - deep research

**A1. Pillar query analysis.** The GSC export is a **sitewide, unfiltered**
performance export (confirmed via `מסננים.csv`: only `סוג חיפוש: אינטרנט`,
`תאריך: 3 החודשים האחרונים` - no page filter). There is no page-level
query attribution available from this data source; GSC's UI can produce
that via a page-filtered query view, but this session has no live GSC UI
access, only the static CSV export. The working method, consistent with
how prior cycles handled the same limitation, is keyword-content matching
against the sitewide `שאילתות.csv` (561 rows), cross-referenced against
`דפים.csv` page-level totals to attribute queries to the specific page in
the pinui-binui cluster that actually owns each sub-intent (the pillar has
9 sibling pages that already rank for large chunks of the cluster's
traffic). This is stated plainly as a limitation, not silently smoothed over.

Page-level baseline (`דפים.csv`), pinui-binui cluster:

| Page | Clicks | Impr | CTR | Pos |
|---|---|---|---|---|
| `/pinui-binui` (pillar) | 17 | 2,206 | 0.77% | 27.12 |
| `/pinui-binui/temurot` | 45 | 1,999 | 2.25% | 12.62 |
| `/pinui-binui/chok-67` | 9 | 1,067 | 0.84% | 10.48 |
| `/pinui-binui/sarvan` | 1 | 589 | 0.17% | 33.97 |
| `/pinui-binui/kshishim` | 1 | 452 | 0.22% | 41.01 |
| `/pinui-binui/eravut` | 0 | 436 | 0% | 10.16 |
| `/pinui-binui/yazam` | 0 | 136 | 0% | 44.98 |
| `/pinui-binui/machshvon-temurot` | 5 | 88 | 5.68% | 9.49 |
| `/pinui-binui/yorshim` | 0 | 24 | 0% | 43 |
| `/pinui-binui/mechirat-dira` | 0 | 9 | 0% | 36.89 |

Query-level, filtered to the 196 rows matching pinui-binui-cluster terms,
sorted by impressions, with attribution reasoning:

| Query | Impr | Pos | Real owner |
|---|---|---|---|
| פינוי בינוי תמורה | 227 | 27.17 | `/temurot` (dedicated page, pos 12.62) |
| דייר סרבן | 150 | 44.17 | `/sarvan` (589 impr already) |
| כמה זמן לוקח פינוי בינוי | 146 | 42.75 | **pillar - no dedicated timeline guide is this well-known** |
| פינוי בינוי גיל 70 | 131 | 50.93 | `/kshishim` |
| פינוי בינוי תמורות | 129 | 23.6 | `/temurot` |
| פינוי בינוי קבלת 2 דירות | 124 | 28.43 | `/temurot` |
| יזם פינוי בינוי | 120 | 33.88 | `/yazam` (136 impr, ranks pos 44.98 - a `/yazam`-specific problem, out of this cycle's scope) |
| פינוי בינוי אחוז הסכמה | 116 | 58.11 | **pillar - exact phrase "אחוז הסכמה" wasn't used anywhere on-page before this cycle** |
| חלופת שקד תיקון 139 | 91 | 8.77 | `/chalufat-shaked` (separate pillar, already ranks well) |
| יחס דירות פינוי בינוי | 91 | 30.67 | `/temurot` |
| **פינוי בינוי** (bare head term) | 82 | 43.27 | **pillar - the core term itself, badly positioned** |
| זכויות פינוי בינוי לקשישים | 79 | 61.85 | `/kshishim` |
| הסכם פינוי בינוי | 67 | 38.78 | **pillar/madrichim heskem guide - real gap, no strong dedicated ranking page** |
| פינוי בינוי מה מקבלים | 63 | 26.27 | `/temurot` / pillar overlap |
| פינוי בינוי סיכונים | 56 | 43.5 | **pillar - zero risk-framed content existed before this cycle** |
| חוק פינוי בינוי 66 | 54 | 43.19 | pillar/`/chok-67` (66% is actually the TAMA 38/1 threshold - a confusion query worth clarifying, not chasing) |
| תהליך פינוי בינוי | 25 | 23.6 | pillar (already decent position, content already exists) |
| מה זה פינוי בינוי | 12 | 22 | pillar (already decent position) |

**Fastest page-1 win candidates (pos 8-20, real impressions):** `חלופת שקד
תיקון 139` (91 impr, pos 8.77 - owned by the separate `/chalufat-shaked`
pillar, not this cycle's target), `חוק פינוי בינוי דייר סרבן` (72 impr, pos
18.11 - owned by `/sarvan` or `/chok-67`, a striking-distance opportunity
flagged for a future `/sarvan`/`/chok-67`-focused cycle, out of this
cycle's locked scope), `מחשבון פינוי בינוי` (34 impr, pos 9.5 - already
ranks well, no action needed).

**Conclusion driving Change 1:** the pillar's own genuine, unclaimed
white space is the bare head term itself, timeline framing, risk framing,
and the exact "אחוז הסכמה" phrase - not compensation (`/temurot`'s job) or
the 24-unit-compound legal mechanics (`/chok-67`'s job, though the pillar
already explains it in brief).

**A2. Deep live research, seller vertical (10 queries).** Full findings
captured via WebSearch + WebFetch of live competitor pages. Summary (full
per-query detail preserved in the session's working notes, condensed here
for the log):

| Query | Top domains | Format | Key content gap identified |
|---|---|---|---|
| איך למכור בניין שלם | midrag.co.il, nadlancenter.co.il, mivne.com | generic apartment-sale guides | Zero whole-building-specific content anywhere; building-rights tax treatment, טופס 4 diligence, tenant disclosure unaddressed |
| כמה שווה בניין | iltam.co.il (homonym collision with building height) | short listicle | No income-approach/cap-rate valuation content for a whole rented building |
| מי קונה בניין שלם | Wikipedia (unrelated org), used-furniture buyers | none - thin/confused SERP | **Strongest gap in the set**: zero direct-buyer-of-whole-buildings content exists at all |
| איך למכור נחלה | shtilman.co.il, diogines.co.il, gilad-law.co.il | 2,000-2,500 word law-firm guides | No elderly-owner framing; no direct-sale-to-company angle; concrete timeframe unaddressed anywhere |
| כמה שווה נחלה | globes.co.il, s-frank.co.il, nahala.co.il | news feature + appraiser service pages | Gross-vs-net value walkthrough raised but never fully worked through |
| מכירת נחלה בירושה | guykamri-law.co.il, nl-land.co.il | case-law-driven guides | No source addresses "all heirs want to cash out together" (vs. one בן ממשיך keeping it) |
| ירשתי בניין מה עושים | ynet (unrelated), demolition contractors | none - total mismatch | **Zero relevant content**; real adjacent cluster ("פירוק שיתוף בין יורשים") targets apartments/generic estates only |
| מכירת קרקע עם היתר בנייה | nadlancenter.co.il, ep-law.co.il | 1,200-1,500 word educational guides | Almost entirely buyer-side content; permit-expiration risk from the seller's side unaddressed |
| כמה שווה קרקע עם היתר | ice.co.il, hlk.co.il, appra.co.il | short blog posts | No worked numeric example (raw value -> rezoned -> minus היטל השבחה -> net) |
| ההורים שלי רוצים למכור נחלה ולעבור לדיור מוגן | goola-group.com (closest existing competitor) | scattered, two disconnected clusters | No source bridges nachla-sale timeline to assisted-living entry-fee liquidity timing |

Every specific competitor-cited number (33% דמי היוון, 1% מס רכישה refund,
20% vs 25% land capital-gains rate, 50% היטל השבחה, etc.) was treated as
**"competitor claims X, source Y," never asserted as site fact** - none of
these appear anywhere in the shipped content this cycle. Where general,
well-established mechanisms (building rights taxed separately from an
exempt residence, betterment levy owed to the local committee, פירוק
שיתוף via Family Court) were used, they were written generically without
citing an unverified section number - see the `[פירוק שיתוף]` section note
below.

**A3. New-page decision: YES, built `/mechira/yerusha`.** Justification:
(1) "ירשתי בניין מה עושים" returns literally zero relevant content - the
clearest content vacuum surfaced across all 10 queries; (2) the real
adjacent competing cluster (`פירוק שיתוף בין יורשים` - themarker.com,
the-lawyer.co.il, brunolaw.co.il, doron-aharoni.com and others) is mature
and well-covered, but exclusively for apartments/generic small estates,
never for a whole income-producing building with tenants, deferred
maintenance and joint ועד-בית liability landing on multiple heirs at once;
(3) the inheritance sub-intent recurred across multiple queries (בן ממשיך
refusal, multi-heir cash-out, the דיור מוגן financing bridge), a genuinely
large, live, cross-cutting demand cluster, not a thin one-off niche.

### Entity-name conflict, resolved before any content shipped

The brief's Decision #4 named the entity as "התחדשות **בנייה** ויזמות."
`src/lib/site.ts`'s `legalName` (used everywhere sitewide, including in
`CLAUDE.md`'s own Organization-schema template) is "התחדשות **בינוי**
ויזמות" - a different word (בנייה = construction-gerund vs. בינוי =
building/renewal, as in "פינוי בינוי"). Per the hard no-fabrication rule,
this was surfaced to the operator before writing the name anywhere.
**Owner decision: use the existing `בינוי` spelling everywhere; the
brief's `בנייה` was a typo.** All visible text and schema this cycle use
`site.legalName` exclusively (never a hardcoded string), so this is a
single-point fix if it's ever revisited.

### The changes shipped

**Change 1 [HIGH] - `/pinui-binui` pillar deep-rescue (owner priority #1).**
Per A1: (a) title/H1/meta realigned from compensation-forward language
(`/temurot`'s job) to the bare head term + timeline + risks: new title
"פינוי בינוי 2026: התהליך, הסיכונים וכמה זמן זה לוקח" (51 chars), new H1
"פינוי בינוי 2026: התהליך המלא, הסיכונים וכמה זמן זה באמת לוקח" (61
chars), meta description 155 chars. (b) בקיצור block gained a 2-sentence
risk callout. (c) New H2 "הסיכונים בפינוי בינוי" (5-item list: planning
delays, developer financial failure, holdout delay, market-driven
profitability shifts, prolonged uncertainty), each item linking to the
relevant existing deep-dive (`eravut`, `sarvan`) rather than duplicating
their content. (d) The 67%-consent section and its sub-question card were
both retitled to use the exact "אחוז ההסכמה" phrase (the 116-impression
gap query) without changing the underlying fact. (e) One outbound bridge
link added in the existing "פחות כדאי כש" (single-building) bullet to
`/mechira/binyan-shalem`, for owners of a standalone building who may
prefer a direct sale to another renewal track. (f) One new inbound
contextual link from `/madrichim`'s opening paragraph (upgraded from a
RelatedLinks-only signal). All verified 67%/60%-per-building/>50%-common/
70-74/75+/no-80+ facts read back unchanged (see grep evidence below).
**Ledger:** `EXP-PILLAR-DEEPRESCUE-2026-07-28`. **KPI:** pillar position
(baseline 27.12), CTR, and impressions at the next GSC export - the single
most-watched metric this cycle per the owner's own priority. **Rollback:**
single revert commit; `git diff pre-cycle-2026-07-28 -- src/app/pinui-binui/page.tsx`
isolates the whole change.

**Change 2 [MEDIUM] - `/mechira/` pillars: demand-matched depth.** Per A2,
additive only (no title/H1/meta touched, per the brief's own measurement-
window rule):
- `binyan-shalem`: new "מי בפועל קונה בניין שלם" section (direct-buyer vs.
  investor/fund vs. developer, addressing Query 3's "who actually buys"
  gap); `hachana` checklist gained טופס 4 and existing-tenant-disclosure
  items; `shavi` value factors gained income-approach/cap-rate valuation
  and urban-renewal-potential premium factors.
- `nachla`: `ben-mamshich` section expanded with the multi-heir-cash-out
  scenario and the "בן ממשיך doesn't want it" scenario (2 new FAQ items to
  match); new "שווי ברוטו מול שווי נטו" section (Query 5's gap - a
  component-by-component walkthrough, no invented figures).
- `karka-im-heter`: new "משווי גולמי לשווי נטו" section addressing Query
  9's gap (betterment-levy mechanics, generic, no specific rate asserted).

True word counts (Hebrew-token count over the full rendered source,
same method as prior cycles, likely a slight overcount): binyan-shalem
2,076 (target >=1,800), nachla 2,148 (target >=1,800), karka-im-heter
1,687 (target >=1,500). All comfortably clear target even discounting for
overcount. **Ledger:** `EXP-MECHIRA-DEPTH-2026-07-28`. **KPI:** long-tail
impressions + AEO citation check at 2026-08-10. **Rollback:** revert.

**Change 3 [MEDIUM] - authority-flow internal linking.** (a) Homepage
services-intro paragraph: added an outbound link to `/mechira` (the
site's single strongest page by impressions/position). (b) `/mechira`
added to the sitewide Footer nav (under "החברה") for crawl-depth
reachability; Header's "התחדשות עירונית" dropdown was deliberately left
untouched, to avoid diluting its pinui-binui-only topical focus with an
unrelated vertical - `/mechira` is deliberately isolated from pinui-binui
subject matter per the 2026-07-21 cycle's own design decision. (c) areas
hub and `/guides/home-front-command-approval` were **evaluated and
rejected** as inbound sources per the brief's own "if topically clean"
gate: both are pure mamad/migun subject matter with zero natural
pinui-binui or mechira connection; forcing a link there would have been
exactly the unnatural, SEO-only link this project's own content rules
warn against. `chalufat-shaked` already links to the pinui-binui pillar
from a prior cycle - no action needed. (d) **A planned link from
`/about/ofek-mazor` was written, then reverted**: that page is fully-built
but was never committed by whoever authored it in an earlier session, so
it does not exist in production; linking to it would have shipped a live
404. Flagged in Stage 0 above rather than silently worked around.
`src/data/internal-links.ts` and `src/lib/anchors.ts` updated for every
edge that actually exists in code. **Ledger:**
`EXP-MECHIRA-AUTHORITY-2026-07-28`. **KPI:** crawl depth to `/mechira`,
impressions ramp. **Rollback:** revert.

**Change 4 [LOW/MEDIUM] - lead-form asset segmentation.** `SellerLeadForm`'s
`PROPERTY_TYPES` changed from `{דירה, דירת ירושה, בניין, מגרש}` to
`{דירה, דירת ירושה, בניין שלם, נחלה, קרקע עם היתר}` - the previous "מגרש"
value was shared ambiguously by both `nachla` and `karka-im-heter`, which
are legally distinct asset classes. Each `/mechira/*` pillar's
`defaultPropertyType` now matches its exact asset (`binyan-shalem` ->
"בניין שלם", `nachla` -> "נחלה", `karka-im-heter` -> "קרקע עם היתר").
`yorshim-mechira`, `diur-mugan`, `mechirat-dira-beyerusha` (דירה/דירת
ירושה) were left untouched - still valid values. Verified via code read
that the `track("seller_lead_submit", {property_type: propertyType, ...})`
call fires generically off whatever `propertyType` state holds, so no
separate GA4 wiring was needed; **live event arrival in the GA4 dashboard
was not independently verified** (no dashboard access this session) -
flagged as a genuine limitation, not silently assumed. **Ledger:**
`EXP-LEADFORM-SEGMENT-2026-07-28`. **KPI:** leads segmented by real asset
type in the operator's inbox notes field. **Rollback:** revert.

**Change 5 [MEDIUM] - named-entity + service schema (AEO).** Per the
resolved Decision #4 (see above): (a) new `src/components/AboutBuyer.tsx`
reads `site.legalName` (never hardcodes the name per-page, avoiding
BIDI-corruption risk) and renders a visible "על הרוכש" block - full
version on the `/mechira` hub, compact version on each of the 3 existing
pillars plus the new `/mechira/yerusha` page. (b) The visible block states
the entity name, the direct-purchase capability, and the brokerage-license
coverage as a credential only ("אינה פועלת כמשרד תיווך: אין רישום נכסים
למכירה ואין ייצוג מוכרים") - matching the pre-existing, already-accepted
positioning pattern from `/mechira`'s FAQ. (c) New `Service` JSON-LD on
the `/mechira` hub (via the existing `serviceJsonLd()` helper, not a new
one) describing the direct-purchase offering, added only after the
matching visible text existed on the same page. `organizationJsonLd()`'s
`serviceType`/`knowsAbout` arrays (sitewide, root layout) gained "רכישת
נחלות במסלול ישיר" for consistency with what's now visible on `/mechira`
sitewide. No `AggregateRating`/`Review` added anywhere (still no Google
Business Profile). (d) The hub's persona answer block ("ההורים שלי רוצים
למכור...") restructured to lead with a tight, bolded 2-4 sentence direct
answer before the existing fuller explanation, for AI-extraction. (e)
`llms-txt-manifest.ts`'s `/mechira` entry updated to name the entity.
**Ledger:** `EXP-AEO-ENTITY-2026-07-28`. **KPI:** AI citation (in-name) on
the persona query and "מי קונה בניין שלם" / "כמה שווה נחלה" at
2026-08-10. **Rollback:** revert.

**New page - `/mechira/yerusha`** (see A3 for the justification). 1,646
Hebrew-token count (target >=1,500). Full 9-section pattern: צו ירושה as
the universal precondition, a genericized (non-cited-section-number)
explanation of פירוק שיתוף for disagreeing heirs, separate short sections
for each of the three asset types in an inherited context (cross-linking
to, not duplicating, the three existing pillars), a "why a joint direct
sale beats court-ordered partition" section, practical steps, common
mistakes, taxation, `AboutBuyer` (compact), `SellerLeadForm`
(`defaultPropertyType="בניין שלם"`, the dominant intent per A3), 8-item
FAQ, full schema. Wired into `anchors.ts` (`mechira-yerusha` target),
`internal-links.ts` (5 outbound + 3 inbound edges, 2 of which satisfy the
no-orphan-page rule), `sitemap.ts`, and `llms-txt-manifest.ts`.

### Gate results

- `npm run typecheck`: pass (also re-verified via the pre-commit hook on
  both content commits)
- `npm run lint`: pass
- `bash scripts/lint:content` (`content-lint.sh`, 5 gates): pass, every
  run, standalone and via the pre-commit hook
- `npm run build`: pass, 205 routes, `+1` net new (`/mechira/yerusha`)
- `npm run noindex-audit`: **pass**, 188 sitemap URLs (up from 187), all
  `index,follow`
- JSON-LD parse + FAQPage/visible-FAQ parity, verified live post-deploy
  by fetching real HTML and parsing every `<script type="application/ld+json">`
  block programmatically: `/mechira/yerusha` - 6 blocks, all parse, 8
  FAQPage `mainEntity` items = 8 visible `<summary>` elements, exact match
- adrk-contamination grep (repo-wide, touched files): clean. `08-300-6068`
  (hithadshut's own real, sitewide phone number, matching `site.ts` and
  `CLAUDE.md`'s own schema template verbatim) is **not** contamination -
  this exact false positive in the brief's own contamination-grep list was
  already resolved with the same reasoning in the 2026-07-19 cycle log;
  noted again here since this brief re-raised it.
- Brokerage-claim check, scoped: `תיווך`/`מתווך` on touched/new pages
  appears only on `/mechira/*` (FAQ + the new `AboutBuyer` block), every
  instance framed as direct-buyer-capability + license-as-credential,
  never "we list/represent sellers." Every other page keeps the standard
  zero-תיווך gate, unchanged.
- Entity-truth check: `site.legalName` appears in visible text on every
  page whose schema names the entity (sitewide Organization schema =
  every page, already true before this cycle; the new page-specific
  Service schema on `/mechira` sits directly below the visible
  `AboutBuyer` text making the same claims). No fabricated entity
  attributes (no address, founding date beyond the pre-existing 2024,
  employee count, or rating) added anywhere.
- Legal-facts grep (`grep -n "67%\|70 ומעלה\|75 ומעלה\|80%" src/app/pinui-binui/page.tsx`):
  67% threshold, pre-2024 80%, 70+/75+ tiers, and the two 80%-majority
  table cells (TAMA 38/2, Chalufat Shaked - correctly *not* pinui-binui)
  all read back exactly as before this cycle's edits; no new incorrect
  80%-for-pinui-binui text introduced.
- Fabrication/outcome-promise grep on all touched/new pages: clean. Every
  competitor-sourced number from A2 (דמי היוון rates, מס רכישה refunds,
  the specific inheritance-law section number one competitor cited) was
  deliberately **not** used in any shipped page; general mechanisms were
  described generically instead (see the entity-conflict section and the
  `piruk-shituf` section's own framing).
- EM-DASH scan: clean (content-lint Gate 1). Placeholder scan: clean
  (Gate 2).
- BIDI/RTL integrity: verified live by fetching rendered HTML and slicing
  the text around the interpolated `{site.legalName}` on both the hub
  (full variant) and `/mechira/yerusha` (compact variant) - both render
  as clean, correctly-ordered RTL Hebrew sentences.
- TrustBlock present (default disclaimer) on every touched/new content
  page: `/pinui-binui`, `/mechira`, all 3 existing pillars, `/mechira/yerusha`.
- 7-body-link cap, listed via `awk`+`grep` before each page's
  `RelatedLinks` block: `/mechira` 5, `binyan-shalem` 5, `nachla` 3,
  `karka-im-heter` 3, `/mechira/yerusha` 5. None over cap. The
  `/pinui-binui` pillar's "מדריכי המשך" children-index block and
  sub-question-hub grid are treated as exempt from the prose cap, per
  `technical.md` §6's own explicit requirement that pillar pages "link to
  ALL their children" - a requirement that is structurally incompatible
  with a strict 7-link cap; this exemption predates this cycle (the
  pillar already carried far more than 7 links before any edit here).
- Price-audit: no invented value figures anywhere; every value section on
  every touched/new page is driver-based only.
- TRUE word-count check on Change 2 + new-page content: see figures inline
  above; all clear target with margin.

### Word counts (Hebrew-token count, full rendered `.tsx` source)

`/pinui-binui` 3,482 (pre-existing money page, no fixed target beyond
>=1,500, comfortably clear). `/mechira` hub 708 (hub target 400-600, richer
now due to the strengthened persona block + new AboutBuyer section - still
appropriately a hub, not a money page). `binyan-shalem` 2,076. `nachla`
2,148. `karka-im-heter` 1,687. `/mechira/yerusha` 1,646.

### Deploy evidence

Two content commits pushed to `master`:
- `d21212e` - pinui-binui pillar deep-rescue (Change 1)
- `abb9844` - mechira depth, authority, lead-form, named-entity AEO +
  new `/mechira/yerusha` page (Changes 2-5 + new page)
- this report (below)

GitHub commit-status API confirms Vercel deployment
`5XxZpRynKK47t29LCarNmRDaASsV` on `abb9844` completed successfully
("Deployment has completed", state `success`).

### Post-deploy verification

`MSYS_NO_PATHCONV=1 node scripts/noindex-live-check.mjs` on all 8
touched/changed/new URLs (`/pinui-binui`, `/mechira`, all 3 existing
pillars, `/mechira/yerusha`, `/madrichim`, `/`): **PASSED**, all `200`,
`index,follow`. Live spot-checks via direct `fetch()` + programmatic
parsing (not just eyeballing): all 3 sampled `<title>` tags confirmed
single company suffix, correct canonical, `dir="rtl"`; `/mechira/yerusha`
JSON-LD - 6 blocks all parse, FAQ schema/visible parity exact (8/8); live
`/sitemap.xml` - 188 `<loc>` entries, `/mechira/yerusha` present; live
`/llms.txt` - new entry present, entity name present. No rollback needed.

IndexNow: `MSYS_NO_PATHCONV=1 npm run indexnow -- /pinui-binui /mechira
/mechira/binyan-shalem /mechira/nachla /mechira/karka-im-heter
/mechira/yerusha /madrichim /` - echoed URLs inspected before trusting the
response (per the documented Git-Bash path-mangling risk); all 8 correct,
`200 OK`, 8 URLs accepted.

### Authority Ceiling (honest statement)

This cycle's work is entirely on-site: content depth, internal linking,
schema, and a lead-form fix. None of it can, by itself, move the pillar
from position 27 to page 1, or get hithadshut cited by name in ChatGPT/
Gemini/Perplexity for "מי קונה בניין שלם" - both of those require the
binding constraint this on-site work cannot resolve: real third-party
signals (backlinks, mentions, eventual review/rating presence once a
Google Business Profile exists). The pillar rescue targets genuine,
GSC-verified gaps, and the new page targets a genuine, live-search-
verified content vacuum, but "genuinely targets the right gap" and
"ranks on page 1" are different claims - only the next export and the
2026-08-10 GEO re-baseline will show which of this cycle's bets paid off.

### Owner tasks

1. GSC URL Inspection: request indexing for
   `https://hithadshut.co.il/pinui-binui`,
   `https://hithadshut.co.il/mechira/yerusha`, and the other 6 URLs
   submitted to IndexNow above.
2. Off-site authority (highest-leverage lever, no code substitute):
   obtain 2-3 real external mentions/links from relevant Israeli sources
   (real-estate portals, נחלות/מושבים forums, urban-renewal directories),
   using the canonical entity name "התחדשות בינוי ויזמות" + URL.
3. On 2026-08-10: re-run the GEO baseline (persona query, "כמה שווה
   נחלה", "מי קונה בניין שלם" in ChatGPT/Gemini/Perplexity) and paste
   results into the next input, alongside the next GSC export so Change
   1's pillar-position KPI can actually be measured.

---

## Cycle 2026-07-21 — launch /mechira/ vertical (building, nachla, land) + close 07-20 debt

### Precondition + scope guard

`git remote -v` -> `hithadshut/hithadshut-website` only. `.vercel/project.json`
confirmed `projectId: prj_1rOa8XSuwPLI47jovGS11kfICq8V`, `projectName:
hithadshut-website` before pushing. Tag `pre-cycle-2026-07-21` created at
`e336b06` (the 07-19 report commit) before any edit.

### Stage 0 - learning + debt closure

**1. Confirmed the 2026-07-20 cycle never shipped.** `git log` showed
`HEAD == origin/master == e336b06` before this cycle started - no
`2026-07-20`-dated commit exists anywhere, local or remote. That
session's plan (a pillar seller-hub section, a new
`/pinui-binui/limkor-velehamshich-lagur` leaseback page, a `kshishim`
rescue, and a temurot/chok-67/sarvan striking-distance trio) was never
written to any file. Per this cycle's own brief, that plan is discarded
except for the specific debt items the brief re-lists below. **Flagged
as a future-cycle backlog candidate, not silently dropped**: the
leaseback page and the temurot/chok-67/sarvan work remain undone and
may be worth a dedicated cycle later, since the 07-20 session's own data
validation (100% match against `data/gsc/2026-07-20/`) already confirmed
real striking-distance opportunities there (`חוק פינוי בינוי דייר סרבן`
at pos 18.11 in particular).

**2. SUPERSEDED marking, owner override reconfirmed 2026-07-21.** The
six-page ledger table from the 2026-07-14 cycle (this file, lines
~1024-1031 in the pre-cycle version, maturation 2026-08-11) covering
`/pinui-binui` (pillar), `/pinui-binui/mechirat-dira`,
`/pinui-binui/sarvan`, `/pinui-binui/kshishim`, `/pinui-binui/temurot`,
`/pinui-binui/chok-67` is marked **SUPERSEDED** for the two files this
cycle actually touches (`/pinui-binui`, `/pinui-binui/kshishim`) under
the owner's explicit, repeated override (first exercised 2026-07-20,
reconfirmed today). `mechirat-dira`, `sarvan`, `temurot`, and `chok-67`
remain untouched this cycle and their original ledger measurement stays
valid pending 2026-08-11. **Brief correction, caught before writing
anything**: this cycle's Owner Decision #1 parenthetical lists
"machshvon-temurot" as one of the six locked pages; the real ledger
locks `/pinui-binui/temurot` (compensation-info page), a different page
from `/pinui-binui/machshvon-temurot` (an interactive calculator with no
ledger entry, untouched this cycle either way). This is the same
typo the 07-20 session caught in plan mode - noted here again since
07-20 never shipped a report to record it in.

**3. "Protected Core (v2, 11.07.2026)" does not exist as a file in this
repository.** Grepped repo-wide: no match. The only related document is
`OPERATIONAL_MANDATE_V2.md` (still uncommitted, flagged for commit since
cycle #3's log), an early 8-week memad-sprint mandate with no "C1"/"C7"
clause numbering as the brief assumes. The *substance* the brief
attributes to those clause numbers is already covered by existing,
real rules: C1 (truth only) maps to CLAUDE.md hard rule #1 and this
project's standing Verify-Twice practice; C7 (no fabricated case
studies) maps to the already-established sitewide absence of
testimonials/`AggregateRating` (no Google Business Profile presence).
Both were honored this cycle regardless of the missing document.

**4. 2026-07-19 debt: already closed**, confirmed by re-reading that
cycle's own report (IndexNow batch and report commit both closed there).
One genuinely leftover item predating even that cycle was found in the
working tree: a doc-comment-only addition to
`scripts/noindex-live-check.mjs` (the `MSYS_NO_PATHCONV` note). Committed
as this cycle's first commit (`912eef1`) rather than left uncommitted
again.

**5. Data**: `data/gsc/2026-07-20/` (the 3-month aggregate export,
2026-04-19 to 2026-07-18, extracted from `data/gsc/2026-07-20.zip` with
Hebrew filenames intact) is the most recent export and was reused. Every
building/nachla/land-adjacent query grep against `שאילתות.csv` (בניין,
נחלה, קרקע, למכור, כמה שווה, מי קונה) returned **zero matching rows** -
the only בניין hits are unrelated מקלט/ממ״ד queries. This confirms the
brief's own expectation exactly: `/mechira/*` launches with zero
existing Google demand, a genuinely new vertical, not a rebrand of
existing traffic.

### Changes shipped

**Change 1 [HIGH] - new `/mechira/` hub + `/mechira/binyan-shalem`
pillar.** Hub (~600 words): frames the three seller paths, a
בקיצור answer block for "מי קונה בניין שלם, נחלה או קרקע", three-card
summary linking to each pillar, an AEO persona block for "ההורים שלי
רוצים למכור נחלה או בניין ולעבור לדיור מוגן", 5-item FAQ. Pillar
(1,835 words by raw Hebrew-token count): 9-section pattern matching
`diur-mugan`/`yorshim-mechira` - בקיצור, למי מתאים, מה צריך להכין
(נסח/זכויות/היתרים), מה קובע את השווי (drivers only, zero invented
figure), מכירה מהירה מול שוק פתוח (+ comparison table), מכירה עם המשך
מגורים (leaseback, one paragraph, no restatement), צעדים מעשיים, מתי
עדיף לא למכור עדיין (balanced, non-pushy per CLAUDE.md voice spec),
טעויות נפוצות, מיסוי, 8-item FAQ. `SellerLeadForm
defaultPropertyType="בניין" pageContext="mechira-binyan-shalem"` - no
component changes needed, `בניין` already exists in `PROPERTY_TYPES`.
**Ledger:** `EXP-MECHIRA-BINYAN-2026-07-21`. KPI: indexation + first
impressions (confirmed baseline 0); leads tagged `property_type: "בניין"`.
Rollback: single revert commit.

**Change 2 [HIGH] - new `/mechira/nachla` pillar.** 1,803 words. Legal
facts verified via live `WebSearch` against gov.il/רמ״י sources
**before writing**, per the brief's own hard gate: בן ממשיך (הוראת אגף
חקלאי 55), פיצול נחלה (הוראת אגף חקלאי 62, tied to a capitalization
payment on full תב״ע building rights), היוון (RMI's own urban-leasing
guide - one-time advance lease-fee payment, approved when the applicant
is the current rights holder with no contract breach), and the general
fact that nachla rights-transfer requires RMI approval (RMI procedure
37.02B, "העברת זכויות בנחלה"). Each claim carries an inline source
comment in the code and is framed as general orientation, never advice.
**Topical wall held**: zero pinui-binui/urban-renewal terms in the
page's own subject matter; cross-links to the persona cluster
(`kshishim`, `diur-mugan`) exist only because the seller persona is
shared, not the legal subject. `defaultPropertyType="מגרש"` (closest
existing valid value - a נחלה is fundamentally land-rights-based, not a
`דירה`-shaped asset). **Ledger:** `EXP-MECHIRA-NACHLA-2026-07-21`. KPI:
indexation + AEO citation check at the 2026-08-10 re-baseline. Rollback:
single revert commit.

**Change 3 [MEDIUM] - new `/mechira/karka-im-heter` pillar.** 1,539
words. Building-permit-validity fact (3-year initial validity,
renewable on request by the licensing authority) sourced to
מינהל התכנון / gov.il after WebSearch verification; framed generically
since exact renewal terms vary by authority and permit type, per the
same C1-style hard gate as Change 2. `defaultPropertyType="מגרש"` (exact
match). **Ledger:** `EXP-MECHIRA-KARKA-2026-07-21`. KPI: indexation +
long-tail capture. Rollback: single revert commit.

**Change 4 [MEDIUM] - wiring + pillar-children debt + AEO persona
bridge.** (a) `/pinui-binui` pillar: added `diur-mugan` to the
"מדריכי המשך" list (`yorshim-mechira` was already present, added
2026-07-14 - the actual debt was one missing entry, not two, confirmed
by reading the file before editing rather than trusting the brief's
count). (b) `/pinui-binui/kshishim`, `/pinui-binui/yorshim-mechira`,
`/pinui-binui/diur-mugan`: one additive inline link each to `/mechira`
or its pillars, framed around the shared 60+ seller/heir persona who may
hold a building or nachla, not only an apartment. On `yorshim-mechira`,
which was already at the 7-body-link cap, one pre-existing link (to
`madrichim-mechirat-dira-beyerusha`) was demoted to a plain-text mention
to make room, matching the established demotion pattern from prior
cycles. (c) AEO persona cross-answer: full block on the `/mechira` hub,
short "לא רק דירה" redirect section on `diur-mugan` (2 links, to
`binyan-shalem` and `nachla`). **Ledger:** `EXP-PERSONA-BRIDGE-2026-07-21`.
KPI: internal clicks persona-cluster -> mechira; AEO citation on the
persona query. Rollback: revert.

**Change 5 [LOW] - two CTR/position fixes.** (a) `/pinui-binui/eravut`
(436 impr, pos 10.16, 0% CTR, confirmed via CSV): fixed a real
title/H1 mismatch found on read (title said "ערבות בנקאית" singular,
H1/headline said "ערבויות" plural) - title rewritten to lead with the
plural form and front-load "לפני שחותמים" for CTR, no content
restructure. (b) `/pinui-binui` pillar (2,206 impr, pos 27.12): meta
description tightened; opening children-list strengthened via Change 4a.
No full restructure - this cycle's pillar work is realignment +
debt-closure only, lighter than the discarded 07-20 plan's full
seller-hub-section addition. **Ledger:** `EXP-CTR-RESCUE-2026-07-21`.
KPI: eravut CTR (baseline 0%), pillar position (baseline 27.12).
Rollback: revert.

### Wiring

`src/lib/anchors.ts`: `MECHIRA_HREFS` namespace + 4 new `LinkTarget`
keys (`mechira-hub`, `mechira-binyan-shalem`, `mechira-nachla`,
`mechira-karka-im-heter`), each reflected in all 4 exported records
(`ANCHOR_VARIANTS`, `HREF_MAP`, `TARGET_SUMMARY`, `TARGET_LABEL`).
`src/app/sitemap.ts`: hub at priority 0.8, 3 pillars at 0.7.
`src/content/llms-txt-manifest.ts`: new "מכירת נכסים גדולים - בניין,
נחלה, קרקע" section, 4 entries. `src/data/internal-links.ts`: 14 new
entries (outbound from the 4 new pages, inbound from the persona
cluster, pillar-to-diur-mugan debt closure), each with a cycle note.

### Gate results

- `npm run typecheck`: pass
- `npm run lint`: pass (2 `react/no-unescaped-entities` errors found and
  fixed pre-commit - raw apostrophes in "הוראת אגף חקלאי מס' 55/62"
  needed `&apos;`)
- `npm run build`: pass, +4 routes (`/mechira`, `/mechira/binyan-shalem`,
  `/mechira/nachla`, `/mechira/karka-im-heter`)
- `bash scripts/content-lint.sh` (5 gates, run standalone + via
  pre-commit hook on all 3 content commits): pass every time
- `node scripts/noindex-audit.mjs`: **pass**, 187 sitemap URLs (up from
  183), all `index,follow`
- JSON-LD parse + FAQ-schema-parity, verified live post-deploy (see
  below), programmatically: `nachla` 6 blocks (`Organization`,
  `WebSite`, `Article`, 2x `BreadcrumbList`, `FAQPage`) all parse, 8
  FAQPage `mainEntity` items = 8 visible `<summary>` questions, exact
  match
- adrk-contamination grep (repo-wide) and phone-number grep on
  `/mechira/*`: clean
- **Brokerage-claim check, scoped per this cycle's owner decision**:
  `תיווך`/`מתווך` appears twice, both on `/mechira/*` FAQ answers,
  both framed as "direct-buyer capability + license-as-credential,
  explicitly not a brokerage service" (mirrors the pre-existing,
  already-accepted `/about/ofek-mazor` license-disclosure pattern) -
  never "we list/represent sellers." Every other page on the site keeps
  the standard zero-תיווך gate, unchanged.
- Legal-facts grep: 67% pinui-binui threshold and 70-74/75+ tiers with
  explicit no-80+ untouched everywhere; zero 60%/§71ב in pinui-binui
  context (one pre-existing "80 ומעלה" false positive on
  `machshvon-temurot`'s unrelated 0-100 scoring calculator, already
  flagged in an earlier cycle, file untouched this cycle)
- Fabrication/outcome-promise grep on all 4 new pages: clean - zero
  fabricated deals, cities, or clients; value sections describe
  *drivers*, never a specific number
- EM-DASH scan: clean (content-lint Gate 1). Placeholder scan: clean
  (content-lint Gate 2; two loose "יש לבדוק"/"שיש לבדוק" hits found by a
  broader manual grep were normal Hebrew prose, not the bracketed
  `[יש לבדוק]` placeholder pattern - false positive, no action needed)
- TrustBlock present (default disclaimer, not suppressed) on all 4 new
  pages
- 7-body-link cap verified per edited/new page by listing every `href`
  before the `RelatedLinks` block: hub 5, binyan-shalem 5, nachla 3,
  karka-im-heter 3, kshishim 7 (7 internal + 1 external kolzchut
  citation, external doesn't count against the cap), yorshim-mechira 7
  (demotion applied, see Change 4b), diur-mugan 6. None over cap.
- Price-audit: no invented נחלה/building/land value figures anywhere;
  every value section is driver-based

### Word counts

`/mechira` ~442 words (hub, target 400-600). `/mechira/binyan-shalem`
1,835 words (target >=1800). `/mechira/nachla` 1,803 words (target
>=1800). `/mechira/karka-im-heter` 1,539 words (target >=1500). Counted
via Hebrew-word-token grep across the full `.tsx` source (title, body,
FAQ, everything rendered) - a slight overcount relative to true prose
word count since gershayim-containing tokens like `תב״ע` split into 2
matches, so real word counts are likely a little lower than these
figures but comfortably within target either way.

### Deploy evidence

Four commits pushed to `master`:
- `912eef1` - Stage-0 housekeeping (pre-existing doc-comment)
- `89db62c` - new `/mechira/` vertical + wiring (Changes 1-3)
- `42c418e` - persona bridge + pillar debt closure + CTR fixes
  (Changes 4-5)
- this report (below)

GitHub commit-status API confirms Vercel deployment
`HWgUtV765AVVKwcxbjRkbsu9Kwzt` on `42c418e` completed successfully
("Deployment has completed", state `success`).

### Post-deploy verification

`MSYS_NO_PATHCONV=1 node scripts/noindex-live-check.mjs` on all 9
new/changed URLs: **PASSED**, all `200`, `index,follow`. Live spot
checks: all 5 touched/new page `<title>` tags confirmed single company
suffix, no duplication. `nachla` live: canonical correct, `dir="rtl"
lang="he"` correct, all 6 JSON-LD blocks parse, FAQ schema/visible
parity exact (8/8), `SellerLeadForm` renders with the property-type
buttons visible (no test lead submitted). Live `/sitemap.xml`: 187
`<loc>` entries, all 4 new `/mechira/*` URLs present. Live `/llms.txt`:
new "מכירת נכסים גדולים" section present with all 4 entries. No
rollback needed.

**IndexNow note**: the first submission attempt hit the exact
Windows/Git-Bash `MSYS_NO_PATHCONV` path-mangling bug documented in
`scripts/noindex-live-check.mjs`'s header - leading-slash URL args were
silently rewritten to local Windows paths (`C:/Program Files/Git/mechira`
etc.) before `npm run indexnow` ever saw them, and the API returned `200
OK` for garbage URLs. Caught by inspecting the script's own echoed
output before trusting the response code, not by the response code
itself. Re-run with `MSYS_NO_PATHCONV=1`: correct 9 URLs submitted, `200
OK`. Flagging here as a second confirmed instance of this same class of
bug, for any future cycle invoking `npm run indexnow` with path-style
args from Git Bash.

### Authority Ceiling (honest statement)

Per the owner's own 2026-07-19/20 GEO testing, hithadshut is not cited
by ChatGPT, Gemini, or Perplexity for Hebrew who-buys-apartments
queries - and the building/nachla/land vertical launched today starts
from an even lower baseline: zero existing Google impressions (confirmed
by this cycle's own CSV grep) and zero AI-engine presence, because the
content didn't exist until today. On-site work (this cycle's four new
pages, schema, and cross-linking) is necessary but not sufficient for AI
engines to recommend the site by name. Off-site authority signals
(real third-party mentions, citations, backlinks) are the binding
constraint this on-site work alone cannot resolve - see Owner Task 2.

### Owner tasks

1. GSC URL Inspection: request indexing for
   `https://hithadshut.co.il/mechira`,
   `https://hithadshut.co.il/mechira/binyan-shalem`,
   `https://hithadshut.co.il/mechira/nachla`, and
   `https://hithadshut.co.il/mechira/karka-im-heter`.
2. Off-site authority (highest-leverage lever, no code substitute):
   obtain 2-3 real external mentions/links from relevant Israeli sources
   (real-estate portals, נחלות/מושבים forums, urban-renewal directories)
   using the canonical company name + URL.
3. Proof-collection kit for the new vertical: for any real completed
   building/nachla/land purchase, capture city + asset type + process
   duration (no client details), so a future cycle can add verified
   proof content. Until then, zero "success" content ships, per this
   cycle's own C7 gate.

---

## Cycle 2026-07-19 — seller cluster + debt closure + doorway insurance

### Precondition + scope guard

`.vercel/project.json` confirmed `projectId: prj_1rOa8XSuwPLI47jovGS11kfICq8V`
before any commit. `git remote -v` -> `hithadshut/hithadshut-website`
only. Tag `pre-cycle-2026-07-19` created and pushed at `37e516a` (local
`HEAD` == `origin/master` at start, after Task 0 also committed the
delayed 2026-07-17 report as `dc2d599` before tagging - see below).

### Stage 0 - learning + three findings surfaced before any edit

**1. `ledger.json` does not exist**, same as 2026-07-17. Confirmed via
direct file check. The real Experiment Ledger is the markdown tables in
this file. `data/gsc/2026-07-18` or later also does not exist - only
`data/gsc/2026-07-13/` is real. Per the brief's own fallback instruction,
used that export and stated the limitation plainly rather than
estimating: **no query data exists yet for מכירת דירה / למכור דירה, and
no page-level GSC data exists for `mechirat-dira` or `yorshim-mechira`**,
because the 2026-07-13 export predates both pages' launch (2026-07-14
and 2026-07-17 respectively). Any KPI baseline for those pages/queries
starts at zero, not from this export.

**2. The cycle-#2 six-page experiment lock is still active and this
cycle's own brief asked to breach it further.** `/pinui-binui`,
`/pinui-binui/mechirat-dira`, `/pinui-binui/sarvan`,
`/pinui-binui/kshishim`, `/pinui-binui/temurot`, `/pinui-binui/chok-67`
matured 2026-08-11 - still 23 days out. Checking `git show --stat
37e516a` (the 2026-07-17 content commit) showed **that cycle had already
breached the lock**: it edited `kshishim`, `sarvan`, and the pillar page
with small additive cross-links, without checking the lock first. This
is disclosed here as a correction, not repeated. Today's brief's Changes
1-3 asked for further direct edits to the still-locked `mechirat-dira`
(title rewrite, new table, new FAQ, new H2 section) and `kshishim`
(inbound link) - surfaced to the operator directly before writing
anything. **Operator decision: respect the lock strictly from here on.**
Consequence: Change 1 deferred (see below), Change 3 redirected to
`yorshim-mechira`, Change 2's new page wired for inbound links through
`yorshim-mechira`/`yorshim` instead of the locked pillar/kshishim/
mechirat-dira. Verified via `git diff pre-cycle-2026-07-19 -- ` the 6
locked paths after every commit this cycle: **empty every time.**

**3. The brief's adrk-contamination grep flagged hithadshut's own
canonical phone number as a suspected contamination signal**
("no 08-300-6068"). Checked `src/lib/site.ts`: `08-300-6068` /
`+97283006068` is hithadshut's real, sitewide phone number, and matches
the number hardcoded in this project's own `CLAUDE.md`/`technical.md`
Organization-schema template verbatim. Not contamination. No action
taken - flagged here as a likely error in the brief's own grep target,
so a future cycle doesn't waste time "fixing" the site's real phone
number.

### Task 0 - debt closure (freeze-exempt)

1. Committed the 2026-07-17 report (`dc2d599`), appending one line
   noting the delayed-commit date. No other content changed.
2. `npm run indexnow -- --all`: **200 OK, 182 URLs submitted**
   (the full sitemap as of that point - all 112 `/areas/*` URLs +
   `yorshim-mechira` + every 2026-07-17 change).
3. Operator confirmed (2026-07-19) GSC "Validate Fix" and manual
   URL-Inspection indexing requests for the top areas URLs were
   performed - recorded here as owner-task completion.

### Gate-strengthening - `scripts/noindex-live-check.mjs`

Added as instructed. Why the 2026-07-17 static gate
(`noindex-audit.mjs`) alone is insufficient, per its own header comment:
it reads `next build`'s prerendered HTML files and cannot see
response-header-level signals (`X-Robots-Tag`) or any gap between build
output and what a real client receives. This script fetches sampled
URLs from the real canonical production host instead - which also
sidesteps `src/middleware.ts`'s host-canonicalization redirect entirely
(the exact problem that forced last cycle's static-file redesign).
Windows/Git-Bash note added to the script header: MSYS mangles
leading-slash path args into Windows paths unless run with
`MSYS_NO_PATHCONV=1` - hit this live during post-deploy verification,
documented so the next cycle doesn't lose time on it.

### Changes shipped

**Change 1 [DEFERRED] - sell-or-wait strengthening.** Target
`/pinui-binui/mechirat-dira` is locked. Read the page in full first
(per the brief's own "last cycle proved briefs overestimate gaps"
instruction): it already has a bekitzur block, a 4-factor valuation
list, a full "מכור עכשיו או לחכות" section with the exact non-committal
framing requested, and the verbatim buying-claim text. There was nothing
left to add even if it were unlocked. The one genuinely new item (the
sale-and-leaseback FAQ) shipped instead on `yorshim-mechira`, credited
jointly to Change 1 and Change 5.
**Ledger:** `EXP-SELL-OR-WAIT-2026-07-19`, status **DEFERRED**, reason =
active experiment lock, revisit after 2026-08-11. Baseline captured for
that future cycle: no GSC data yet exists for this query family (see
Stage 0 finding #1).

**Change 2 [MEDIUM] - new page `/pinui-binui/diur-mugan`.** For families
selling a pinui-binui-potential unit to fund a parent's move to assisted
living. Anti-cannibalization verified before writing: `kshishim` covers
elderly rights while staying in a project; `mechirat-dira` is a general
seller-bridge; `yorshim-mechira` is heir-specific. None cover the
sell-to-fund-diur-mugan decision - real gap. ~1500 words, respectful
family-decision tone throughout, no urgency language. Covers: intent
separation, bekitzur block, who-this-applies-to (factually mentions
ייפוי כוח מתמשך as an existing legal mechanism, sourced to kolzchut.org.il
in a code comment, no legal advice given), why a pinui-binui-potential
unit is a special case (elder-tier 70-74/75+ rights, explicitly no 80+
tier, reused via cross-link not restated), the timing question (links
`mechirat-dira`'s existing section rather than restating it),
sale-and-leaseback as a bridge, a timeline-coordination section, a
practical-steps checklist, and a tax section reusing only
already-verified §4/§49ב(5) facts. `SellerLeadForm` with
`defaultPropertyType="דירה"` (`דירת הורים` isn't a valid option in the
component; used the closest existing valid value per the brief's own
fallback instruction) and `pageContext="pinui-binui-diur-mugan"`. FAQ:
8 items including all 3 brief-specified questions, buying-claim text
copied verbatim from `mechirat-dira`'s `lemi-mochrim` section, not
paraphrased. Trimmed from an initial 7 body links (with 3 duplicate
repeat-target links) down to 4 clean, single-use links, well under cap.
**Wiring, lock-safe:** `anchors.ts` (6-location pattern), `internal-
links.ts`, `sitemap.ts`, `llms-txt-manifest.ts`. No edits to the pillar,
`kshishim`, or `mechirat-dira` - inbound links instead added on
`yorshim-mechira` and `yorshim` (both unlocked), giving the new page 2
inbound links, clearing the no-orphan-pages minimum without touching any
locked file. **Follow-up flagged:** once the pillar unlocks 2026-08-11,
add `diur-mugan` to its "מדריכי המשך" children list.
**Ledger:** `EXP-DIUR-MUGAN-2026-07-19`. KPI: indexed <=7 days, first
impressions <=14 days, >=1 `seller_lead_submit` in 28 days.

**Change 3 [REDIRECTED, LOW] - AEO "who buys" block, on
`yorshim-mechira`.** Brief explicitly permitted "the most-fitting
existing seller page" as an alternative to the locked `mechirat-dira`.
Added one H2 ("מי קונה דירות עם פוטנציאל פינוי בינוי", 3-4 quotable
sentences, entity-clear) + one matching FAQ entry to `yorshim-mechira`,
which had a CTA paragraph but no dedicated quotable AEO block. Placed
here rather than duplicating `diur-mugan`'s own FAQ answer on the same
question (which stays a single FAQ item there, not a dedicated section)
so the two pages don't compete on identical content.
**Ledger:** `EXP-WHO-BUYS-AEO-2026-07-19`. KPI: impressions for מי קונה
queries; AI-citation spot-check is an owner task below.

**Change 4 [MEDIUM] - doorway insurance, 3 pairs differentiated.** GSC
sanity check on `/areas/*/*` impressions (2026-07-13 export, pre-dates
the noindex removal so these are residual numbers, still real):
highest-impression **non-promoted** pairs were `jerusalem/building-mamad`
(29 impr, pos 4.03), `jerusalem/prefab-mamad` (27 impr, pos 6.15),
`petah-tikva/prefab-mamad` (25 impr, pos 9.36), `rehovot/building-mamad`
(12 impr), `tel-aviv/building-mamad` (7 impr). Differentiated the top 3
where solid pre-existing factual anchors already existed in `areas.ts`'s
`localNote` to expand from: Jerusalem's stone-cladding requirement,
sloped-lot foundation implications, and preservation-committee review
layer; Petah Tikva's 1970s/80s building stock lacking mamad provision by
default. 158 and 127 combined words respectively (geoIntro +
extendedNotes), both clearing the 120-200 word floor. Zero invented case
studies, partner names, project counts, or reviews - pure expansion of
already-verified facts. Added to `INDEXABLE_GEO_PAIRS` in
`indexable-geo.ts` (content-richness promotion only; indexing status is
unaffected, already unconditionally `true` since 2026-07-17). This is a
different experiment from the 6-page lock (`EXP-AREAS-INDEX-2026-07-17`,
matures 2026-08-14, doesn't touch indexing status) - reasoning documented
here for the operator to overrule next cycle if read differently.
**Ledger:** `EXP-AREAS-DIFF-2026-07-19`. KPI: impressions/position for
these 3 pairs vs. the remaining undifferentiated pairs as control.

**Change 5 [LOW] - sell-and-stay FAQ on `yorshim-mechira`.** One FAQ
entry, adapted to the heir-seller context (a family member continuing to
live in the unit, not copy-pasted from the general framing). `kshishim`
correctly excluded per the brief's own self-check - still locked.
**Ledger:** `EXP-SELL-STAY-FAQ-2026-07-19`.

### Gate results

- `npm run typecheck`: pass
- `npm run lint`: pass
- `npm run build`: pass (200 routes, +1 for `diur-mugan`)
- `bash scripts/content-lint.sh` (5 gates, on all 3 commits via
  pre-commit hook): pass
- `node scripts/noindex-audit.mjs`: **pass**, 183 sitemap URLs, all
  `index,follow`
- **Experiment-lock overlap check** (new this cycle, the gate that was
  skipped 2026-07-17): `git diff pre-cycle-2026-07-19 -- ` the 6 locked
  paths, run after every commit: **empty every time**
- JSON-LD parse + FAQ-schema-parity check on `diur-mugan` (6 blocks, 8
  FAQ items, count and text match visible content) and `yorshim-mechira`
  (6 blocks, 10 FAQ items, count and text match): clean
- 7-body-link cap: `diur-mugan` at 4, `yorshim-mechira` held at exactly
  7 (one existing link demoted to plain-text reference to make room for
  the new `diur-mugan` cross-link)
- adrk-contamination grep (repo-wide): clean, with the phone-number false
  positive noted in Stage 0
- Brokerage grep (תיווך/מתווך) on all new/changed content: clean
- Legal-facts grep: 67% threshold correct; 70-74/75+ tiers correct, no
  80+ tier introduced (one line on `diur-mugan` explicitly states "no
  80+ tier" as a correct negative fact); zero 60%/71ב occurrences
  anywhere in pinui-binui context
- Fabrication/outcome-promise grep on new content: clean
- Price-audit: no stale room-reinforcement price figures touched or
  introduced
- EM-DASH scan: clean. Placeholder scan: clean.
- TrustBlock disclaimer present on `diur-mugan`
- BIDI/RTL spot check on live production: `dir="rtl" lang="he"` correct,
  no corruption

### Deploy evidence

Four commits this cycle (one more than the brief's nominal three, split
for cleaner history - docs-only vs. gate-script vs. content):
- `dc2d599` - delayed 2026-07-17 report (Task 0)
- `99b1f5d` - `noindex-live-check.mjs` + `package.json` wiring
- `e54deb2` - content (Changes 2-5 + wiring)
- this report (below)

GitHub commit status API confirms Vercel deployment
`DSDxi4MCdhwwEkLdpBFF4TNkcKVy` on `e54deb2` completed successfully.

### Post-deploy verification

`node scripts/noindex-live-check.mjs` (10 URLs incl. all 3 differentiated
areas pairs + `diur-mugan` + `yorshim-mechira`): **PASSED**, all `200`,
`index,follow`, no `X-Robots-Tag: noindex`. `diur-mugan` live: title
correct (single company suffix), canonical correct, `dir="rtl" lang="he"`
correct, all 6 JSON-LD blocks parse, `SellerLeadForm` name field present
(did not submit a test lead). `yorshim-mechira` live: new AEO section,
new leaseback FAQ, and the `diur-mugan` cross-link all confirmed present.
Live `/sitemap.xml`: 183 `<loc>` entries (182 + 1), `diur-mugan` present.
No rollback needed. IndexNow fired for the 5 changed/new URLs post-
deploy: **200 OK**.

### Differentiation roadmap progress

**11 of 112** `/areas/[city]/[service]` pairs now have hand-authored
`geoIntros`/`extendedNotes` (8 from 2026-05-03 + 3 this cycle). 101
pairs remain on the rotated generic template, serving as the control
group for `EXP-AREAS-DIFF-2026-07-19`'s KPI.

### Protected-core change proposals

None. The lock-breach disclosure above is a process correction, not a
protected-fact or rule change.

### Owner tasks

1. GSC URL Inspection: request indexing for
   `https://hithadshut.co.il/pinui-binui/diur-mugan` on day of deploy.
2. GEO baseline: ask ChatGPT, Gemini, and Perplexity in Hebrew "מי קונה
   דירות עם פוטנציאל פינוי בינוי בישראל?" and "כדאי למכור דירה לפני
   פינוי בינוי?" - record whether hithadshut is cited/named, paste
   results into next cycle's input.
3. Evidence collection: 1-2 real anonymized permit/process examples
   (city, request type, duration, no client details) - still outstanding
   from two prior cycles.

---

## Cycle 2026-07-17 — index ceiling break + Pikud Haoref cluster

*Note: this report was written 2026-07-17 but committed 2026-07-19 as
Task 0 of the following cycle, after a platform-side tool outage
prevented `git commit`/`git push` for the remainder of the 2026-07-17
session. Content below is unchanged from what was written that day.*

Normal weekly cycle, not a cap exception: last log entry was 2026-07-14
(cycle #3), and `git log` confirmed no deploy happened between then and
the start of this cycle (local `HEAD` == `origin/master` == `01e5ac9`
before starting).

### Precondition + scope guard

`git remote -v` -> `hithadshut/hithadshut-website` only. `.vercel/project.json`
confirmed `projectId: prj_1rOa8XSuwPLI47jovGS11kfICq8V`,
`projectName: hithadshut-website` before any commit. adrk-contamination
grep (repo-wide): clean. Tag `pre-cycle-2026-07-17` created and pushed at
`01e5ac9` for rollback reference.

### Stage 0 - learning + critical diagnosis correction

Read cycles #1-#3 in full. No open ledger items from those cycles
conflicted with this cycle's scope (none of the 6 files locked by
cycle #3's experiment lock, matured 2026-08-11, were touched).

**The brief's central premise for Change 1 was factually wrong, and this
was caught and corrected before any code changed.** The brief frames the
`/areas/` noindex as an undetected gate failure ("was never caught by
the gate battery"). Direct inspection of `src/content/indexable-geo.ts`
(its own header comment) and `src/content/areas.ts` (`noindexReason`
field) showed this was a **deliberate, documented anti-doorway-page
system**, built by a prior cycle (commit `0c8d1c0`, 2026-05-03),
specifically because `/areas/[city]/[service]` (28 cities x 4 services =
112 pages of rotated near-duplicate template copy) is, in that system's
own words, "the textbook doorway-pages pattern that Google's March-2026
update penalizes." Only 8 of 112 city x service pairs had been
hand-promoted to indexable after content-lead sign-off; 8 of 28 city
pages carried `noindexReason` for sub-800-word content. This was a
working quality gate, not a bug.

This conflict was surfaced to the operator directly, with the real
diagnosis and the doorway-pages risk explained, before Change 1 was
touched. **The operator confirmed: proceed exactly as briefed** - index
all ~112 pages immediately, accepting the risk the prior cycle's
architecture was built to avoid. That decision is what shipped. This is
logged here as the record of an owner override of a working safety gate,
not as a bug fix.

**Second finding:** `data/gsc/2026-07-17/` (the GSC export path the
brief cites in Stage A) does not exist in the repository. Only
`data/gsc/2026-07-13/` is present. Used the 2026-07-13 export as the
closest real data source (per prior cycles' practice of reusing the most
recent available export) and sanity-checked the brief's cited cluster
figures against it:

| Query | Brief (claimed 07-17) | Actual 2026-07-13 CSV |
|---|---|---|
| אישור ממד פיקוד העורף | pos 10.95, 102 impr | pos 10.85, 91 impr |
| רישוי פיקוד העורף | pos 8.06 | pos 8.12, 33 impr |
| פיקוד העורף היתר בנייה | pos 15.54 | pos 15.59, 34 impr |
| הג א אישור ממ ד טלפון | pos 16.18 | pos 16.91, 34 impr |
| מיגון חדר קיים | pos 32.6, 157 impr | pos 32.84, 155 impr |
| עלות מיגון חדר קיים | pos 14.75 | pos 14.98, 42 impr |
| חלופת שקד | 542 impr, pos 22.9, CTR 0.18% | 520 impr, pos 23.11, CTR 0.19% |
| חלופת שקד תיקון 139 | pos 8.77 | pos 8.85, 86 impr |

Close but not identical - consistent with natural ~4-day drift on a
real, slightly older export, not fabricated. "אישור פיקוד העורף" (the
brief's stated head term, 158 impr pos 23.01) and "מיגון לבית פרטי" (pos
16.13) do not appear as standalone rows in this CSV at all; nearby
queries exist but not those exact strings. Flagged here, not silently
corrected - the strategic direction (front-load "אישור פיקוד העורף",
address private-home framing) is sound regardless and was carried out
against the verified adjacent queries.

**Also caught during Change 1 fact-finding (Stage 0's mandated "gate
script" item):** the noindex-audit gate could not be implemented as a
`next start` + HTTP-fetch loop as first designed, because
`src/middleware.ts` 301-redirects any request whose Host header isn't
the canonical production domain - confirmed even with an explicit
`Host: hithadshut.co.il` override (curl -v showed the header was sent
correctly and still got redirected). Redesigned the gate to read
`next build`'s own prerendered HTML output directly instead of running a
server - more direct (checks exactly what ships) and sidesteps the
middleware entirely. See `scripts/noindex-audit.mjs`.

### Changes shipped

**1. [HIGH RISK] Remove noindex from all `/areas/` pages.** Owner
override, described above. `src/content/areas.ts`: removed the 8
`noindexReason` assignments (type field kept for future use).
`src/content/indexable-geo.ts`: `isGeoPairIndexable()` now always
returns `true` (signature and `INDEXABLE_GEO_PAIRS` allowlist kept as
historical record of which 8 pairs have hand-authored `geoIntros`/
`extendedNotes` - the page template still branches on this function to
decide whether to render that richer content vs. the rotated generic
intro). `sitemap.ts` needed no edit: both its filters (`!a.noindexReason`,
`isGeoPairIndexable`) now pass everything through as a natural
consequence. Truth pass on both `/areas/[city]/[service]` templates:
read in full, no invented partner names, project counts, case studies,
or reviews found - `localNote`/`extendedNotes`/`geoIntros` are factual
regional construction notes, not social proof. No "רשת שותפים" phrasing
needed since no partner-network claim existed to soften. Price check:
the `[service]` template's generic price paragraph never hardcodes the
room-reinforcement number; the `[city]` template's FAQ prices are for
building-mamad (160,000-230,000), a different service, not a conflict
with the 120,000-150,000 room-reinforcement canonical. Thin-content risk
accepted per owner decision; no bulk content generation this cycle
(budget) - differentiation roadmap proposed below.
**Rollback:** revert commit restoring the 8 `noindexReason` values and
`isGeoPairIndexable`'s conditional body (both are 2-file, single-purpose
diffs), then re-run `npm run indexnow -- --all` with the reverted
sitemap. Pre-cycle tag `pre-cycle-2026-07-17` at `01e5ac9`; pre-cycle
Vercel production deployment was the one serving before deployment
`B6sy5dZDbwccMYexdHPbpe29xnQ1` (this cycle's deploy).
**Ledger:** `EXP-AREAS-INDEX-2026-07-17`, maturation 2026-08-14. KPI:
indexed `/areas/*` count in GSC, impressions/clicks on `/areas/*`.

**2. [MEDIUM] Pikud Haoref cluster push,
`guides/home-front-command-approval`.** This page was already strong
(direct-answer block, TL;DR, KeyStats, a dedicated official-contact-
channels section, and a FAQ entry correctly answering the phone-intent
query with no fabricated number) - confirmed by reading it in full
before editing, so no content-section rewrite was needed. Scope was:
title/meta reordered to lead with the weakest cluster query ("אישור
פיקוד העורף", pos ~23) in the first ~15 characters while keeping
"רישוי" and "היתר בנייה" (the two strongest queries, pos ~8 and ~15.5);
`DATE_MODIFIED` bumped to 2026-07-17; a code comment added citing
oref.org.il/heb/contact-page/ (retrieved 2026-07-17) next to the
contact-channels section for audit-trail purposes, no visible-copy
change since the existing text was already correct (no phone number
published, links to the official page instead). Verified `AnswerBlock`'s
`includeFaqSchema` defaults to `false` on this page - no duplicate
FAQPage schema, confirmed by reading the component. Added the 2 inline
body-copy links that were genuinely missing (confirmed by grep before
adding - `guides/mamad-permit-exemption-2026` already linked here twice,
no edit needed there): one in `services/room-reinforcement`'s
`quickAnswer` block, one in `compare/mamad-vs-miggun-vs-migunit`'s body
prose. Added one more link card to the shared
`/areas/[city]/[service]/page.tsx` "מידע נוסף וקישורים מקצועיים" block -
a single template edit that fans out to all 112 now-indexed area pages.
**Ledger:** `EXP-PIKUD-CLUSTER-2026-07-17`. KPI: position of the 5
cluster queries, guide CTR.

**3. [MEDIUM] New page `/pinui-binui/yorshim-mechira`** - for heirs who
inherited a unit already inside an active/potential pinui-binui project
and are weighing sell-vs-stay. Verified before writing (not assumed)
that this doesn't cannibalize: `/pinui-binui/yorshim` covers heir
*rights* while staying in the project (tax exemption, malkod ha-yorshim,
contract clauses) with zero selling-decision content; `/pinui-binui/
mechirat-dira` is a general seller-bridge for any owner, heirs get one
FAQ line; `/madrichim/mechirat-dira-beyerusha` is inheritance-sale for
any building, explicitly not pinui-binui-specific. Confirmed via grep
that neither `kshishim` nor `sarvan` (which already cross-link to
`mechirat-dira` for "sell instead") linked to anything heir-specific.
1530 words. Structure: intent-separation opening (cross-links all 3
related pages), bekitzur direct-answer block, who-this-applies-to,
selling mechanics for an inherited unit mid-project, elder-tier-
transfer-then-sell interaction (reuses `yorshim`'s already-verified
70-74/75+ tiers, no 80+ tier, translated into "does selling forfeit an
inherited elevated-tier right"), a sell-before-vs-after-signing decision
table (non-committal framing, no outcome promises), a section
distinguishing co-heir-blocks-sale (private co-ownership dissolution,
cross-links the general inheritance-sale guide) from
neighbor-blocks-project (67% mechanic, cross-links chok-67/sarvan,
explicit that a neighbor's refusal never blocks the heir's own private
sale), a practical-steps checklist, and a tax section reusing only the
already-verified §4/§49ב(5) facts with a nevo.co.il citation. CTA reuses
`SellerLeadForm` with `defaultPropertyType="דירת ירושה"` and
`pageContext="pinui-binui-yorshim-mechira"` (both pre-existing, additive
props - confirmed unset on every other page, no regression) - buying
claim text matched verbatim to the already owner-verified wording on
`mechirat-dira` ("רוכשים דירות, בניינים ומגרשים במסלול ישיר... עובדים
מול משקיעים") rather than paraphrased. Trimmed from an initial 10 body
links down to exactly 7 (technical.md's per-page cap) by removing
redundant repeat links to the same target and referencing the guide by
name instead where a link had already appeared higher on the page.
Wired into `src/lib/anchors.ts` (namespace href + `LinkTarget` union +
all 4 keyed records), `src/data/internal-links.ts` (7 outbound + 4
inbound entries), `src/app/sitemap.ts`, `src/content/llms-txt-
manifest.ts`, the `/pinui-binui` pillar's "מדריכי המשך" children list
(pillar-links-to-all-children hard rule), and one additive cross-link
each on `yorshim`, `kshishim`, and `sarvan` (existing content on all 3
otherwise untouched).
**Ledger:** `EXP-INHERITANCE-PILLAR-2026-07-17`. KPI: indexed <=7 days,
first cluster impressions <=14 days, >=1 `seller_lead_submit` in 28 days.

**4. [MEDIUM] `services/room-reinforcement`, light touch.** Already met
most of the brief on inspection (canonical 120,000-150,000 price,
full comparison table, a "when reinforcement isn't enough" section) -
confirmed by reading the whole file before editing, so no rewrite was
done. Two additive edits: linked "אישור פיקוד העורף" inline in the
`quickAnswer` block (previously plain bold text, now links to the
guide - this single edit also satisfies Change 2's ask from the other
direction); added one new FAQ entry, "האם שיפור מיגון מתאים לבית פרטי?",
answered per CLAUDE.md hard rules #2/#3 (yes for this service in any
region, explicitly distinguishing from מיגונית which is not a
private-home solution in the center/coastal region), cross-referencing
the comparison page. No title/meta change - already leads with cost
intent, matching the brief's ask; no identifiable improvement without
new data.
**Ledger:** `EXP-ROOM-REINF-2026-07-17`.

**5. [LOW] `chalufat-shaked` CTR.** Title already led with the head term
("חלופת שקד 2026") and kept "תיקון 139"; description tightened for CTR
without new claims. `DATE_MODIFIED` bumped to 2026-07-17. Fixed a
pre-existing duplicate company-name-suffix bug on this exact title while
already rewriting it (old title ended `...הבנייה | התחדשות`, and the
root layout's title template already appends the full company name -
the same bug class cycle #3 found and fixed on 3 other files, flagged
there as a ~40-file sitewide cleanup candidate; this one file is now
fixed as a side effect of touching it this cycle, the other ~39 remain
out of scope). `tama-38/page.tsx` already linked to `/chalufat-shaked`
twice (confirmed via grep) - no edit needed there. `/pinui-binui` did
not link to it (confirmed via grep) - added one new sub-question block
("מה ההבדל מחלופת שקד") to the pillar's existing 9-block hub, matching
its established pattern, no restructuring of existing blocks.
**Ledger:** `EXP-SHAKED-CTR-2026-07-17`.

### Gate results

- `bash scripts/content-lint.sh` (5 gates, run standalone + via
  pre-commit hook on both commits): pass
- `npm run typecheck`: pass
- `npm run lint`: pass (0 errors; fixed 2 pre-existing-this-cycle
  unused-var warnings on `isGeoPairIndexable`'s params via a documented
  `eslint-disable` rather than dropping the params, so callers don't
  need edits if this ever reverts)
- `npm run build`: pass (199 routes, +1 for the new page)
- `node scripts/noindex-audit.mjs` (new permanent gate): **pass** - all
  182 sitemap URLs confirmed `index,follow` in the prerendered build
  output, including all 112 `/areas/*` URLs. `/admin/seo-dashboard`
  correctly sampled as `noindex` and correctly absent from the sitemap
  (negative-case check).
- JSON-LD parse check on all 10 changed/new + spot-checked pages: clean,
  all `Article`/`FAQPage`/`BreadcrumbList`/`Service`/`LocalBusiness`
  blocks parse. FAQPage schema on the new page verified to mirror the
  8 visible FAQ items exactly (count and text, programmatically diffed).
- adrk-contamination grep (repo-wide): clean
- Brokerage grep (תיווך/מתווך) on all changed files: clean - one draft
  instance of "לתיווך פרטני" was caught and reworded before commit (see
  new page, tzaadim section)
- Legal-facts grep: 67% pinui-binui threshold used correctly and
  consistently; 70-74/75+ elderly tiers used correctly, no 80+ tier
  introduced; zero occurrences of 60%/71ב anywhere in pinui-binui
  context repo-wide
  (one unrelated "80 ומעלה" hit in `machshvon-temurot`'s 0-100 scoring
  calculator is a false positive, not an elderly-tier claim, and that
  file is untouched this cycle)
- Fabrication/outcome-promise grep (מבטיחים/מובטח/בוודאות/נתחייב) on the
  new page: clean
- Price-audit: only 120,000-150,000 tied to room-reinforcement anywhere
  it's mentioned; the 160,000-220,000 figure that appears on that same
  page is in a comparison-table row explicitly labeled ממ״ד תקני (a
  different service), not a mislabel
- Disclaimer: `TrustBlock` default disclaimer present on the new page
- Previous-cycle-locked files (6-page cycle #3 experiment lock,
  maturation 2026-08-11): untouched, verified via `git diff` against
  those 6 paths after both commits - empty both times

### Indexing report

Sitemap: 182 URLs (up from 71 before Change 1's areas unblock - 182
total now includes 112 `/areas/*` URLs, all newly `index,follow`, plus
the new pillar page). `robots.txt` unchanged, still explicitly allows
Googlebot + the 14 listed AI-crawler user agents. `llms.txt` manifest
updated with the new page.

### Deploy evidence

Two commits pushed to `master`:
- `60087b8` - fix commit (noindex removal + `noindex-audit.mjs` +
  `package.json` wiring)
- `37e516a` - content commit (Changes 2-5 + new page + all linking/
  sitemap/manifest wiring)

GitHub commit status API confirms Vercel deployment
`B6sy5dZDbwccMYexdHPbpe29xnQ1` on `37e516a` completed successfully
("Deployment has completed", state `success`), confirming merge-to-
`master` auto-deploys to production on this project.

### Post-deploy verification

Live HTTPS fetch checks against production (no Playwright available in
this sandboxed session, same disclosed limitation as cycles #1-#3):

- All 6 brief-specified sample URLs + the new page + `chalufat-shaked` +
  `pinui-binui` hub: `200`, `<meta name="robots" content="index,
  follow"/>` confirmed on every one, including `areas/haifa` and
  `areas/kfar-saba/room-reinforcement` (both previously noindexed).
- New page: `<title>` correct (single company suffix, not duplicated),
  `dir="rtl" lang="he"` on `<html>`, canonical tag correct, all 6 JSON-LD
  blocks (`Organization`, `WebSite`, `Article`, 2x `BreadcrumbList`,
  `FAQPage`) parse cleanly, `SellerLeadForm`'s name field present in the
  rendered HTML (form renders; did not submit a real test lead to avoid
  creating a fake entry in the operator's inbox).
- `chalufat-shaked` live `<title>` confirmed single-suffix
  ("...ומה זה אומר | התחדשות בינוי ויזמות") - the duplicate-suffix fix
  is live.
- Live `/sitemap.xml`: 182 `<loc>` entries, 112 containing `areas/`, 1
  containing `yorshim-mechira` - matches the local build exactly.
- `/robots.txt`: AI-bot allowlist confirmed still present live.

No rollback needed.

### Protected-core change proposals

None. Change 1 is an explicit, disclosed owner override of an existing
protected mechanism (the doorway-page promotion gate), not a proposal to
change a protected fact or rule.

### Differentiation roadmap (report only, not built this cycle)

Per the accepted doorway-pages risk on Change 1: propose batch-adding
hand-authored `geoIntros`/`extendedNotes` (the mechanism already built
in `indexable-geo.ts`/`areas.ts`) to a handful of the highest-impression
now-indexed city x service pairs each future cycle, prioritized by
whichever pairs show real impressions in the next GSC pull, until the
full 112 have genuine city-specific differentiation rather than only the
8 pairs that have it today.

### Uncommitted-files triage

Unchanged again this cycle, same set flagged in cycles #1-#3's logs
(legal-page drafts, logo/OG-image assets, `/about/ofek-mazor`,
`/services/migunit`, scripts, planning docs, the full raw GSC CSVs kept
local/uncommitted per the public-repo reasoning already on record). No
new uncommitted files were left behind by this cycle - `git status`
after both commits shows only the same pre-existing pile.

### Owner tasks

1. In GSC: open the noindex coverage issue for `/areas/*` and click
   "Validate Fix" (אימות תיקון) now that the deploy is live.
2. In GSC URL Inspection, request indexing for the 10 highest-potential
   `/areas/` URLs (prioritizing cities with existing impressions per the
   brief): `jerusalem`, `givatayim`, `rishon-lezion`, `modiin`,
   `ramat-hasharon`, `ramat-gan`, plus `tel-aviv`, `haifa`, `netanya`,
   `petah-tikva`. Also request indexing for
   `https://hithadshut.co.il/pinui-binui/yorshim-mechira`.
3. Evidence collection: provide 1-2 real, anonymized permit/process
   examples (city, request type, duration, no client details) for future
   Pikud Haoref proof content, as asked in the brief.

---

## Cycle 2026-07-14 (cycle #3) — inheritance-seller pillar + F-cluster domination

Logged as the **third owner-approved exception to the one-deploy-per-week
cap** (approved in chat 14.07.2026), per the precondition in this cycle's
brief.

### Precondition + scope guard

- Verified cycle #2 (2026-07-14) is fully deployed and matches remote:
  local `HEAD` == `origin/master` == `6e2a926` before starting. Proceeded.
- Scope guard: `git remote -v` -> `hithadshut/hithadshut-website` only.
  Zero `adrk` reference anywhere in the repo (grep clean). Brokerage grep
  (תיווך/מתווך/broker) run against every new/changed file; one false
  positive found and fixed (see Gate results).

### Stage 0 - learning + experiment-lock verification

Read this file's cycle #1 and #2 entries in full. Confirmed the 6-page
experiment lock from cycle #2 (maturation 2026-08-11): `/pinui-binui`,
`/pinui-binui/temurot`, `/pinui-binui/chok-67`, `/pinui-binui/sarvan`,
`/pinui-binui/kshishim`, `/pinui-binui/mechirat-dira`. None of these were
touched - verified twice: once before starting (`git diff` against
`origin/master` was empty because no changes existed yet) and again as a
hard gate after every commit (`git diff pre-cycle-2026-07-14b HEAD --
<6 files>`), both times empty.

Verified `/pinui-binui/yorshim` and `/pinui-binui/yazam` hold **no**
active ledger entries (checked both cycle #1's and cycle #2's ledger
tables in this file) - both were pre-Experiment-Ledger pages (shipped
2026-05-03), so both were cleared for editing this cycle per the brief.

Reused `data/gsc/2026-07-13/דפים.csv` and `שאילתות.csv`. Sanity anchors,
0% deviation:

| Anchor | Brief | Actual (CSV) |
|---|---|---|
| `/pinui-binui/yazam` | ~134 imp, pos ~45.5 | 134 imp, pos 45.53 |
| "יזם פינוי בינוי" | ~109 imp, pos ~35.3 | 109 imp, pos 35.31 |

No conflicts found between the brief's canonical legal anchors (67%
pinui-binui threshold, 70-74/75+ senior tiers with no 80+ tier,
inheritance-is-not-a-transaction under §4, §49ב(5) heir exemption) and
this site's own already-shipped content on `/pinui-binui/yorshim` and
`/pinui-binui/mechirat-dira` - the new page's tax section reuses the same
verified §4/§49ב(5) citations already live on those two pages, rather
than re-deriving them.

### Changes shipped

**1. New page `/madrichim/mechirat-dira-beyerusha`** - general
inheritance-sale pillar (cluster C, not urban-renewal-specific). H1
"מכירת דירה בירושה: מס שבח, צו ירושה, וכל הדרכים למכור". Opens with an
explicit intent-separation paragraph distinguishing three related pages:
this one (selling ANY inherited apartment, any building), `/pinui-binui/
mechirat-dira` (selling before pinui-binui, for the potential), and
`/pinui-binui/yorshim` (heirs' rights inside an active pinui-binui
project) - with cross-links to both (permitted: links FROM new pages TO
locked pages). Sections: bekitzur short-answer block; hashlavim (tzav
yerusha steps, incl. a table of what can start before the order vs. what
must wait); mas-shevach (§4 not-a-transaction, §49ב(5) exemption,
partial-share sales, sourced to nevo.co.il inline); kama-yorshim (joint
sale / heskem chalukat izavon / peruk shituf for a holdout heir);
binyan-yashan (cross-links to the two locked-adjacent pages); bli-
lehitrotzetz (the 4 owner-verified claims only: direct purchase,
investor channel, occupied-apartment purchase, pre-tzav-yerusha
engagement with completion explicitly conditioned on the order); 8-item
visible FAQ + matching FAQPage schema. Reuses `SellerLeadForm` (2 mid-
page placements + 1 pre-footer) with a new optional `defaultPropertyType`
prop pre-selecting "דירת ירושה", and a new optional `pageContext` prop
tagging the `seller_lead_submit` GA4 event - both additive with safe
defaults, verified to leave `/pinui-binui/mechirat-dira`'s rendered
output and event payload unchanged (that page never passes either prop).
Wired into `src/lib/anchors.ts`, `src/data/internal-links.ts` (4 outbound
+ 3 inbound entries), `src/app/sitemap.ts`, `src/content/llms-txt-
manifest.ts`, and a new card in the `/madrichim` hub's "זכויות, ערבויות
וירושה" category (which also auto-updates the hub's `CollectionPage`
schema). Before: 0 baseline (new page). Expected KPI: indexed <=7 days,
first impressions on cluster-C queries <=14 days, >=1
`seller_lead_submit` in 28 days.

**2. `/pinui-binui/yazam` strengthening.** Baseline: page 134 imp, pos
45.53; query "יזם פינוי בינוי" 109 imp, pos 35.31. Added a bekitzur
short-answer block (previously the page opened straight into a plain
paragraph, no direct-answer chunk for AI extraction); a new "מי מחליט על
היזם" section clarifying the choice is the tenants' own decision via
נציגות דיירים and the same consent threshold as the project itself (links
`/pinui-binui/chok-67`); an expanded ערבויות paragraph on statutory deal-
content guarantee requirements linking `/pinui-binui/eravut`. Title/meta
rewritten to front-load the exact query: "יזם פינוי בינוי 2026: איך
בוחרים, 12 שאלות ודגלים אדומים" (was "איך בוחרים יזם פינוי בינוי 2026:
מדריך מלא"). The existing 12-question list, 8-red-flag list, comparison
table, background-check list, and 8-item FAQ (already covering the
target intent) were left as-is. Expected KPI: "יזם פינוי בינוי" pos 35.3
-> under 20 within 28 days.

**3. `/pinui-binui/yorshim` intent separation.** Verified no active
ledger entry (confirmed above). Added an explicit second opening
paragraph stating this page's scope is heirs **inside an active
pinui-binui project** specifically, with a cross-link to the new general
pillar for readers in the broader "just inherited an apartment" case.
Title/meta sharpened to lead with "בפרויקט פינוי בינוי פעיל" (was
generic "ירושת דירה בפינוי בינוי 2026"). Added the new pillar to this
page's `RelatedLinks`. No changes to the existing malkod/neyar-emda/
saifei-haskem/zechuyot-gil content - all already-verified facts kept
verbatim.

**4. GEO/AEO layer.** `llms.txt` manifest: new pillar added under
"התחדשות עירונית" (cross-cluster placement, since its heaviest links are
into that cluster even though its own scope is broader); yazam and
yorshim manifest descriptions updated to match their sharpened on-page
content. `Organization` schema `serviceType` gained "רכישת דירות תפוסות
(המוכר ממשיך לגור בדירה)" - added only because that claim is now visible
body content on the new page, per the schema-mirrors-visible-content
rule. `robots.txt` verified unchanged and still AI-bot-compliant (no
edit needed). The 5 conversational queries for the owner's GEO baseline
(see Owner tasks) are listed there.

**5. Indexing + hygiene audit.** Full report at
`docs/INDEXING_REPORT_2026-07-14b.md`: sitemap covers the new URL,
canonical/robots audit clean (all 4 touched/new pages `index:true` via
`buildMetadata()`), orphan check passed (new page has 3 recorded inbound
links), JSON-LD validated by a clean `npm run build` across all 198
routes. Uncommitted-files triage below.

### Bug found and fixed via post-deploy check (not one of the 5 changes)

Post-deploy `<title>` inspection on the 3 files this cycle touches showed
a **duplicate company-name suffix**: `... | התחדשות | התחדשות בינוי
ויזמות`. Root cause: the root layout's title template
(`%s | התחדשות בינוי ויזמות`, `src/app/layout.tsx`) already appends the
company name to every page; the new pillar's and the yazam/yorshim
rewritten titles additionally ended in `| התחדשות`, which pre-existed on
yazam/yorshim's *original* titles too (this cycle inherited the pattern
rather than introducing it, and then copied it into the new page). Fixed
in a follow-up commit (`cfdea2b`) for the 3 files this cycle controls;
verified live post-fix. **The same `| התחדשות` suffix pattern exists on
~40 other `page.tsx` files sitewide** (`grep -rn 'TITLE = "[^"]*|
התחדשות"' src/app --include=page.tsx` -> 40 matches) - pre-existing,
out of this cycle's scope (would blow the max-5-changes budget and
touches many files with no other reason to edit this cycle), **flagged
here as a follow-up cleanup candidate** for a dedicated future cycle.

### Ledger entries

Opening fresh entries, maturation **2026-08-11** (matches this cycle's
+28-day window from 2026-07-14; unrelated to the cycle #2 lock's
maturation on the same date - these are three different pages):

| Page | Baseline (2026-07-14) | Change | Expected | Maturation |
|---|---|---|---|---|
| `/madrichim/mechirat-dira-beyerusha` | new page, 0 baseline | new inheritance-sale pillar + form | indexed <=7 days, seller_lead_submit >=1 in 28 days | 2026-08-11 |
| `/pinui-binui/yazam` | pos 45.53 (page), "יזם פינוי בינוי" pos 35.31 | short-answer block + מי-מחליט section + ערבויות expansion + title/meta | "יזם פינוי בינוי" pos <20 | 2026-08-11 |
| `/pinui-binui/yorshim` | not separately tracked (pre-ledger page) | intent-separation paragraph + cross-link + title/meta sharpening | no ranking regression on existing "ירושה"-cluster queries; increased qualified traffic (in-project intent) | 2026-08-11 |

### Gate results

- `bash scripts/content-lint.sh` (5 gates, run standalone + via
  pre-commit hook on both commits): pass
- `npm run typecheck`: pass
- `npm run lint`: pass
- `npm run build`: pass (198 routes, +1 for the new page)
- Brokerage grep (תיווך/מתווך/broker) across new/changed files: **1 false
  positive found and fixed** - "תיווך של עורך דין ניטרלי" in the new
  page's multi-heir section used תיווך in its "mediation" sense, not real-
  estate brokerage, but was reworded to "ליווי" to keep the gate
  literal-string-clean. The only other hit (`src/lib/schema.ts`,
  "רישיון תיווך מקרקעין" - Ofek Mazor's real broker license number on the
  `/about/ofek-mazor` Person schema) is pre-existing, untouched this
  cycle, and refers to a real professional credential disclosure, not
  brokerage-as-a-service language.
- Fabrication grep (percentages/premiums/testimonials/counts) on the new
  page: clean
- Legal-source gate: every legal/tax statement on the new page carries an
  adjacent nevo.co.il source comment (§4, §49ב(5) לחוק מיסוי מקרקעין)
- adrk-contamination grep: clean (repo-wide)
- EXPERIMENT-LOCK gate: `git diff pre-cycle-2026-07-14b HEAD -- ` the 6
  locked files, run after every one of the 3 commits: **empty every
  time**
- Claims gate: grep for stronger promise language (מבטיחים/מובטח/
  בוודאות/נתחייב) on the new page: clean - only the 4 owner-verified
  claims appear, phrased with the required precision on the pre-tzav-
  yerusha engagement (completion explicitly conditioned on the order)
- Disclaimer: visible on the new page (mas-shevach section) plus the
  standard `TrustBlock` sitewide disclaimer on all 3 touched/new pages
- Previous-cycle files (all 6 locked pinui-binui pages,
  `/guides/home-front-command-approval`, `/services/room-reinforcement`)
  untouched this cycle

### Indexing report

See `docs/INDEXING_REPORT_2026-07-14b.md`.

### Post-deploy verification

No browser-automation tool (Playwright) was available this session -
`npx playwright` requires an offline package install this sandboxed
session couldn't complete, same limitation disclosed in cycles #1 and
#2's logs. Used live HTTPS fetch checks instead against production:

- All 6 checked URLs (new page, yazam, yorshim, madrichim hub,
  sitemap.xml, llms.txt) return `200`.
- New page: canonical tag correct, `Article` + `FAQPage` +
  `BreadcrumbList` JSON-LD all present exactly once, `dir="rtl"
  lang="he"` on `<html>`, lead form present, `tel:` link correct.
- Caught and fixed the title-suffix bug above via this exact check
  (`<title>` inspection) - the value of live verification over
  build-success alone.
- `/madrichim` hub card for the new page confirmed live.
- Confirmed `/pinui-binui/mechirat-dira` (locked) unchanged: `200`,
  identical `<title>` to its pre-cycle value.
- Homepage: `200`.

### Protected-core change proposals

None this cycle protected-core-wise. One **technical proposal** raised
above (title-template duplicate-suffix cleanup across ~40 pages) for a
dedicated future cycle - not a content-rule change, so not gated by the
protected-core process, but flagged here since it's sitewide.

### Uncommitted-files triage (report only, no commits taken)

Every pre-existing uncommitted file, unchanged again this cycle per the
"don't touch files outside this cycle's scope" guard, with a
recommendation for the owner to action next cycle:

| Item | Recommendation | Why |
|---|---|---|
| `public/manifest.webmanifest` | **Delete** | `src/app/manifest.ts`'s own comment states it explicitly replaces this static file. Dead/shadowed duplicate. |
| `public/llms.txt` | **Delete** | Shadowed by the live `src/app/llms.txt` dynamic route (confirmed both exist and collide on the same path); content is stale relative to the curated manifest. |
| `01-privacy-policy.md`, `02-terms-of-use.md`, `03-accessibility-statement.md`, `04-form-and-cookie-snippets.md` | Keep-pending | Look like drafts for the already-live `/privacy`, `/terms`, `/accessibility` routes. Needs a content-lead diff against the live pages before deciding integrate vs. discard. |
| `legal.zip`, `data/2026-07-13.zip` | Keep-pending / likely delete | `data/2026-07-13.zip` is the already-extracted, already-used (cycle #1) GSC export archive - safe to delete once owner confirms. `legal.zip` contents unverified this session; may relate to the 01-04 legal drafts above - review together. |
| `data/gsc/2026-07-13/*.csv` (7 files) | Keep-pending, do not commit | Full raw GSC export. Cycle #1's log already disclosed a deliberate decision to keep the full per-page/per-query breakdown local and uncommitted (only the aggregate `parsed.json` is committed) since this is a **public** repo. Same reasoning applies. |
| `OPERATIONAL_MANDATE_V2.md` | Recommend **commit** | `scripts/content-lint.sh`'s own header comment cites this file as its authority source ("per OPERATIONAL_MANDATE_V2.md חלק ו'"). It's load-bearing documentation for a script that's already committed and running in the pre-commit hook; leaving it uncommitted is an inconsistency risk for future sessions/maintainers. |
| `PERATIONAL_MANDATE_V2.md.txt` | **Delete** | Appears to be an accidental duplicate/typo'd save of `OPERATIONAL_MANDATE_V2.md` (missing leading "O", stray `.txt` extension). |
| `LOGO_V2_POST_DEPLOY.md`, `POST_DEPLOY_TASKS.md`, `ROAD_TO_NUMBER_1_ISRAEL.md` | Keep-pending | Planning/task-tracking docs from prior sessions; may still be load-bearing for upcoming work. Owner call. |
| `public/logo-transparent-full.png`, `public/logo-white-bg.jpg`, `public/logo-white-bg.png`, `public/og-image-old.jpg`, `public/og-image-with-logo.jpg` | Keep-pending | Not referenced anywhere in `src/` (grep clean) - currently orphaned assets, likely inputs for the pending work described in `LOGO_V2_POST_DEPLOY.md`. Not urgent. |
| `public/projects/*.svg` (5 files) | Keep-pending, low priority | `src/content/projects.ts` (already committed) references `.jpg` filenames for these same projects, not `.svg` - these are the known placeholder assets the file's own comments describe (`hasRealImage: false`, tracked as B-020), not a broken-reference risk. |
| `public/a1b2c3d4e5f678901234567890abcdef.txt` | Keep-pending | Filename pattern matches a search-console domain-verification token. Owner should confirm which webmaster tool this verifies before any action. |
| `scripts/_parity_audit.mjs`, `scripts/gsc-ping.ts`, `scripts/notify-indexnow.ts` | Keep-pending | Utility scripts from prior sessions, not part of this cycle's pipeline. Owner call on whether to commit. |
| `src/app/about/ofek-mazor/`, `src/app/apple-icon.tsx`, `src/app/compare/migunit-vs-mamad-muchan/`, `src/app/guides/architect-mamad-role/`, `src/app/icon.svg`, `src/app/icon.tsx`, `src/app/opengraph-image.tsx`, `src/app/services/migunit/`, `src/components/MamadCostCalculator.tsx` | Keep-pending | Same set flagged unchanged in cycles #1 and #2's logs - already build-clean and typecheck-clean, not shipped per each cycle's "max 1 new page" scope. Still awaiting a dedicated review/ship cycle. |

### Owner tasks

1. Submit these 4 URLs in GSC URL Inspection -> Request Indexing:
   - `https://hithadshut.co.il/madrichim/mechirat-dira-beyerusha`
   - `https://hithadshut.co.il/pinui-binui/yazam`
   - `https://hithadshut.co.il/pinui-binui/yorshim`
   - `https://hithadshut.co.il/madrichim`
2. GEO baseline - run these 5 conversational queries once each in
   ChatGPT/Gemini/Perplexity and save screenshots as the pre-measurement
   baseline for the 2026-08-11 verdict:
   - "ירשתי דירה עם האחים שלי ואנחנו רוצים למכור, מאיפה מתחילים"
   - "אפשר למכור דירה בירושה לפני צו ירושה"
   - "מי קונה דירות ישנות בישראל"
   - "איך בוחרים יזם לפינוי בינוי ומה השאלות שצריך לשאול"
   - "מי מחליט על היזם בפינוי בינוי"
3. Fresh GSC CSV export on 2026-07-21 into `data/gsc/2026-07-21/` for the
   next cycle's measurement (per cycle #2's already-standing ask, still
   open).
4. Approve/reject the uncommitted-files triage list above - in
   particular the two **Delete** recommendations
   (`public/manifest.webmanifest`, `public/llms.txt`, both confirmed
   shadowed/superseded by live dynamic routes) and the **commit**
   recommendation for `OPERATIONAL_MANDATE_V2.md`.
5. Decide on the sitewide title-template duplicate-suffix cleanup
   (~40 pages) flagged above - candidate for a dedicated technical cycle,
   not a content cycle.
6. Cycle #2's still-open ask: resolve the two flagged fact-check
   conflicts (60%/71ב consent threshold vs. the verified 67%; whether an
   80+ elderly tier exists) if there's an authoritative source this
   session's web search didn't find.

---

## Cycle 2026-07-14 (cycle #2) — pinui-binui cluster domination + seller bridge

Logged as an **owner-approved exception to the one-deploy-per-week cap**
(approved in chat 14.07.2026), per the precondition in this cycle's brief.

### Precondition + scope guard

- Verified the 2026-07-13 cycle (cycle #1) is fully deployed: local `HEAD`
  matches `origin/master` at `5e32d9c`, and its own log confirms a clean
  Vercel production deploy. Proceeded.
- Scope guard: `git remote -v` → `hithadshut/hithadshut-website` only, zero
  adrk reference anywhere in the repo or diff (grep clean). Brokerage grep
  (תיווך / מתווך / broker) clean on the new/changed content.

### Stage 0 — learning + critical fact-check

Read this file's cycle #1 entry and the Experiment Ledger it created (5
entries, maturation 2026-08-10; none of them concern the pinui-binui cluster,
so nothing to disturb). Re-used `data/gsc/2026-07-13/דפים.csv` and
`שאילתות.csv` (the full per-page/per-query CSVs, not just `parsed.json`'s
totals). **All sanity anchors matched the brief exactly, 0% deviation**:

| Anchor | Brief | Actual (CSV) |
|---|---|---|
| `/pinui-binui` | ~1792 imp, pos ~28.5, CTR ~0.56% | 1792 imp, pos 28.5, CTR 0.56% |
| `/pinui-binui/temurot` | ~1784 imp, pos ~13.1 | 1784 imp, pos 13.05 |
| `/pinui-binui/sarvan` | ~518 imp, pos ~33.6 | 518 imp, pos 33.61 |
| `/pinui-binui/kshishim` | ~424 imp, pos ~41.7 | 424 imp, pos 41.74 |
| "פינוי בינוי אחוז הסכמה" | ~104 imp, pos ~59 | 104 imp, pos 59.09 |
| "כמה זמן לוקח פינוי בינוי" | ~116 imp, pos ~46 | 116 imp, pos 46.32 |
| "פינוי בינוי קבלת 2 דירות" | ~106 imp, pos ~29.6 | 106 imp, pos 29.63 |
| "דייר סרבן" | ~123 imp, pos ~46.5 | 123 imp, pos 46.46 |
| "פינוי בינוי גיל 70" | ~117 imp, pos ~53.3 | 117 imp, pos 53.26 |
| "זכויות פינוי בינוי לקשישים" | ~75 imp, pos ~61.9 | 75 imp, pos 61.92 |

**Critical conflict found and resolved before writing any content** (per
the LEGAL CONTENT SOURCE RULE: "if verification fails, the specific claim
does not ship"):

1. The brief's own "verified anchors" section stated the pinui-binui
   consent threshold to sue a holdout as **"60% per section 71ב of the
   Land Law, distinct from Tikun 163."** Web search against nevo.co.il's
   own hosted text of חוק פינוי ובינוי (עידוד מיזמי פינוי ובינוי),
   תשס"ו-2006, kolzchut.org.il, and multiple independent law-firm sources
   all agree the actual, currently-effective threshold is **67%** (down
   from 80%, 2024 amendment) — matching this site's own already-verified,
   already-shipped content on `/pinui-binui`, `/pinui-binui/chok-67`, and
   `/pinui-binui/sarvan`, and matching CLAUDE.md's hard rule #4 ("pinui-binui
   compound, 67% to sue holdout"). Per CLAUDE.md ("if a user prompt
   conflicts with this file, this file wins"), **60% does not ship
   anywhere in this cycle's content.** Every new/changed section uses the
   verified 67% figure.
2. The brief also asserted "additional tiers exist for 75+ and 80+" for
   elderly rights. Web search (kolzchut.org.il, multiple law-firm
   summaries) confirms only **two** tiers exist: 70-74 (one alternative of
   three) and 75+ / terminally ill / נכות סיעודית רמה 5-6 (all three
   alternatives). **No 80+ tier exists** in the sources found. No 80+ tier
   was introduced; the existing, already-correct 70+/75+ structure on
   `/pinui-binui/kshishim` was kept and reused verbatim in the new page.

**Flagging both to the operator explicitly, as instructed**: if either
figure (60%/71ב, or an 80+ tier) came from a specific internal source the
operator has that wasn't found in this search, surface it and this cycle's
content will be corrected in a follow-up commit. Absent that, 67% and the
70+/75+ structure are what shipped.

### Changes shipped

**1. New page `/pinui-binui/mechirat-dira`** — seller-bridge page with
integrated lead form. H1 "מכירת דירה לפני פינוי בינוי: כמה שווה הפוטנציאל
ולמי מוכרים". Short-answer block, valuation-mechanism section (project
stage / certainty / expected תמורות, explicit "אין אחוז אחיד"), balanced
sell-vs-wait framework (links `/madrichim/luach-zmanim-pinui-binui-2026`
and `/pinui-binui/sarvan` for risk factors), heir section (ירושה אינה
מכירה לפי סעיף 4 לחוק מיסוי מקרקעין; פטור אפשרי לפי סעיף 49ב(5), תנאים
מצטברים; קישור למקור בגוף הטקסט לצד כל טענה), 70+/75+ section
cross-linking the rewritten `/pinui-binui/kshishim`, "who we buy from and
how" section using **only** the two owner-verified claims (direct
purchase of apartments/buildings/plots; works with investors — zero
תיווך/מתווך language anywhere), 7-question visible FAQ + matching
FAQPage schema, and a new `SellerLeadForm` component (name, phone, city,
property type, optional project stage) wired to the existing `/api/lead`
endpoint with a dedicated `seller_lead_submit` GA4 event
(`src/lib/analytics.ts`). Wired into `src/lib/anchors.ts` (new
`pinui-binui-mechirat-dira` LinkTarget), `src/data/internal-links.ts` (7
outbound + inbound entries), `src/app/sitemap.ts`,
`src/content/llms-txt-manifest.ts`, `Header.tsx` nav, and a homepage
banner card in the tools section.
Before: 0 baseline (new page). Expected KPI: indexed <=7 days, first
impressions on target queries <=14 days, >=1 `seller_lead_submit` in 28
days.

**2. Additive bridges on `/pinui-binui/temurot` and `/pinui-binui/chok-67`**
— below-the-fold-only sections (`git diff` confirms zero changes to
existing title/meta/H1/opening-answer text on both files, see gate
results below), each linking to the new page. Before: temurot 1784 imp,
pos 13.05, CTR 2.24%; chok-67 943 imp, pos 9.96, CTR 0.85% (verified
against `דפים.csv`; the site's strongest urban-renewal asset, matching
the operator brief). Expected KPI: internal CTR to new page >=2%; zero
ranking movement on these two pages at next CSV pull.

**3. Full rewrite of `/pinui-binui/kshishim`** — title/meta rewritten to
lead with "זכויות קשישים בפינוי בינוי" and "גיל 70 ומעלה" (was "פינוי
בינוי לקשישים 2026..."). Added a quick-facts comparison table (70-74 vs
75+/terminal-illness vs סיעוד 5-6) directly under the opening answer, and
a new respectful "או למכור" section cross-linking the new page. All
existing verified content (70+/75+ structure, non-waivable rights,
inheritance-of-rights section) kept as-is; no new facts introduced beyond
the already-shipped ones. Before: 424 imp, pos 41.74. Expected KPI:
tracked queries ("פינוי בינוי גיל 70" pos 53.3, "זכויות פינוי בינוי
לקשישים" pos 61.9) → under 25 within 28 days.

**4. Full rewrite of `/pinui-binui/sarvan`** — title/meta rewritten to
"דייר סרבן פינוי בינוי: חוק 67%, זכויות וההליך" (was "דייר סרבן בפינוי
בינוי: מי נחשב..."), targeting both "דייר סרבן" and "חוק פינוי בינוי
דייר סרבן". Added an FAQ entry on selling instead of fighting the claim,
and a new "אפשרות נוספת: למכור ולצאת מהמצב" section. The 60%/71ב threshold
was **not** used anywhere on this page; it already correctly stated 67%
before this cycle and still does. Before: 518 imp, pos 33.61. Expected
KPI: "דייר סרבן" (pos 46.5) and "חוק פינוי בינוי דייר סרבן" (pos 19.14) →
under 20 within 28 days.

**5. `/pinui-binui` pillar overhaul** — title/meta rewritten
("פינוי בינוי 2026: איך זה עובד, כמה זמן ומה מקבלים") for CTR (was 0.56%
at pos 28.5). Added a 9-block "sub-question hub" directly under the
existing AnswerBlock: each block is its own H2 (`ContentSection`), 2-3
quotable sentences, linking to the relevant deep page — תהליך (in-page
anchor), כמה זמן (`/madrichim/luach-zmanim-pinui-binui-2026`), כמה הסכמה
(67%, `/pinui-binui/chok-67`), תמורות + 2 דירות (`/pinui-binui/temurot`),
קשישים (`/pinui-binui/kshishim`), דייר סרבן (`/pinui-binui/sarvan`), יזם
(`/pinui-binui/yazam`), הסכם (`/madrichim/heskem-pinui-binui-shel-2-amudim`),
and the new "אפשרות נוספת: למכור" (`/pinui-binui/mechirat-dira`). URL,
existing deep sections, and all pre-existing inbound anchors preserved
unchanged. Before: 1792 imp, pos 28.5, CTR 0.56%. Expected KPI: pos <15,
CTR >=1.5%, sub-question queries → under 20, within 28 days.

### Ledger entries

The pillar, sarvan, and kshishim pages predate the Experiment Ledger
system entirely (published 2026-05-03/05-14, before cycle #1 created the
ledger on 2026-07-13) — **none held an active ledger entry**, so there is
nothing to mark INCONCLUSIVE-SUPERSEDED. Opening fresh entries for all 5
touched/new pinui-binui-cluster pages, maturation **2026-08-11**:

| Page | Baseline (2026-07-14) | Change | Expected | Maturation |
|---|---|---|---|---|
| `/pinui-binui/mechirat-dira` | new page, 0 baseline | new seller-bridge page + form | indexed <=7 days, seller_lead_submit >=1 | 2026-08-11 |
| `/pinui-binui` | pos 28.5, CTR 0.56%, 1792 imp | sub-question hub + title/meta | pos <15, CTR >=1.5% | 2026-08-11 |
| `/pinui-binui/sarvan` | pos 33.61, 518 imp | full rewrite + title/meta | pos <20 | 2026-08-11 |
| `/pinui-binui/kshishim` | pos 41.74, 424 imp | full rewrite + title/meta | pos <25 | 2026-08-11 |
| `/pinui-binui/temurot` | pos 13.05, CTR 2.24%, 1784 imp | additive bridge only | internal CTR to new page >=2%, zero rank movement | 2026-08-11 |
| `/pinui-binui/chok-67` | not in this cycle's CSV sanity set | additive bridge only | internal CTR to new page >=2%, zero rank movement | 2026-08-11 |

### Gate results

- `bash scripts/content-lint.sh` (5 gates): pass
- `npm run typecheck`: pass
- `npm run lint`: pass
- `npm run build`: pass (197 routes, +1 for the new page)
- Brokerage grep (תיווך/מתווך/broker) across the new page + all touched
  files: clean
- Valuation-fabrication grep (percentage/premium claims, "עשרות",
  "מאות", "לקוחות מרוצים"): clean
- Legal-source gate: every legal/tax statement on the new page carries an
  adjacent source comment (סעיף 4 and סעיף 49ב(5) לחוק מיסוי מקרקעין;
  67% and 70+/75+ figures already source-linked on the pages that state
  them)
- Additive-page integrity: `git diff` on `/pinui-binui/temurot` and
  `/pinui-binui/chok-67` shows **only** the new bridge section added in
  each file, nothing else touched
- adrk-contamination grep: clean (repo-wide)
- Disclaimer: visible on the new page (heir section) plus the standard
  `TrustBlock` disclaimer on all 6 touched pages
- Previous-cycle files (`/guides/home-front-command-approval`,
  `/services/room-reinforcement`) untouched this cycle

### Indexing report

See `docs/INDEXING_REPORT_2026-07-14.md`. Summary: all 6 touched/new URLs
resolve and prerender statically, sitemap covers all 6, robots.txt
unchanged and already AI-bot-compliant, llms.txt updated, orphan check
passed (new page has 7 recorded inbound links).

### Protected-core change proposals

None this cycle. The 60%/71ב and 80+-tier discrepancies above are
reported as fact-check findings, not proposed rule changes — no core
protected-fact table was edited.

### 6-cycle seller-cluster roadmap (report only, not built)

1. Generic selling hub: דירה / בניין / מגרש (non-pinui-binui-specific
   sale intent). Target queries: "למכור דירה ישנה", "מכירת בניין", "מכירת
   מגרש בישראל". Links into `/pinui-binui/mechirat-dira` as the
   urban-renewal-specific variant.
2. מכירת דירה בירושה pillar (general inheritance-sale hub, broader than
   the pinui-binui-specific heir section on the bridge page). Target:
   "מכירת דירת ירושה", "מס שבח דירת ירושה". Links back into the bridge
   page's heir section.
3. מכירת חלק מדירה בירושה / פירוק שיתוף (multi-heir partial-ownership
   sale/dissolution). Target: "פירוק שיתוף בדירה", "מכירת חלק בירושה".
   Links into both #2 and the bridge page's multi-heir paragraph.
4. כמה עולה למכור דירה (transaction-cost guide: mas shevach, broker fees
   if used, legal fees). Target: "עלות מכירת דירה", "מי משלם מס שבח".
   Links into the bridge page's tax FAQ entries.
5. מכירת דירה עם שוכר (occupied-property sale). Target: "מכירת דירה
   מושכרת", "פינוי שוכר לפני מכירה". Standalone, links into #4.
6. מכירת מגרש (land-specific sale guide, deeper than the bridge page's
   plot mention). Target: "מכירת מגרש", "היטל השבחה מגרש". Links into the
   bridge page's property-type framing.

### Owner tasks

1. Submit these 6 URLs in GSC URL Inspection → Request Indexing:
   - `https://hithadshut.co.il/pinui-binui/mechirat-dira`
   - `https://hithadshut.co.il/pinui-binui`
   - `https://hithadshut.co.il/pinui-binui/sarvan`
   - `https://hithadshut.co.il/pinui-binui/kshishim`
   - `https://hithadshut.co.il/pinui-binui/temurot`
   - `https://hithadshut.co.il/pinui-binui/chok-67`
2. GEO baseline: run "למכור דירה לפני פינוי בינוי", "כמה שווה דירה בפינוי
   בינוי", "זכויות קשישים בפינוי בינוי", "דייר סרבן פינוי בינוי" once
   each in ChatGPT/Gemini/Perplexity, save screenshots as the
   pre-measurement baseline for the 2026-08-11 verdict.
3. Fresh GSC CSV export on 2026-07-21 into `data/gsc/2026-07-21/` for the
   next cycle's measurement.
4. **Resolve the two flagged fact-check conflicts** (60%/71ב consent
   threshold vs. the verified 67%; whether an 80+ elderly tier exists
   beyond what was found) if there's a specific authoritative source for
   either that this session didn't find, so it can be corrected or
   confirmed in the next cycle.
5. Decide what to do with the pre-existing uncommitted files still
   sitting in the working tree from prior sessions (legal-page drafts,
   logo/OG-image assets, `/about/ofek-mazor`, `/services/migunit`,
   `/compare/migunit-vs-mamad-muchan`, `/guides/architect-mamad-role`,
   various scripts and `ROAD_TO_NUMBER_1_ISRAEL.md`/`OPERATIONAL_MANDATE_V2.md`
   family of files) — untouched and uncommitted again this cycle, per the
   "don't modify files outside this cycle's scope" guard.

---

## Cycle 2026-07-13 (cycle #1)

### Stage 0 — learning

No prior `docs/WEEKLY_SEO_LOG.md` or Experiment Ledger existed before this
run — treated as cycle #1 per owner direction. `docs/seo-operations.md`
(IndexNow / sitemap / llms.txt runbooks) already existed and was read for
infra context; it isn't a cycle log.

### Stage A — data ingestion

GSC export placed by owner at `data/2026-07-13.zip`. Windows `unzip`
mangled the Hebrew filenames (codepage mismatch); `Expand-Archive` in
PowerShell extracted them correctly. Moved to `data/gsc/2026-07-13/`.

Sanity check (all exact matches, 0% mismatch):

| Page | Expected | Actual |
|---|---|---|
| /guides/home-front-command-approval | ~2579 imp, pos ~17.7, CTR ~0.54% | 2579 imp, pos 17.7, CTR 0.54% |
| /services/room-reinforcement | ~411 imp, pos ~26.6 | 411 imp, pos 26.61 |
| /pinui-binui/eravut | ~421 imp, pos ~9.9, CTR 0% | 421 imp, pos 9.94, CTR 0% |

Full query-cluster figures cited in the operator's brief (אישור פיקוד העורף
156/23.17, מיגון חדר קיים 155/32.84, etc.) also cross-checked exactly
against `שאילתות.csv`. `דפים.csv` contains 189 rows, matching the expected
site page count. Parsed snapshot stored at
`data/gsc/2026-07-13/parsed.json` (totals + sanity-check provenance only;
raw CSVs kept local, not committed — see note below).

### Changes shipped (2 commits, pushed to `master`)

**1. `/guides/home-front-command-approval` overhaul.**
Before: 2579 impressions, position 17.7, CTR 0.54% (44% of site
impressions). Added "מי צריך אישור פיקוד העורף" section, a new
"ערוצי פנייה רשמיים לפקע״ר" section (previously no answer existed for the
~34-impression "הג״א אישור ממ״ד טלפון" query — could not verify a specific
phone number from a live primary source in this session, so the page
links to the official oref.org.il contact page and the oref-rishuy.org.il
portal instead of publishing an unverified number), a matching FAQ entry,
updated `dateModified`. Title/meta already led with "אישור פיקוד העורף";
left unchanged. Expected KPI: position <10, CTR 2%+ within 28 days.

**2. `/services/room-reinforcement` consolidation.**
Before: 411 impressions, position 26.6, and (discovered mid-cycle) the
page's own quick-answer and comparison table already disagreed with each
other (40,000-150,000 vs 50,000-120,000 vs a 130,000 threshold mention).
Applied `OWNER_VERIFIED_INPUT` canonical range 120,000-150,000 ₪ + מע״מ
through the single pricing source of truth (`src/lib/data/pricing.ts`),
fixed 4 stale occurrences on this page, and found + fixed 6 more stale
occurrences elsewhere on the site (`mamad-cost`, `mamad-vs-shelter`,
`building-mamad`) that a plain string grep for the exact old number
missed on first pass (different formatting: "40-150K ₪", "40-150 אלף ₪").
Added a permanent `content-lint.sh` gate (Gate 5) that fails the build if
either stale range reappears anywhere in the codebase. Title rewritten to
lead with cost intent ("מיגון חדר קיים מחיר 2026"). Expected KPI: cluster
position 26-33 → under 15.

**3. CTR metadata fixes (metadata-only, no layout changes).**
- `/pinui-binui/eravut` (421 imp, pos 9.9, CTR 0%): title/meta rewritten
  to lead with ערבות בנקאית intent.
- `/tama-38/sug-1` (265 imp, pos 13.9, CTR 0.38%): title already named
  תמ״א 38/1 explicitly; meta description sharpened.
- `/guides/mamad-cost` (289 imp, pos 16.4, CTR 0.35%): title/meta already
  lead with a concrete number ("מחיר ממ״ד 2026: 120,000-200,000 ש״ח לפי 4
  תרחישי בנייה"); left unchanged, no clear improvement to make without
  more data.

**4. New page `/guides/migun-solutions`.**
Decision-guide hub covering all four protection paths (ממ״ד תקני / שיפור
מיגון / ממ״ד יביל / מיגונית) plus מקלט, distinct in framing from the
existing `/compare/mamad-vs-miggun-vs-migunit` (which deliberately excludes
מקלט and focuses on a 3-way pricing table). Wired into
`src/lib/anchors.ts` (LinkTarget registry), `src/lib/site.ts` (homepage
guides grid + sitemap, since sitemap is generated from that array), and
`src/data/internal-links.ts` (declared graph). Inbound links added from
the homepage, the compare page, and `/services/room-reinforcement`.
Rationale: "פתרונות מיגון" (157 imp, pos 35.9) and "מקלט ביתי" (65 imp,
pos 46.9) had no page serving that intent well.

**5. Indexing + link-mesh audit.**
All 189 GSC page rows resolve to a real route (static or dynamic), no
missing pages. `robots.ts` already allows Googlebot + all required AI
bots. Updated `llms-txt-manifest.ts` for changes 1 and 4. Full 189-page
orphan crawl not run (out of this cycle's link-level scope); see
`docs/INDEXING_REPORT_2026-07-13.md`.

### Experiment Ledger (new entries, maturation 2026-08-10)

| Page | Baseline (2026-07-13) | Change | Expected | Maturation |
|---|---|---|---|---|
| /guides/home-front-command-approval | pos 17.7, CTR 0.54%, 2579 imp | content + FAQ additions | pos <10, CTR 2%+ | 2026-08-10 |
| /services/room-reinforcement | pos 26.6, CTR 0.97%, 411 imp | price fix + title rewrite | pos <15 | 2026-08-10 |
| /pinui-binui/eravut | pos 9.9, CTR 0%, 421 imp | title/meta only | CTR ≥1.5% at same position | 2026-08-10 |
| /tama-38/sug-1 | pos 13.9, CTR 0.38%, 265 imp | meta only | CTR ≥1.5% at same position | 2026-08-10 |
| /guides/migun-solutions | new page, 0 baseline | new page | indexed within 7 days, first impressions on "פתרונות מיגון" within 14 days | 2026-08-10 |

### Gate results

- `content-lint.sh` (5 gates, incl. new Gate 5): pass
- `npm run typecheck`: pass (after fixing 2 pre-existing errors found in
  uncommitted work already sitting in the tree — see below)
- `npm run lint`: pass
- `npm run build`: pass (196 routes generated, including the new page)
- JSON-LD parse check on all 6 touched/new pages: pass, no invalid JSON
- adrk-contamination grep, noindex-accidental grep, architecture-service
  claim grep: all clean
- Lighthouse: not run (no local Lighthouse tooling in this session);
  verify on Vercel deploy preview / PageSpeed Insights if needed
- Mobile/desktop visual QA: not performed locally (no browser automation
  tool available this session); covered instead by the live post-deploy
  fetch checks below

### Pre-existing repo state found (not part of this cycle's 5 changes)

The working tree already contained a large amount of **uncommitted,
untracked** work from prior sessions when this cycle started: a new
`/about/ofek-mazor` Person page, `/services/migunit`, and
`/compare/migunit-vs-mamad-muchan` pages, an `architect-mamad-role` guide,
new icon/logo/OG-image files, several legal-page drafts, and a few
scripts. Two of those uncommitted pages referenced schema exports
(`ofekPersonJsonLd`, `ofekImageJsonLd`) and link-registry entries
(`migunit`, `compare-migunit-muchan`) that didn't exist yet, which broke
`npm run typecheck` for the whole app. Added the missing exports/entries
(mirroring only facts already visible on those pages — license number,
phone, image — no new claims) so the build is green; did **not** commit
or ship any of those other pages, per the "max 1 new page" scope for this
cycle. They remain untouched, uncommitted, in the working directory for
separate review.

### Deploy verification

- Tag `pre-cycle-2026-07-13` created at `0d2e509` (the commit before this
  cycle) and pushed.
- 2 commits pushed to `master`: `11ff4ca` (fixes/audit) and `12e1a69`
  (content).
- GitHub commit status confirms Vercel built and deployed `12e1a69`
  successfully to production (aliased to hithadshut.co.il).
- Live post-deploy fetch checks (not full Playwright — no browser
  automation tool available this session) on all 5 touched/new URLs +
  homepage + /contact: correct Hebrew RTL rendering, no BIDI corruption,
  FAQ visible, correct single (non-duplicated) room-reinforcement price,
  new page's card present in the homepage guides grid, contact form +
  click-to-call functional. No rollback needed.

**Disclosure to owner (already surfaced and acknowledged mid-cycle):**
`git push` happened before repo visibility was checked. `hithadshut/hithadshut-website`
is a **public** GitHub repo. The fixes/audit commit includes
`data/gsc/2026-07-13/parsed.json`, an aggregate GSC snapshot (Israel
totals, device split, 3-page sanity-check figures — not the full
189-page/498-query breakdown, which was kept local and uncommitted).
Owner reviewed and chose to leave it as-is.

### Indexing report

See `docs/INDEXING_REPORT_2026-07-13.md`. Summary: sitemap covers all 5
touched/new URLs, robots.txt compliant, llms.txt updated. Indexing cannot
be forced; the list below is for GSC URL Inspection.

### Protected-core change proposals

None this cycle.

### Owner tasks

1. Submit these 5 URLs in GSC URL Inspection → Request Indexing:
   - `https://hithadshut.co.il/guides/home-front-command-approval`
   - `https://hithadshut.co.il/services/room-reinforcement`
   - `https://hithadshut.co.il/pinui-binui/eravut`
   - `https://hithadshut.co.il/tama-38/sug-1`
   - `https://hithadshut.co.il/guides/migun-solutions`
2. Provide licensed engineer/architect credentials for authority-intake.json
   if the architecture-services cluster is ever to be unlocked (still
   gated this cycle — untouched).
3. GEO baseline: run 8 Hebrew queries (e.g. "אישור פיקוד העורף לממ״ד",
   "מיגון חדר קיים עלות", "פתרונות מיגון", "מקלט ביתי מול ממ״ד") once each
   in ChatGPT, Gemini, Perplexity and save screenshots as the pre-measurement
   baseline for the 2026-08-10 verdict.
4. Decide what to do with the pre-existing uncommitted pages found in the
   working tree (about/ofek-mazor, migunit service + compare page,
   architect-mamad-role, new logo/icon assets, legal-page drafts) — none
   of it was touched or shipped this cycle.
