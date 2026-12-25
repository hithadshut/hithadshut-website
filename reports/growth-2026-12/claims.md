# Claims removed or changed, 2026-12-25

Task 1.1 of the growth run. A claim stayed only if it is on a checked page, in `pricing.ts`, in the compound data, or on an official page that was opened in this run and linked.

302 entries on 27 pages or groups of pages. 291 were deleted, corrected or rewritten, 11 were kept after a check.

## /areas/ramat-gan, /areas/givatayim, /areas/herzliya

| Old text | What was done | Source |
|---|---|---|
| תמ״א 38 as a local plan in force | Removed. The Givatayim note no longer says the committee works by it | /tama-38 |

## /guides/mamad-cost

| Old text | What was done | Source |
|---|---|---|
| A price in the title that did not match the price table | Title and description built from PRICING | src/lib/data/pricing.ts |

## /guides/mamad-specifications-2026 and all memad pages

| Old text | What was done | Source |
|---|---|---|
| ת״י 4422 for the concrete, ת״י 4570 for the door, ת״י 4577 | Corrected: 4422 for the blast door and window, 4570 for ventilation and filtration. 4577 removed | shelter regulations on gov.il, Akko municipality guide |

## /hashvaa/migun-vs-pinui

| Old text | What was done | Source |
|---|---|---|
| שיפור מיגון 80-150 אלף ש״ח (FAQ, body, table, checklist) | Replaced with formatPriceRange(PRICING.migunImprovement) | src/lib/data/pricing.ts |
| 280-450 אלף ש״ח לממ״ד תקני בבניין ישן. החיסכון משמעותי | Replaced with PRICING.mamadStandard for a private house. Says the ranges are close | src/lib/data/pricing.ts |
| שיפור מיגון 1-3 חודשים, ממ״ד 6-10 חודשים | Deleted, replaced with advice to get a written schedule | no source |
| החלטה קולקטיבית, של 67%-100%. נדרש לפחות 67% הסכמה לתביעה | Replaced with the three cumulative conditions and the note that they allow a claim and force nobody | /pinui-binui, /pinui-binui/chok-67 |
| אם פחות מ-50% מסכימים לפינוי בינוי, לא ריאלי | Deleted, replaced with practical advice on talking to neighbours | no source |
| בדיקה הנדסית, עלות 5-15 אלף ש״ח | Price deleted | no source |
| בניין בן 40+ שנה, רגישות לרעידות אדמה | Age threshold and earthquake claim deleted | no source |
| שיפור מיגון עומד בפני הדף, רסיסים ופגיעה עקיפה. לא מתאים לקו עימות | Deleted in FAQ, table and body. Now only says it is a reinforced room and not a memad | no source |
| דירה גדולה יותר ב-15-35 מ״ר, עם ממ״ד תקני | Kept, limited to the centre of the country, marked as market estimate, 'לרוב' added | /pinui-binui, /pinui-binui/temurot, /hithadshut-ironit |
| דייר בן 75 עלול לקבל את הדירה בגיל 85+. דיירים צעירים (30-65) מקבלים יותר ערך | Deleted. Replaced with the rights from 70 and from 75, the date the age is set and two years of residence | /pinui-binui/kshishim |
| השקעה בשיפור מיגון 5-10 שנים לפני פינוי בינוי היא הפסד כלכלי | Deleted. Now: check whether there is an approved plan and a permit | no source |
| אם תכננתם לעזוב בעוד 5 שנים, פינוי בינוי לא רלוונטי | Changed to the next two years | /pinui-binui |
| Description: 'שתי תקציבים שונים, ושתי לוחות זמנים' | Description rewritten, 143 characters, with 24 flats logic and 7 עד 12 שנים | /pinui-binui |
| Links to gov.il/he/departments/topics/urban_renewal and idf.il pikud-haoref | Replaced, the first opens an error page and the second an empty page | kolzchut renewal guide (SOURCES.renewalGuide), gov.il ans_que_mamad and adding_protected_space |

## /madrichim/10-shealot-le-yazam

| Old text | What was done | Source |
|---|---|---|
| לפחות 2-3 פרויקטי פינוי בינוי שהושלמו במלואם | Threshold deleted. Now asks for addresses of occupied buildings and a talk with tenants | No source for the number. Advice from /pinui-binui/yazam |
| רשימה ברורה של בנקים גדולים בישראל (לאומי, פועלים, דיסקונט, מזרחי-טפחות)... גיבוי כלכלי לאורך 7-12 שנות הפרויקט | Bank names and the 'big bank' claim deleted. Now asks for the name and a letter from the financing body. 7 to 12 years kept as a market estimate | /pinui-binui/yazam, /pinui-binui |
| רשם החברות (gov.il companies-registry link)... בדיקה זאת לוקחת 10 דקות אונליין ויכולה למנוע אסונות | Dead gov.il link replaced with the Corporations Authority search. '10 minutes' and 'history of liquidations' deleted | ica.justice.gov.il search page, opened in this run and already used on /pinui-binui/yazam |
| ערבות חוק מכר על דירת התמורה, ערבויות בנייה לכל שלב... כל הערבויות מבנק גדול | Rewritten: guarantee on the value of the new flat before eviction, plus a rent guarantee, from a bank or insurer | /pinui-binui/yazam, /pinui-binui, /pinui-binui/sarvan |
| 12%-25% תשואה צפויה... תשואה מתחת ל-12% מסכנת את היזם... מעל 25% מצביעה על הצעה גרועה | All percentages deleted. Now asks for the economic report and a check by the tenants' appraiser. Question reworded from תשואה to רווח | No source for the percentages. Principle from /pinui-binui/yazam |
| כל היזמים אומרים את זה, וחלקם נכשלו | Deleted. Replaced with three scenarios to ask about | No source |
| דגל אדום: לוח זמנים כללי בלבד (יוסף 5-7 שנים) | Deleted. Now gives the 7 to 12 year market estimate, with 18 to 36 months for plan approval | /pinui-binui |
| פיצוי כספי על כל חודש איחור (5,000-10,000 ש״ח לדייר), מגובה בערבות נפרדת | Sum deleted. Now rent until the key plus a fixed monthly compensation written in the agreement | No source for the sum. /pinui-binui/yazam and /pinui-binui/temurot for the principle |
| אם היזם לא יכול לקבוע אותה, סימן שתכנון הפרויקט עוד לא הושלם, וההסכם מוקדם מדי | Rewritten: ask for the allocation method and a minimum area. Added 15 to 35 sqm in the centre as a market estimate | /pinui-binui/yazam, /pinui-binui/temurot |
| חלופות חובה (דיור מוגן, דירה חלופית, שתי דירות), שמירת הזכויות ליורשים | Corrected: separate rules for age 70 and 75, the two-year residence condition, and the heirs point turned into something to write in the agreement | /pinui-binui/kshishim |
| חמישה דפוסי תשובות שמצביעים על יזם בעייתי... בעל פה לא מחייב | Softened to 'justify stopping to check'. Legal claim that oral promises do not bind deleted. The threat item now covers threats of a lawsuit without the legal majority | /pinui-binui/yazam, /pinui-binui/sarvan |
| FAQ: תהליך הצגת השאלות וקבלת תשובות מקצועיות לוקח 2-4 שבועות | Deleted. Now says there is no fixed time and the tenants set the date | No source |
| Intro and FAQ: השאלות חלות גם על תמ״א 38, חלופת שקד ופינוי בינוי | Corrected: TAMA 38 expired and takes no new applications. Shaked is one plot, pinui-binui is 24 or more flats | /tama-38, /chalufat-shaked, /pinui-binui |
| FAQ: סירוב מצביע על אחת מהשתיים: היזם לא יודע את התשובה או שהתשובה לא נוחה לו | Deleted. Replaced with practical steps | No source |
| FAQ: שלחו את השאלות ליזם 24-48 שעות לפני הפגישה | Number removed. Now 'a few days ahead' | No source |
| FAQ: נציגות הדיירים (2-4 דיירים פעילים) | Changed to 3 to 5 people | /pinui-binui/yazam |
| FAQ: השוואה לעוד 2 הצעות יזמים | Changed to at least three offers on the same requirements page. Question reworded | /pinui-binui/yazam |
| FAQ: לחץ לחתימה מהירה הוא דגל אדום קריטי... תמיד ניתן להמשיך לבחון, להשוות ולהחליט | Rewritten: no law forces signing, and the court decides whether a refusal is reasonable. Question reworded | /pinui-binui/sarvan |
| Link and TrustBlock source: gov.il/he/departments/topics/urban_renewal/ | The link returns 'page not found'. Replaced with SOURCES.pinuiKolzchut | Opened with fetch.mjs in this run |
| Description: כל שאלה מנותחת לעומק... Subtitle: מאמר מנחה 2026. Form: נעזור להעריך את ההצעה | Rewritten without hype. Description is 141 characters. Modified date set to 2026-12-25 | Not a factual claim |

## /madrichim/dirot-temura-vs-dirot-mukdamot

