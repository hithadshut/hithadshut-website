# Search standard

Rules for every page of hithadshut.co.il, for Google and for AI answers. The IDs are used in prompts, commits and reports.
Evidence level: **R** = written in Google or engine documentation. **P** = our working convention, chosen because it is measurable. Never write "Google requires" about a P rule.
If this file and `CLAUDE.md` disagree, `CLAUDE.md` wins. Updated 25.12.2026.

## Order of work

Technical faults, then pages that compete with each other, then titles, openings and usability, then first-hand content, then sources and dates, then new pages. Design makes the site clear and trusted. It does not raise a position by itself (P).

## T. Technical

- T1 (R) Everything a visitor needs is in the server HTML: text, prices, tables, links.
- T2 (R) Links are `<a href>`. No page is more than 3 clicks from the homepage (P).
- T3 (R) One canonical address for each page, on itself. No parameters in the sitemap.
- T4 (R) A moved page answers 301 or 308 to the page that owns the question, in one hop. The old address leaves the sitemap, `llms.txt` and every internal link.
- T5 (R) A missing address answers 404 and shows `not-found.tsx`.
- T6 (R) Every indexed page carries `max-image-preview:large, max-snippet:-1, max-video-preview:-1`.
- T7 (R) Good page experience on a phone: largest paint up to 2.5 s, response up to 200 ms, layout shift up to 0.1.
- T8 (R) `lastmod` and the visible update date change only when the content changed.

## P. One question, one page

- P1 (P) `data/target-terms.json` names one owner term for each page. No two pages share one. Before a new page, look for the page that already answers the question.
- P2 (R) No page for each variation of a query. A city page exists only with its own data, and only from 14 compounds in the government dataset (owner decision).
- P3 (P) Title up to 60 characters with the owner term near its start. H1 with the same term. Description 110 to 165 characters.
- P4 (P) The first paragraph answers the question in 40 to 60 words and can be quoted alone.
- P5 (P) Each heading is a question or a statement that a reader would search for. The first sentence under it is the answer.
- P6 (P) There is no word target and no keyword density. A page ends when the question is answered.

## Q. First-hand content

- Q1 (P) Every indexed page has at least three of these: a number we computed from data, a source we read with its date, a tool or a calculation, our disclosure of who pays us, a real photo with credit, a rule from the owner's own experience.
- Q2 (R) Nothing is invented: no project, client, quote, price, date, law section or test result. A missing fact is left out and goes to the owner list.
- Q3 (P) Author: "צוות התחדשות". No personal name, licence number or private phone.
- Q4 (P) A paragraph that a competitor could publish without a change is deleted, or it gets a fact.
- Q5 (R) Text that repeats across city or area pages stays the smaller part of the page. The limits are in `scripts/site-gate.mjs`.

## S. Sources and trust

- S1 (P) A legal, tax or planning statement has a link to the law, gov.il or כל-זכות next to it, with the date we read it.
- S2 (P) A market estimate is called "הערכת שוק" in the same sentence. Prices come only from `src/lib/data/pricing.ts`.
- S3 (P) The disclosure at `/about#eich-anachnu-marvichim` is linked from the body of every urban-renewal page.
- S4 (P) One company sentence, `site.entity`, with the same words on the homepage, `/about`, the footer, `llms.txt` and the Organization markup.
- S5 (R) `sameAs` lists only profiles that exist and that the owner confirmed.

## D. Structured data

- D1 (R) Markup describes what is visible on the page. One BreadcrumbList for each page.
- D2 (R) No LocalBusiness without an office there. No Review or AggregateRating without real reviews on the page.
- D3 (R) There is no special markup for AI answers. Markup is not a ranking lever in our reports.

## A. AI answers

- A1 (R) Google's AI answers use the normal index and the normal rules. The page must be indexed and allowed to show a snippet.
- A2 (P) For each owner term list up to ten follow-up questions people ask. Each one has a section, a table row or an FAQ item that answers it in its first sentence.
- A3 (P) Each section names its subject ("פינוי בינוי", the city, the law) instead of "זה" or "התהליך", so that it is clear when it is quoted alone.
- A4 (P) Facts come with a number, a unit, a date and a source in the same paragraph.
- A5 (R) `robots.txt` allows the search bots of Google, Bing, OpenAI, Perplexity and Anthropic.
- A6 (P) `llms.txt` stays correct. No further work goes into it, because no engine says it uses it.

## L. Links and images

- L1 (P) Every indexed page has three or more links from the bodies of other pages, with words that say what the target answers.
- L2 (R) A content image is a file in `<img>` with a descriptive alt, a fixed size and a caption. Illustrations say that they are illustrations. Photos of ADRK works carry the credit.

## V. Checks and releases

- V1 Before a release: lint, typecheck, build, `lint:content`, `noindex-audit`, `urban-gate`, `site-gate`, `visual-check`. After it: `live-check` on the real site.
- V2 Pages with clicks keep their address, title, H1 and text. The list is `EARNING` in `scripts/site-gate.mjs`.
- V3 (P) After a release the changed pages rest for 28 days, except for a wrong fact or a fault. Then compare in Search Console.
- V4 `docs/ledger.json` has an entry for each release: date, pages, commits, what changed, the numbers before, what we expect to see and when to read it.
- V5 Google updates to remember when reading the numbers: December 2026 core update, 2 to 18.12.2026. December 2026 spam update, 8 to 9.12.2026. A January 2027 core update was announced on 16.12.2026.
