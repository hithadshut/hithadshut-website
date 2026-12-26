Seo content · MD

description: SEO, copywriting, Hebrew content, and accuracy rules. Authoritative for all user-facing content.
paths:
  - "app/**/*.tsx"
  - "app/**/*.ts"
  - "content/**/*.md"
  - "content/**/*.mdx"
---

# SEO + Content Rules — Hithadshut

This file governs all user-facing content. CLAUDE.md links here. Read fully before editing any page.

---

## 1. Page Blueprint (mandatory 9-section structure)

Every money or guide page on the site follows this structure. The `/new-page` command scaffolds it; do not deviate without escalation.

1. **Head Meta**
   - `<title>`: ≤60 chars, primary keyword first, year if relevant.
   - `<meta name="description">`: 150–160 chars, direct answer to intent, soft CTA.
   - Open Graph tags complete.
   - Canonical URL set.

2. **Above the fold**
   - H1 — clear, contains primary keyword, ≤70 chars.
   - First paragraph (40 to 60 words) — direct answer to user intent. This is the chunk Google AI Overviews and Perplexity will quote.
   - Primary CTA button: "בדקו את הבניין שלכם" on urban-renewal pages, "לבדיקת היתכנות באתר ע.ד.ר.כ בנייה" on memad pages.

3. **Content body**
   - H2/H3 logical hierarchy. Each section 100–250 words.
   - Tables and comparisons wherever possible (AI loves tables).
   - Bullet lists only for serial steps/requirements.
   - At least one specific number in every section.

4. **Trust elements**
   - Author byline: "מאת התחדשות בינוי ויזמות".
   - `publishedDate` + `lastUpdated` visible AND in schema.
   - At least one outbound link to an official source.

5. **FAQ**
   - 5–10 questions in natural Hebrew speech (the way users actually search in ChatGPT).
   - Each answer 40–80 words, self-contained.
   - Wired into FAQPage schema.

6. **Pre-footer CTA section**
   - Emotional headline.
   - Mini form: name + phone only.
   - WhatsApp deep link.

7. **Internal links**
   - 3–5 contextual links inside body copy (not just at the bottom).
   - "כתבות קשורות" block at bottom.

8. **Schema markup** (per technical.md): Article + FAQPage + BreadcrumbList minimum. HowTo for process pages.

9. **UX requirements**
   - Mobile-first.
   - Sticky bottom CTA bar on mobile.
   - Body font ≥17px.
   - High contrast (older audience).

---

## 2. Word counts

- **Money pages** (`/hithadshut-ironit`, `/pinui-binui`, `/chalufat-shaked`, `/tama-38/*`, `/services/*`): ≥1500 words. `/memad`: ≥1200. `/yazamim`: ≥800.
- **Sub-pages** (`/pinui-binui/*`): ≥1200 words.
- **Knowledge hub articles** (`/madrichim/*`): ≥1500 words.
- **Comparison pages**: ≥1200 words with at least one large comparison table.

Pages under 800 words on this site = Google penalizes us for thin content. Do not publish.

---

## 3. Hebrew voice — what to write and what to avoid

### Voice we use

- Clear, direct, professional, human.
- Active voice over passive.
- Medium-length sentences. Not staccato, not endless.
- Specific numbers in every paragraph when possible.
- Audience: dwelling owners 50–80+. Write to them, not at them.

### Banned phrases (autoreject if you wrote them)

| Banned | Why |
|---|---|
| "שאלה מעולה" / "בהחלט" / "בוודאי" (opening) | AI tone, sycophancy |
| "במאמר זה למדנו" / "לסיכום" | AI pattern |
| "אקוסיסטם" / "סינרגיה" / "אופטימליות" | Pretentious, alienates older audience |
| "הפתרון המוביל" / "הצוות המקצועי ביותר" | Empty marketing |
| "כל מקרה לגופו" without follow-through | Cop-out |
| "פנו אלינו עוד היום!" with exclamation | Pushy |
| "זה פשוט לא נכון" (about competitors) | Bad form |
| "בעידן הדיגיטלי" / "בעולם של היום" | Filler |
| Em-dash (—) in Hebrew copy | AI-tone tell. Use period, comma, or restructure. |

### Sentence patterns we want

- Open paragraphs with the conclusion. Then explain.
- Use real numbers: "התהליך לוקח 7–12 שנים", not "התהליך לוקח זמן".
- Use real names of laws/regulations: "תקנה 30ב' לתקנות התכנון והבנייה (הוראת שעה)", not "התקנה הרלוונטית".
- Cite sources by linking inline, not by saying "לפי מקורות רשמיים".