| Old text | What was done | Source |
|---|---|---|
| דירה מוקדמת, מסירה תוך 30-90 ימים (תשובה מהירה, גוף, טבלה, שאלה 4) | Deleted everywhere. Now: delivery is on the date written in the agreement, and readers are told to ask that it be before the evacuation | no source for 30-90 days; delivery before evacuation is on /pinui-binui/kshishim |
| ההפרש הממוצע נע 15-30%, לטובת דירת תמורה אם הפרויקט מסתיים כצפוי. בטווח הארוך דירת תמורה לרוב שווה יותר | Deleted. Replaced with advice to have the tenants' appraiser value both flats | no source |
| דירת תמורה היא ברירת המחדל ובדרך כלל שווה יותר כספית. ההפרש נקבע בשמאות | Deleted the value claim, rewrote the quick answer around the age rules | /pinui-binui/kshishim |
| ערך כלכלי: גבוה (תוספת ערך 30-50%) מול שווה לדירה הקיימת (טבלה) | Deleted. Row now says: set by an appraiser / for a senior similar to the value of the new flat, otherwise by agreement | no source for 30-50%; similar value is on /pinui-binui/kshishim |
| היזם רוכש דירה ב-1.8-2.5 מיליון ש״ח במקום דירת תמורה שעלות בנייתה 1.5-2 מיליון ש״ח | Deleted the whole paragraph, including the developer risk premium | no source |
| רוב הדיירים שמקבלים הצעת דירה מוקדמת רואים בה הצעה הוגנת אם השווי בשוק תואם | Deleted | no source |
| לעיתים נקראת ״דירה חליפית מוקדמת״ או ״Buy-out״, דירה בשוק החופשי, ולא משתתף בהמשך הפרויקט | Deleted. Now says the law's wording is דירה חלופית, one of the options from age 70 | /pinui-binui/kshishim |
| גודלה גדול ב-25-35 מ״ר במרכז הארץ (גוף וטבלה) | Corrected to 15 עד 35 מ״ר, labelled as a market estimate | /pinui-binui/temurot |
| תקופת ביניים: 30-42 חודשים בשכירות חלופית | Changed to the checked construction period, 24 עד 60 חודשים, market estimate | /pinui-binui |
| 7-12 שנים (כמה מקומות, בלי תיוג) | Kept, written as 7 עד 12, counted from the start of organising, labelled as a market estimate | /pinui-binui |
| הדירה כוללת חניה צמודה, מחסן, ולעיתים מרפסת; נכס משופר משמעותית באזור שהפך אטרקטיבי יותר | Softened to 'usually' with balcony, parking and storage, the law sets no compensation. Appreciation claim deleted | /pinui-binui/temurot; no source for appreciation |
| בפועל, היזמים מציעים דירה מוקדמת בעיקר לבני 70 ומעלה, ליורשים ולבעלי דירות שרוצים לעבור; פחות שכיחה אצל צעירים | Deleted the claims about what developers do. Replaced with the legal duty by age, and negotiation below 70 | /pinui-binui/kshishim; Tax Authority position paper 10/2026, par. 2 (no such duty towards other owners) |
| רוב היזמים מציעים דירות באזור הקרוב למתחם המקורי (5-10 ק״מ); במקרים אלה היזם בדרך כלל מסכים | Deleted. Replaced with practical advice on what to ask for and write in the agreement | no source |
| פטור מס שבח חל גם על דירה מוקדמת; אם קטנה או באזור פחות יקר ייתכן אירוע מס חלקי | Deleted. Now: the exemption is in section 49כב with conditions and a value ceiling, separate sections for seniors, consult a real-estate lawyer. Law linked in the body | https://www.nevo.co.il/law_html/law01/276_002.htm (sections 49כב, 49כב1, 49כב2) |
| בעיות מס לא צפויות. דירה מוקדמת באזור שונה מהמקורי עלולה ליצור אירוע מס חלקי | Rewritten without the claim: check the exemption conditions again, and write who pays if it does not apply | https://www.nevo.co.il/law_html/law01/276_002.htm (section 49כב) |
| דוגמה: בת 78, אלמנה, דירת 3 חדרים ששווה 2.1 מיליון ש״ח, מסירה בעוד כ-8 שנים | Deleted the invented story and price. Replaced with labelled arithmetic: age plus 7 to 12 years (78 gives 85 to 90) | computed from the timeline on /pinui-binui |
| דירה ב-2 מיליון ש״ח שצריכה שיפוץ של 300,000 ש״ח | Deleted the figures, kept the advice to get an engineer's inspection | no source |
| היזם מציע דירה ששוויה נמוך מהדירה המקורית; היזם דוחק בקשיש לוותר על אופציות אחרות (פיצוי כספי, דירה בקומה נמוכה) | Rewritten as checks the reader makes. Comparison is now against the new flat, not the old one, and the wrong option (low floor) is gone | /pinui-binui/kshishim |
| דירה מוקדמת: ודאות מלאה, סיכונים מינימליים (טבלה) | Deleted. Now says it depends on the purchase and on registration in your name | no source |
| ארבעה תרחישים: דירה מוקדמת מאפשרת חלוקה מיידית בין יורשים; בכל תרחיש אחר דירת תמורה היא ההמלצה | Rewritten as considerations, without the promise to heirs or the blanket recommendation | no source |
| קישור לרשות הממשלתית: gov.il/he/departments/topics/urban_renewal/ | Dead link (gov.il error page). Replaced in the body and in TrustBlock with the authority's live page. The bare nevo.co.il home link was replaced by the tax law and כל-זכות | https://www.gov.il/he/departments/government_authority_for_urban_renewal (opened 2026-12-25) |

## /madrichim/eravut-bankait-vs-chok-mehor

| Old text | What was done | Source |
|---|---|---|
| ערבות חוק מכר היא תמיד אוטונומית בעצם החוק; ניתנת לממש על דרישה ראשונה ללא הליך משפטי | Corrected in body, table and FAQ: 60 days from first written demand, normally with a judgment or decision; exception when the bank confirms in writing that delivery is impossible. | Statutory guarantee form, nevo, linked |
| ערבות חוק מכר מוסדרת בחוק, מסובסדת | 'Subsidised' deleted. | no source |
| עולה ליזם 1%-2% משווי הדירה לשנה; 1%-2.5%; מאות אלפי שקלים לדייר | Deleted. FAQ question changed to who pays for the guarantees. | No source for the figures. New text: s. 3א of the law and gov.il sample agreement |
| בנקים גדולים (לאומי, פועלים, דיסקונט, מזרחי-טפחות) הם הסטנדרט המקובל | Deleted, including the bank names and the advice against small banks. | no source |
| ערבות בנקאית רגילה מונפקת רק על ידי בנק; פיקוח: בנק ישראל ומשרד המשפטים | Both deleted. The issuer row now follows the law; the supervision row was removed. | nevo 70330, definitions and s. 2 |
| חלה אוטומטית; כל קונה דירה על הנייר זכאי לערבות חוק מכר על שווי הדירה | Rewritten: above 7% of the price the seller must secure the money in one of the ways listed in the law, not necessarily by guarantee. | nevo 70330 s. 2 |
| תמ״א 38/2 וחלופת שקד: דיירים זכאים לערבות חוק מכר | Rewritten: the clarification covers demolish-and-rebuild projects and names 38/2 (expired); it does not name חלופת שקד, so ask a lawyer. | ממונה חוק המכר clarification 24.7.2017, linked |
| תמ״א 38/1: אם יש תוספת דירה חדשה לדייר, גם הדירה הזאת מבוטחת | Deleted. Replaced, in past tense: a performance guarantee was sometimes given, and it is not a sale-law guarantee. | Position paper 23.4.2020, gov.il, linked |
| תקופת הפינוי 24-48 חודשים; ערבות בדק 12-24 חודשים; ערבות ביצוע; ערבות מסירה | Deleted. Replaced by rent, tax and registration guarantees. | No source for the old text. New text: gov.il guide, linked |
| ההליך המשפטי יכול להימשך שנים; ערבות לא אוטונומית היא דגל אדום מהותי | Deleted. Replaced with the official recommendation of an autonomous guarantee for rent and the 7-day payment term in the sample agreement. | gov.il guide and sample agreement, linked |

## /madrichim/hashvaa-yazamim-mobililim-2026

| Old text | What was done | Source |
|---|---|---|
| (שמות חברות) | Checked: the page named no real company before, and names none now. The intro says so. | not applicable |
| זמן שהות בשוק: 10+ שנים אופטימלי, 5+ מינימום | Row removed from the table and replaced with a row on dates and what happens when they pass | no source |
| משקל: גבוה מאוד / גבוה / בינוני, כמסגרת מקצועית | Labelled as our own opinion, not an official rule. Guarantees raised to the top group. | Order follows checked page /pinui-binui/yazam |
| יזם גדול 20+ פרויקטים, 50+ יחידות; בינוני 3-15 פרויקטים, 15-30 יחידות; קטן 1-2 פרויקטים | Numbers and claims about typical strengths and weaknesses deleted. Each type now lists questions to ask. | no source for the numbers; parent-company guarantee advice from checked page /pinui-binui/yazam |
| יזם שמציע 30%+ תשואה הוא לא ריאלי; תשואה מוסתרת | Percentage deleted. Replaced with asking to see the economic report when an offer is far above the others. | Checked page /pinui-binui/yazam |
| מודל של 50/50: שותפות ברווח, לא סטנדרטי | FAQ deleted. Replaced with a question on who is paid by the developer, including our own commission. | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=10 and the site's revenue disclosure |
| התהליך לוקח 4-8 שבועות; בדיקה תוך 10 דקות אונליין | Deleted | no source |
| בנקים גדולים = יציב; יזם שמתחמק יש לו מה להסתיר; 2 מתוך 3 מתלוננים = בעיה שיטתית | Deleted. Red flags now say that no sign proves anything and each one calls for a written question. | no source |
| רשם הקבלנים הוא תנאי הכרחי אך לא מספיק | Rewritten: the Authority recommends a registered contractor with a suitable classification | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=3 |
| קישור רשם החברות: gov.il/he/departments/dynamic_collectors/companies-registry | Replaced, because the link redirects to an error page. Added that basic company information is free and what an extended extract shows. | https://www.gov.il/he/service/company_extract |
| קישור לרשות הממשלתית: gov.il/he/departments/topics/urban_renewal (גוף, מקור) | Replaced, because the link redirects to the gov.il error page | https://www.gov.il/he/pages/madrich_pinuy_binuy |
| פרויקט שלוקח 7-12 שנים; ההסכם ארוך 7-12 שנים | Kept once as 7 עד 12 שנים, marked as a market estimate. The second mention was deleted. | Checked page /pinui-binui |
| 8 קריטריונים שונאי (description), מסגרת מקצועית | Description rewritten: typo and claim removed, 142 characters | not applicable |

## /madrichim/heskem-pinui-binui-shel-2-amudim

