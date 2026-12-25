import type { Metadata } from "next";
import Link from "next/link";
import { ADRK_URL } from "@/lib/adrk";
import ServicePageLayout from "@/components/ServicePageLayout";
import Section from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import AnswerBlock from "@/components/AnswerBlock";
import Reveal from "@/components/Reveal";
import RelatedLinks from "@/components/RelatedLinks";
import { buildMetadata } from "@/lib/metadata";
import { howToJsonLd } from "@/lib/schema";
import { PRICING } from "@/lib/data/pricing";
import { MamadPhoto } from "@/components/MamadPhotos";
import TextLink from "@/components/TextLink";

const PATH = "/services/building-mamad";
const TITLE = "בניית ממ״ד | מחיר, תהליך ואישורים";
const DESCRIPTION =
  `בניית ממ״ד תקני לבית פרטי מ-${PRICING.mamadStandard.min.toLocaleString("en-US")} ₪. ממ״ד צמוד, חיצוני או על הגג. תכנון, אישורי פקע״ר וביצוע מלא עד מסירה. קבלני ממ״ד רשומים.`;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const faqs = [
  {
    q: "כמה זמן לוקחת בניית ממ״ד?",
    a: "אישור פיקוד העורף לוקח לרוב עד 14 ימי עבודה, והביצוע עצמו 6-10 שבועות לממ״ד סטנדרטי (9-12 מ״ר). במסלול רישוי מלא הזמנים ארוכים יותר. בקשו לוח זמנים בחוזה, עם אבני דרך.",
  },
  {
    q: "מה ההבדל בין ממ״ד למיגון חדר קיים?",
    a: "ממ״ד הוא חדר חדש מבטון מזוין לפי תקן פיקוד העורף, עם דלת הדף, חלון תקני ומערכת סינון. מיגון חדר קיים הוא חיזוק של חדר שכבר קיים, לרוב לרמת הגנה נמוכה יותר. מתחילים בבדיקה אם אפשר לבנות ממ״ד, ורק אם לא, עוברים לשיפור מיגון.",
  },
  {
    q: "מה הגודל המינימלי?",
    a: "ממ״ד דירתי סטנדרטי: שטח של 9 מ״ר לפחות ונפח פנימי של 22.5 מ״ק. במקרים חריגים אפשר לאשר ממ״ד מוקטן מ-5 מ״ר.",
  },
  {
    q: "צריך היתר בנייה?",
    a: "הוראת השעה שפטרה תוספת ממ״ד מהיתר בנייה נקבעה עד 26.10.2026. לפני שמתחילים, בדקו בוועדה המקומית או באתר מינהל התכנון אם היא הוארכה ואיזה מסלול חל על הבית שלכם. בבניין רב-קומות או בחריגה מזכויות בנייה נדרש רישוי מקוצר או מלא.",
  },
  {
    q: "כמה עולה?",
    a: "ממ״ד סטנדרטי 9 מ״ר בבית פרטי: 160,000-200,000 ₪ + מע״מ. ממ״ד 12 מ״ר: 200,000-220,000 ₪ + מע״מ. באזורי קו קדמי או עובי קירות 40 ס״מ: תוספת של 15%-25%. בדירה בקומה (עבודה מסובכת) המחיר משתנה מאוד, לעיתים מעל 200,000 ₪ + מע״מ.",
  },
  {
    q: "ממ״ד פוגע בקונסטרוקציית הבית?",
    a: "לא כשמתכננים נכון. הממ״ד חייב חישוב סטטי מדויק: העמסת יסודות, השפעה על המבנה הקיים. הקונסטרוקטור בודק את זה לפני שמתחילים, ואם צריך חיזוק הוא נכנס לתוכנית ולמחיר.",
  },
  {
    q: "אפשר להשתמש בו כחדר רגיל?",
    a: "כן, רוב המשפחות משתמשות בממ״ד כחדר שינה, עבודה או ילדים. חשוב לא לחסום את הדלת או מערכת האוורור, ולבצע בדיקה תקופתית של הדלת, החלון ומערכת הסינון.",
  },
  {
    q: "מה עם מערכת אוורור וסינון?",
    a: "כלולה: גוף סינון נגד חומרים כימיים וביולוגיים, פתח יניקה ומאוורר. בקשו מהקבלן הוראות תחזוקה ולוח החלפת מסננים לפי הנחיות פקע״ר.",
  },
  {
    q: "מי בונה את הממ״ד?",
    a: "ע.ד.ר.כ בנייה, עסק אחות של התחדשות. היא מבצעת את בדיקת ההיתכנות ואת הבנייה, והכפתורים בעמוד הזה מובילים אליה. לפני שחותמים עם כל קבלן, גם איתה, בקשו מספר רישום בפנקס הקבלנים, ביטוח בתוקף ומפרט כנספח לחוזה.",
  },
  {
    q: "מה האחריות אחרי המסירה?",
    a: "אחריות קבלן לפי חוק המכר: שנה על תקלות כלליות, 3 שנים על מערכות, 7 שנים על קונסטרוקציה.",
  },
  {
    q: "איך עובד אוורור וסינון בממ״ד?",
    a: "מערכת סינון פקע״ר כוללת גוף סינון כימי-ביולוגי, פתח יניקה עם מכסה הדף, ומאוורר חשמלי. בשגרה, אוורור טבעי דרך החלון. במצב חירום: סוגרים את החלון ואת פתח הדף, מפעילים את הסינון, והאוויר נכנס דרך הפילטר בלבד. מערכת הסינון מחליפה את אוויר הממ״ד במלואו מספר פעמים בשעה. יש גם דגמים מתקדמים עם סינון NBC (כימי-ביולוגי-גרעיני) לאזורים בדרישה מחמירה. תדירות החלפת הפילטר מוגדרת במפרט היצרן של כל מערכת.",
  },
  {
    q: "מהי דלת הדף ומה הסטנדרט?",
    a: "דלת הדף היא דלת פלדה משוריינת שמעוצבת לעמוד בעומס של גל הדף מפיצוץ. הסטנדרט הרשמי הוא אישור פקע״ר לפי תקן ישראלי. לא כל דלת פלדה היא דלת הדף. יצרנים מוכרים: רב-בריח, כרמל מיגון, שחם, ראב. דלת תקנית כוללת אטימה אוויר והגנה מפני חדירת חומרים כימיים. דלת ללא חותמת פקע״ר לא מתקבלת באישור הגמר. לפני ההתקנה בקשו את מספר האישור של הדלת.",
  },
];

