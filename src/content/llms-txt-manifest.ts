import { renewalCities, renewalCity } from "@/content/renewal-cities";
import { site } from "@/lib/site";

/**
 * /llms.txt manifest.
 *
 * Single source of truth for the AI-search-engine authority manifest
 * served at https://hithadshut.co.il/llms.txt. The route handler at
 * src/app/llms.txt/route.ts renders this structure as plain text per
 * the llmstxt.org spec.
 *
 * When a new authority page ships, add it here in the same launch
 * commit. Pages absent from this manifest are still in the sitemap;
 * they're just not surfaced to AI crawlers as part of the curated
 * authority view.
 */

export type LlmsManifestItem = {
  /** Absolute URL or path. Paths are absolutized against site.url. */
  url: string;
  /** Hebrew link text. */
  label: string;
  /** Hebrew one-line description. Optional; included after a colon when present. */
  description?: string;
};

export type LlmsManifestSection = {
  /** Hebrew H2 heading (rendered as "## ..."). */
  title: string;
  items: LlmsManifestItem[];
};

export type LlmsManifest = {
  /** Hebrew H1 (rendered as "# ..."). */
  title: string;
  /** Hebrew blockquote summary (rendered as "> ..."). */
  summary: string;
  sections: LlmsManifestSection[];
};