| Old text | What was done | Source |
|---|---|---|
| דוגמה: הסכם פתח תקווה שעבר 47 תיקונים (64 דירות, 78 עמודים, 11 סבבים, תוספת 28 מ״ר במקום 22, 180,000 ש״ח לדירה, 22,000 ש״ח שכר טרחה) | Deleted the whole case story and its fees. The section (same id, dugma) now presents the official sample agreement, including the note that it predates the November 2021 and June 2023 amendments. | No source for the story. New text: https://www.gov.il/he/pages/heskem-pinuy-binuy-ledugma |
| החזר השקעה: 52,000% | Deleted | no source |
| עורך דין דיירים מנוסה זיהה את הכשלים האלה ב-90% מההסכמים; במאות הסכמים; שלוש שכבות בחוזה | Deleted | no source |
| ההסכם נחתם לפי חוק הסכמים מסחריים, חוק התכנון והבנייה, וחוק המכר 1973 | Deleted. No law named חוק הסכמים מסחריים was found. | no source |
| נחתם תחת חוק החוזים 1973, חוק פינוי ובינוי, וחוק המכר 1973, וכפוף לתקנות הרשות הממשלתית | Replaced with the four things the Authority says the agreement includes: consideration, latest dates, who builds, guarantees | https://www.gov.il/he/pages/renewal_faq |
| 60-100 עמודים, 150 עמודים במתחם גדול, מתחת ל-30 עמודים דגל אדום, אלפי סעיפים, מספר עמודים ליד כל פרק | Deleted everywhere: description, hero, quick answer, section titles, FAQ. The FAQ now says there is no fixed length. | no source |
| הסכם פינוי בינוי טיפוסי מחולק ל-12 פרקים | Rewritten: the 12 chapters are our own way of arranging it, and the order in a real agreement may differ. H1 and title unchanged. | Definition of the agreement: https://www.gov.il/he/pages/heskem-pinuy-binuy-ledugma |
| עלות עורך דין 15,000-30,000 ש״ח, 300-600 ש״ח לדייר; תיקון הסכם 5,000-10,000 ש״ח | Deleted. Replaced with: customary that the developer pays and the owners choose, and one lawyer cannot act for both sides. | https://www.gov.il/he/pages/renewal_faq and https://www.gov.il/he/pages/madrich_pinuy_binuy |
| בדיקת הסכם לוקחת 30-45 ימים; הסכם שעובר תוך 7 ימים הוא דגל אדום | Deleted. Replaced with 6 עד 18 חודשים for the agreement and signatures stage, marked as a market estimate. | Checked page /pinui-binui (PINUI_STAGES) |
| תוספת של 25-35 מ״ר במרכז הארץ; דרישות מינימליות | Changed to 15 עד 35 מ״ר, marked as a market estimate and not a legal right | Checked page /pinui-binui/temurot |
| מחסן מינימום 4 מ״ר; חניה אחת לפחות, צמודה לדירה | Deleted the minimums. Now says what to write in the agreement. | Checked page /pinui-binui/temurot |
| פיצוי כספי 100,000-300,000 ש״ח, 30% בחתימה, 50% בהריסה, 20% במסירה | Deleted | no source |
| שכר דירה לתקופת ביניים של 30-42 חודשים, תשלום מראש לכל רבעון | Deleted the numbers. Now cites the recommendation for rent at least at the local level, from evacuation until moving in. | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=6 |
| תכנון 30-48 חודשים, היתר 12-24, פינוי 60-90 ימים, בנייה 24-36 חודשים | Replaced with the durations of the shared site timeline, imported from src/lib/pinui-stages.ts and marked as market estimates | Checked page /pinui-binui (PINUI_STAGES) |
| סנקציות על איחור 5,000-15,000 ש״ח לחודש; פחות מ-3,000 ש״ח הוא פיצוי סמלי | Deleted the sums. Now advises a fixed sum per month, plus a cancellation or compensation mechanism. | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=5 and checked page /pinui-binui/temurot |
| (added) מחצית מבעלי הדירות בתוך שנתיים, זכות לבטל באסיפה | Added, with the note that some compounds have longer periods | Checked pages /pinui-binui and /pinui-binui/chok-67; SOURCES.pinuiLawText linked |
| ערבות חוק מכר לפי חוק המכר 1973, סעיף 2א, סכום שווה לפיצוי הכספי | Corrected: customary guarantee in the form of the 1974 law, at the value of the new flat, near evacuation and as a condition for it | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=7 |
| ערבות בנקאית למסירה 5-10% מערך הדירה לתיקון ליקויים | Deleted. Replaced with developer responsibility under חוק המכר (דירות) 1973, without percentages or periods. | https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=8 |
| ערבות לכל שלב: חתימה, פינוי, יציקת יסודות, גמר שלד, גמר. לפי חוק המכר | Deleted | no source |
| מגיל 70 חלופה אחת לפחות, מגיל 75 בחירה | Kept, and added the missing conditions: age on the day of the first deal in the building and two years of residence | Checked page /pinui-binui/kshishim; SOURCES.pinuiLawText linked |
| דירה מותאמת נגישות לפי חוק שוויון זכויות לאנשים עם מוגבלות | Law name removed. Now says the alternative and new flats should include the needed adaptations. | Checked pages /pinui-binui/kshishim and /pinui-binui/sarvan; SOURCES.pinuiLawText linked |
| סמכות שיפוט: בית משפט מחוזי במחוז המתאים; בעיות עוברות לבוררות | Deleted | no source |
| החלטות הנציגות ברוב פשוט (50%+1) של בעלי דירות שהשתתפו; תיקון דורש אסיפת דיירים מאושרת | Deleted. FAQ replaced: the tenants' representatives cannot sign or take substantive decisions for the owners. | https://www.gov.il/he/pages/renewal_faq |
| הגדרות: 30-60 מונחים; רישום ח״פ ב-data.gov.il | Number deleted. The company check now points to the free basic information of רשות התאגידים. | https://www.gov.il/he/service/company_extract |
| (added) חובת כינוס, מסמך עיקרי הצעה שבועיים לפני החתימה, חובת גילוי של מי שמקבל שכר מהיזם | Added, limited to projects whose first deal was signed after 14.2.2022 for the meeting and document duty | https://www.gov.il/he/pages/renewal_faq and https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=10 |
| נחזור אליכם תוך שעות עם תובנות ראשוניות (טופס) | Response-time promise removed. The form now says we are not lawyers. | no source |
| קישור לרשות הממשלתית: gov.il/he/departments/topics/urban_renewal (גוף, מקור) | Replaced, because the link redirects to the gov.il error page | https://www.gov.il/he/pages/madrich_pinuy_binuy |

## /madrichim/luach-zmanim-pinui-binui-2026

| Old text | What was done | Source |
|---|---|---|
| ניתוח 200+ פרויקטים | Deleted. The analysis was invented | No source |
| 7 stages with their own durations | Replaced with the 11 stages and durations of /pinui-binui, rendered from src/lib/pinui-stages.ts | /pinui-binui |

## /madrichim/matey-shipur-migun-adif

| Old text | What was done | Source |
|---|---|---|
| ממ״ד תקני: עלות 160-450 אלף ש״ח. שיפור מיגון: עלות 80-150 אלף ש״ח (FAQ, טבלה, מצבים, 4 שאלות) | Replaced with formatPriceRange(PRICING.mamadStandard), labelled as private house and market estimate, and formatPriceRange(PRICING.migunImprovement) | src/lib/data/pricing.ts |
| ממ״ד תקני שעולה 280-450 אלף ש״ח בבניין ישן יוצא מתחום התקציב | Deleted. Now asks for a written offer for both solutions, prices from PRICING | no source |
| פחות מ-150 אלף = שיפור מיגון. יותר מ-200 אלף = ממ״ד תקני | Deleted. The budget question now compares two full offers | no source |
| קירות בטון מזוין בעובי 25 ס״מ | Number removed, replaced with thickness and dimensions according to Home Front Command requirements | no source for the number; wording from the fixed facts |
| דלת הדף תקנית פקע״ר, חלון תקני פקע״ר, סינון NBC תקני | Changed to ת״י 4422 for door and window, ת״י 4570 for ventilation and filtration. NBC wording removed | https://www.akko.muni.il/uploads/n/1702971636.4554.pdf |
| נגד רקטה קצרת טווח שיפור מיגון מספק הגנה משמעותית. בערי המרכז לרוב מספיק נגד האיומים הסבירים | Deleted. FAQ now says nobody can promise this, and points to Home Front Command instructions | no source |
| רמת הגנה: מקסימלית, נגד כל איום / חלקית, נגד הדף ורסיסים | Row deleted, replaced with a status row: approved protected space versus reinforced room that is not a memad | no source |
| קו עימות = ממ״ד תקני, הסטנדרט המינימלי. אזור מרכז = שיפור מיגון לרוב מספיק | Deleted. Near the border: ask Home Front Command and the local engineering department | no source |
| שיפור מיגון לוקח 1-3 חודשים, תכנון 1-2 שבועות, ביצוע 3-10 שבועות. ממ״ד 4-10 חודשים | All durations deleted. Replaced with what determines the time and a request for a written schedule | no source |
| שיפור מיגון מעלה את ערך הבית ב-3%-7%. ממ״ד תקני מעלה ב-7%-15% | Deleted. FAQ says there is no official figure and refers to a שמאי | no source |
| רוב פרויקטי שיפור מיגון פטורים מאישורים פורמליים. שיפור פנימי בדרך כלל לא דורש אישור | Deleted. FAQ question reworded, tells the reader to ask the local committee and Home Front Command in writing | no source |
| ממ״ד תקני חובה לפי החוק בבית חדש | Legal claim deleted, kept as planning advice | no source opened with a link |
| בית מועד לפינוי בינוי בעוד 5-7 או 5-10 שנים, השקעה של 100,000 ש״ח תהיה הפסד | Deleted. Now: check the real stage, timeline 7 עד 12 שנים as market estimate | /pinui-binui |
| קבלן שמציע שיפור מיגון תקני: אין כזה דבר, אינו מקצועי | Rewritten. A dedicated Home Front Command specification does exist, so the reader asks to see it. A reinforced room is still not a memad | https://www.gov.il/he/pages/adding_protected_space?chapterIndex=8 |
| (added) שיפור מיגון is for cases where it was proven that a standard protected space cannot be built | Added with link | https://www.gov.il/he/pages/adding_protected_space?chapterIndex=8 |
| (added) 9 מ״ר נטו, not less than 5 in exceptional cases. The exemption track covered only a standard or enlarged memad | Added with link | https://www.gov.il/he/pages/ans_que_mamad |
| Outbound links to idf.il/he/minisites/pikud-haoref (body and TrustBlock) | Replaced, the page shows 'אין מה לראות כאן' | gov.il planning administration pages opened in this run |

## /madrichim/mechirat-dira-beyerusha