const includes = [
  "סיור ומדידה בבית",
  "תכנון אדריכלי וקונסטרוקטיבי",
  "בחירת מסלול רישוי (פטור/מקוצר/מלא)",
  "הכנת תיק והגשה לפיקוד העורף",
  "טיפול מול הוועדה המקומית אם נדרש",
  "יציקת בטון מזוין לקירות ותקרה",
  "התקנת דלת הדף וחלון תקני",
  "מערכת אוורור וסינון כימית-ביולוגית",
  "גמר פנים מלא (טיח, ריצוף, צבע, חשמל)",
  "בדיקות אטימות, אישור גמר ותיק פרויקט",
];

const subtypes = [
  { title: "ממ״ד יצוק באתר", text: "יציקת בטון מזוין בתוך הבית או בתוספת. הפתרון הגמיש והנפוץ ביותר." },
  { title: "ממ״ד במסגרת תוספת", text: "שילוב ממ״ד בתוספת חדר או קומה: חיסכון משמעותי בעלות הכוללת." },
  { title: "ממ״ד טרומי תקני", text: "יחידה מוכנה מאושרת פקע״ר, מחוברת לבית. מתאים לבתים פרטיים עם גישה נוחה." },
];

const steps = [
  { title: "סיור וייעוץ", text: "ביקור, מדידה, בדיקת אפשרויות הנדסיות. ייעוץ ראשוני ללא עלות." },
  { title: "תכנון", text: "אדריכל וקונסטרוקטור מכינים תכניות מפורטות, חישובים ומפרטים." },
  { title: "רישוי ואישורים", text: "הגשה לפיקוד העורף ולוועדה המקומית. טיפול בהערות עד קבלת אישור." },
  { title: "חוזה וביטוחים", text: "חוזה מלא עם מפרט, לוח זמנים, אחריות וביטוח עבודות קבלניות." },
  { title: "הכנה וחפירה", text: "הכנת השטח, חפירה, יסודות וחיזוקים לפי תכנון הקונסטרוקטור." },
  { title: "יציקת בטון", text: "קירות ותקרה מבטון מזוין בעובי הנדרש לפי התקן והאזור." },
  { title: "מערכות וגמר", text: "דלת הדף, חלון, אוורור וסינון, חשמל, טיח, ריצוף, צבע." },
  { title: "בדיקות ומסירה", text: "בדיקות אטימות ומערכות, אישור גמר, מסירה רשמית ותיק פרויקט." },
];

const benefits = [
  { title: "ניסיון בממ״דים", text: "בקשו שני ממ״דים שהקבלן מסר בשנתיים האחרונות, עם טלפון של בעל הבית." },
  { title: "מי אחראי על מה", text: "שמות האדריכל, הקונסטרוקטור ועורך הבקשה מופיעים בהצעה." },
  { title: "מחיר לפי סעיפים", text: "מפרט כנספח, ותוספת מחייבת רק אם חתמתם עליה." },
  { title: "אחריות בכתב", text: "על מה היא חלה, לכמה זמן, ומי מתקן אם יש רטיבות או סדק." },
];

type MamadType = {
  id: string;
  title: string;
  summary: string;
  when: string;
  pros: string[];
  cons: string[];
  priceImpact: string;
  howToName: string;
  howToDesc: string;
  howToSteps: { name: string; text: string }[];
};

