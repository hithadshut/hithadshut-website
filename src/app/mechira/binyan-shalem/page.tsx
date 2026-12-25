import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import SellerLeadForm from "@/components/SellerLeadForm";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import AboutBuyer from "@/components/AboutBuyer";
import { buildMetadata } from "@/lib/metadata";
import WithRail from "@/components/WithRail";

const PATH = "/mechira/binyan-shalem";
const TITLE = "איך למכור בניין שלם: מי קונה ומה קובע את השווי 2026";
const DESCRIPTION =
  "מוכרים בניין שלם בבעלות אחת? מה צריך להכין (נסח, זכויות בנייה, היתרים), מה משפיע על השווי, ומי קונה בניינים שלמים בישראל במסלול ישיר. מדריך 2026.";
const PUBLISHED_DATE = "2026-07-21";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מי קונה בניין שלם בישראל?",
    a: "בעיקר שלושה סוגי קונים: חברות רכישה ישירה שמתמחות בנכסים גדולים, משקיעים פרטיים וקרנות נדל״ן, ויזמים שמתעניינים בפוטנציאל הבנייה של המגרש. בהתחדשות בינוי ויזמות רוכשים בניינים שלמים במסלול ישיר, וגם עובדים מול משקיעים המתעניינים בנכסים כאלה, בפריסה ארצית.",
  },
  {
    q: "מה ההבדל בין מכירת בניין שלם למכירת דירה בודדת בבניין?",
    a: "מכירת בניין שלם היא עסקה אחת על נכס שלם בבעלות אחת, לרוב עם בעל אחד או קבוצת בעלים משותפים שמוכרים יחד. מכירת דירה בודדת היא עסקה על יחידת קניין רשומה בנפרד, בבניין שבו לכל דירה בעלים אחר. הבדיקות המשפטיות שונות: בבניין שלם בודקים את מלוא זכויות הבנייה שלא נוצלו על המגרש כולו, ובדירה בודדת בודקים בעיקר את הרישום הספציפי של אותה יחידה.",
  },
  {
    q: "מה קובע את השווי של בניין שלם?",
    a: "ארבעה גורמים מרכזיים: מיקום הבניין ורמת הביקוש באזור, זכויות הבנייה שנותרו לניצול מעבר למה שכבר נבנה, מצבו הפיזי של המבנה, וייעוד הקרקע בתוכנית המתאר. אין טווח אחיד שמתאים לכל בניין, כי הגורמים האלה משתנים מאוד בין עיר לעיר ובין רחוב לרחוב. הערכת שווי מקצועית שבודקת את ארבעת הגורמים ביחד היא הדרך הנכונה לקבל תמונה ריאלית.",
  },
  {
    q: "אפשר למכור בניין שלם בלי תיווך?",
    a: "כן. אפשר למכור ישירות לקונה. כשאנחנו הקונים אין עמלת תיווך, ואנחנו הצד השני בעסקה, ולכן כדאי שעורך דין ושמאי מטעמכם יבדקו את המחיר. כשהבניין נמכר דרכנו לקונה אחר, העמלה נקבעת בהסכם כתוב לפני שמתחילים.",
  },
  {
    q: "כמה זמן לוקחת מכירת בניין שלם?",
    a: "אין לוח זמנים אחיד. עסקה שבה כל המסמכים מסודרים (נסח טאבו נקי, זכויות בנייה מבוררות, ללא חריגות בנייה) יכולה להתקדם מהר יחסית מרגע הסכמה על מחיר. עסקה שבה יש צורך להסדיר רישום, לפתור חריגות, או לחכות לאישור רשות מקומית, נמשכת זמן רב יותר. בדיקת מסמכים מוקדמת מקצרת את התהליך משמעותית.",
  },
  {
    q: "מי משלם מס שבח במכירת בניין שלם?",
    a: "ככלל, המוכר חייב במס שבח על עסקת המכירה, בכפוף לחישוב שווי הרכישה מול שווי המכירה ולפטורים הרלוונטיים, אם קיימים. חישוב המס בבניין שלם עשוי להיות מורכב יותר מדירה בודדת, בעיקר אם חלק מהזכויות במגרש נרכשו במועדים שונים. מומלץ להתייעץ עם רואה חשבון או עורך דין מיסוי מקרקעין לפני קביעת מחיר סופי.",
  },
  {
    q: "אפשר למכור בניין שלם ולהמשיך לגור בו?",
    a: "במקרים מסוימים אפשר לסגור עסקת מכר הכוללת הסכם שכירות חוזרת, שבו המוכר או בן משפחה ממשיך לגור ביחידה מסוימת בבניין בשכירות מוסכמת לתקופה שנקבעת בחוזה. זה עניין חוזי שמשתנה ממקרה למקרה, ולא כל קונה מוכן להציע הסדר כזה. חשוב ליווי של עורך דין מקרקעין שמנסח את התנאים לפני חתימה.",
  },
  {
    q: "מה קורה אם יש כמה בעלים משותפים לאותו בניין?",
    a: "כל בעלי הזכויות הרשומים בנסח נדרשים לחתום על חוזה המכר, שכן כל אחד מהם בעלים חלקי של הנכס. אם חלק מהבעלים אינם מעוניינים למכור, האפשרויות הן הסכם בין הבעלים המשותפים, מכירת החלק היחסי בלבד (מורכב יותר לקונה), או הליך פירוק שיתוף בבית המשפט. מומלץ לבדוק את כל האפשרויות עם עורך דין לפני תחילת מגעים עם קונה.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline={TITLE}
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מכירת בניין, נחלה או קרקע", url: "/mechira" },
          { name: "מכירת בניין שלם", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מכירת נכסים גדולים · בניין שלם"
        title="איך למכור בניין שלם: מי קונה ומה קובע את השווי"
        subtitle="מדריך 2026 לבעלי בניין שלם, ליורשים, ולבעלים בני 60 ומעלה ששוקלים למכור: מה צריך להכין, מה משפיע על השווי, ואיך עובד תהליך מול קונה ישיר."
        crumbs={[
          { name: "מכירת בניין, נחלה או קרקע", href: "/mechira" },
          { name: "מכירת בניין שלם", href: PATH },
        ]}
      />

      <WithRail path="/mechira/binyan-shalem">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>

              <div
                className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--color-soft)] p-6 md:p-7 mb-6"
                aria-labelledby="bekitzur-binyan"
              >
                <h2 id="bekitzur-binyan" className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-3">
                  בקצרה
                </h2>
                <p className="text-base text-[var(--color-ink)] leading-8 mb-0">
                  מכירת בניין שלם היא עסקת מקרקעין על נכס בבעלות אחת, ולא מכירת דירה בודדת בבניין
                  משותף. שווי הבניין נקבע לפי מיקום, זכויות בנייה שנותרו, מצב פיזי, וייעוד הקרקע.
                  קונים אופייניים הם חברות רכישה ישירה, משקיעים ויזמים. לפני פנייה לכל קונה כדאי
                  להכין נסח טאבו עדכני ובדיקת זכויות בנייה, כדי שהמחיר שיוצע יהיה מבוסס על מידע
                  מלא.
                </p>
              </div>

              <p className="text-base text-[var(--color-ink)] leading-8">
                מדריך זה עוסק במכירת בניין שלם בבעלות אחת, לא במכירת דירה בודדת. אם אתם מוכרים
                דירה בבניין עם פוטנציאל התחדשות עירונית, המדריך המתאים הוא{" "}
                <Link
                  href="/pinui-binui/mechirat-dira"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת דירה לפני פינוי בינוי
                </Link>
                . אם מדובר במשק חקלאי במושב, המדריך המתאים הוא{" "}
                <Link
                  href="/mechira/nachla"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת נחלה
                </Link>
                . לרשימה מלאה של המסלולים ראו את{" "}
                <Link
                  href="/mechira"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת בניין, נחלה או קרקע
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="lemi-mateim" title="למי מיועד המדריך הזה">
              <p>
                המדריך מיועד לבעלי בניין שלם, בין אם מדובר בבניין מגורים, בניין מסחרי, או בניין
                מעורב, שמחזיקים בבעלות מלאה או משותפת (יחד עם קרובי משפחה או שותפים) ושוקלים
                למכור אותו כיחידה אחת. הוא מיועד גם ליורשים שקיבלו בניין שלם בירושה, ולבעלים בני
                60 ומעלה ששוקלים למכור כדי לממן מעבר לדיור מוגן או כדי לפשט את ניהול הנכסים
                המשפחתיים.
              </p>
              <p>
                המדריך אינו עוסק במכירת דירה בודדת בבניין שבו לכל דירה בעלים נפרד, גם אם הבניין
                ישן ובעל פוטנציאל התחדשות עירונית. לאותו מצב מיועדים המדריכים על{" "}
                <Link
                  href="/pinui-binui/mechirat-dira"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת דירה לפני פינוי בינוי
                </Link>{" "}
                ו
                <Link
                  href="/pinui-binui/yorshim-mechira"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת דירת ירושה בפינוי בינוי
                </Link>
                .
              </p>
              <p>
                המדריך גם אינו עוסק בבניין שהופרד רישומית ליחידות נפרדות בבעלות שונה, כמו בית
                משותף רגיל. במקרה כזה כל דירה נמכרת בנפרד, לפי הרישום הספציפי שלה, לא כבניין אחד.
                ההבחנה הזו חשובה כי היא משנה מהותית את הבדיקות הנדרשות ואת סוג הקונה הרלוונטי.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="mi-koneh" title="מי בפועל קונה בניין שלם">
              <p>
                שלושה סוגי קונים חוזרים בעסקאות בניין שלם, וההבדל ביניהם משפיע על מהירות העסקה
                ועל סוג הבדיקות שהקונה ידרוש. חברות רכישה ישירה, כמו התחדשות בינוי ויזמות, בודקות
                את הנכס ונותנות הצעה מהירה יחסית, לרוב בלי תלות בגורם מימון חיצוני. משקיעים
                פרטיים וקרנות נדל״ן מתמקדים בעיקר בבניינים מניבים, שבהם יש כבר הכנסה משכירות, ובודקים
                את הנכס גם לפי התשואה השנתית שלו, לא רק לפי מ״ר. יזמים מתעניינים בעיקר בזכויות
                הבנייה שנותרו לניצול, ולעיתים מוכנים לשלם יותר עבור בניין ישן עם פוטנציאל בנייה
                גדול, גם אם מצבו הפיזי דורש השקעה. מה אנחנו מבקשים מיזם לפני שהוא מקבל פרטים על
                הבניין כתוב{" "}
                <Link
                  href="/yazamim"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  בעמוד ליזמים
                </Link>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hachana" title="מה צריך להכין למכירה">
              <p>
                לפני פנייה לכל קונה, שישה מסמכים וסוגי בדיקה נדרשים כדי שהצעת מחיר תהיה מבוססת
                על מידע מלא, ולא על הערכה גסה.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">נסח טאבו עדכני.</strong> מציג את
                  הבעלות הרשומה, שעבודים, עיקולים, והערות אזהרה שקיימות על הנכס. נסח ישן עלול
                  להחמיץ שינויים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">זכויות בנייה מול תב״ע.</strong>{" "}
                  בדיקה כמה מתוך זכויות הבנייה המותרות על המגרש כבר נוצלו בבניין הקיים, וכמה
                  נותרו לניצול עתידי. זה אחד הגורמים המשמעותיים ביותר בשווי הנכס לקונה שמתכנן
                  בנייה נוספת.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">היתרי בנייה ותוספות.</strong>{" "}
                  וידוא שכל תוספת בנייה קיימת בפועל מגובה בהיתר, וזיהוי חריגות בנייה אם יש. חריגה
                  לא מוסדרת עלולה לעכב עסקה או להשפיע על המחיר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">טופס 4 (תעודת גמר) לבניין הקיים.</strong>{" "}
                  קונה רציני בודק שהבנוי בפועל קיבל את כל האישורים הנדרשים לאכלוס. בניין בלי טופס
                  4 מלא, או עם תוספות שלא נכללות בו, נחשב בדרך כלל לעסקה מורכבת יותר, וזה משפיע
                  גם על קצב המכירה וגם על המחיר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מיפוי דיירים או שוכרים קיימים.</strong>{" "}
                  אם בבניין מתגוררים שוכרים בחוזי שכירות פעילים, יש לרכז את כל החוזים והתנאים
                  שלהם מראש. קונה צריך לדעת בדיוק מה הוא יורש מבחינת התחייבויות קיימות כלפי
                  דיירים, לא לגלות זאת אחרי החתימה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מצב פיזי של המבנה.</strong>{" "}
                  חוות דעת הנדסית על מצב השלד, המערכות, וגיל הבניין, במיוחד אם הקונה שוקל בנייה
                  נוספת או שדרוג משמעותי.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="shavi" title="מה קובע את השווי">
              <p>
                אין נוסחה אחידה או טווח מחיר גורף שמתאים לכל בניין שלם, כי ההבדלים בין נכסים
                גדולים. במקום זה, שישה גורמים משפיעים ביחד על השווי, וכל אחד מהם צריך להיבדק
                לגופו.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מיקום ורמת ביקוש.</strong> עיר,
                  שכונה, וקרבה לתחבורה ציבורית ולמוקדי תעסוקה משפיעים ישירות על הביקוש מצד קונים
                  ויזמים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">זכויות בנייה שנותרו.</strong> ככל
                  שנותר יותר פוטנציאל בנייה שלא נוצל, כך גדל העניין של קונים שמתכננים להרחיב או
                  לבנות מחדש.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מצב פיזי.</strong> בניין שדורש
                  שיפוץ נרחב או חיזוק קונסטרוקטיבי נמכר במחיר שמשקף את עלות ההשקעה הצפויה לקונה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ייעוד הקרקע בתוכנית המתאר.</strong>{" "}
                  ייעוד למגורים, למסחר, או ייעוד מעורב, וכל שינוי ייעוד עתידי צפוי, משפיעים על
                  הפוטנציאל הכלכלי של הנכס.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הכנסה משכירות, אם קיימת.</strong>{" "}
                  בבניין שכבר מניב שכר דירה מדיירים קיימים, משקיעים ומוסדות משתמשים בשיטת היוון
                  תשואה: חישוב שווי לפי ההכנסה השנתית מהנכס, לצד שיטת ההשוואה למ״ר. זו שיטת הערכה
                  שונה מהותית מזו שמקובלת בדירת מגורים בודדת, ולכן היא רלוונטית בעיקר לבניין מניב.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פוטנציאל התחדשות עירונית.</strong>{" "}
                  בניין ישן באזור שמתאים לתמ״א 38 או לפינוי בינוי (כחלק ממתחם) עשוי להיות שווה
                  יותר בעיני יזם, גם אם מצבו הפיזי דורש השקעה, בזכות הפוטנציאל התכנוני הנוסף.
                </li>
              </ol>
              <p>
                הערכת שווי מקצועית שבוחנת את כל הגורמים ביחד, ולא רק את מחיר המ״ר הממוצע
                באזור, נותנת תמונה ריאלית יותר מהערכה גסה. קונה רציני יבקש לראות את המסמכים
                שפורטו למעלה לפני שיציע מחיר סופי.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="mehira-mehira" title="מכירה מהירה מול שוק פתוח">
              <p>
                יש שני מסלולים עיקריים למכירת בניין שלם, וההבדל ביניהם הוא בעיקר איזון בין
                מהירות לוודאות, מול פוטנציאל למחיר גבוה יותר. מכירה ישירה לקונה שרוכש במסלול
                ישיר, בלי תהליך שיווק ארוך, יכולה להתקדם מהר יותר ברגע שהמסמכים מוכנים, אך המחיר
                הסופי משקף את הוודאות והמהירות. חשיפה בשוק הפתוח, מול מספר קונים פוטנציאליים,
                עשויה להניב מחיר גבוה יותר, אך דורשת זמן, שיווק, וניהול מספר מגעים במקביל.
              </p>
              <p>
                הבחירה בין השתיים תלויה בנסיבות המוכר: מוכר שצריך ודאות ומהירות (למשל לצורך מימון
                דיור מוגן או חלוקת עיזבון בין יורשים) עשוי להעדיף מכירה ישירה. מוכר שאין לו לחץ
                זמן עשוי להעדיף לבחון גם את השוק הפתוח לפני החלטה.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="מכירה ישירה מול חשיפה בשוק הפתוח"
                columns={[
                  { key: "zman", header: "משך זמן" },
                  { key: "vadaut", header: "רמת ודאות" },
                  { key: "matai", header: "מתי מתאים" },
                ]}
                rows={[
                  {
                    label: "מכירה ישירה לקונה קבוע",
                    cells: {
                      zman: "קצר יחסית, תלוי במוכנות המסמכים",
                      vadaut: "גבוהה, פחות תלוי במספר גורמים",
                      matai: "צורך במימון מהיר, חלוקת עיזבון, או העדפה לפשטות",
                    },
                  },
                  {
                    label: "חשיפה בשוק הפתוח",
                    cells: {
                      zman: "ארוך יותר, כולל שיווק ומספר מגעים",
                      vadaut: "נמוכה יותר עד לסגירת עסקה",
                      matai: "אין לחץ זמן, ורצון לבחון מספר הצעות מתחרות",
                    },
                  },
                ]}
                footnote="הטבלה מציגה שיקולים כלליים. משך הזמן והמחיר הסופי תלויים בנכס הספציפי ובתנאי השוק המקומיים."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="leaseback" title="מכירה עם המשך מגורים">
              <p>
                אם בבניין מתגורר המוכר עצמו או בן משפחה, וקיים צורך להמשיך ולגור בו לתקופה מסוימת
                אחרי המכירה, ניתן במקרים מסוימים לסגור עסקה הכוללת הסכם שכירות חוזרת: המוכר או בן
                המשפחה ממשיך לגור ביחידה הרלוונטית בבניין בשכירות מוסכמת, לתקופה שנקבעת בחוזה.
                תנאי ההסכם, כולל גובה השכירות ומשך התקופה, הם עניין חוזי שמשתנה ממקרה למקרה, ולא
                כל קונה מוכן להציע הסדר כזה. אם זה שיקול חשוב, כדאי להעלות אותו כבר בשלב המשא
                ומתן הראשוני, בליווי עורך דין מקרקעין.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="tzaadim" title="צעדים מעשיים לפני פנייה לקונה">
              <p>
                סדר פעולות מומלץ לבעל בניין שמתחיל לשקול מכירה, עוד לפני יצירת קשר עם קונה
                פוטנציאלי.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">הפקת נסח טאבו עדכני.</strong>{" "}
                  בדיקת הבעלות הרשומה, שעבודים, עיקולים והערות אזהרה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בירור זכויות בנייה מול הוועדה המקומית.</strong>{" "}
                  כמה מהזכויות המותרות לפי התב״ע כבר נוצלו, וכמה נותרו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בדיקת היתרים קיימים מול הבנוי בפועל.</strong>{" "}
                  איתור חריגות בנייה לא מוסדרות, אם יש, לפני שקונה מגלה אותן בעצמו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חוות דעת הנדסית על מצב המבנה.</strong>{" "}
                  תמונת מצב עדכנית של השלד והמערכות, במיוחד בבניינים ותיקים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">התייעצות עם רואה חשבון מיסוי מקרקעין.</strong>{" "}
                  הבנת חבות מס השבח הצפויה לפני קביעת מחיר, לא אחריה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">קבלת הערכה ראשונית לשווי.</strong>{" "}
                  פנייה לגורם שרוכש בניינים שלמים לקבלת הערכה, בלי התחייבות להמשך.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="tahalich" title="תהליך מול קונה ישיר">
              <p>
                מכירה ישירה לקונה שרוכש בניינים במסלול קבוע מתנהלת בדרך כלל בסדר הבא: פנייה
                ראשונית ומסירת פרטי בסיס על הנכס, קבלת הערכה ראשונית לשווי, מסירת המסמכים
                המפורטים (נסח, זכויות בנייה, היתרים), סיור בנכס, הצעת מחיר סופית, ולבסוף חתימה
                על זיכרון דברים או חוזה מכר מול עורכי דין של שני הצדדים. שלב הבדיקות המשפטיות
                (Due Diligence) מצד הקונה מתבצע לרוב לפני החתימה הסופית, ומשך הזמן הכולל תלוי
                במידה רבה בכמה מסודרים המסמכים מבעוד מועד.
              </p>
              <p>
                חשוב להדגיש: קבלת הערכה ראשונית אינה מחייבת המשך תהליך. מוכר יכול לבקש הערכה,
                לבחון אותה בלי לחץ, ולהחליט בהמשך אם להתקדם.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="taoyot" title="טעויות נפוצות שעולות למוכרי בניין שלם">
              <p>
                חמש טעויות שחוזרות אצל מוכרים שממהרים לתמחר בניין שלם בלי בדיקה מספקת.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">תמחור לפי מ״ר בנוי בלבד.</strong>{" "}
                  מתעלם מזכויות בנייה שלא נוצלו, שלעיתים שוות יותר מהמבנה הקיים עצמו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">אי-בדיקת חריגות בנייה מראש.</strong>{" "}
                  חריגה שמתגלה בשלב מאוחר עלולה לעכב עסקה או להוריד את המחיר המוסכם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הסתמכות על שמאות אחת בלבד.</strong>{" "}
                  הערכת שווי נוספת ובלתי תלויה נותנת בסיס איתן יותר למשא ומתן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בירור חבות המס רק אחרי סגירת מחיר.</strong>{" "}
                  חישוב מס שבח על בניין שלם עשוי להיות מורכב, וכדאי להכיר אותו לפני קביעת הסכום הסופי,
                  לא אחריו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מכירה ללא ליווי עורך דין מקרקעין.</strong>{" "}
                  עסקה על נכס בהיקף כזה מצריכה בדיקה משפטית מלאה של הרישום, הזכויות וההיתרים לפני
                  חתימה, לא רק אחריה.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="matai-lo" title="מתי עדיף לא למכור עדיין">
              <p>
                מכירה מהירה אינה תמיד הבחירה הנכונה. שלושה מצבים שבהם כדאי לעצור ולבדוק לעומק
                לפני שממשיכים.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">זכויות בנייה שלא מוצו.</strong> אם
                  נותר פוטנציאל בנייה משמעותי שלא נבדק, ייתכן שהערכת שווי ראשונית לא משקפת את
                  השווי המלא. בדיקה נוספת לפני מכירה יכולה לשנות את התמונה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חריגות בנייה לא מוסדרות.</strong>{" "}
                  מכירה במצב כזה עלולה להוריד את המחיר או לעכב את העסקה. הסדרה מראש, גם אם היא
                  לוקחת זמן, עשויה להשתלם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">אין לחץ זמן אמיתי.</strong> אם
                  המכירה אינה נדרשת בטווח הקרוב, שווה לבחון גם את השוק הפתוח, ולא רק מסלול מכירה
                  ישירה, לפני קבלת החלטה סופית.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="misui" title="מיסוי המכירה">
              <p>
                ככלל, המוכר חייב במס שבח על עסקת מכירת בניין, בכפוף לחישוב שווי הרכישה מול שווי
                המכירה, ולפטורים הרלוונטיים אם קיימים. חישוב שווי הרכישה של בניין שלם עשוי להיות
                מורכב יותר מדירה בודדת, בייחוד אם חלקים שונים במגרש או תוספות בנייה נרכשו או
                נבנו במועדים שונים. מומלץ להתייעץ עם רואה חשבון או עורך דין מיסוי מקרקעין לפני
                קביעת מחיר סופי, כדי להבין את חבות המס הצפויה מראש ולא רק אחרי החתימה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <AboutBuyer variant="compact" />
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock publishedDate={PUBLISHED_DATE} modifiedDate={MODIFIED_DATE} />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              שוקלים למכור בניין שלם?
            </h2>
            <p className="text-base text-[var(--color-ink)] leading-8 mb-6">
              בהתחדשות בינוי ויזמות רוכשים בניינים שלמים במסלול ישיר, וגם עובדים מול משקיעים
              המתעניינים בנכסים כאלה. השאירו פרטים ונחזור אליכם עם הערכה ראשונית, ללא עלות
              וללא התחייבות.
            </p>
          </div>
          <SellerLeadForm defaultPropertyType="בניין שלם" pageContext="mechira-binyan-shalem" />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="mechira/binyan-shalem"
        targets={[
          "mechira-hub",
          "mechira-nachla",
          "mechira-karka-im-heter",
          "mechira-yerusha",
          "pinui-binui-mechirat-dira",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על מכירת בניין שלם"
        tone="soft"
        includeSchema
      />
    </>
  );
}