| Old text | What was done | Source |
|---|---|---|
| אם המוריש הותיר צוואה, פונים לבית המשפט לענייני משפחה או לרשם לענייני ירושה בבקשה לצו קיום צוואה | Corrected: both applications go to the registrar; an objection moves the case to the family court. Added that the order and the tabu registration can be requested together if the deceased lived in Israel. | חוק הירושה סעיפים 66, 67א https://www.nevo.co.il/law_html/law00/72178.htm ; https://www.gov.il/he/departments/topics/inheritance_agor/govil-landing-page |
| חתימה על חוזה מכר מחייב מול קונה: לרוב דורש רישום הערת אזהרה בכפוף לצו | Deleted. Replaced with advice: sign only after your lawyer approved. Added the rule that an heir cannot transfer a right in a specific asset before the estate is divided. | No source for the old claim. New rule: חוק הירושה סעיף 7(ד), nevo 72178 |
| בדרך כלל אפשר להתחיל בתהליך עוד לפני שהצו הושלם, כולל הסכמות עקרוניות... חוסך זמן יקר ליורשים | Rewritten: only preparations before the order, no signing without a lawyer. Time-saving claim deleted. | חוק הירושה סעיף 7; the saving claim had no source |
| פטור לפי סעיף 49ב(5), תנאים מצטברים בין היתר לגבי זהות היורש וזכאות המוריש | Kept and completed: all three conditions, including the missing one (the deceased owned one residential apartment only), and that a value ceiling exists. No sums written. | חוק מיסוי מקרקעין סעיפים 4, 49א(א1), 49ב(5) https://www.nevo.co.il/law_html/law01/276_002.htm ; כל-זכות, פטור ממס שבח במכירת דירה שהתקבלה בירושה |
| כאשר יורש מוכר רק את חלקו בדירה, חבות המס נבחנת לפי אותם עקרונות ביחס לחלק הנמכר בלבד | Deleted. Replaced with the section 26 rule on purchase value for a deceased who died on or after 1.4.1981. | No source for the old claim. New fact: חוק מיסוי מקרקעין סעיף 26(א)(2) |
| להסכם חלוקת עיזבון יש גם השלכות מיסוי שכדאי לבדוק מראש | Made specific: the first division is not a sale, but a part paid for with money from outside the estate is treated as sold. | חוק מיסוי מקרקעין סעיף 5(ג)(4) |
| פירוק השיתוף, שברוב המקרים מתבצע באמצעות מכירתו; ברוב המקרים עדיף להגיע להסכמה | 'In most cases' deleted. Replaced with the statutory rule: goes to the highest bidding heir at no less than market price, otherwise sold and the money divided, unless the will says otherwise. | חוק הירושה סעיפים 110, 111, 113; חוק המקרקעין סעיפים 37, 38, 40 https://www.nevo.co.il/law_html/law00/72897.htm |
| קונים מעטים מעוניינים לרכוש חלק, ולכן השווי של מכירת חלק בלבד נמוך משמעותית | Deleted. Replaced with the right of a co-owner to transfer a share without consent, and its limit before the estate is divided. | No source for the old claim. New: חוק המקרקעין סעיף 34, חוק הירושה סעיף 7 |
| במקרים רבים, הדירה שעוברת בירושה נמצאת דווקא בבניין ותיק | Deleted, replaced with practical checks at the municipality and with the neighbours. | no source |
| בהתחדשות בינוי ויזמות התהליך שונה... עובדים מול משקיעים... רכישת דירה תפוסה... כל יורש מלווה בעורך דין מטעמם | Rewritten to what the company discloses: sometimes the buyer, sometimes the broker with a written fee. Staying in the flat is now something to ask for. Independent lawyer is now advice. | Company wording from /about; no source for the rest |
| TrustBlock source link to the nevo.co.il homepage | Replaced with the direct link to the law. | https://www.nevo.co.il/law_html/law01/276_002.htm |

## /madrichim/sheelot-shalemot-leyazam-pinui-binui

| Old text | What was done | Source |
|---|---|---|
| זמן בדיקה: 3-4 שבועות. עלות יועץ דיירים: 8,000-15,000 ש״ח... טעות עולה לפעמים מאות אלפי שקלים | Deleted from the quick answer and the FAQ | No source |
| חוסכת 14-21 ימי עסקים, אך מסתכנת בטעות שעולה לפעמים 200,000-500,000 ש״ח לכל בעל דירה | Deleted. Replaced with how to build a comparison table | No source |
| דיירים מדווחים על שביעות רצון גבוהה... הנתונים מגיעים מסקרי שביעות רצון של הרשות הממשלתית | Deleted. A survey attributed to a government authority with no reference | No source |
| חברה רשומה לפחות 5 שנים. דגל אדום: חברה שהוקמה במיוחד לפרויקט | Deleted. Now says a new project company is sometimes used, and to demand a parent-company guarantee | /pinui-binui/yazam |
| רישום קבלן רשום (לא קבלן מקצועי)... אישור עדכני מרשם הקבלנים (mit.gov.il/קבלנים) | Corrected: matters when the developer also builds, and the classification must fit the project size. Web address deleted | /pinui-binui/yazam |
| תשובה רצויה: 3+ פרויקטים שהסתיימו ונמסרו לדיירים | Threshold deleted. Now asks for addresses and a visit | No source for the number. /pinui-binui/yazam |
| האם החברה חברה באיגוד היזמים בישראל? ...אינדיקציה חיובית לקיום סטנדרטים | Question 5 replaced: who else is a partner in the deal and who receives a commission | No source for the association claim |
| יחס נזילות (Current Ratio) מעל 1.5, יחס חוב להון מתחת ל-3 | Deleted. Now an audited report or accountant's confirmation, read by the tenants' professional | No source |
| 1-3 בנקים גדולים (מזרחי, לאומי, פועלים, דיסקונט)... דגל אדום: בנקים קטנים בלבד | Deleted. Now a name and a current letter from a bank or insurer | /pinui-binui/yazam |
| 15-25% מסך עלות הפרויקט מההון העצמי... דגל אדום: פחות מ-10% הון עצמי | Percentages deleted. The amount is left to the tenants' appraiser | No source |
| ערבות חוק מכר (לא בנקאית) לפי חוק המכר 1973, סעיף 2א. ערבויות בנקאיות לכל שלב | Law name and section deleted. Now a guarantee on the new flat's value before eviction, plus a rent guarantee | No source for the citation. /pinui-binui/yazam |
| פירוק או חדלות פירעון... דגל אדום קריטי: כן, גם אם לפני שנים | Verdict removed. Now a written declaration, a lawyer's check and follow-up questions | Practical advice |
| דגל אדום: 13+ שנים... יזם שמבטיח 5-6 שנים בפרויקט סטנדרטי, מה שלא ריאלי | Thresholds deleted. 7 to 12 years kept as a market estimate, with a request to see the approved plan | /pinui-binui |
| רשימת 5 פרויקטים עם 1-2 אנשי קשר... ביקור מתואם תוך שבועיים | Numbers removed, practical advice kept | No source |
| קבלן רשום (סיווג ג׳-1 לפחות) | Classification deleted. Now 'fits the size of the project' | /pinui-binui/yazam |
| תקופת בדק 12-24 חודשים, ערבות בנקאית להבטחה... ליקויים שנשארים פתוחים שנתיים+ | Deleted. Now asks who handles defects, how fast and who pays, according to the agreement | No source |
| דירה חדשה גדולה ב-25-35 מ״ר במרכז הארץ, פיצוי כספי 100,000-300,000 ש״ח | Corrected to 15 to 35 sqm as a market estimate. Cash sum deleted, and cash described as an exception | /pinui-binui/temurot |
| פיצוי כספי לחודש איחור (5,000-15,000 ש״ח), הארכת ערבויות אוטומטית | Sum deleted. Now rent until the key, fixed compensation, and guarantees that stay valid during the delay | No source for the sum. /pinui-binui/yazam |
| הסכם מותנה ב-67% (לתביעת סרבן) או 100% (לביצוע) תוך 18 חודשים | Deleted. Now the statutory cancellation rule: half the flat owners in the building within two years, longer in some compounds | /pinui-binui/yazam, /pinui-binui |
| תיקונים ל-15-25 סעיפים סטנדרטיים... מסגרת תיקונים תוך 30 יום | Numbers deleted. Now a list of corrections with an answer to each clause | No source |
| זמינות 5 ימים בשבוע... פגישה חודשית בשלבי תכנון, דו-שבועית בשלבי ביצוע... דוח חודשי | Presented norms deleted. Now agree the rhythm and written updates in advance | No source |
| מנגנון מסודר של מכירת זכויות לבעל דירה אחר או ליזם, בתנאים שווה ערך | Rewritten: ask whether the agreement limits a sale, and have the rights pass to the buyer in writing | Practical advice |
| FAQ: פגישה ראשונה (60-90 דקות)... 2-3 יזמים | Numbers deleted | No source |
| FAQ: יזם איכותי כן, יזם בעייתי לא | Deleted. Replaced with how to request documents and handle confidentiality | No source |
| FAQ: ל-25 שאלות נדרש 14-21 ימי עסקים... סך הכל 3-4 שבועות | Deleted. Now says there is no fixed time and suggests dividing the work | No source |
| FAQ: חברה חדשה (מתחת ל-3 שנים)... פחות מ-6 שנים לפרויקט סטנדרטי... מי שמבטיח שטויות יבצע גם שטויות | Deleted. The four flags now match the table on the page | No source. /pinui-binui/yazam for the personal guarantee |
| FAQ: ההצבעה דורשת רוב פשוט... החתימה דורשת 67% לתביעת סרבן, 100% לביצוע | Corrected: an assembly does not sign for anyone, and the full three-part majority is stated | /pinui-binui/chok-67, /pinui-binui/yazam |
| FAQ: רוב המסמכים מאפשרים יציאה תוך 60-90 ימים... פיצוי ליזם (10,000-50,000 ש״ח לדירה) | Deleted. Now four things for the lawyer to check in the MOU, with a referral to a real-estate lawyer | No source |
| FAQ: לא תצליח לעבד הסכם של 60+ עמודים... עלות: 8,000-15,000 ש״ח | Deleted. Question reworded, and the answer explains how to split the list | No source |
| Red flags table: מצב פיננסי בעייתי, פסילה מיידית, פחות מ-6 שנים, יזם לא מקצועי | Cells rewritten as what is still unknown and what to ask for | No source. 7 to 12 years from /pinui-binui |
| הופעת שני דגלים או יותר היא עילה כמעט בלתי ניתנת לביטול לפסילת יזם | Changed: one sign justifies a written question, two justify stopping and getting another offer | /pinui-binui/yazam |
| Links: gov.il/he/departments/topics/urban_renewal/ and the nevo.co.il home page | Dead gov.il link and generic Nevo home page replaced with the Kol Zchut pages on pinui-binui and on the law | SOURCES.pinuiKolzchut, SOURCES.pinuiLaw. The gov.il link was opened in this run and returns 'page not found' |
| Description: מה התשובה הנכונה לכל שאלה. Form: רשימת בדיקות מותאמת לפרויקט שלכם | Rewritten without the promise. Description is 137 characters. Modified date set to 2026-12-25 | Not a factual claim |