const mamadTypes: MamadType[] = [
  {
    id: "mamad-tzamud",
    title: "ממ״ד צמוד (פנימי)",
    summary:
      "ממ״ד שיוצק בתוך מעטפת הבית הקיים או צמוד אליו, עם קיר משותף לבית. הפתרון הנפוץ ביותר בבתים פרטיים, משלב הגנה עם שימוש יומיומי כחדר לכל דבר.",
    when:
      "מתאים כשיש מקום בתוך הבית או בצמוד אליו, יש זכויות בנייה זמינות, וההעמסה על המבנה הקיים סבירה. מתאים במיוחד לבתים חד-משפחתיים בקומה אחת או שתיים, וגם לדירות גן עם חצר סגורה. דרוש חישוב קונסטרוקטיבי שבוחן את השפעת העומס הנוסף על יסודות הבית הקיים. לרוב ממ״ד צמוד נבנה במקום חדר שירות, מרפסת סגורה, או תוספת על חשבון חצר קטנה. היתרון המשמעותי: הוא חלק אמיתי מהבית, זמין בלי לצאת החוצה, ומנוצל כחדר שינה/עבודה/ילדים ביום-יום. הוא גם מעלה משמעותית את שווי הנכס בהשוואה לפתרונות חיצוניים.",
    pros: [
      "שימוש יומיומי כחדר לכל דבר",
      "מעלה את שווי הנכס באופן משמעותי",
      "אין צורך לצאת מהבית בחירום",
      "גמישות עיצובית גבוהה",
    ],
    cons: [
      "דורש חישוב קונסטרוקטיבי להעמסה על המבנה הקיים",
      "לעיתים מצריך הריסה של קיר קיים והסבה",
      "מצמצם שטח מהחצר או מהבית",
    ],
    priceImpact: "סטנדרט השוק: 160,000-200,000 ₪ + מע״מ (9 מ״ר), 200,000-220,000 ₪ + מע״מ (12 מ״ר). זהו הבסיס שעליו משווים את שאר הסוגים.",
    howToName: "איך בונים ממ״ד צמוד לבית",
    howToDesc: "תהליך בניית ממ״ד פנימי צמוד בבית פרטי, מסיור ועד מסירה.",
    howToSteps: [
      { name: "סיור הנדסי", text: "ביקור באתר, מדידה, בדיקת יסודות קיימים ואפשרויות חיבור למעטפת הבית." },
      { name: "תכנון קונסטרוקטיבי", text: "חישוב העמסה על המבנה הקיים, חיזוקים אם נדרשים, ומפרט יסודות." },
      { name: "הגשה לפקע״ר", text: "הכנת תיק מלא עם תכניות אדריכליות וקונסטרוקטיביות לאישור פיקוד העורף." },
      { name: "הריסה וחפירה", text: "פירוק קיר קיים אם נדרש, חפירה ליסודות והגנה על החלקים הקיימים של הבית." },
      { name: "יציקת בטון מזוין", text: "יסודות, קירות ותקרה לפי עובי התקן ועם זיון פלדה בהתאם לחישוב." },
      { name: "מערכות וגמר", text: "התקנת דלת הדף, חלון ממ״ד, מערכת סינון, חשמל, טיח, צבע וריצוף." },
      { name: "אישור גמר", text: "בדיקות אטימות, בדיקת מערכות, ואישור פקע״ר סופי עם תיק פרויקט מלא." },
    ],
  },
  {
    id: "mamad-hitzoni",
    title: "ממ״ד חיצוני",
    summary:
      "ממ״ד נפרד שנבנה בחצר הבית, ללא חיבור קונסטרוקטיבי למבנה הקיים. פתרון אמין לבתים שבהם אי אפשר לבנות ממ״ד צמוד, או כשהחצר זמינה ורוצים להימנע מעבודות בתוך הבית.",
    when:
      "מתאים לבתים עם חצר מרווחת או חלקה צדדית זמינה, לבתים שבהם המבנה הקיים לא מאפשר העמסה נוספת, או כשבעלי הבית רוצים להימנע מפרויקט שמשבש את שגרת הבית. ממ״ד חיצוני דורש מסלול רישוי ברור מול הרשות המקומית: מרחקים מגבולות החלקה, תב״ע, זכויות בנייה, מרחק משכנים. בקטעים מסוימים של תהליך הבנייה אין שיבוש לבית הראשי, זה היתרון התחזוקתי של פרויקט שמתנהל בנפרד. חיסרון ברור: צריך לצאת מהבית כדי להגיע אליו בחירום, וזה מפחית משמעותית את הנוחות למשפחה עם ילדים קטנים או קשישים. אפשר לחבר אותו לבית הראשי בעזרת פרגולה מקורה או מעבר מקורה כדי לקצר את זמן ההגעה, אך זו תוספת עלות.",
    pros: [
      "לא מעמיס על קונסטרוקציית הבית הקיים",
      "לא משבש את שגרת הבית בזמן הבנייה",
      "חופש תכנוני גבוה (גודל, מיקום, גישה)",
      "מתאים גם לבתים ישנים מאוד",
    ],
    cons: [
      "דורש יציאה מהבית בחירום, פחות נוח",
      "דורש מסלול רישוי פרטני עם הרשות המקומית",
      "לעיתים אי אפשר לנצל כחדר יומיומי באופן מלא",
    ],
    priceImpact: "מחיר דומה לממ״ד פנימי (160,000-220,000 ₪ + מע״מ לפי גודל). עלויות רישוי יכולות להיות גבוהות יותר בגלל דרישות תב״ע. פחות עבודות הריסה, עלות הכנה נמוכה יותר.",
    howToName: "איך בונים ממ״ד חיצוני בחצר",
    howToDesc: "תהליך בניית ממ״ד חיצוני נפרד בחצר הבית, ללא חיבור קונסטרוקטיבי לבית הקיים.",
    howToSteps: [
      { name: "בדיקת תב״ע", text: "בדיקת מרחקים מגבולות חלקה, זכויות בנייה, מגבלות גובה ומרחק משכנים." },
      { name: "תכנון ומפרט", text: "תכנון אדריכלי וקונסטרוקטיבי עצמאי: יסודות נפרדים, קירות ותקרה." },
      { name: "היתר בנייה", text: "הגשה לוועדה המקומית ולפקע״ר. לעיתים נדרש מסלול רישוי מלא ולא פטור." },
      { name: "חפירה ויסודות", text: "חפירת יסודות עצמאיים, יציקה בהתאם לחישוב ועם זיון פלדה מתאים." },
      { name: "יציקת קירות ותקרה", text: "יציקת בטון מזוין במפרט התקן: קירות, תקרה ורצפה." },
      { name: "מערכות וגמר", text: "דלת הדף, חלון, סינון, חשמל מחובר לבית הראשי, גמר פנים מלא." },
      { name: "חיבור לבית", text: "אופציונלי: פרגולה או מעבר מקורה בין הבית לממ״ד לקיצור זמן ההגעה." },
      { name: "אישור גמר", text: "בדיקות ומסירה עם תיק פרויקט ותעודות פקע״ר." },
    ],
  },
  {
    id: "mamad-gag",
    title: "ממ״ד על הגג",
    summary:
      "ממ״ד בקומה עליונה או על הגג של בית פרטי קיים. פתרון למצבים שבהם קומת הקרקע והחצר תפוסות או שאי אפשר להרחיב אופקית. דורש תכנון קונסטרוקטיבי מיוחד.",
    when:
      "מתאים בעיקר לבתים חד-משפחתיים קיימים שבהם הגג שטוח ויציב, ויש זכויות בנייה לתוספת קומה או חלק ממנה. לעיתים זה הפתרון המעשי היחיד בבתים בשכונות צפופות שבהן החצר קטנה והקומה הקרקעית תפוסה לחלוטין. הביצוע מורכב יותר: יש להגביה משאבת בטון אל הגג, לחזק את הקונסטרוקציה הנושאת של הבית, ולעיתים לחזק עמודים קיימים. ההעמסה על המבנה משמעותית בגלל משקל הבטון של הממ״ד, ולכן חישוב קונסטרוקטיבי הוא קריטי. במקרים שבהם המבנה הישן לא יכול לשאת את העומס, צריך לחזק יסודות ועמודים, עלות ניכרת. היתרון הגדול: שומרים על החצר, שומרים על קומת קרקע פנויה, ומוסיפים חדר עליון שאפשר לנצל כחדר הורים.",
    pros: [
      "שומר על החצר ועל הקומה התחתונה פנויים",
      "יכול לשמש גם כחדר הורים בקומה עליונה",
      "פתרון בשכונות צפופות ללא מקום אופקי",
    ],
    cons: [
      "דורש חיזוק קונסטרוקציה של הבית הקיים",
      "ביצוע מורכב יותר (משאבת בטון, שינוע)",
      "תהליך רישוי לעיתים מלא ולא פטור",
      "גישה פחות נוחה למבוגרים או בעלי מוגבלות",
    ],
    priceImpact: "תוספת מחיר של 10%-30% מעל ממ״ד בקומת קרקע, בשל חיזוקים, מורכבות ביצוע ושינוע אנכי. טווח אופייני: 200,000-280,000 ₪ + מע״מ.",
    howToName: "איך בונים ממ״ד על הגג",
    howToDesc: "תהליך בניית ממ״ד בקומה עליונה על גג בית פרטי קיים.",
    howToSteps: [
      { name: "בדיקת נשיאה", text: "בדיקה הנדסית של הקונסטרוקציה הקיימת: האם יכולה לשאת משקל ממ״ד נוסף." },
      { name: "חיזוקים אם נדרש", text: "חיזוק עמודים, יסודות או קורות נושאות לפי דרישת הקונסטרוקטור." },
      { name: "תכנון ורישוי", text: "תכנון הממ״ד בהתאם לזכויות בנייה, הגשה לוועדה ולפקע״ר." },
      { name: "הגנת הבית", text: "הגנה על הקומה התחתונה בזמן העבודה, פיגומים, הרחקת שכנים." },
      { name: "יציקת בטון בגובה", text: "משאבת בטון עם זרוע ארוכה או הגבהה, יציקה של קירות ותקרה." },
      { name: "גג וניקוז", text: "גמר גג הממ״ד, איטום, ניקוז מי גשם, התחברות למערכת הקיימת." },
      { name: "מערכות וגמר", text: "דלת הדף, חלון, סינון, חשמל, מיזוג, טיח, צבע, ריצוף." },
      { name: "אישור גמר", text: "בדיקות פקע״ר, בדיקות קונסטרוקציה וקבלת אישור גמר רשמי." },
    ],
  },
  {
    id: "mamad-tat-karkai",
    title: "ממ״ד תת-קרקעי",
    summary:
      "ממ״ד הבנוי מתחת לפני הקרקע: במרתף, כחלק מתוספת תת-קרקעית או כיחידה נפרדת בחצר. רמת הגנה פיזית גבוהה במיוחד בזכות מסת הקרקע שמעל.",
    when:
      "מתאים כשהקרקע בסביבת הבית מתאימה לחפירה (לא מי תהום גבוהים, לא סלע קשה במיוחד), כשיש זכויות לבנייה תת-קרקעית, וכשהתקציב מאפשר חפירה וביסוס מעמיק. הצידוק העיקרי הוא רמת הגנה פיזית משופרת: מסת האדמה שמעל הממ״ד מהווה הגנה נוספת מפני פגיעה ישירה. חיסרון משמעותי: עלות החפירה, הדיפון, הניקוז וההגנה מפני חדירת מים יכולה להגיע ל-25%-40% תוספת מעל ממ״ד עילי. גם הנגישות לממ״ד דורשת תכנון מיוחד: מדרגות בטוחות, תאורת חירום, אוורור כפוי. ממ״ד תת-קרקעי שכיח יותר במבנים חדשים שבהם התכנון הראשוני כולל מרתף או קומת חניה, פחות בהוספה לבית קיים.",
    pros: [
      "הגנה פיזית משופרת בזכות הקרקע שמעל",
      "לא מפריע לחזות הבית ולחצר",
      "אפשר לשלב עם מרתף שימושי (מחסן, חדר כושר)",
    ],
    cons: [
      "עלות חפירה, דיפון וניקוז משמעותית",
      "דורש איטום מוקפד נגד רטיבות ומי תהום",
      "נגישות מוגבלת, לא מתאים לקשישים",
      "תכנון אוורור כפוי מחייב",
    ],
    priceImpact: "תוספת של 25%-40% מעל ממ״ד עילי. בתנאי קרקע קשים או מי תהום גבוהים, עלויות יכולות להכפיל את מחיר הבסיס.",
    howToName: "איך בונים ממ״ד תת-קרקעי",
    howToDesc: "תהליך בניית ממ״ד מתחת לפני הקרקע, כחלק מבית פרטי או כיחידה בחצר.",
    howToSteps: [
      { name: "בדיקת קרקע ומים", text: "בדיקת סוג הקרקע, מי תהום, יציבות. דו״ח יועץ קרקע." },
      { name: "תכנון דיפון וניקוז", text: "תכנון שיטת דיפון בחפירה, מערכת ניקוז ואיטום." },
      { name: "רישוי", text: "היתר בנייה הכולל עבודות תת-קרקעיות, אישור פקע״ר." },
      { name: "חפירה ודיפון", text: "חפירה בטוחה, דיפון לפי התכנון, הגנה על שכנים ומבנים סמוכים." },
      { name: "איטום ויסודות", text: "יסודות חזקים, איטום מלא נגד חדירת מים ורטיבות." },
      { name: "יציקת קירות ותקרה", text: "יציקת בטון מזוין במפרט התקן עם הגנה נוספת מפני הקרקע." },
      { name: "אוורור כפוי", text: "תכנון וביצוע מערכת אוורור וסינון מותאמת לממ״ד תת-קרקעי." },
      { name: "גישה ומדרגות", text: "מדרגות בטיחות, תאורת חירום, חיבור לקומה הקרקעית." },
      { name: "גמר ואישורים", text: "גמר פנים, בדיקות אטימות ומים, אישור פקע״ר וקבלת תיק פרויקט." },
    ],
  },
];