---

## 4. Accuracy — hard rules

This is a YMYL (Your Money Your Life) site. Inaccuracy ruins us.

1. **Never fabricate** numbers, dates, percentages, code names, law sections, sums, contractor names, project names.
2. **If unsure**, write `[טעון אימות]` inline AND surface every instance in your final reply for the operator to verify.
3. **Verified sources only** for outbound links: gov.il, oref.org.il, kolzchut.org.il, nevo.co.il, taxes.gov.il, planning.gov.il, boi.org.il, cbs.gov.il.
4. **Regulatory facts must match strategic context** (majorities checked against the text of the laws on 2026-12-25):
   - TAMA 38 expired. The national plan ended on 29.8.2024. In municipalities that had an extension it applied until 18.5.2026. Projects with a permit continue under the transition rules. Past tense only.
   - Pinui-binui: a compound of at least 24 existing units. Claim against an unreasonably refusing owner, all cumulative: owners of two thirds of the apartments in the compound, 60% of the apartments in each building (in a building of 4 or 5 apartments, at least 3), and more than half of the common property in each building.
   - Chalufat Shaked (Amendment 139), demolition and rebuild: owners of two thirds of the apartments and two thirds of the common property, in a building with at least 4 apartments and more than 2 owners. Special counting rules from 6 apartments.
   - TAMA 38/1: two thirds of the apartments and two thirds of the common property. TAMA 38/2: the majority was reduced from four fifths to two thirds. Never put the old figure near the word שקד.
   - These majorities allow a claim. They do not force an owner to sign, and the court or the land registrar decides.
   - Senior rights in pinui-binui: age 70+ on the day the first deal in the building is signed, and living there for at least two years. Age 75+ has a wider choice.
   - Memad permit exemption: a temporary order set until 26.10.2026. No official extension found on 2026-12-25. Use the approved wording: check with the local committee or the planning administration whether it was extended. Never write that it is valid now.
   - Age and tax details that are not already sourced on the site: leave out and report.

If any of these conflicts with what you find in source files or web search, flag the conflict to the operator. Do not silently update the rule.

---

## 5. Solution definitions — never confuse

| Solution | Definition | Audience | Approver |
|---|---|---|---|
| ממ"ד תקני | Concrete-reinforced room built into the dwelling, per Pikud Haoref code | Any private home | Pikud Haoref + local committee |
| שיפור מיגון | Reinforcement of an existing room. Lesser protection than ממ"ד. | Buildings where ממ"ד is structurally infeasible | Pikud Haoref (limited approval) |
| ממ"ד יביל / טרומי | Factory-built protected unit. Requires per-address Pikud Haoref approval. | Private homes where ground-up build is impractical | Pikud Haoref site-specific |
| מיגונית | Small temporary structure | Border zones, public compounds | Pikud Haoref — NOT for central-region private homes |

Standards, never mixed: ת״י 4422 = blast door, blast window and steel items. ת״י 4570 = ventilation and filtration. Wall thickness and room size = Home Front Command requirements, not a ת״י number.

Never write that "any prefab is a tested ממ"ד" — it requires per-address approval.
Never write that "מיגונית is a private-home solution" in Tel Aviv / Center.

---

## 6. Renewal track definitions — never confuse

| Track | Scope | Consent threshold | Notes |
|---|---|---|---|
| פינוי בינוי | Demolition + rebuild of a compound (24+ units) | Two thirds in the compound + 60% in each building + over half of the common property in each building | Needed for a claim against a refusing owner |
| חלופת שקד | Demolition + rebuild of a single building (Amendment 139) | Two thirds of the apartments + two thirds of the common property | 4+ apartments, more than 2 owners. Local committee approval |
| תוכניות עירוניות | Local municipal plans | By type of project | Check with the municipality |
| תמ"א 38/1, 38/2 | Retrofit, or demolition of a single building | Two thirds | Expired. Past tense only |

---

## 7. Keyword strategy

### Layer A — Commercial intent (money pages get these)

- Renewal (first): פינוי בינוי / התחדשות עירונית / מה זה פינוי בינוי / מפת התחדשות עירונית / חברת התחדשות עירונית / חלופת שקד / יזם פינוי בינוי / דייר סרבן
- ממ"ד (second, leads to ADRK): ממ"ד / בניית ממ"ד / מחיר ממ"ד / ממ"ד יביל / שיפור מיגון / אישור פיקוד העורף לממ"ד
- Senior + special: פינוי בינוי לקשישים / זכויות גיל 70 פינוי בינוי / ירושה דירה פינוי בינוי