## /madrichim/tax-meturgam-pinui-binui-2026

| Old text | What was done | Source |
|---|---|---|
| סעיף 49ב as the pinui-binui exemption | Corrected to sections 49כב and 49כד. 49ב is the exemption for a single home | חוק מיסוי מקרקעין, פרק חמישי 4, nevo.co.il |
| חוק מס רכישה | Deleted. No such law exists. Purchase tax is in חוק מיסוי מקרקעין | חוק מיסוי מקרקעין, פרק חמישי 4, nevo.co.il |
| mst-2026/03 and גילוי דעת 4-2024 cited as Tax Authority papers | Deleted. Not found on an official page | No source |
| תקרות 5,471 / 65,652 ש״ח | Deleted | No source |
| חלון של 4 שנים או 18 חודשים למכירה חוזרת | Deleted | No source |
| סף של 50 מ״ר | Deleted | No source |
| Worked example with sums | Deleted, as the brief asks | Brief 1.2 |

## /madrichim/tosefet-mamad-binyan-kayam

| Old text | What was done | Source |
|---|---|---|
| פרויקט בגבעת שמואל, שבו הוספו אלמנטי ממ״ד לאורך בניין מגורים קיים | Corrected. Now, attributed to the company's site: a building extension to an existing residential building, regular permit track. The linked source does not say memad units were added | https://iform.co.il/projects/givat-shmuel/ (company site, already linked on the page, not an official source) |
| במערכת הזו מעטפת הממ״ד מיוצרת מראש... מרחב מוגן בבטון מזוין תקני מלא | Attributed to the company's site, and the 'תקני מלא' compliance claim removed | company site only, no official source |

## /madrichim/zechut-baalut-vs-zechut-yorshim

| Old text | What was done | Source |
|---|---|---|
| description: קריטית להחלטות משפטיות וכלכליות. מאמר מעמיק 2026 (also hero subtitle and intro: מאמר זה מסביר) | Rewritten to describe the content. Title and H1 unchanged. Modified date set to 2026-12-25. | wording only |
| בעלות כוללת זכות חזקה, שימוש, ופירעון; ליורש יש ציפייה לרשת, לא יכול למכור את הזכות, אין לו זכות תביעה כלפי המוריש | Legal definitions deleted. Rewritten: assets pass on death, the last will governs, and an inheritance cannot be waived while the parent is alive. | כל-זכות: צוואות ירושות ועזבונות; מימוש עזבון של אדם שנפטר; ביצוע עסקאות בירושה (linked) |
| זכויות גיל לא עוברות אוטומטית; אם הסעיף חסר, הזכויות פוקעות עם הפטירה, והיורשים מקבלים רק דירת תמורה סטנדרטית | Reversed, as on /pinui-binui/yorshim: passes unless the agreement says otherwise, except בית הורים; tax is tested separately | נייר עמדה 10/2026, note 1 and section 7 |
| זכויות גיל יכולות להיות שוות מאות אלפי שקלים; אובדן הזכויות הוא נזק כלכלי משמעותי | Deleted | no source |
| אחרי הריסה, לפני מסירה: נפתר בנייר עמדה, ופטור ממס שבח עובר אם המוריש היה זכאי | Replaced with stages by יום המכירה and the 18.11.2021 rule, linking to the full table | נייר עמדה 3/2026, section 4 |
| Table: מס שבח על העיזבון או היורשים; ערבויות עוברות אחרי הפטירה; היורשים מקבלים את הזכויות במלואן; שמונה היבטים | The 8 rows were kept and their unsourced cells and the footnote rewritten | נייר עמדה 10/2026; /pinui-binui/kshishim; כל-זכות guide |
| אין צוואה: בן זוג מקבל חלק יחסי, ילדים מתחלקים שווה בשווה ביתר | Made specific: half to the spouse and half to the children; without a spouse the children inherit everything | https://www.kolzchut.org.il/he/יורשים_על_פי_דין |
| מחלוקת בין יורשים נפוצה, במיוחד בפרויקט של 10+ שנים; בית המשפט יכול להורות על מכירה כפויה; נדרש פסק דין שקובע את החלוקה | Deleted. Replaced with practical options and the tax note on buying out another heir. | old text: no source; new tax note: nevo, סעיף 5(ג)(4) |
| 7-12 שנים; פטירה היא תרחיש לא נדיר | The range was kept as 7 עד 12 שנים and labelled הערכת שוק. The frequency claim was deleted. | /pinui-binui |
| סעיף ערבויות: עוברות אוטומטית ליורשים, סעיף שמרבים להחליק; בלי סעיפים אלה היורשים עלולים לקבל פחות | Deleted. Replaced with practical wording for the four clauses. | no source |
| Source link: כל זכות: יורש דירה בפינוי בינוי (/he/ירושה) and generic משרד המשפטים link | The כל-זכות page says its content was removed, so it now points to צוואות, ירושות ועזבונות. The generic ministry link was removed. | checked 2026-12-25 |

## /memad/* (5 pages)

| Old text | What was done | Source |
|---|---|---|
| Links to gov.il and idf.il pages that no longer exist | Replaced with live official pages | Opened in this run |

## /memad/dira-bekoma

| Old text | What was done | Source |
|---|---|---|
| ממ״ד בדירה עולה 220,000 עד 350,000 ש״ח, גבוה ב-30%-50% מבית פרטי (description, intro, table, body, FAQ) | Deleted. Says there is no uniform range for a flat, with the private house range from PRICING.mamadStandard as reference | src/lib/data/pricing.ts for the reference, no source for the old figures |
| שיפור מיגון בדירה עולה 80,000-150,000 ש״ח, and hardcoded 120,000 עד 150,000 | Replaced with formatPriceRange(PRICING.migunImprovement) | src/lib/data/pricing.ts |
| ממ״ד יביל בגג 180,000 עד 250,000 ש״ח, hardcoded | Now formatPriceRange(PRICING.mamadYavilAllIn). Roof reinforcement is to be asked about separately | src/lib/data/pricing.ts |
| קומה רביעית יקרה ב-15%-25% מקומה ראשונה | Deleted, replaced with questions about lifting and access | no source |
| 4 עד 8 חודשים, תכנון 8-16 שבועות, ועדה 6-16 שבועות, durations of the 7 stages, 1-3 ו-2-4 חודשים | All durations deleted. The table column now says what determines the time | no source |
| אישור פיקוד העורף 4-8 שבועות | Replaced with up to 14 days in the permit-exemption track, and resubmission if there are remarks | https://www.gov.il/he/pages/ans_que_mamad |
| ממ״ד תקני שוקל 15-25 טון | Deleted from this page | no source |
| קירות בעובי 25 ס״מ | Deleted. The approved sentence on ת״י 4422, ת״י 4570 and Home Front Command requirements was added | https://www.akko.muni.il/uploads/n/1702971636.4554.pdf |
| בניינים אחרי 1992 תוכננו עם עתודות עומס. לפני 1992 לא חויבו בממ״ד | Both deleted. An engineer checks the original plans | no source opened with a link |
| ממ״ד תקני דורש 9-12 מ״ר | Changed to 9 מ״ר נטו, and not less than 5 in exceptional cases | https://www.gov.il/he/pages/ans_que_mamad |
| הסכמת שכנים: הוועדה המקומית קובעת. לעיתים נדרש רוב מיוחד לפי תקנון הבית המשותף | Replaced with the law: owners of 60% of the flats may decide to attach common property to a flat for a memad, wing rule, balancing payments, 30 days to the מפקח, and the same rules for שיפורי מיגון | חוק המקרקעין, סעיפים 71א עד 71ד, https://www.nevo.co.il/law_html/law00/72897.htm |
| בדירה בקומה בדרך כלל נדרש היתר רגיל. הליך פטור במסגרת חרבות ברזל | Replaced with tracks by height: up to two floors, more than two floors and up to 29 m, multi-storey. Exemption keeps the approved wording, until 26.10.2026 and check if extended | https://www.gov.il/he/pages/ans_que_mamad |
| ממ״ד מעלה את ערך הדירה ב-7%-15%, שיפור מיגון 3%-7%, ומעלה את השטח הרשום בטאבו | Deleted, refers to a שמאי | no source |
| שיפור מיגון מספק הגנה משמעותית מפני הדף, רסיסים ופגיעה עקיפה. בחלק מהאזורים מספיק | Deleted. Says it is not a memad and gives lower protection | definition of שיפורי מיגון: gov.il adding_protected_space chapterIndex=8 |
| סיור מקדים ללא עלות | Deleted. Reader asks in advance what the visit costs | no source |
| (added) אין חובת היטל השבחה על ממ״ד תקני עד 9 מ״ר נטו | Added with link | https://www.gov.il/he/pages/ans_que_mamad |
| Links to gov.il/he/departments/topics/building_permits and idf.il pikud-haoref | Replaced, the first opens an error page and the second an empty page | gov.il ans_que_mamad |

## /pinui-binui/diur-mugan

| Old text | What was done | Source |
|---|---|---|
| בגיל 80 אין זכות נוספת מעבר לזו של גיל 75 | Deleted. | Not found on a checked page |
| מכירת הדירה, כעסקת מכר רגילה, יכולה להסתיים תוך חודשים ספורים (FAQ and body) | Deleted. Replaced with advice to get an entry date in writing and then set the handover date. | no source |
| הזכויות המיוחדות שעשויות להיות למוריש בגיל 70 ומעלה | Corrected: the parent is alive, so the text now says the apartment owner. | /pinui-binui/kshishim |
| דייר בן 70-74 זכאי לדירת תמורה ולפחות לחלופה אחת נוספת | Kept, with the first-transaction date and two years of residence added. | /pinui-binui/kshishim |
| אם יש מיופה כוח, הוא הגורם המוסמך לפעול במכירת הדירה בשם ההורה | Narrowed: check that the document covers property and the apartment, that it is in force, and whether the action needs approval. Added how it is made and deposited. | https://www.gov.il/he/departments/topics/continuous_power_of_attorney_agor ; כל-זכות, ייפוי כוח מתמשך למצבים של אי-יכולת לקבל החלטות בעתיד |
| TrustBlock link kolzchut.org.il/he/ייפוי_כוח_מתמשך | Removed, the address shows 'no such page'. TrustBlock now cites חוק פינוי ובינוי; the power-of-attorney sources are linked next to the claim. | SOURCES.pinuiLaw |
| פטורים הקיימים בחוק, כמו הפטור על דירה יחידה | Kept, with the section and the value ceiling added, and a link to the tax guide. | חוק מיסוי מקרקעין סעיפים 49א(א1), 49ב(2) |
| בנחלה נדרש אישור רשות מקרקעי ישראל להעברת הזכויות, ולא רק עסקה מול הטאבו | Deleted as a claim. Replaced with advice to check the contract with the authority and who is registered. | Not verified in this run |
| בעיקר שלושה סוגי קונים: חברות רכישה ישירה, משקיעים פרטיים וקרנות, וקונים פרטיים | Rewritten without the market claim. | No source; company role from /about |
| המתנה עשויה להוביל לתמורה גדולה יותר ככל שהפרויקט מתקדם | Rewritten: a flat in a compound with an approved plan is usually worth more. Added 7 to 12 years as a market estimate and that nobody guarantees the project. | /pinui-binui/sarvan, /pinui-binui |

