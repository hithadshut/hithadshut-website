import raw from "@/data/urban-renewal.json";
import { fmt, type Compound, type CompoundStatus, type UrbanRenewalData } from "@/lib/urban-renewal";

/**
 * Twelve city pages under /pinui-binui/[city]. Owner decision 2026-12-25: a city
 * page exists only when the government dataset lists at least 14 compounds in it.
 * Server only: this file reads the whole dataset.
 *
 * Every number comes from the dataset. `expects` lists the facts that the text
 * states in words. When a data refresh changes one of them the build stops, so
 * that a person rereads the paragraph.
 */
const data = raw as UrbanRenewalData;

const median = (l: number[]) => {
  const s = [...l].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length === 0 ? 0 : s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const isApproved = (c: Compound) => c.status !== "initial" && c.status !== "statutory";

export function factsOf(list: Compound[]) {
  const by = (s: CompoundStatus) => list.filter((c) => c.status === s).length;
  const ok = list.filter(isApproved).length;
  const both = list.filter((c) => !c.conflict && c.units && c.added);
  const ratios = both.map((c) => (c.units! + c.added!) / c.units!);
  const today = both.reduce((t, c) => t + c.units!, 0);
  return {
    n: list.length,
    ok,
    okPct: Math.round((ok / list.length) * 100),
    units: list.reduce((t, c) => t + (c.units ?? 0), 0),
    initial: by("initial"),
    statutory: by("statutory"),
    approved: by("approved"),
    permitted: by("permitted"),
    building: by("building"),
    small: list.filter((c) => c.units && c.units <= 50).length,
    medianUnits: Math.round(median(list.filter((c) => c.units).map((c) => c.units!))),
    ratio: median(ratios).toFixed(1),
    /** Homes today and homes planned, over the compounds that list both numbers. */
    homes: { compounds: both.length, today, planned: today + both.reduce((t, c) => t + c.added!, 0) },
  };
}
export type CityFacts = ReturnType<typeof factsOf>;
export const national = factsOf(data.compounds);

type Copy = { f: CityFacts; u: (name: string) => string; a: (name: string) => string };
type RenewalCity = {
  slug: string;
  /** Spelling in the dataset. */
  dataName: string;
  /** Spelling on the site. */
  name: string;
  /** Who to ask in the municipality. `href` only for an official page that opens. */
  office: { name: string; href?: string };
  intro: (c: Copy) => string;
  localTitle: string;
  local: (c: Copy) => string[];
  expects: Record<string, CompoundStatus>;
};

export const renewalCities: RenewalCity[] = [
  {
    slug: "jerusalem", dataName: "ירושלים", name: "ירושלים",
    office: { name: "המינהלת להתחדשות עירונית בירושלים", href: "https://minhelet-j.org.il" },
    intro: ({ f }) => `בירושלים רשומים ${f.n} מתחמי פינוי בינוי, יותר מבכל עיר אחרת בארץ. ל-${f.ok} מהם כבר יש תוכנית מאושרת, ו-${f.statutory} עדיין בתכנון סטטוטורי. הרבה מהם קטנים: ${f.small} מתחמים הם של 50 דירות או פחות.`,
    localTitle: "מתחמים קטנים, והרבה מהם",
    local: ({ f, u, a }) => [
      "במתחם של 40 דירות, שני שלישים הם 27 דירות. כמה משפחות שמתלבטות יכולות לעצור את הכול, ולכן כדאי לדבר עם כל השכנים לפני שמזמינים יזם. בדקו גם אם הבניינים שלידכם נמצאים באותה תוכנית או במתחם נפרד.",
      `המתחם הגדול ביותר ברשימה הוא הנורית: ${u("הנורית")} דירות היום ותוכנית מאושרת לעוד ${a("הנורית")}. ${f.building} מתחמים כבר רשומים במימוש, בהם דרך חברון הגדול ובר יוחאי 5-15. מתחמים חדשים מוכרזים בעיר כל הזמן, האחרונים בדצמבר 2026, ולכן גם מי שחיפש לפני שנה ולא מצא את הרחוב שלו צריך לחפש שוב.`,
    ],
    expects: { "הנורית": "approved", "דרך חברון הגדול": "building", "בר יוחאי 5-15": "building" },
  },
  {
    slug: "ramat-gan", dataName: "רמת גן", name: "רמת גן",
    office: { name: "מחלקת ההנדסה של עיריית רמת גן" },
    intro: ({ f }) => `ברמת גן רשומים ${f.n} מתחמי פינוי בינוי, במקום השני בארץ אחרי ירושלים. ל-${f.ok} מהם יש תוכנית מאושרת, ו-${f.permitted} מתוכם כבר אחרי רישוי. נכון לתאריך הנתונים אף מתחם בעיר לא רשום בשלב המימוש.`,
    localTitle: "מתחמים קטנים ליד שלושה גדולים",
    local: ({ f, u }) => [
      `${f.small} מתוך ${f.n} המתחמים הם של 50 דירות או פחות. לצידם יש שלושה גדולים: מטרו הרא״ה עם ${u('מטרו הרא"ה')} דירות היום, ארלוזורוב שמחה המתמיד עם ${u("מתחם ארלוזורוב שמחה המתמיד")} וז׳בוטינסקי הדר עם ${u("ז'בוטינסקי הדר")}. רק בארלוזורוב שמחה המתמיד התוכנית מאושרת.`,
      "מטרו הרא״ה עוד בתכנון ראשוני, ולכן גם הגבול שלו וגם מספר הדירות יכולים להשתנות. מי שגר בבניין קטן ליד מתחם גדול שואל קודם כול שאלה אחת: האם מישהו מתכנן לאחד בין השניים. התשובה קובעת אם כדאי לחתום עכשיו או לחכות.",
    ],
    expects: { 'מטרו הרא"ה': "initial", "מתחם ארלוזורוב שמחה המתמיד": "approved", "ז'בוטינסקי הדר": "statutory" },
  },
  {
    slug: "tel-aviv", dataName: "תל אביב יפו", name: "תל אביב",
    office: { name: "מינהל ההנדסה של עיריית תל אביב יפו" },
    intro: ({ f }) => `בתל אביב יפו רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. זה ${f.okPct}% מהרשימה, לעומת ${national.okPct}% בכל הארץ. ${f.building} מתחמים כבר במימוש, בהם הדר יוסף ודפנה.`,
    localTitle: "התוכנית אושרה. עכשיו בודקים את ההיתר",
    local: ({ f, u, a }) => [
      `כשהתוכנית מאושרת מספר הדירות כבר ידוע, והשיחה עוברת להיתר ולהסכם. ב-${f.permitted} מתחמים בעיר כבר ניתנו היתרים. אם הבניין שלכם באחד מהם, בקשו לראות את ההיתר עצמו ובדקו שהוא חל עליכם ולא רק על השלב הראשון.`,
      `התוספת בעיר קטנה יחסית: במתחם החציוני מתוכננות ${f.ratio} דירות במקום כל דירה קיימת, לעומת ${national.ratio} בארץ. בהדר יוסף, למשל, יש ${u("הדר יוסף")} דירות ותוספת של ${a("הדר יוסף")}. ברסקו התמונה אחרת: ${u("רסקו")} דירות ותוספת של ${a("רסקו")}.`,
    ],
    expects: { "הדר יוסף": "building", "דפנה": "building", "רסקו": "approved" },
  },
  {
    slug: "haifa", dataName: "חיפה", name: "חיפה",
    office: { name: "מינהלת ההתחדשות העירונית של עיריית חיפה", href: "https://haifa.complot.co.il/home_page/minhal_handasa/minhelet_itchadshot_yroni/" },
    intro: ({ f }) => `בחיפה רשומים ${f.n} מתחמי פינוי בינוי. ל-${f.ok} מהם יש תוכנית מאושרת, ועוד ${f.statutory} נמצאים בתכנון סטטוטורי, השלב שבו עוד אפשר לקרוא את התוכנית ולהגיש התנגדות בתקופה שנקבעה. במתחם החציוני מתוכננות ${f.ratio} דירות במקום כל דירה קיימת, לעומת ${national.ratio} בארץ.`,
    localTitle: "הרבה יותר שכנים מהיום",
    local: ({ u, a }) => [
      `בסטרומה, המתחם הגדול בעיר, יש ${u("סטרומה")} דירות ומתוכננות עוד ${a("סטרומה")}. במתחם המלך שלמה, שכבר במימוש, ${u("המלך שלמה")} דירות ותוספת של ${a("המלך שלמה")}. מספרים כאלה משנים את היום יום: חניה, מעליות ודמי ניהול. שאלו את היזם כמה דירות יהיו בכל כניסה, ומי משלם על הניהול בשנים הראשונות.`,
      "חלק מהמתחמים בעיר גדלים הרבה פחות. בחביבה רייך ובמח״ל התוספת קטנה ממספר הדירות הקיימות, ולכן כדאי לשאול איך היזם מממן את הפרויקט ומה קורה לדירות אם התוכנית משתנה.",
    ],
    expects: { "סטרומה": "approved", "המלך שלמה": "building", "חביבה רייך": "permitted", 'מח"ל': "permitted" },
  },
  {
    slug: "netanya", dataName: "נתניה", name: "נתניה",
    office: { name: "מחלקת ההנדסה של עיריית נתניה" },
    intro: ({ f }) => `בנתניה רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם, ${f.okPct}%, יש תוכנית מאושרת. ב-${f.permitted} מתחמים כבר ניתנו היתרים. רוב בעלי הדירות ברשימה יודעים היום כמה דירות מותר לבנות אצלם, ומחכים להיתר או לתחילת העבודה.`,
    localTitle: "בין התוכנית להיתר",
    local: ({ u, a }) => [
      `בשדרות בן צבי, המתחם הגדול בעיר, יש ${u("שד' בן צבי")} דירות ומתוכננות עוד ${a("שד' בן צבי")}, והוא כבר אחרי רישוי. יאנוש קורצ׳ק ונחום, עם ${u("יאנוש קורצ'ק")} ו-${u("נחום")} דירות, מאושרים ועוד לא מומשו.`,
      "אם המתחם שלכם מאושר ועדיין אין היתר, שתי שאלות חשובות יותר מכל השאר. מתי היזם מתחייב להגיש בקשה להיתר, ומה קורה להסכם אם הוא לא מגיש. בקשו את שתי התשובות בכתב, עם תאריך.",
    ],
    expects: { "שד' בן צבי": "permitted", "יאנוש קורצ'ק": "approved", "נחום": "approved" },
  },
  {
    slug: "bat-yam", dataName: "בת ים", name: "בת ים",
    office: { name: "המינהלת להתחדשות עירונית של עיריית בת ים", href: "https://bat-yam.muni.il/he/588/" },
    intro: ({ f, u }) => `בבת ים רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. ב-${f.permitted} מתחמים כבר ניתנו היתרים. מתחם אחד שונה מכל השאר: המבואה הצפונית, עם ${u("המבואה הצפונית")} דירות מתוך ${fmt(f.units)} הדירות שבכל מתחמי העיר.`,
    localTitle: "המבואה הצפונית, ומה שקורה בשאר העיר",
    local: ({ u, a }) => [
      `המבואה הצפונית נמצאת בתכנון סטטוטורי, ומתוכננות בה ${a("המבואה הצפונית")} דירות נוספות. גם שער יוספטל, חלמית ומטרו דרום עוד לא אושרו. בהרב לוי ניסנבוים התוכנית כבר מאושרת: ${u("הרב לוי ניסנבוים")} דירות היום ותוספת של ${a("הרב לוי ניסנבוים")}.`,
      "לכן בבת ים מתחילים מהשאלה באיזה מתחם אתם. שני בניינים באותה שכונה יכולים להיות בפער של שנים זה מזה. לעירייה יש מינהלת שאפשר לברר אצלה לפי כתובת, עוד לפני שפוגשים יזם.",
    ],
    expects: { "המבואה הצפונית": "statutory", "שער יוספטל": "statutory", "חלמית": "statutory", "מטרו דרום": "statutory", "הרב לוי ניסנבוים": "approved" },
  },
  {
    slug: "petah-tikva", dataName: "פתח תקוה", name: "פתח תקווה",
    office: { name: "המינהלת להתחדשות עירונית של עיריית פתח תקווה" },
    intro: ({ f }) => `בפתח תקווה רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. אבל רוב הדירות נמצאות דווקא במתחמים שעוד לא אושרו, ובראשם שלושת הגדולים: מטרו העירייה, מטרו ארלוזורוב ויוספטל.`,
    localTitle: "מתחמי המטרו הגדולים",
    local: ({ u }) => [
      `במטרו העירייה יש ${u("מטרו העירייה")} דירות היום, במטרו ארלוזורוב ${u("מטרו ארלוזורוב")} וביוספטל ${u("יוספטל")}. שלושתם בתכנון סטטוטורי. במתחם כזה החוק דורש רוב גם בכל המתחם וגם בכל בניין בנפרד, ולכן כדאי לבחור נציגות לבניין שלכם עוד לפני שיש יזם.`,
      `מי שגר בארגוב או ביד לבנים נמצא במקום אחר. שם התוכניות כבר מאושרות, ל-${u("ארגוב")} ול-${u("יד לבנים")} דירות קיימות, והשאלות הן על היתר, על ערבויות ועל מועד הפינוי.`,
    ],
    expects: { "מטרו העירייה": "statutory", "מטרו ארלוזורוב": "statutory", "יוספטל": "statutory", "ארגוב": "approved", "יד לבנים": "approved" },
  },
  {
    slug: "holon", dataName: "חולון", name: "חולון",
    office: { name: "המינהלת להתחדשות עירונית חולון", href: "https://www.minhelet-holon.co.il/" },
    intro: ({ f }) => `בחולון רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. ${f.initial} מתחמים נמצאים בתכנון ראשוני, כשהגבולות עוד לא סופיים. כמעט חצי מהדירות מרוכזות בשלושה מתחמים: דב הוז, קוגל והדר.`,
    localTitle: "שלושה מתחמים, שלושה שלבים",
    local: ({ u, a }) => [
      `בדב הוז יש ${u("דב הוז")} דירות והתוכנית בתכנון סטטוטורי. בקוגל ${u("קוגל")} דירות, והתוכנית כבר מאושרת עם תוספת של ${a("קוגל")}. בהדר ${u("הדר - דירה להשכיר")} דירות והתכנון ראשוני. הנתון על התוספת שם סותר במאגר הממשלתי, ולכן לא הצגנו אותו.`,
      "מי שקונה או מוכר דירה בחולון צריך לבדוק את השלב ולא רק את שם המתחם. בין תכנון ראשוני לתוכנית מאושרת עוברות שנים, והמחיר של הדירה משקף את זה. בקשו מהמוכר את מספר התוכנית וחפשו אותה ברשימה שבעמוד.",
    ],
    expects: { "דב הוז": "statutory", "קוגל": "approved", "הדר - דירה להשכיר": "initial" },
  },
  {
    slug: "herzliya", dataName: "הרצליה", name: "הרצליה",
    office: { name: "מינהלת ההתחדשות העירונית של עיריית הרצליה", href: "https://www.herzliya.muni.il/uploads/n/1711015469.1392.pdf" },
    intro: ({ f, u }) => `בהרצליה רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. יותר משליש מהדירות נמצאות במתחם אחד, יד התשעה, עם ${u("יד התשעה")} דירות היום. הוא עדיין בתכנון ראשוני.`,
    localTitle: "יד התשעה ושיכון ויצמן: שני קצוות של אותו תהליך",
    local: ({ u, a }) => [
      `ביד התשעה מתוכננות ${a("יד התשעה")} דירות נוספות, מספר שעוד יכול להשתנות. מי שגר שם נמצא בזמן הנכון להתארגן ולבחור עורך דין, כדי להגיע מאורגן לשלב הבא.`,
      `בשיכון ויצמן, ${u("שיכון ויצמן")} דירות, המימוש כבר התחיל. שם השאלות אחרות: האם הערבות על הדירה החדשה כבר אצל עורך הדין שלכם, מתי מפנים, ומי משלם שכר דירה אם המסירה מתאחרת.`,
    ],
    expects: { "יד התשעה": "initial", "שיכון ויצמן": "building" },
  },
  {
    slug: "hadera", dataName: "חדרה", name: "חדרה",
    office: { name: "מחלקת ההנדסה של עיריית חדרה" },
    intro: ({ f }) => `בחדרה רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם יש תוכנית מאושרת. התוספת המתוכננת גדולה: במתחם החציוני ${f.ratio} דירות במקום כל דירה קיימת, לעומת ${national.ratio} בארץ.`,
    localTitle: "גבעת אולגה וסלע ביתר",
    local: ({ u, a }) => [
      `שני מתחמים בגבעת אולגה נמצאים בין הגדולים בעיר. בגבעת אולגה אזורים יש ${u("גבעת אולגה - אזורים")} דירות ותוכנית מאושרת לעוד ${a("גבעת אולגה - אזורים")}. במתחם צעירים יש ${u("מתחם צעירים גבעת אולגה")} דירות, והוא עוד בתכנון סטטוטורי. בסלע ביתר המימוש כבר התחיל: ${u("סלע-ביתר")} דירות ישנות ותוספת של ${a("סלע-ביתר")}.`,
      "כשהתוספת גדולה פי כמה מהקיים, שואלים איפה תהיה הדירה שלכם: באיזה בניין, באיזו קומה ובאיזה שלב של הבנייה. מבקשים שהתשובה תופיע בנספח להסכם ולא רק בהדמיה.",
    ],
    expects: { "גבעת אולגה - אזורים": "approved", "מתחם צעירים גבעת אולגה": "statutory", "סלע-ביתר": "building" },
  },
  {
    slug: "ashdod", dataName: "אשדוד", name: "אשדוד",
    office: { name: "מחלקת ההנדסה של עיריית אשדוד" },
    intro: ({ f }) => `באשדוד רשומים ${f.n} מתחמי פינוי בינוי, ול-${f.ok} מהם, ${f.okPct}%, יש תוכנית מאושרת. המתחמים כאן גדולים: ${f.medianUnits} דירות במתחם החציוני, לעומת ${national.medianUnits} בארץ.`,
    localTitle: "מתחמים גדולים נבנים בשלבים",
    local: ({ u, a }) => [
      `במעפילים יש ${u("המעפילים")} דירות ותוכנית מאושרת לעוד ${a("המעפילים")}. בהרב מימון ${u("הרב מימון")} דירות ותוספת של ${a("הרב מימון")}, ובהרותם פלדות ${u("הרותם-פלדות")} דירות ותוספת של ${a("הרותם-פלדות")}. אבן עזרא הוא המתחם היחיד בעיר שרשום כרגע במימוש.`,
      "במתחם בגודל כזה הסדר חשוב. בקשו לראות באיזה שלב הבניין שלכם מתפנה, מה חייב להסתיים לפניו, ומה קורה אם השלב הראשון מתעכב. מי שמתפנה אחרון גר כמה שנים ליד אתר בנייה, וגם על זה מדברים לפני שחותמים.",
    ],
    expects: { "המעפילים": "approved", "הרב מימון": "approved", "הרותם-פלדות": "approved", "אבן עזרא": "building" },
  },
  {
    slug: "beer-sheva", dataName: "באר שבע", name: "באר שבע",
    office: { name: "מחלקת ההנדסה של עיריית באר שבע" },
    intro: ({ f }) => `בבאר שבע רשומים ${f.n} מתחמי פינוי בינוי, ורק ל-${f.ok} מהם יש תוכנית מאושרת: ${f.okPct}%, לעומת ${national.okPct}% בכל הארץ. השאר עדיין בתכנון, ולבעלי הדירות שם זה הזמן להתארגן ולא לחתום.`,
    localTitle: "הרבה דירות חדשות על כל דירה ישנה",
    local: ({ f, u, a }) => [
      `במתחם החציוני בעיר מתוכננות ${f.ratio} דירות במקום כל דירה קיימת, לעומת ${national.ratio} בארץ. בעיר העתיקה, המתחם הגדול ביותר, יש ${u("העיר העתיקה")} דירות ותוכנית מאושרת לעוד ${a("העיר העתיקה")}.`,
      "יחס כזה אומר שהיזם צריך למכור הרבה דירות כדי לממן את הפרויקט. בקשו מהשמאי שלכם לעבור על הדוח הכלכלי, ושאלו מה קורה אם הדירות נמכרות לאט מהצפוי. אם אין לזה תשובה בהסכם, הסיכון נשאר אצלכם.",
    ],
    expects: { "העיר העתיקה": "approved" },
  },
];

const bySlug = new Map(renewalCities.map((c) => [c.slug, c]));

/** Everything a city page shows, or null for an unknown slug. */
export function renewalCity(slug: string) {
  const city = bySlug.get(slug);
  if (!city) return null;
  const compounds = data.compounds
    .filter((c) => c.city === city.dataName)
    .map((c) => ({ ...c, name: c.name.replace(/[\u2013\u2014]/g, "-") }))
    .sort((a, b) => (b.units ?? 0) - (a.units ?? 0));
  const find = (name: string) => {
    const c = compounds.find((x) => x.name === name);
    if (!c) throw new Error(`renewal-cities: "${name}" is no longer in the data of ${city.dataName}. Reread the text.`);
    return c;
  };
  for (const [name, status] of Object.entries(city.expects))
    if (find(name).status !== status) throw new Error(`renewal-cities: "${name}" in ${city.dataName} is now ${find(name).status}. Reread the text.`);
  const num = (v: number | null) => {
    if (v === null) throw new Error(`renewal-cities: a number used in the text of ${city.dataName} is missing.`);
    return fmt(v);
  };
  const f = factsOf(compounds);
  const copy: Copy = { f, u: (x) => num(find(x).units), a: (x) => num(find(x).added) };
  return { ...city, f, compounds, introText: city.intro(copy), localText: city.local(copy) };
}

/** Path of the city page for a dataset city name, when there is one. */
export const renewalCityPath = (dataName: string) => {
  const c = renewalCities.find((x) => x.dataName === dataName);
  return c ? `/pinui-binui/${c.slug}` : null;
};