### Layer B — Informational (knowledge hub)

- ההבדל בין X ל-Y (comparisons)
- איך עובד X שלב אחר שלב
- מה זה תב"ע / היתר בנייה / נציגות דיירים / תקן 4577

### Layer C — Local + comparative (do NOT build empty city pages)

A city page exists only if it has unique content: active compounds named, local committee policy, local active developers. Otherwise — do not build.

For urban renewal the rule is measurable: a page `/pinui-binui/[city]` exists only for a city with 14 or more compounds in `src/data/urban-renewal.json`. See section 8.

---

## 8. Cannibalization avoidance

| Topic | Single canonical URL | Other URLs do |
|---|---|---|
| התחדשות עירונית | `/hithadshut-ironit` | Umbrella term. H1, title and H2s lead with התחדשות עירונית, never compete with `/pinui-binui` |
| מפת התחדשות עירונית, מתחמים | `/hithadshut-ironit/mapa` | National page. City pages `/pinui-binui/[city]` only for a city with 14 or more compounds in the dataset (owner decision, 2026-12-25) |
| פינוי בינוי ב{עיר} | `/pinui-binui/[city]` | Text in `src/content/renewal-cities.ts`, numbers from `src/data/urban-renewal.json`. `/areas/[city]` stays about memad and links to it |
| בדיקת זכאות לפינוי בינוי | `/hithadshut-ironit/bdikat-binyan` | The four-question check. Other pages link to it and do not repeat it |
| חברת התחדשות עירונית | `/` | Homepage |
| פינוי בינוי | `/pinui-binui` hub | Separate from TAMA 38 entirely |
| תמ"א 38 | `/tama-38` hub | Sub-pages `/sug-1`, `/sug-2`, `/pkia-2026` |
| ממ"ד | `/memad` | Compares the solutions, routes to the guides |
| בניית ממ"ד | `/services/building-mamad` | `/guides/mamad-process` explains the process and links to it |
| מחיר ממ"ד | `/guides/mamad-cost` | Never competes with `/memad` |
| ממ"ד יביל | `/services/prefab-mamad` | Different intent, separate page |
| שיפור מיגון | `/services/room-reinforcement` | Never mixed with ממ"ד |

**Rule:** If you find yourself writing two pages with the same primary keyword, stop and reconcile.

---

## 9. AI Search optimization (GEO/AEO)

To get cited in ChatGPT / Perplexity / Gemini / Google AI Overviews:

1. **Direct answer in first 100 words.** Not "פינוי בינוי הוא נושא מרכזי…", but "פינוי בינוי הוא הריסת בניין ישן ובניית מתחם חדש במקומו, כאשר הדיירים מקבלים דירה חדשה. תביעה נגד דייר סרבן דורשת בעלים של שני שלישים מהדירות במתחם, 60% בכל בניין ויותר ממחצית הרכוש המשותף בכל בניין."
2. **Self-contained paragraphs.** Each paragraph stands alone semantically.
3. **Concrete numbers in every paragraph.**
4. **Cite official sources.** Outbound links matter for AI trust.
5. **FAQ in natural Hebrew search phrasing.** "כמה זמן לוקח פינוי בינוי?" not "משכי זמן בפרויקטי התחדשות עירונית".
6. **Tables.** AI extractors prefer tables for comparative facts.
7. **Recency.** Current `dateModified` matters. Quarterly refresh of money pages.

---

## 10. Trust layer (every page)

- Visible byline: "מאת התחדשות בינוי ויזמות".
- Visible publication date + last-updated date.
- One+ outbound link to an official .gov.il / .org.il source.
- Footer disclaimer: "מידע זה אינו מהווה ייעוץ משפטי, פיננסי או הנדסי. מומלץ להתייעץ עם בעלי המקצוע הרלוונטיים לפני קבלת החלטות."

---

## 11. Self-audit before committing a page

Run this before declaring done:

- [ ] First paragraph answers search intent directly?
- [ ] At least one specific number per section?
- [ ] One+ outbound link to an official source?
- [ ] 3+ internal links to existing site pages?
- [ ] FAQ answers real user queries (not topic summaries)?
- [ ] CTA clear and matches the page intent?
- [ ] All regulatory facts match section 4 of this file (or flagged `[טעון אימות]`)?
- [ ] Schema present and matches visible content?
- [ ] No banned phrases from section 3?
- [ ] Reads as professional human writing — not AI, not cheap SEO agency?

If any check fails — do not declare done. Fix or surface.