## /pinui-binui/eravut

| Old text | What was done | Source |
|---|---|---|
| ערבויות בפינוי בינוי 2026: מה מחייב החוק לפני שחותמים (metadata title) | Replaced verbatim with the assigned title. H1 unchanged. Description, hero subtitle and modified date (2026-12-25) updated. | SWEEP.md / task instruction |
| ערבות חוק מכר... מכסה פירוק, חדלות פירעון, או הפסקת בנייה | Rewritten to the legal grounds: lien, stay of proceedings, liquidation, receivership, or absolute impossibility of delivery. Contract cancellation alone is not enough. | חוק המכר (דירות) (הבטחת השקעות) s. 2(1), https://www.nevo.co.il/law_html/law00/70330.htm |
| נדרשת לפי חוק לכל יזם שמוכר דירה למגורים, וכוללת בפועל גם דיירי פינוי בינוי | Rewritten: the law also covers existing owners who sell all their rights in a demolish-and-rebuild project, but the developer may choose among several securities, so the agreement must name a guarantee or policy. | ממונה חוק המכר clarification 24.7.2017 (gov.il PDF, linked) and s. 2 of the law |
| הערבות נכנסת לתוקף ביום שבו ההסכם נחתם והכספים מתחילים לזרום בפרויקט | Deleted. Replaced with delivery before eviction, deposited with the owners' lawyer (sample agreement: at least 30 days before eviction). | gov.il guide and sample agreement of הרשות הממשלתית להתחדשות עירונית, linked |
| תקפה עד מסירת הדירה ורישום הזכויות בטאבו, מה שעשוי להגיע ל-10 שנים ויותר | '10 years' deleted. Expiry rewritten: construction completed and delivered, plus registration or a clean הערת אזהרה (on ILA land, a lease contract). | Statutory guarantee form in the regulations, nevo.co.il attachment, linked |
| ערבות אוטונומית, שניתנת למימוש על פי דרישה ראשונה, היא הסטנדרט המבוקש (all guarantees) | Corrected. Sale-law guarantee: paid within 60 days of first written demand, normally with a judgment or decision attached. Autonomous guarantee is recommended for rent only. | Statutory guarantee form (nevo) and gov.il guide, linked |
| ארבעה שלבי ערבות מקובלים: התחלת ביצוע (12 עד 18 חודשים), שלבי ביצוע, מסירה (עד 6 חודשים), בדק | Deleted with all durations, in body, table, FAQ and AnswerBlock. Replaced by the four guarantees in the official guide: sale law, rent, taxes, registration. H2 retitled, section id kept. | No source for the old text. New text: gov.il guide, linked |
| ערבות תקופת בדק... 12 עד 24 חודשים אחרי המסירה | Deleted. Replaced: defects period is 1 to 7 years by type of defect (sealing failure 4 years), and the guide lists no separate guarantee for it. | חוק המכר (דירות) 1973, schedule, https://www.nevo.co.il/law_html/law00/72490.htm |
| הסכום הטיפוסי ... בין 5,000 ל-10,000 ש״ח לחודש לדירה (delay compensation) | Deleted. Replaced: the 1973 law gives a buyer compensation without proof of damage once delay passes one month; readers are told to ask a lawyer whether it applies to a תמורה flat. | No source for the sum. Law: s. 5א, nevo 72490 |
| 8,000 עד 12,000 ש״ח לחודש לדירת 4 חדרים, נכון לשנת 2026 | Kept, now labelled הערכת שוק; '2026' and the dependence on area and size removed. | Checked page /pinui-binui/temurot |
| הערבות מתחדשת בדרך כלל בכל 6 חודשים | Deleted. Replaced with sample agreement terms: paid within 7 days, callable after more than 14 days' arrears with 7 days' notice, developer must extend it. | No source for the old text. New text: gov.il sample agreement, linked |
| עיכובים של 12 חודשים ויותר ... אינם נדירים בפרויקטים מורכבים | Deleted. | no source |
| פרויקט פינוי בינוי טיפוסי לוקח 7 עד 12 שנים | Kept, labelled הערכת שוק, with construction time 24 to 60 months. | Checked page /pinui-binui |
| מבנקים גדולים בישראל, ובאופן היסטורי הסיכון נמוך; דירוג אשראי גבוה; בנקים גדולים הם הסטנדרט | Deleted. Replaced with who may issue under the law and advice to confirm directly with the issuer. | No source for the old text. New text: definitions and s. 2 of the law, nevo 70330 |
| היזם משלם... חריג שאינו מקובל בפרויקטים תקניים | Rewritten: s. 3א puts the cost on the seller, the ministry says a contract may set otherwise, and the sample agreement puts it all on the developer. | nevo 70330 s. 3א; gov.il new_apartment_buyer chapter 6; gov.il sample agreement |
| הערבות צריכה לעבור באופן אוטומטי לבעלים החדש; אישור היזם להעברה בעייתי ויש לסרבן | Corrected: under the statutory form, rights are not transferable without the bank's prior written consent. HowTo schema step updated too. | Statutory guarantee form, nevo, linked |
| totalTime: P7D (HowTo schema) and the old HowTo steps | Duration deleted. The six steps now follow the six visible checks. | no source for the duration |
| בכשל של התאגיד, גם החברה-בת קורסת; ערבות אישית: מימוש קשה ואיטי | Softened to a possible risk; an affiliate or personal guarantee is an addition, not a replacement. | Reasoning only, consistent with checked page /pinui-binui/yazam |
| נציגות שמנהלת מו״מ עם מספר יזמים במקביל מקבלת בדרך כלל הצעות טובות יותר | Deleted. Replaced with advice to compare at least three offers. | No source for the old text. Advice: checked page /pinui-binui |
| משרד המשפטים, שם מתפרסמות הנחיות פיקוח רלוונטיות | Deleted with its link. Replaced by the sale-law commissioner at משרד הבינוי והשיכון, who handles public complaints. | s. 3ד of the law, nevo 70330 |
| ליווי דיירים בפינוי בינוי... ליווי מול היזם, וייעוץ עד מסירה (AnswerBlock service and process) | Rewritten: connecting owners with developers, reviewing the offer, with the owners' own lawyer and appraiser checking before signing. | SWEEP.md rule: the company does not work only for the tenants |
| (new) lender may require owners to waive the right to cancel once the lien and guarantee are in place | Added with a link, as useful replacement text. | gov.il sample agreement, linked |

## /pinui-binui/machshvon-temurot

| Old text | What was done | Source |
|---|---|---|
| טווחי השוק שצברנו מליווי פרויקטים | Deleted (implies projects of ours). Now: ranges that are a market estimate and not official data | no source |
| המחשבון מבוסס בעיקר על נתונים מהמרכז ומגוש דן; בפריפריה התוצאה פחות מדויקת | Rewritten: 5 regions, each with its own estimated range, 8 עד 18 in the far periphery and sometimes less | PinuiBinuiCalculator.tsx TIER_RANGES; /pinui-binui/temurot |
| 24 שעות, זמן תגובה ממוצע לשיחת ייעוץ | Tile replaced with '5 אזורים בארץ, ולכל אזור טווח משלו' | no source; the new tile comes from the calculator code |
| נחזור אליכם תוך שעות עם בדיקה ראשונית | Response-time promise removed from the form subtitle | no source |
| 25 מ״ר, תוספת ממוצעת לדירה במרכז הארץ | Changed to כ-25 מ״ר, accepted addition, market estimate. The 7 עד 12 years tile is now also labelled an estimate, and the heading no longer says בסיס הנתונים | /pinui-binui/temurot, /pinui-binui |
| ציון 80 ומעלה תואם סטנדרט, 60 עד 79 סביר, 40 עד 59 מתחת, מתחת ל-40 נמוך | Wrong against the code and the page's own quick answer. Corrected to 75, 55 עד 74, 35 עד 54, below 35, and the points per parameter added | PinuiBinuiCalculator.tsx calculateScore |
| תוספת בטווח הסטנדרט = ציון מלא; תוספת נמוכה משמעותית = אפס; חניה ומחסן = ציון מלא | Wrong against the code. Corrected to 45, 35, 20 and 5 points for area, 25, 10 and 0 for parking, 20, 8 and 0 for storage | PinuiBinuiCalculator.tsx calculateScore |
| דוגמאות: 85/100 חולון אחרי, 35/100 כפר סבא לפני, 90/100 אחרי, 95/100 רמת גן אחרי | Scores did not match the calculator. Recomputed to 80, 30, 85 and 80. Tiers unchanged | computed with calculateScore from the inputs shown |
| בערי המרכז ובגוש דן הסטנדרט הוא מחסן בגודל 4-8 מ״ר; בפריפריה המחסן לא תמיד סטנדרט | Deleted. Now: storage exists in most projects in the centre (estimate), and ask for area, floor and registration | /pinui-binui/temurot |
| פיצוי משמעותי במרכז הארץ ב-2026 (100,000 ש״ח ומעלה); במיוחד בפריפריה פיצוי כספי נדיר | Rewritten: 100,000 is the calculator's own threshold, not market data. Cash on top of the flat is the exception | PinuiBinuiCalculator.tsx; /pinui-binui/temurot |
| ההפרש בין יזם ליזם בפרויקט מסוים יכול להגיע ל-10 מ״ר | Deleted. Now: offers differ within a city by street, density and plan | /pinui-binui/temurot |
| נתניה, אשדוד, חדרה, מודיעין: חניה ומחסן לרוב כן; שאר האזורים: סטנדרט | First changed to תלוי בפרויקט. Centre rows now say accepted / exists in most projects. Table labelled as an estimate | /pinui-binui/temurot for the centre; no source for the periphery |
| הרבה פעמים הצעה התחלתית היא נקודת פתיחה, והנציגות מצליחה לשפר אותה משמעותית | Deleted. Replaced with advice to ask for a written explanation and have the appraiser check it | no source |
| הסכם פינוי בינוי כולל עשרות סעיפים נוספים (4 מקומות) | Changed to סעיפים רבים | no source for the count |
| הפרטים נשארים אצלנו בלבד, לא משתפים עם יזמים או צדדים שלישיים, מסירים את הפרטים מהמערכת (2 שאלות) | Contradicted the privacy policy. Rewritten to match it: not sold, passed to a developer only on request, service providers process data, unused enquiries deleted or anonymised | /privacy sections 6, 9, 10 |
| כדי לתת הערכה אמינה ולא תוצאה גנרית אנחנו זקוקים לפרטים; אנחנו לא מציגים תוצאה גנרית | Removed. The score uses only the first two steps, contact details are asked so we can call back | PinuiBinuiCalculator.tsx |
| לוקח 60 שניות (כפתור), totalTime PT5M (HowTo schema) | Button now says 3 שלבים קצרים. totalTime removed from the schema | no source, and the two figures conflicted |
| HowTo: השאירו שם וטלפון כדי לקבל את התוצאה ואת הניתוח המקצועי | Corrected: the form also requires an email. The age question was added to step 2 | PinuiBinuiCalculator.tsx |
| תיאור המטא: הערכה מקצועית האם ההצעה תואמת סטנדרט השוק | Changed to a preliminary score against the market estimate for your region (137 characters) | PinuiBinuiCalculator.tsx |
| כללי מיסוי, נייר עמדה ליורשים, פטורים. ייעוץ עם רואה חשבון מקרקעין הוא הכרחי | Rewritten: exemptions depend on conditions, write who pays if they do not apply, consult עו״ד מקרקעין | /pinui-binui/temurot |
| קישור לרשות הממשלתית: gov.il/he/departments/topics/urban_renewal/ (3 מקומות) | Dead link (gov.il error page), replaced with the authority's live page | https://www.gov.il/he/departments/government_authority_for_urban_renewal (opened 2026-12-25) |
| השבוע נבדקו 47 הצעות פינוי בינוי במחשבון | Deleted. A fixed number shown to every visitor | No source |
| תגובה תוך 24 שעות (8 places), הפרטים שלכם נשארים אצלנו, הצעות בטווח הזה לעיתים קרובות ניתנות לשיפור משמעותי | Deleted or rewritten without the promise | No source. The second contradicted /privacy |

