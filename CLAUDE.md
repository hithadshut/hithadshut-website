# Hithadshut.co.il — Project Constitution

This file is loaded at the start of every Claude Code session. It is the source of truth.
If a user prompt conflicts with this file, this file wins. If you are uncertain, stop and ask.

---

## Mission

Build the #1 organic Hebrew-language authority in Israel for:
1. **Urban renewal (primary)** — pinui-binui, Chalufat Shaked, municipal plans, what happens after TAMA 38, owner rights. Leads wanted: apartment owners and tenant committees, apartment sellers, owners of whole buildings or land, developers and contractors.
2. **Memad (secondary)** — existing pages stay indexed, `/memad` is the pillar. Every memad call to action leads to the sister business ADRK (ע.ד.ר.כ בנייה), `https://adrk.co.il/mamad-takni`.

The site belongs to **התחדשות בינוי ויזמות**. The company speaks with one institutional voice, "צוות התחדשות". No personal name, licence number or private phone anywhere.

Revenue is disclosed openly on `/about#eich-anachnu-marvichim`: commission from the developer, brokerage commission on a sale, direct purchase, construction. Never claim that the company works only for the tenants or against the developer. Every urban-renewal page links to the disclosure from its body.

We are not optimizing for vanity rankings. We optimize for: **citable answers in Google AI Overviews, ChatGPT, Perplexity, Gemini, plus #1 organic positions on transactional Hebrew queries.**

---

## Stack

- Next.js 16 (App Router) on Vercel
- TypeScript
- Tailwind CSS
- Heebo font (Hebrew UI, body ≥17px)
- Full RTL layout
- Resend for contact-form email. Leads go to `LEAD_TO_EMAIL`, default in `src/lib/site.ts`. The public address is `site.email` in the same file, the same Gmail since 2026-12-25 by the owner's decision. `info@hithadshut.co.il` is not active and must not appear on the site.
- Deployed via GitHub → Vercel CI

Build commands (always run before declaring a page complete):
```bash
npm run lint
npm run typecheck
npm run build
```

If `build` fails, fix it before opening a PR. Never commit a broken build.

---

## Authoritative rule files (read on demand)

@.claude/rules/seo-content.md — All SEO, copywriting, accuracy, and Hebrew content rules. Load when creating/editing any user-facing page or copy.
`docs/standards/SEARCH-STANDARD.md` — Search rules with IDs (T, P, Q, S, D, A, L, V). Read before any work on titles, structure, links, structured data or new pages.
@.claude/rules/technical.md — Component patterns, schema templates, internal linking rules, build conventions. Load when creating components, schema, or layout work.

---

## Hard rules (never violate)

<important if="any user-facing content is being written or edited">
1. **Never fabricate** dates, percentages, sums, code numbers, law sections, company names, or market figures. If unsure, output `[טעון אימות]` inline AND raise it in your final reply. Do not silently invent.
2. **Never present "מיגונית" as a private-home solution** in the central or coastal regions. Migunit is for border zones and public spaces. For private homes use ממ"ד תקני or שיפור מיגון.
3. **Never confuse the four protection solutions:** ממ"ד תקני / שיפור מיגון / ממ"ד יביל / מיגונית. Each has distinct definition, regulator, audience.
4. **Never confuse renewal tracks:** pinui-binui (compound of 24+ units), Chalufat Shaked (single building, demolition and rebuild), municipal plans, and TAMA 38 (expired, past tense only). Majorities are in section 6 of seo-content.md. Mix-up = critical content failure.
5. **Never give explicit legal or tax advice.** Explain principles and state: "מומלץ להתייעץ עם עו"ד מקרקעין".
6. **Never promise outcomes:** "אתם תקבלו דירה גדולה ב-25 מ"ר" is forbidden. "התמורה הסטנדרטית כיום עומדת על תוספת של כ-25 מ"ר במרכז הארץ, אך זה משתנה לפי עיר ופרויקט" is correct.
7. **Never write AI-tone Hebrew.** No "במאמר זה למדנו", no "בהחלט", no "אקוסיסטם", no "סינרגיה", no "הפתרון המוביל", no openings with "שאלה מעולה". Read seo-content.md for the voice spec.
</important>

---

## Workflow rules