export default function Page() {
  return (
    <ServicePageLayout
      path={PATH}
      eyebrow="בניית ממ״ד"
      title="בניית ממ״ד תקני: מרחב מוגן לבית שלכם"
      subtitle="תכנון הנדסי, אישור פיקוד העורף וביצוע מלא של ממ״ד בבית פרטי או בדירה. חברה אחת, חוזה אחד, אחריות מלאה."
      crumbs={[{ name: "שירותים", href: "/#services" }, { name: "בניית ממ״ד", href: PATH }]}
      serviceName="בניית ממ״ד"
      serviceDescription={DESCRIPTION}
      intro={
        <>
          <p>
            ממ״ד (מרחב מוגן דירתי) הוא חדר מבטון מזוין שנבנה לפי תקן פיקוד העורף: עם דלת הדף, חלון
            מוגן ומערכת אוורור וסינון. זו לא סתם תוספת חדר, זה פרויקט הנדסי שדורש חישוב קונסטרוקטיבי
            מדויק, אישור פקע״ר וביצוע לפי מפרטים קפדניים.{" "}
              עוד על הסוגים, המחירים והאישורים במדריך <TextLink href="/memad">הממ״ד</TextLink>.
            </p>
          <p>
            מבנה כזה אפשר לבנות בבית פרטי, בדירה או כחלק מהרחבה. את בדיקת ההיתכנות ואת הבנייה מבצעת{" "}
            <a
              href={ADRK_URL}
              target="_blank"
              rel="noopener"
              className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
            >
              ע.ד.ר.כ בנייה
            </a>
            , עסק אחות של התחדשות.
          </p>
          <p>
            במקרים שבהם הבניין שלכם נמצא במתחם של 24 יחידות דיור ומעלה, ייתכן שהמסלול הנכון
            אינו בניית ממ״ד דירתי, אלא תהליך{" "}
            <Link href="/pinui-binui" className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]">
              פינוי בינוי
            </Link>{" "}
            שבו הבניין כולו נהרס ונבנה מחדש עם ממ״ד תקני בכל דירה.
          </p>
        </>
      }
      includes={includes}
      subtypes={subtypes}
      subtypesTitle="סוגי ממ״דים: מבט מהיר"
      steps={steps}
      benefits={benefits}
      timeline="אישור פקע״ר: עד 14 ימי עבודה (מסלול פטור). ביצוע: 6-10 שבועות לממ״ד סטנדרטי. סך הכל: 2-4 חודשים."
      pricing="ממ״ד 9 מ״ר: 160,000-200,000 ₪ + מע״מ. ממ״ד 12 מ״ר: 200,000-220,000 ₪ + מע״מ. קו קדמי / עובי קירות 40 ס״מ: תוספת 15%-25%. דירה בקומה: משתנה, לעיתים מעל 200,000 ₪ + מע״מ."
      faqs={faqs}
      defaultService="mamad"
      quickAnswer={
        <>
          <strong>בניית ממ״ד</strong> היא יציקת חדר מבטון מזוין לפי דרישות פיקוד
          העורף. דלת ההדף וחלון ההדף לפי <strong>ת״י 4422</strong>, ומערכת האוורור והסינון לפי{" "}
          <strong>ת״י 4570</strong>. בבית פרטי, ממ״ד 9 מ״ר:{" "}
          <strong>160,000-200,000 ₪ + מע״מ</strong>; ממ״ד 12 מ״ר: 200,000-220,000 ₪ + מע״מ.
          הביצוע לוקח 6-10 שבועות. הוראת השעה שפטרה תוספת ממ״ד מהיתר בנייה נקבעה עד 26.10.2026,
          ולפני שמתחילים בודקים בוועדה המקומית אם היא הוארכה.
        </>
      }
    >
      <AnswerBlock
        service="בניית ממ״ד וקבלן ממ״ד תקני בכל הארץ"
        process="סיור ומדידה, תכנון, אישור פקע״ר, ביצוע ומסירה"
        answer={
          <>
            בניית ממ״ד היא יציקת חדר מבטון מזוין לפי דרישות פיקוד העורף, עם דלת וחלון הדף
            לפי ת״י 4422 ומערכת סינון לפי ת״י 4570. את הבנייה מבצעת ע.ד.ר.כ בנייה,
            עסק אחות של התחדשות: תכנון, רישוי, בנייה וגמר. ממ״ד צמוד, חיצוני, על הגג או תת-קרקעי,
            לפי מבנה הבית והזכויות הזמינות.
          </>
        }
        faqs={[
          {
            q: "מי בונה ממ״ד, קבלן רגיל או מומחה?",
            a: "ממ״ד הוא אלמנט קונסטרוקטיבי לפי דרישות פיקוד העורף, ולא כל קבלן או קונסטרוקטור מתמחה בו. חשוב לבחור קבלן רשום עם ניסיון ספציפי בממ״ד ובאישורי פיקוד העורף.",
          },
          {
            q: "מה כולל שירות בניית ממ״ד?",
            a: "תכנון אדריכלי וקונסטרוקטיבי, בחירת מסלול רישוי, הגשה לפיקוד העורף, יציקת בטון מזוין, התקנת דלת הדף, חלון ומערכת סינון, וגמר פנים מלא עד אישור גמר.",
          },
          {
            q: "כמה זמן לוקחת בניית ממ״ד?",
            a: "אישור פקע״ר עד 14 ימי עבודה במסלול פטור, וביצוע 6-10 שבועות לממ״ד סטנדרטי. סך הכל לרוב 2-4 חודשים.",
          },
          {
            q: "ממ״ד בבית פרטי ובדירה הם אותו פרויקט?",
            a: "לא. בבית פרטי עם חצר הביצוע לוקח 6 עד 10 שבועות. בדירה בקומה צריך חישוב עומסים, אישור ועדה ולפעמים הסכמה של שכנים, ולכן התהליך ארוך יותר.",
          },
        ]}
      />

      {/* Quick comparison table - AI extraction zone. Tables get
          quoted directly in Google AI Overviews and Perplexity. */}
      <Section tone="soft">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="mb-8">
              <div className="h-1 w-16 gold-line mb-5" />
              <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] leading-tight mb-3">
                איזה פתרון מיגון מתאים לבית שלכם
              </h2>
              <p className="text-[var(--color-muted)] leading-relaxed">
                ארבעה פתרונות עיקריים בשוק. הטבלה משווה מחיר, זמן ביצוע ומתי כל פתרון
                הוא הבחירה הנכונה.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-[var(--color-border)] bg-white shadow-[var(--shadow-card)]">
              <table className="w-full text-sm md:text-base">
                <thead className="bg-[var(--color-soft)]">
                  <tr>
                    <th scope="col" className="text-start px-4 py-3 font-extrabold text-[var(--color-primary)]">פתרון</th>
                    <th scope="col" className="text-start px-4 py-3 font-extrabold text-[var(--color-primary)]">מחיר טיפוסי</th>
                    <th scope="col" className="text-start px-4 py-3 font-extrabold text-[var(--color-primary)]">זמן ביצוע</th>
                    <th scope="col" className="text-start px-4 py-3 font-extrabold text-[var(--color-primary)]">כשרלוונטי</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-3 font-bold text-[var(--color-ink)]">ממ״ד תקני בבית פרטי</td>
                    <td className="px-4 py-3">160,000-220,000 ₪ + מע״מ</td>
                    <td className="px-4 py-3">2-4 חודשים</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">יש שטח לבנייה ומבנה תומך</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)] bg-[var(--color-soft)]/40">
                    <td className="px-4 py-3 font-bold text-[var(--color-ink)]">ממ״ד 12 מ״ר (משפחה גדולה)</td>
                    <td className="px-4 py-3">200,000-220,000 ₪ + מע״מ</td>
                    <td className="px-4 py-3">3-5 חודשים</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">משפחה גדולה, שימוש כחדר שינה ראשי</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-3 font-bold text-[var(--color-ink)]">ממ״ד טרומי / יביל</td>
                    <td className="px-4 py-3">180,000 עד 250,000 ₪ + מע״מ, מותקן</td>
                    <td className="px-4 py-3">יום-ימים בודדים להתקנה</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">יש גישה לעגורן, רוצים פתרון מהיר</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)] bg-[var(--color-soft)]/40">
                    <td className="px-4 py-3 font-bold text-[var(--color-ink)]">שיפור מיגון לחדר קיים</td>
                    <td className="px-4 py-3">120,000-150,000 ₪ + מע״מ</td>
                    <td className="px-4 py-3">2-8 שבועות</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">כשבניית ממ״ד חדש לא אפשרית</td>
                  </tr>
                  <tr className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-3 font-bold text-[var(--color-ink)]">ממ״ד תת-קרקעי (מרתף)</td>
                    <td className="px-4 py-3">200,000-280,000 ₪ + מע״מ</td>
                    <td className="px-4 py-3">4-7 חודשים</td>
                    <td className="px-4 py-3 text-[var(--color-muted)]">יש זכויות תת-קרקעיות וקרקע יבשה</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[var(--color-muted-2)] leading-relaxed">
              טווחי מחיר עדכניים לאזור המרכז ל-2026, בכפוף לבדיקה פרטנית של תנאי השטח, מסלול
              הרישוי וגמר נדרש. לפירוט עלויות ראו{" "}
              <Link
                href="/guides/mamad-cost"
                className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
              >
                מדריך מחיר ממ״ד 2026
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Trust differentiators: three sharp angles that AI Overviews
          will surface as cite-worthy "what only this site says".
          Warning > hidden cost > savings. */}
      <Section tone="white">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="mb-8 text-center">
              <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
                מה שלא תמיד אומרים לכם
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)]">
                שלוש נקודות מקצועיות שחוסכות עשרות אלפי שקלים
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            <Reveal>
              <article
                className="h-full p-6 rounded-2xl border-2 border-red-200 bg-red-50/40"
                aria-labelledby="warn-migunit"
              >
                <h3
                  id="warn-migunit"
                  className="font-extrabold text-red-900 text-lg mb-2"
                >
                  התראת בטיחות: מיגונית אינה פתרון לבית פרטי במרכז
                </h3>
                <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                  חברות שמציעות &ldquo;מיגונית&rdquo; כפתרון מיגון לבית פרטי במרכז הארץ
                  מציגות מצג שגוי. <strong>מיגונית</strong> מאושרת על ידי פיקוד העורף
                  בעיקר לאזורי גבול ולמרחב הציבורי, ולא כפתרון מיגון פרטי במרכז. דרשו
                  ממ״ד תקני לפי דרישות פיקוד העורף או{" "}
                  <Link
                    href="/services/room-reinforcement"
                    className="font-bold text-red-900 underline underline-offset-4"
                  >
                    שיפור מיגון
                  </Link>{" "}
                  מאושר לחדר קיים.
                </p>
              </article>
            </Reveal>

            <Reveal>
              <article
                className="h-full p-6 rounded-2xl border-2 border-amber-200 bg-amber-50/40"
                aria-labelledby="hidden-filter"
              >
                <h3
                  id="hidden-filter"
                  className="font-extrabold text-amber-900 text-lg mb-2"
                >
                  עלות נסתרת: מערכת סינון אב״כ
                </h3>
                <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                  מערכת אוורור וסינון לפי <strong>תקן 4570</strong> היא תנאי לקבלת{" "}
                  <strong>אישור גמר פקע״ר</strong>. עלות אופיינית של מערכת תקנית:{" "}
                  <strong>8,000-15,000 ₪</strong> מעבר לתקציב הבסיס. אם הצעת מחיר
                  &ldquo;כולל הכל&rdquo; לא מציינת מערכת סינון פרטנית עם דגם וחותמת
                  היצרן, זה דגל אדום שכדאי לברר לפני חתימה.{" "}
              מה המערכת כוללת ואיך מתחזקים אותה כתוב במדריך <TextLink href="/guides/mamad-air-filter-system">מערכת סינון לממ״ד</TextLink>.
            </p>
              </article>
            </Reveal>

            <Reveal>
              <article
                className="h-full p-6 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40"
                aria-labelledby="savings-30b"
              >
                <h3
                  id="savings-30b"
                  className="font-extrabold text-emerald-900 text-lg mb-2"
                >
                  פטור מהיתר: בדקו אם ההוראה הוארכה
                </h3>
                <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                  הוראת השעה שפטרה תוספת ממ״ד מהיתר בנייה נקבעה עד <strong>26.10.2026</strong>. לפני
                  שמתחילים, בדקו בוועדה המקומית או באתר מינהל התכנון אם היא הוארכה ואיזה מסלול
                  חל על הבית שלכם.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Detailed subtypes section */}
      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <div className="h-1 w-16 gold-line mb-5" />
            <h2 id="mamad-types-detail" className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
              סוגי ממ״דים: מדריך מפורט
            </h2>
            <p className="mt-3 text-[var(--color-muted)]">
              לכל סוג ממ״ד מאפיינים שונים: מיקום, עלות, מורכבות ביצוע, מתי הוא הפתרון הנכון. להלן פירוט של ארבעה סוגי ממ״דים נפוצים.{" "}
              הדרישות שמשותפות לכולם מרוכזות במדריך <TextLink href="/guides/mamad-specifications-2026">מפרט ממ״ד תקני</TextLink>.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6">
          {mamadTypes.map((t) => (
            <Reveal key={t.id}>
              <article className="card-premium p-6 md:p-8" aria-labelledby={`${t.id}-title`}>
                <JsonLd
                  data={howToJsonLd({
                    name: t.howToName,
                    description: t.howToDesc,
                    steps: t.howToSteps,
                  })}
                />
                <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-2">
                  סוג ממ״ד
                </div>
                <h3 id={`${t.id}-title`} className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-3">
                  {t.title}
                </h3>
                <p className="text-[var(--color-ink)] leading-relaxed mb-4">{t.summary}</p>

                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <div>
                    <h4 className="font-extrabold text-[var(--color-primary)] mb-2">מתי מתאים</h4>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed">{t.when}</p>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[var(--color-primary)] mb-2">השפעה על המחיר</h4>
                    <p className="text-sm text-[var(--color-muted)] leading-relaxed">{t.priceImpact}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5 mt-5">
                  <div>
                    <h4 className="font-extrabold text-[var(--color-primary)] mb-2">יתרונות</h4>
                    <ul className="space-y-1.5">
                      {t.pros.map((p, i) => (
                        <li key={i} className="text-sm text-[var(--color-ink)] flex items-start gap-2">
                          <span className="text-[var(--color-accent-text)] font-black shrink-0">✓</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-extrabold text-[var(--color-primary)] mb-2">חסרונות</h4>
                    <ul className="space-y-1.5">
                      {t.cons.map((c, i) => (
                        <li key={i} className="text-sm text-[var(--color-muted)] flex items-start gap-2">
                          <span className="text-[var(--color-muted)] font-black shrink-0">−</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <details className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <summary className="flex min-h-12 cursor-pointer items-center font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] transition">
                    איך בונים: שלבי ביצוע
                  </summary>
                  <ol className="mt-4 space-y-2 list-decimal list-inside text-sm text-[var(--color-muted)]">
                    {t.howToSteps.map((s, i) => (
                      <li key={i}>
                        <strong className="text-[var(--color-ink)]">{s.name}:</strong> {s.text}
                      </li>
                    ))}
                  </ol>
                </details>
              </article>
            </Reveal>
          ))}
        </div>

        <MamadPhoto slug="mamad-walls-cast" className="mx-auto mt-10 max-w-2xl" />
        <div className="mt-10 text-center">
          <p className="text-[var(--color-muted)] mb-4">
            מתלבטים איזה סוג מתאים לבית שלכם? התחילו במה שאפשר לבנות.
          </p>
          <a
            href="#lead"
            className="inline-flex items-center justify-center bg-[var(--color-primary)] text-white font-extrabold px-7 py-3.5 rounded-xl hover:brightness-110 transition"
          >
            לבדיקת היתכנות
          </a>
        </div>
      </Section>

      <Section tone="soft">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-sm font-extrabold text-[var(--color-accent-text)] mb-3">
            מתלבטים
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-4">
            ממ״ד צמוד לבית או ממ״ד חיצוני בחצר?
          </h2>
          <p className="text-[var(--color-muted)] mb-6">
            השוואה מלאה: עלות, זמן, תכנון ורמת הגנה. נעזור לכם להחליט מה נכון לבית שלכם.
          </p>
          <Link
            href="/compare/mamad-tzamud-vs-hitzoni"
            className="inline-flex items-center justify-center bg-[var(--color-primary)] text-white font-extrabold px-7 py-3.5 rounded-xl hover:brightness-110 transition"
          >
            להשוואה המלאה: ממ״ד צמוד מול חיצוני ←
          </Link>
        </div>
      </Section>

      <Section tone="white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="text-sm font-extrabold text-[var(--color-accent-text)] mb-3">
              מדריכים מפורטים
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              מדריכי ממ״ד מפורטים: לפי סוג הבית
            </h2>
            <p className="text-base text-[var(--color-muted)] max-w-3xl mx-auto leading-8">
              לכל סוג בית יש שיקולים ייחודיים: היתכנות, אישורים, ועלויות. בחרו את המסלול שמתאים לבית שלכם.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <Link
              href="/memad/bayit-prati"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד לבית פרטי
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                ארבעה סוגי ממ״ד לבית פרטי, מחירון 160-280 אלף ש&ldquo;ח, ומסלול הפטור.
              </p>
            </Link>
            <Link
              href="/memad/dira-bekoma"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד בדירה בקומה
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                שלושה פתרונות בדירה, אישורים נדרשים, וההשפעה על המבנה הקיים.
              </p>
            </Link>
            <Link
              href="/memad/binyan-meshutaf"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד בבניין משותף
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                ממ״ד דירתי לעומת משותף, חלוקת עלויות, הסכמת דיירים, ומימון.
              </p>
            </Link>
            <Link
              href="/memad/binyan-yashan"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד לבניין ישן
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                ארבעה פתרונות לבניין מלפני 1992: ממ״ד תקני, שיפור מיגון, יביל, או התחדשות עירונית.
              </p>
            </Link>
            <Link
              href="/memad/koma-elyona"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד בקומה עליונה
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                ממ״ד על הגג ובפנטהאוז: חיזוק מבנה, משאבת בטון, ולוגיסטיקה בגובה.
              </p>
            </Link>
            <Link
              href="/memad/tat-karkai"
              className="block p-5 bg-white border border-[var(--color-border)] rounded-2xl hover:border-[var(--color-accent-dark)] hover:shadow-[var(--shadow-card)] transition"
            >
              <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-2">
                ממ״ד תת-קרקעי
              </h3>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">
                ממ״ד במרתף או תת-קרקעי: רמת הגנה גבוהה, שיקולי מי תהום, ואיטום.
              </p>
            </Link>
          </div>
        </div>
      </Section>

      <RelatedLinks
        seed="services/building-mamad"
        targets={[
          "mamad-cost",
          "mamad-process",
          "home-front-command-approval",
          "choosing-mamad-contractor",
          "compare-tzamud",
          "areas",
        ]}
      />
    </ServicePageLayout>
  );
}