## /pinui-binui/yorshim

| Old text | What was done | Source |
|---|---|---|
| title: ירושת דירה בפרויקט פינוי בינוי פעיל 2026: זכויות ומיסוי | Replaced verbatim with the assigned title. H1 unchanged. Description, hero subtitle and modified date (2026-12-25) rewritten. | SWEEP.md / task |
| רשות המסים פרסמה לאחרונה נייר עמדה שמרחיב את הפטור גם ליורשים שירשו דירה במתחם שכבר נהרס (undated, no link, repeated in intro, FAQ, body) | Replaced with two named, dated and linked papers: 3/2026 (sale of an inherited flat, section 49ב(5)) and 10/2026 (heirs of a senior who died before יום המכירה). | https://www.gov.il/BlobFolder/policy/procedures-220326-1/he/realestate_procedures-220326-1.pdf ; https://www.gov.il/BlobFolder/policy/procedures-091126-1/he/realestate_procedures-091126-1.pdf |
| מלכוד היורשים: יורש נחשף למס שבח גבוה, בעוד שהמוריש המקורי היה זכאי לפטור; הוראת ביצוע שפותרת את המלכוד | Rewritten: the question was whether a right to an unbuilt flat counts as a dwelling. Amendment 96 answers it for deals whose יום המכירה is after 18.11.2021. The exception for earlier inheritances is stated. | נייר עמדה 3/2026, sections 3 and 4.2; סעיף 49כז1 (nevo) |
| חשיפה כספית של עשרות עד מאות אלפי שקלים, בעוד שהמוריש המקורי היה זכאי לפטור מלא | Deleted | no source |
| גורם מאיים שמנע ממשפחות לתכנן ירושה בצורה מסודרת | Deleted | no source |
| ההוראה חלה גם על מקרים פתוחים שטרם נסגרו עם רשות המסים, ניתן לבקש יישום בדיעבד (FAQ and body) | Deleted. Neither paper says this. | no source |
| פטירתו אירעה לפני, במהלך, או אחרי הריסת הבניין. שלוש נקודות הזמן נכללות במפורש | Replaced. The test is יום המכירה, not the demolition. יום המכירה is now explained from section 49כ. | נייר עמדה 3/2026; סעיף 49כ, https://www.nevo.co.il/law_html/law01/276_002.htm |
| Table: פטור עובר ליורשים בתנאים / לפי נייר העמדה החדש / פטור עובר כברירת מחדל, by death before signing, demolition, delivery | Table rebuilt with 4 rows: before יום המכירה; after it and before completion, after or before 18.11.2021; after completion. The three conditions of 49ב(5) are listed. | נייר עמדה 3/2026, sections 2.2 and 4 |
| הפטור ממס שבח חל עליהם בתנאי שהמוריש היה זכאי לפטור (as the only condition) | Corrected to all three cumulative conditions of section 49ב(5): family relation, one flat only, and the deceased would have been exempt | נייר עמדה 3/2026, section 2.2; סעיף 49ב(5), nevo |
| זכויות הגיל לא עוברות ליורשים בברירת מחדל, רק אם קיים סעיף יורשים ספציפי; בלי סעיף זה החלופות פוקעות אוטומטית (FAQ and 3 sections) | Reversed. Unless the agreement says otherwise, the senior's special consideration is part of the estate and passes to the heirs. Only the move to בית הורים is personal and does not pass. | Opinion of the Deputy Attorney General dated 14.12.2025, as cited in נייר עמדה 10/2026, note 1 |
| (no tax treatment of the senior alternatives after death) | Added. Before יום המכירה tax benefits are tested by the heirs' own entitlement, with the result for two small flats, a small flat plus cash, and a sale outside the project. After יום המכירה the seniors' provisions still apply. | נייר עמדה 10/2026, sections 6 to 10 |
| הסעיף לא נכלל אוטומטית בהסכמים תקניים שיזם מציע; תיקון בדיעבד אפשרי בתנאים מסוימים; פנייה לבית המשפט במקרי הצורך | Deleted. Replaced with practical advice, and with the amended notice to the Tax Authority if the parties agree on a different consideration before יום המכירה. | old text: no source; new text: נייר עמדה 10/2026, section 8 |
| סעיף ערבויות: עוברות אוטומטית ליורשים, סעיף שמרבים להחליק | Changed to advice: read the guarantee wording and check that heirs can realise it | no source |
| היורשים זכאים לכל הזכויות של דייר, כולל פיצוי כספי ושכר דירה; אין הבדל מהותי בין יורש לבעל מקורי | Rewritten: the heirs are the owners and decide whether to sign; what they get is set by the agreement they sign | /pinui-binui/temurot; https://www.kolzchut.org.il/he/מדריך_לתהליך_התחדשות_עירונית |
| חוק 67% חל גם על היורשים המסרבנים, וההליך נגד דייר סרבן זמין גם נגד יורש סרבן | Rewritten: each heir signs for his own share; the majority allows a claim, obliges nobody, and the court decides | /pinui-binui/chok-67; כל-זכות guide |
| בלי רישום בטאבו היזם לא יכול לפעול מולכם באופן רשמי, וההגנות החוזיות שלכם מוחלשות | Deleted. Replaced with how to register heirs, and that the request can be filed together with the request for the order. | old text: no source; new text: https://www.kolzchut.org.il/he/רישום_זכויות_יורשים_במקרקעין |
| מס רכישה: בדרך כלל פטור, מאחר שהדירה החדשה אינה רכישה במובן הקלאסי | Replaced with section 49כד | nevo, סעיף 49כד |
| היטל השבחה: במתחמי פינוי בינוי קיימות הקלות, אך הן אינן אחידות בכל הרשויות | Replaced with: varies by city and plan, check who pays under the agreement | /pinui-binui/temurot |
| מס ירושה לא קיים בישראל, אבל יש שאלות סביב מועד הזכות ושיוך הזכויות | Replaced: inheritance is not a sale, nor is the first division of the estate, but cash from outside the estate makes that share count as sold. The rule for a fully inherited flat was added. | nevo, סעיפים 4, 5(ג)(4), 49כב(ב) |
| Links to www.taxes.gov.il home page (body and TrustBlock) and to gov.il/he/departments/topics/urban_renewal | Tax home page replaced with direct links to the papers. The urban_renewal link was removed because it opens the gov.il error page. | checked 2026-12-25 |
| נחזור אליכם תוך שעות עם ייעוץ ממוקד לסיטואציה המשפחתית שלכם (form) | Promise removed. The form now says what we will ask. | no source |

## /pinui-binui/yorshim-mechira