export const llmsManifest: LlmsManifest = {
  title: "התחדשות בינוי ויזמות",
  summary:
    "חברת התחדשות עירונית ופינוי בינוי. מחברת נציגויות דיירים ליזמים, קונה ומתווכת במכירת דירות, בניינים וקרקעות, ולפעמים היא היזם או הקבלן. מרוויחה מעמלת יזם, מעמלת תיווך, מרכישה ישירה ומביצוע, וכל זה כתוב בעמוד האודות. בניית ממ״ד מבצעת ע.ד.ר.כ בנייה, עסק אחות.",
  sections: [
    {
      title: "שירותים מרכזיים",
      items: [
        {
          url: "/services/building-mamad",
          label: "בניית ממ״ד",
          description: "בניית ממ״ד תקני בבית פרטי או דירה לפי תקן פיקוד העורף.",
        },
        {
          url: "/services/room-reinforcement",
          label: "שיפור מיגון חדר קיים",
          description:
            "חיזוק חדר קיים כפתרון מיגון לבניינים שבהם בניית ממ״ד אינה אפשרית.",
        },
        {
          url: "/services/prefab-mamad",
          label: "ממ״ד יביל / טרומי",
          description: "יחידה ממוגנת ממפעל עם אישור פיקוד העורף ייעודי לכתובת.",
        },
        {
          url: "/services/private-construction",
          label: "בנייה פרטית",
          description: "בנייה של בתים פרטיים מהמגרש עד המפתח.",
        },
        {
          url: "/services/renovations",
          label: "שיפוצים",
          description: "שיפוצים מקיפים לדירות ובתים.",
        },
        {
          url: "/services/extensions",
          label: "הרחבות ותוספות",
          description: "תוספות בנייה, חדרים, יחידות דיור.",
        },
      ],
    },
    {
      title: "התחדשות עירונית",
      items: [
        {
          url: "/hithadshut-ironit",
          label: "התחדשות עירונית: מה זה, המסלולים והזכויות",
          description:
            "המסלולים הפעילים אחרי תמ״א 38: פינוי בינוי, חלופת שקד ותוכניות עירוניות. הרוב הדרוש בכל מסלול ומה מקבלים בעלי הדירות.",
        },
        {
          url: "/hithadshut-ironit/mapa",
          label: "מפת התחדשות עירונית: מתחמי פינוי בינוי לפי עיר",
          description:
            "טבלת כל היישובים והמתחמים ממאגר משרד הבינוי והשיכון, עם שלב התכנון, הדירות הקיימות והתוספת, ותאריך הנתונים.",
        },
        {
          url: "/hithadshut-ironit/bdikat-binyan",
          label: "בדיקת בניין: 4 שאלות ותשובה",
          description:
            "איזה מסלול לבדוק לפי מספר הדירות, בניינים סמוכים ושנת ההיתר: פינוי בינוי, חלופת שקד או תוכנית עירונית. שישה מצבים בטבלה.",
        },
        ...renewalCities.map((c) => {
          const { f } = renewalCity(c.slug)!;
          return {
            url: `/pinui-binui/${c.slug}`,
            label: `פינוי בינוי ב${c.name}`,
            description: `${f.n} מתחמים, ל-${f.ok} מהם תוכנית מאושרת. רשימה מלאה לפי שלב, עם מפה ומספר תוכנית.`,
          };
        }),
        {
          url: "/yazamim",
          label: "ליזמים ולקבלנים",
          description:
            "אילו בניינים ומתחמים החברה מביאה, אילו מסמכים היא מבקשת מיזם ואיך נקבעת העמלה.",
        },
        {
          url: "/pinui-binui",
          label: "פינוי בינוי 2026 - איך זה עובד, כמה זמן ומה מקבלים",
          description:
            "התהליך ב-11 שלבים, הסיכונים ומה כותבים מולם בהסכם, כמה זמן זה לוקח, הרוב הנדרש, תמורות וזכויות בני 70 ומעלה.",
        },
        {
          url: "/pinui-binui/temurot",
          label: "תמורות בפינוי בינוי 2026 - כמה מטר, חניה, פיצוי כספי",
          description:
            "מה כולל סטנדרט תמורות, מה מעבר לסטנדרט, ומה אסור לוותר עליו בהסכם.",
        },
        {
          url: "/pinui-binui/chok-67",
          label: "חוק 67% בפינוי בינוי: מה זה אומר עליכם",
          description:
            "שלושה תנאים יחד: שני שלישים מהדירות במתחם, 60% בכל בניין ויותר ממחצית הרכוש המשותף בכל בניין. עם דוגמת ספירה.",
        },
        {
          url: "/pinui-binui/kshishim",
          label: "זכויות קשישים בפינוי בינוי: גיל 70 ומעלה",
          description:
            "מגיל 70 חלופה אחת לפחות מלבד דירת התמורה, מגיל 75 בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. לפי סעיף 2 לחוק פינוי ובינוי.",
        },
        {
          url: "/pinui-binui/yorshim",
          label: "ירושת דירה בפרויקט פינוי בינוי: זכויות ומס",
          description:
            "ליורשים שהמוריש כבר חתם על הסכם פינוי בינוי: מה עובר ליורשים, מה כתוב בנייר העמדה של רשות המסים, ומה כותבים בהסכם. למכירת דירת ירושה כללית ראו /madrichim/mechirat-dira-beyerusha.",
        },
        {
          url: "/pinui-binui/eravut",
          label: "ערבויות בפינוי בינוי: מה לבדוק לפני שחותמים",
          description:
            "ערבות על שווי הדירה החדשה, ערבות לשכר דירה, ערבות מיסים ורישום, ומה בודקים בנוסח.",
        },
        {
          url: "/pinui-binui/yazam",
          label: "יזם פינוי בינוי: 12 שאלות ו-8 דגלים אדומים",
          description:
            "12 שאלות שחובה לשאול, 8 דגלים אדומים, מי מחליט בפועל (הדיירים), ערבויות חובה, והשוואת הצעות.",
        },
        {
          url: "/pinui-binui/sarvan",
          label: "דייר סרבן בפינוי בינוי: זכויות, רוב נדרש וההליך",
          description:
            "תביעה דורשת בעלים של שני שלישים מהדירות במתחם, 60% בכל בניין ויותר ממחצית הרכוש המשותף בכל בניין. שבעה מצבים שבהם סירוב לא נחשב בלתי סביר.",
        },
        {
          url: "/pinui-binui/machshvon-temurot",
          label: "מחשבון פינוי בינוי 2026",
          description:
            "כלי הערכה אינטראקטיבי לבדיקת הצעת יזם - תוספת מ״ר, חניה, מחסן, פיצוי, וזכויות גיל.",
        },
        {
          url: "/pinui-binui/mechirat-dira",
          label: "מכירת דירה לפני פינוי בינוי 2026",
          description:
            "כמה שווה הפוטנציאל, למי מוכרים (רכישה ישירה או משקיעים), מתי עדיף למכור מול לחכות, ומקרי ירושה.",
        },
        {
          url: "/pinui-binui/yorshim-mechira",
          label: "מכירת דירת ירושה בפינוי בינוי: מה בודקים קודם",
          description:
            "ליורשים ששוקלים למכור דירה שכבר נמצאת בבניין בפינוי בינוי: מה עובר לקונה מזכויות הגיל של המוריש, מיסוי, וסדר הפעולות.",
        },
        {
          url: "/pinui-binui/diur-mugan",
          label: "מכירת דירה ומעבר לדיור מוגן 2026",
          description:
            "למשפחות ששוקלות למכור דירה בפינוי בינוי כדי לממן מעבר לדיור מוגן: זכויות גיל, תזמון מול לוח הזמנים של הפרויקט, ושכירות חוזרת כגשר.",
        },
        {
          url: "/madrichim/mechirat-dira-beyerusha",
          label: "מכירת דירה בירושה 2026",
          description:
            "מס שבח וצו ירושה, מה עושים כשיש כמה יורשים, אפשר למכור לפני צו הירושה, ואפשרות מכירת דירה תפוסה כשהמוכר ממשיך לגור בה.",
        },
        {
          url: "/tama-38",
          label: "תמ״א 38 אחרי הפקיעה",
          description:
            "התוכנית פקעה. מה קורה לפרויקטים עם היתר, ומה פתוח היום לבניין בודד.",
        },
        {
          url: "/tama-38/pkia-2026",
          label: "מתי פקעה תמ״א 38",
          description:
            "הפקיעה הארצית ב-29.8.2024 והארכה עד 18.5.2026 בערים מסוימות, ומה עושים עם הסכם בלי היתר.",
        },
        {
          url: "/tama-38/sug-1",
          label: "תמ״א 38/1 (חיזוק)",
          description:
            "מסלול החיזוק בלי הריסה, שפקע. מי ממשיך עם היתר ואיך מחזקים בניין היום.",
        },
        {
          url: "/tama-38/sug-2",
          label: "תמ״א 38/2 (הריסה ובנייה)",
          description:
            "מסלול הריסה ובנייה, שפקע, ומה בא במקומו.",
        },
        {
          url: "/chalufat-shaked",
          label: "חלופת שקד 2026",
          description:
            "תיקון 139: המסלול לבניין בודד. שני שלישים מהדירות ומהרכוש המשותף, 4 דירות לפחות, ועד 400% מהשטח הקיים.",
        },
      ],
    },
    {
      title: "מכירת נכסים גדולים - בניין, נחלה, קרקע",
      items: [
        {
          url: "/mechira",
          label: "מכירת בניין, נחלה או קרקע 2026",
          description:
            "מי קונה בניין שלם, נחלה או קרקע עם היתר בישראל, ואיך מתחילים. רכישה ישירה או תיווך, והדרך נאמרת מראש ובכתב בכל עסקה.",
        },
        {
          url: "/mechira/binyan-shalem",
          label: "מכירת בניין שלם 2026",
          description:
            "למי זה מתאים, מה צריך להכין (נסח, זכויות, היתרים), מה קובע את השווי, ותהליך מול קונה ישיר.",
        },
        {
          url: "/mechira/nachla",
          label: "מכירת נחלה 2026",
          description:
            "בן ממשיך, פיצול נחלה, היוון, ומה באמת עובר בעסקת מכירה של זכויות בנחלה מול רשות מקרקעי ישראל.",
        },
        {
          url: "/mechira/karka-im-heter",
          label: "מכירת קרקע עם היתר בנייה 2026",
          description:
            "זכויות בנייה, ייעוד קרקע, ומה זה היתר בנייה בתוקף בעסקת מכירת קרקע לרוכש ישיר או יזם.",
        },
        {
          url: "/mechira/yerusha",
          label: "ירשתי בניין או נחלה: מה עושים לפני מכירה 2026",
          description:
            "צו ירושה, מה קורה כשהיורשים לא מסכימים, ואיך מכירה משותפת ישירה לרוכש אחד חוסכת פירוק שיתוף בבית המשפט.",
        },
      ],
    },
    {
      title: "ממ״ד עומק - סוגים ותרחישים",
      items: [
        {
          url: "/memad",
          label: "ממ״ד: סוגים, מחירים, אישורים ומי בונה",
          description:
            "השוואה בין ממ״ד תקני, שיפור מיגון וממ״ד יביל, טווחי מחיר ומסלולי רישוי. הבנייה דרך ע.ד.ר.כ בנייה, עסק אחות.",
        },
        {
          url: "/memad/bayit-prati",
          label: "ממ״ד לבית פרטי 2026",
          description:
            "ארבעה סוגי ממ״ד (צמוד פנימי, חיצוני, גג, תת-קרקעי), מחירון 160-280 אלף ש״ח, ומסלול הפטור.",
        },
        {
          url: "/memad/dira-bekoma",
          label: "ממ״ד בדירה בקומה 2026",
          description:
            "שלושה פתרונות מיגון בדירה בקומה, אישורים נדרשים, וההשפעה על המבנה הקיים.",
        },
        {
          url: "/memad/binyan-meshutaf",
          label: "ממ״ד בבניין משותף 2026",
          description:
            "ממ״ד דירתי לעומת משותף, חלוקת עלויות, הסכמת דיירים, ומימון לבניין של 2-8 דיירים.",
        },
        {
          url: "/memad/binyan-yashan",
          label: "ממ״ד לבניין ישן 2026",
          description:
            "ארבעה פתרונות לבניין מלפני 1992: ממ״ד תקני, שיפור מיגון, ממ״ד יביל, או התחדשות עירונית.",
        },
        {
          url: "/memad/koma-elyona",
          label: "ממ״ד בקומה עליונה 2026",
          description:
            "ממ״ד על הגג ובפנטהאוז: חיזוק מבנה, משאבת בטון, אישורים, ועלויות 200-280 אלף ש״ח.",
        },
        {
          url: "/memad/tat-karkai",
          label: "ממ״ד תת-קרקעי 2026",
          description:
            "ממ״ד במרתף או תת-קרקעי: רמת הגנה גבוהה, שיקולי מי תהום, איטום, ואוורור משופר.",
        },
      ],
    },
    {
      title: "מדריכי התחדשות עירונית מעמיקים",
      items: [
        {
          url: "/madrichim/sof-tama-38-ma-laasot",
          label: "סוף תמ״א 38: מה דייר עושה עכשיו",
          description:
            "מה בודקים קודם לפי השלב שבו הפרויקט נעצר: בלי הסכם, הסכם בלי היתר, או היתר בתוקף.",
        },
        {
          url: "/madrichim/10-shealot-le-yazam",
          label: "10 שאלות שכל דייר חייב לשאול יזם",
          description:
            "10 שאלות מובנות לפני חתימה, ניתוח עומק, ודגלים אדומים בתשובות.",
        },
        {
          url: "/madrichim/eravut-bankait-vs-chok-mehor",
          label: "ערבות בנקאית מול ערבות חוק מכר",
          description:
            "ההבחנה המהותית בין שתי הערבויות, מתי כל אחת חלה, ורשימת בדיקה לפני חתימה.",
        },
        {
          url: "/madrichim/matey-shipur-migun-adif",
          label: "מתי שיפור מיגון עדיף על ממ״ד חדש",
          description:
            "מסגרת החלטה ב-4 שאלות, ארבעה מצבים שעדיף שיפור מיגון, וחמישה שעדיף ממ״ד תקני.",
        },
        {
          url: "/madrichim/zechut-baalut-vs-zechut-yorshim",
          label: "זכות בעלות מול זכות יורשים",
          description:
            "ההבחנה המשפטית, השלכות בפרויקט פינוי בינוי, וסעיפים שחובה לעגן בהסכם.",
        },
        {
          url: "/madrichim/hashvaa-yazamim-mobililim-2026",
          label: "השוואת יזמי פינוי בינוי 2026",
          description:
            "מסגרת מקצועית להערכת יזמים: 8 קריטריונים, שלושה סוגי יזמים, וצ'קליסט החלטה.",
        },
      ],
    },
    {
      title: "מדריכי סמכות",
      items: [
        {
          url: "/guides/mamad-cost",
          label: "מחיר ממ״ד 2026",
          description:
            "טווחי מחירים מבוססי שוק, פירוט רכיבים, איך להשוות הצעות.",
        },
        {
          url: "/guides/mamad-process",
          label: "תהליך בניית ממ״ד",
          description: "שלבי הפרויקט מהייעוץ הראשוני עד מסירת המפתח.",
        },
        {
          url: "/guides/home-front-command-approval",
          label: "אישורי פיקוד העורף",
          description:
            "מי צריך אישור, מסלולי רישוי, מסמכים, זמני אישור, ערוצי פנייה רשמיים לפקע״ר, וטעויות שגורמות לעיכוב.",
        },
        {
          url: "/guides/choosing-mamad-contractor",
          label: "בחירת קבלן ממ״ד",
          description: "10 שאלות שחובה לשאול, דגלים אדומים, רישיון וביטוח.",
        },
        {
          url: "/guides/mamad-mistakes",
          label: "10 טעויות נפוצות בבניית ממ״ד",
          description: "טעויות שמייקרות את הפרויקט.",
        },
        {
          url: "/guides/mamad-permit-exemption-2026",
          label: "פטור מהיתר לבניית ממ״ד: המועד והתנאים",
          description: "הוראת השעה נקבעה עד 26.10.2026. איך בודקים אם היא הוארכה, למי היא התאימה, ומה עושים אם צריך היתר רגיל.",
        },
        {
          url: "/guides/mamad-vs-shelter",
          label: "ממ״ד מול מקלט בבניין",
          description: "השוואה ומה עדיף.",
        },
        {
          url: "/guides/migun-solutions",
          label: "פתרונות מיגון: ממ״ד, מיגונית, מקלט או שיפור מיגון",
          description:
            "מדריך החלטה בין ארבעת פתרונות המיגון בישראל: הגדרה, רגולטור, קהל יעד וטווח השקעה לכל אחד.",
        },
        {
          url: "/guides/mamad-air-filter-system",
          label: "מערכת אוורור וסינון",
          description: "תקן סינון, NBC, דרישות באזורי קו קדמי.",
        },
        {
          url: "/guides/mamad-specifications-2026",
          label: "מפרט ודרישות ממ״ד תקני 2026",
          description: "מידות מינימום (9 מ״ר, 22.5 מ״ק), דלת וחלון הדף ת״י 4422, מערכת סינון ת״י 4570, ואישור פיקוד העורף. כל נתון עם מקור רשמי.",
        },
      ],
    },
    {
      title: "השוואות התחדשות עירונית",
      items: [
        {
          url: "/hashvaa/pinui-vs-tama",
          label: "פינוי בינוי מול תמ״א 38 2026",
          description:
            "ההבדלים בין מתחם לבניין יחיד, רוב, זמן, תמורה, וההכרעה ב-2026.",
        },
        {
          url: "/hashvaa/shaked-vs-tama",
          label: "חלופת שקד מול תמ״א 38 2026",
          description:
            "מסגרת חוקית, זכויות בנייה, תהליך אישור, ומה דייר עושה במעבר.",
        },
        {
          url: "/hashvaa/migun-vs-pinui",
          label: "שיפור מיגון מול פינוי בינוי 2026",
          description:
            "שתי גישות שונות: מתי כל פתרון מתאים, מסגרת החלטה, ומה לבדוק.",
        },
      ],
    },
    {
      title: "עמודי השוואה",
      items: [
        {
          url: "/compare/mamad-vs-miggun-vs-migunit",
          label: "ממ״ד מול שיפור מיגון מול מיגונית",
          description:
            "מה ההבדל המקצועי, מתי כל פתרון מתאים, ומה אינו פתרון לבית פרטי.",
        },
        {
          url: "/compare/mamad-tzamud-vs-hitzoni",
          label: "ממ״ד צמוד מול חיצוני",
          description: "קריטריונים לבחירה.",
        },
        {
          url: "/compare/katlan-rashum-vs-hafer",
          label: "קבלן רשום מול חאפר",
          description: "ההבדל המשפטי והמעשי.",
        },
      ],
    },
    {
      title: "אזורי שירות מובחנים",
      items: [
        {
          url: "/areas/ramat-gan",
          label: "רמת גן",
          description: "פרויקטי בנייה ושיפור מיגון בבניינים ותיקים.",
        },
        {
          url: "/areas/givatayim",
          label: "גבעתיים",
          description: "פרויקטים בבניינים בני 50+ שנה במסגרת תוכנית רע/2000.",
        },
        {
          url: "/areas/herzliya",
          label: "הרצליה",
          description: "ממ״ד בווילות פרטיות בהרצליה פיתוח ובמרכז העיר.",
        },
        {
          url: "/areas/modiin",
          label: "מודיעין",
          description:
            "שדרוג מיגון בבניינים מהדור הראשון של העיר ובמודיעין-מכבים-רעות הוותיקה.",
        },
      ],
    },
    {
      title: "אודות וצור קשר",
      items: [
        {
          url: "/about",
          label: "אודות התחדשות",
          description: "מי אנחנו, מודל העבודה והאחריות.",
        },
        {
          url: "/contact",
          label: "צור קשר",
          description: "פנייה לייעוץ ראשוני ללא עלות.",
        },
      ],
    },
    {
      title: "Optional",
      items: [
        {
          url: "/sitemap.xml",
          label: "Sitemap",
          description: "רשימה מלאה של כל העמודים.",
        },
      ],
    },
  ],
};

function absolutize(url: string): string {
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${site.url}${url.startsWith("/") ? url : `/${url}`}`;
}

/** Render the manifest as plain text per the llmstxt.org spec. */
export function renderLlmsManifest(manifest: LlmsManifest = llmsManifest): string {
  const lines: string[] = [];
  lines.push(`# ${manifest.title}`);
  lines.push("");
  lines.push(`> ${manifest.summary}`);
  lines.push("");
  for (const section of manifest.sections) {
    lines.push(`## ${section.title}`);
    for (const item of section.items) {
      const linkLine = item.description
        ? `- [${item.label}](${absolutize(item.url)}): ${item.description}`
        : `- [${item.label}](${absolutize(item.url)})`;
      lines.push(linkLine);
    }
    lines.push("");
  }
  return lines.join("\n").replace(/\n+$/, "\n");
}