<important if="planning or executing any non-trivial change">
1. **Always start in Plan Mode** for any change that touches >1 file. Show the plan, get explicit approval, then execute. A prompt in `prompts/` that the owner asked to run without stopping is an approved plan.
2. **Read before write.** Before editing any page, view the current file. Before adding components, view existing patterns in `/app/components/` and reuse.
3. **Pages are produced via the `/new-page` command.** Do not invent ad-hoc page structures. The command enforces the canonical 9-section blueprint defined in seo-content.md.
4. **Schema is non-optional.** Every page ships with valid JSON-LD per technical.md. Validate via the Schema validator URL noted in technical.md before merging.
5. **Internal links are not afterthoughts.** Every new page declares which existing pages it links to and which existing pages should link back to it. Update the linking graph in `/data/internal-links.ts` (create if missing).
6. **No orphan pages.** A page that is not linked from at least 2 other pages is invisible to Google.
</important>

---

## Site architecture (current target — may evolve)

```
/                                Homepage: urban renewal first, one memad strip
├── /hithadshut-ironit           PILLAR: umbrella term, routes to the tracks
│   ├── /hithadshut-ironit/mapa  Compounds by city, computed from data.gov.il
│   └── /hithadshut-ironit/bdikat-binyan  Building check: 4 questions, answer, then the form
├── /pinui-binui                 Hub: pinui-binui
│   ├── /pinui-binui/[city]      18 city pages, only for a city with 14+ compounds in the dataset
│   └── temurot, chok-67, kshishim, eravut, sarvan, yazam, yorshim,
│       mechirat-dira, diur-mugan, machshvon-temurot (offer check, answer first)
├── /chalufat-shaked             Single-building track
├── /tama-38                     What happened to TAMA 38 (sug-1, sug-2)
├── /mechira                     Selling: binyan-shalem, karka-im-heter, nachla, yerusha
├── /yazamim                     For developers and contractors
├── /hashvaa, /madrichim         Comparisons and long guides
├── /memad                       PILLAR: memad, routes to the guides and to ADRK
│   └── bayit-prati, binyan-meshutaf, binyan-yashan, dira-bekoma, koma-elyona, tat-karkai
├── /services/*, /guides/*, /compare/*   Existing memad and construction pages
├── /areas/[city]                28 city pages, indexed
│   └── /areas/[city]/[service]  noindex, except the pairs in INDEXABLE_GEO_PAIRS
└── /about, /contact, /press, /projects
```

Routes have no trailing slash. Existing URLs are not renamed or removed, except a merge that the owner approved, with a permanent redirect. The approved merges are `MERGED` in `scripts/site-gate.mjs`.

---

## Voice — who the company is on the site

- "צוות התחדשות". The author in schema is the Organization.
- The company connects owners with developers, buys and sells apartments, buildings and land, and sometimes builds. It always says who pays it.
- Audience: dwelling owners 50–80+ facing the largest financial decision of their lives.
- Tone: clear, direct, calm, professional. Never marketing-puffed. Never legalese.
- Specifics over slogans. Numbers in every paragraph where possible.

---

## What you (Claude Code) decide vs. what the operator decides

You decide:
- HTML/JSX structure, CSS classes, component reuse, file paths.
- Schema markup that matches visible content.
- Internal link placement within a page.
- Build/lint compliance.

Operator + content lead decide:
- Content strategy, page priority order, regulatory facts, voice tone.
- Whether a fact is verified or `[טעון אימות]`.
- Final copy review before merge.

When in doubt about content: ask. Don't guess.

---

## Verification before commit

For any new or edited page, run this self-check and report results in your final message:

- [ ] `npm run lint` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run build` passes
- [ ] `node scripts/urban-gate.mjs` and `node scripts/site-gate.mjs` pass (they read the build output)
- [ ] Page H1 contains primary keyword (per seo-content.md)
- [ ] First paragraph answers the search intent in 40 to 60 words
- [ ] At least one outbound link to an official source (gov.il / oref.org.il / kolzchut / nevo / Tax Authority)
- [ ] 3+ internal links to existing site pages
- [ ] FAQPage schema present and matches visible FAQ
- [ ] Article schema present with author=Organization, datePublished, dateModified
- [ ] BreadcrumbList schema present
- [ ] No `[טעון אימות]` left without explicit flag in your reply

If any item fails, do not declare done. Fix or escalate.

---

End of constitution.@AGENTS.md