| Old text | What was done | Source |
|---|---|---|
| title: מכירת דירת ירושה בפינוי בינוי 2026: מה יורשים צריכים לדעת | Replaced verbatim with the assigned title. H1 unchanged. The Article schema headline uses the same constant, so it changed too. | Task instruction |
| הזכויות המיוחדות שייכות למוריש באופן אישי ואינן עוברות אוטומטית, אלא אם קיים סעיף יורשים שמשמר אותן | Reversed for heirs: a special benefit promised to the senior in the agreement passes to the heirs unless the agreement says otherwise, except the senior-home option. What passes to a buyer is said to depend on the agreement. | Opinion of 14.12.2025 as quoted in footnote 1 of רשות המסים, נייר עמדה 10/2026 https://www.gov.il/BlobFolder/policy/procedures-091126-1/he/realestate_procedures-091126-1.pdf |
| נייר עמדה שמרחיב את הפטור גם ליורשים במצבים של תקופת ביניים בין הריסת הבניין הישן למסירת הדירה | Deleted, the paper does not say this. Replaced: when the senior died before the statutory sale day, tax benefits are generally checked by the heirs' own eligibility. The phrase מלכוד היורשים was removed. | נייר עמדה 10/2026, paragraphs 5, 7 and 10 |
| נדרש רוב של 67% מבעלי הדירות כדי להגיש תביעה, ו-100% חתימות או פסק דין כדי לבצע | Corrected to the full cumulative majority: two thirds in the compound, 60% in each building, over half of the common property in each building. The 100% sentence was deleted. | /pinui-binui/sarvan, /pinui-binui |
| ברוב ההסכמים נדרשת הודעה ליזם, ולעיתים גם הסכמתו, להעברת הזכויות לקונה | Deleted as a claim. Replaced with advice to look for the answer in the agreement. | no source |
| מבלי רישום מסודר, היזם אינו יכול להכיר ביורשים כצד להסכם | Deleted. Replaced with the registrar process and the section 7 limit. | No source for the old claim. New: חוק הירושה סעיף 7, משרד המשפטים |
| ככלל כן, בכפוף לצו... ולרישום הערת אזהרה בטאבו לטובת הקונה עד השלמת העברת הבעלות | Warning-note claim deleted. Rewritten: preparations can start, transfer needs the order and registration. | חוק הירושה סעיף 7; כל-זכות, הגשת בקשה מקוונת לקבלת צו ירושה |
| הפטור על דירת ירושה יחידה לפי סעיף 49ב(5) | Corrected: the condition concerns the deceased's single apartment, not the heir's. The three conditions are listed. | חוק מיסוי מקרקעין סעיף 49ב(5) |
| Source link https://www.nevo.co.il/law_html/law01/999_144.htm (twice) | Replaced. The old address returns 404. | https://www.nevo.co.il/law_html/law01/276_002.htm |
| בגיל 70 עד 74 היזם מציע חלופה אחת לפחות (without the residence and date conditions) | Kept and completed with the first-transaction date and two years of residence. | /pinui-binui/kshishim |
| פוטנציאל לא ודאי, אך גמישות מלאה למכור מהר; לרוב משתקף כבר במחיר | Table cells rewritten. Added the 7 to 12 years market estimate. | /hithadshut-ironit, /pinui-binui/sarvan, /pinui-binui |
| שלושה סוגי קונים עיקריים פעילים בשוק: חברות רכישה ישירה, משקיעים פרטיים וקרנות... בפריסה ארצית | Market claim and 'nationwide' deleted. Replaced with who could buy, what they ask, and our role as buyer or broker. | No source for the old claim; company role from /about |
| כל בעלי הזכויות הרשומים בטאבו נדרשים לחתום על חוזה המכר; מכירת החלק היחסי מורכבת יותר לקונה | Kept in narrower form: selling the whole flat needs every registered owner, one co-owner can transfer only a share. The 'more complex' claim was deleted. | חוק המקרקעין סעיפים 30(ג), 34 |

## /projects and its pages

| Old text | What was done | Source |
|---|---|---|
| פרויקט שביצענו, הצוות שלנו | Credited to ע.ד.ר.כ בנייה | Owner decision |

## /projects/migunit-backyard-finished

| Old text | What was done | Source |
|---|---|---|
| A Home Front Command approval implied by a photo | Deleted. The photo shows a plain door and window | The photo |

## both pages

| Old text | What was done | Source |
|---|---|---|
| kolzchut.org.il links to חוק המכר (body links and TrustBlock source) | Both URLs returned 404. Replaced with the law on nevo. | https://www.nevo.co.il/law_html/law00/70330.htm |

## Homepage and layout schema

| Old text | What was done | Source |
|---|---|---|
| GeneralContractor, foundingDate, priceRange, תקן פיקוד העורף 4422 | Deleted | No source |

## Second check

Two reviewers who did not write the changes read every page against the law texts and the checked pages.

| File | Problem | Fixed |
|---|---|---|
| madrichim/10-shealot-le-yazam | Did not match the official wording on when the guarantee ends: delivery of the flat, plus registration in the owner's name or a warning note (הערת אזהרה). Rewritten to say that. | yes |
| madrichim/heskem-pinui-binui-shel-2-amudim | Same guarantee expiry imprecision, in two places. Now says delivery plus registration or a warning note, and the red flag is a guarantee that ends on a fixed date before delivery. | yes |
| madrichim/eravut-bankait-vs-chok-mehor | FAQ gave the section 3א cost rule as absolute. The official buyer guide says the contract may set otherwise. Added 'אבל אפשר לקבוע אחרת בחוזה'. | yes |
| pinui-binui/eravut | The linked sample agreement allows this only after a written demand that was not met. Rewritten to 'גם אחרי דרישה בכתב'. | yes |
| madrichim/dirot-temura-vs-dirot-mukdamot | The law speaks of the discounted present value (שווי מהוון) of the new flat, not its full value. Corrected in the FAQ, the table and trap 1, and the law text is now linked in trap 1. | yes |
| madrichim/dirot-temura-vs-dirot-mukdamot | Table presented delivery before evacuation as a rule for everyone. The law sets it only for the elderly alternative. Rewritten to 'במועד שכתוב בהסכם. כחלופה לקשיש, עד מועד הפינוי'. | yes |
| madrichim/dirot-temura-vs-dirot-mukdamot | Too absolute, and contradicted the sentence before it: the age 75 rule also covers a terminally ill owner and a holder of a level 5 or 6 nursing benefit, at any age. Qualified in three places. | yes |
| madrichim/dirot-temura-vs-dirot-mukdamot | For age 70 to 74 the options outside the project come as one alternative in which the owner chooses between care home, other flat and money. The list showed them as separate developer choices. Reordered to match the official FAQ. | yes |
| pinui-binui/machshvon-temurot | Same missing 'שווי מהוון' point in the quick answer. Now 'בשווי דומה לשווי של דירת התמורה כשמחשבים אותו להיום'. | yes |
| pinui-binui/machshvon-temurot | English 'cap' and the word 'טייר', which was never explained, are clumsy for the audience. Replaced with 'רמה', and the four levels are now explained beside the score ranges. Thresholds and example scores are unchanged and match the calculator code. | yes |
| pinui-binui/machshvon-temurot | Broken Hebrew and typography. Corrected to 'ירושת דירה', 'וחלופות החובה', '70 עד 74', ש״ח and מ״ר. | yes |
| src/components/calculators/PinuiBinuiCalculator.tsx | Shared component, outside my files. Line 302 still says 'טייר' while the page now says 'רמה'. The dropdown options also use hyphen ranges (30-40, 40-60, 70-74). Change line 302 to 'רמה' for consistency. | yes |
| pinui-binui/kshishim | CHECKED page, outside my files. Omits that the law refers to the discounted value (שווי מהוון) of the new flat, so it now differs slightly from the corrected pages. | left for the owner |
| pinui-binui/sarvan | CHECKED page, outside my files. Same omission of 'שווי מהוון'. The sentence also says only 'וגר בדירה', without the two-year residence condition. | left for the owner |
| madrichim/zechut-baalut-vs-zechut-yorshim | Softer than the law. Section 8(א) of חוק הירושה says an agreement about the inheritance of a living person, and a waiver of it, are void. Rewritten to say so, with a link to the law on Nevo. | yes |
| madrichim/zechut-baalut-vs-zechut-yorshim | Not accurate for the whole estate. Under section 11(א) the spouse first takes the household movables and the car, then half of the rest. Narrowed to the parent's share in the flat, and the law was added as a source in the dispute section. | yes |
| madrichim/zechut-baalut-vs-zechut-yorshim | Clumsy Hebrew. Now: אם נשארו שלושה ילדים בלי בן זוג, כל אחד מקבל שליש. | yes |
| madrichim/mechirat-dira-beyerusha | The FAQ left out that section 113 applies only when the will has no other instruction (section 111(ג)). The page body already said it. Condition added. | yes |
| pinui-binui/yorshim-mechira | Same missing condition about the will. Added. | yes |
| pinui-binui/yorshim-mechira | After the title change, the schema headline (מה בודקים קודם) no longer matched the visible H1 (מה יורשים צריכים לדעת). The headline now uses the H1 text. H1 and title were not touched. | yes |
| pinui-binui/yorshim-mechira | Clumsy Hebrew in the hero subtitle. Now: ומתי עדיף למכור ומתי לחכות. | yes |
| memad/dira-bekoma | Too absolute. Parts can be registered as attached to one flat, and the same page speaks of a flat with roof rights. Exception added. | yes |
| memad/dira-bekoma | Unclear where full licensing starts, because a reader may take רב קומות to mean the previous group. The official page sets the line at 29 metres. Now: בבניין גבוה יותר. | yes |
| memad/dira-bekoma | For the owner to check. The iForm page linked from tosefet-mamad-binyan-kayam says, citing the Home Front Command, that the exemption now runs until 9.2.2027. I did not find official confirmation: the two gov.il pages I opened still show 26.10.2026, and the one oref.org.il address I tried returned 404. The current wording follows the site rule and stays correct either way, so I left it. If confirmed, many memad pages need an update. | left for the owner |
| madrichim/tosefet-mamad-binyan-kayam | The page has 0 FAQ items, below the minimum of 5. It had none before the sweep either. It is an owner-supplied article marked as published verbatim, so I did not add content. Owner decision. | left for the owner |
| madrichim/tosefet-mamad-binyan-kayam | Wrong word: ריצוד means flicker, probably רעידות was meant. It is in the owner's source text, which the file says not to rephrase, so I left it. Owner decision. | left for the owner |

## Fixed after the release review

| Page | Old text | What was done | Source |
|---|---|---|---|
| /guides/mamad-cost, /guides/mamad-vs-shelter | ממ״ד בדירה בקומה 200,000-260,000 ₪, בבית פרטי 160,000-200,000 ₪ | No range for a flat, the private house range comes from PRICING | src/lib/data/pricing.ts |
| /madrichim/luach-zmanim-pinui-binui-2026 | היורשים חותמים רק אחרי הרישום | Rewritten: the heirs decide, after an inheritance order | /pinui-binui/yorshim |
| /madrichim/luach-zmanim-pinui-binui-2026 | ביטול אחרי ארבע שנים וחצי בלי תוכנית, בכל מתחם | The exception for some declared compounds was added | Section 1ד(א)(2) of the law |
| /madrichim/tax-meturgam-pinui-binui-2026 | תקרת השווי הוצמדה גם למס רכישה | The ceiling now applies to capital gains tax only | Sections 49כב and 49כד |
| /services/building-mamad | התחדשות מבצעת את כל הפרויקט בחוזה אחד | Credited to ע.ד.ר.כ בנייה | Owner decision |
