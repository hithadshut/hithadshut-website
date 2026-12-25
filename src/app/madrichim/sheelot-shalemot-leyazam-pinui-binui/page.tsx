import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import RevenueNote from "@/components/RevenueNote";
import InlineLeadForm from "@/components/InlineLeadForm";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/madrichim/sheelot-shalemot-leyazam-pinui-binui";
const TITLE = "25 שאלות שלמות ליזם פינוי בינוי 2026";
const DESCRIPTION =
  "25 שאלות ליזם פינוי בינוי בחמישה נושאים: החברה, הכסף, הביצוע, ההסכם והקשר עם הדיירים. איזה מסמך לבקש עם כל תשובה, ומתי כדאי לעצור ולבדוק.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל בין רשימת 10 שאלות ליזם לבין רשימת 25 שאלות?",
    a: "רשימת 10 השאלות מתאימה לפגישה הראשונה. היא בודקת אם יש טעם להמשיך: מה היזם מסר, מי מממן אותו ואיזו ערבות הוא נותן. רשימת 25 השאלות מתאימה לשלב שבו נשארו מעט מועמדים, ורוצים לבדוק כל אחד מהם לעומק. היא מחולקת לחמישה נושאים: החברה, הכסף, הביצוע, ההסכם והקשר עם הדיירים. מתחילים בקצרה, ועוברים למלאה לפני שבוחרים.",
  },
  {
    q: "האם יזם יענה לכל 25 השאלות?",
    a: "לא בטוח, ולא חייבים לקבל הכול באותו יום. שלחו את הרשימה בכתב, ובקשו ליד כל תשובה את המסמך שתומך בה. אם היזם מעדיף למסור מידע עסקי רק לעורך הדין או לשמאי של הדיירים, אפשר לסכם על זה. על ניסיון, ערבויות, מועדים ואיחור צריכה להיות תשובה שכל בעלי הדירות יכולים לקרוא.",
  },
  {
    q: "כמה זמן לוקח לבדוק את התשובות?",
    a: "אין זמן קבוע. זה תלוי במספר היזמים ובמסמכים שחסרים. חלקו את העבודה: חבר נציגות אחד מחפש ברשות התאגידים, אחר מדבר עם דיירים בפרויקט שנמסר, ועורך הדין והשמאי קוראים את נוסח הערבות ואת הדוח הכלכלי. קבעו מראש תאריך לפגישת סיכום. אל תקצרו את הבדיקה רק כי היזם מבקש לחתום השבוע.",
  },
  {
    q: "אילו דגלים אדומים הכי חשובים בתשובות?",
    a: "ארבעה: אין מידע על המימון, אין בניין שכבר נמסר, מבטיחים לוח זמנים קצר מאוד בלי תוכנית מאושרת, או שלא מוכנים לשנות אף סעיף בהסכם. שימו לב גם לערבות אישית במקום ערבות של בנק או של חברת ביטוח. סימן אחד מצדיק שאלה בכתב. שניים מצדיקים לעצור ולהביא הצעה מיזם נוסף.",
  },
  {
    q: "מה לעשות אם יזם נותן תשובה חלקית?",
    a: "רשמו מה נענה ומה חסר, ושלחו ליזם את החלק החסר בכתב, עם תאריך לתשובה. אם הוא מסביר שהמידע רגיש, הציעו שימסור אותו רק לעורך הדין או לשמאי של הדיירים. אם גם אחרי פנייה נוספת אין תשובה, אל תשלימו אותה בעצמכם. כתבו בטבלה ״לא נענה״, והביאו את זה לאסיפה לפני שבוחרים.",
  },
  {
    q: "האם נדרשת אסיפת דיירים לאישור התשובות?",
    a: "כדאי לכנס אסיפה לפני שבוחרים. הנציגות מציגה את התשובות בטבלה אחת, ועורך הדין מסביר מה חסר. האסיפה לא חותמת במקום אף אחד, וכל בעל דירה מחליט וחותם בעצמו. כדי לתבוע מי שמסרב צריך בעלים של שני שלישים מהדירות במתחם, של 60% מהדירות בכל בניין, ויותר ממחצית הרכוש המשותף בכל בניין.",
  },
  {
    q: "האם אפשר להחליף יזם אחרי שחתמו על מזכר הבנות (MOU)?",
    a: "זה תלוי במה שכתוב במזכר. לפני שחותמים, בקשו מעורך הדין של הדיירים לבדוק ארבעה דברים: האם המזכר מחייב, כמה זמן אסור לכם לדבר עם יזם אחר, מה מבטל אותו, והאם נרשמת בגללו הערת אזהרה בטאבו. אם כבר חתמתם, אספו את המסמך ואת ההתכתבות, ומומלץ להתייעץ עם עו״ד מקרקעין לפני שחותמים עם יזם אחר.",
  },
  {
    q: "הנציגות לא מצליחה לעבור על 25 שאלות. מה עושים?",
    a: "מחלקים. כל חבר נציגות לוקח נושא אחד מתוך החמישה, אוסף את המסמכים ומסכם אותם בדף אחד. את השאלות על הכסף ועל ההסכם תנו לשמאי ולעורך הדין של הדיירים. הדיירים בוחרים אותם, וכדאי לכתוב בהסכם שהיזם משלם את שכרם. אם גם זה יותר מדי, התחילו ברשימת 10 השאלות והרחיבו רק מול היזם המועדף.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="25 שאלות שלמות ליזם פינוי בינוי 2026"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "25 שאלות שלמות ליזם", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · בדיקת נאותות"
        title="25 שאלות שלמות ליזם פינוי בינוי 2026"
        subtitle="רשימה לבדיקה מעמיקה: 5 נושאים, 25 שאלות, איזה מסמך לבקש עם כל תשובה, ומתי כדאי לעצור."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "25 שאלות שלמות ליזם", href: PATH },
        ]}
      />

      {/* UPGRADE 3: Quick Answer block */}
      <WithRail path="/madrichim/sheelot-shalemot-leyazam-pinui-binui">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <div className="rounded-2xl border-2 border-[var(--color-accent)]/30 bg-[var(--color-soft)] p-6 md:p-7 mb-6">
                <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
                  תשובה מהירה
                </div>
                <p className="text-base text-[var(--color-ink)] leading-8 m-0">
                  <strong>בדיקה של יזם פינוי בינוי לפני שבוחרים בו כוללת 25 שאלות בחמישה נושאים:</strong> רקע החברה (5 שאלות), הכסף (5), ניסיון בביצוע (5), תנאי ההסכם (5) והקשר עם הדיירים (5). שולחים את הרשימה בכתב, היזם מצרף מסמכים לתשובות, ועורך הדין והשמאי של הדיירים בודקים אותם. תשובה בלי מסמך נרשמת כפתוחה. קודם בודקים מימון, ערבות וניסיון, ורק אחר כך משווים מטרים.
                </p>
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                הרשימה הזאת מתאימה לשלב שבו נשארו מעט יזמים, ורוצים לבדוק כל אחד מהם לעומק. לפגישה
                הראשונה מספיקות{" "}
                <Link
                  href="/madrichim/10-shealot-le-yazam"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  10 השאלות שכל דייר חייב לשאול יזם
                </Link>
                . איך משווים בין הצעות של כמה יזמים, עם טבלה לדוגמה, מוסבר במדריך על{" "}
                <Link
                  href="/pinui-binui/yazam"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  איך בוחרים יזם פינוי בינוי
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </Section>

        {/* UPGRADE 6: Featured Snippet H2 */}
        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-zo" title="בדיקת נאותות ליזם: חמישה נושאים, ומסמך לכל תשובה">
              <p>
                בדיקת נאותות ליזם פינוי בינוי היא 25 שאלות בכתב על חמישה נושאים: מי החברה, מאיפה הכסף,
                מה כבר נבנה, מה כתוב בהסכם ואיך עובדים עם הדיירים. פגישת היכרות נותנת רושם. הבדיקה
                מבקשת מסמכים: נסח חברה, מכתב מהגוף המלווה, דוח כלכלי, נוסח של ערבות וכתובות של בניינים
                שנמסרו.
              </p>
              <p>
                כדי שאפשר יהיה להשוות, שלחו לכל היזמים את אותה רשימה באותו יום. הכינו טבלה אחת עם שורה
                לכל שאלה ועמודה לכל יזם, וסמנו בה שלושה מצבים: נענה עם מסמך, נענה בלי מסמך, לא נענה.
                התחילו מהשורות שיכולות להפיל את הפרויקט: מימון, ערבות וניסיון. מטרים באים בסוף.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="ktegoria-1" title="נושא 1: רקע החברה (שאלות 1 עד 5)">
              <p>
                חמש שאלות שמבררות מול מי אתם חותמים, ומי אחראי כלפיכם אם משהו משתבש.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מה מספר החברה, ומתי היא הוקמה?</strong> חפשו אותה ב
                  <a
                    href="https://ica.justice.gov.il/GenericCorporarionInfo/SearchCorporation?unit=8"
                    target="_blank"
                    rel="noopener nofollow"
                    className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                  >
                    אתר רשות התאגידים
                  </a>
                  . בדקו שהיא פעילה והאם יש עליה שעבודים. פרויקט נחתם לפעמים מול חברה חדשה שהוקמה רק בשבילו. במקרה כזה דרשו ערבות מחברת האם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי בעלי המניות והמנהלים?</strong> בקשו שמות, ומי מהם מוסמך לחתום בשם החברה. עורך הדין של הדיירים מחפש פסקי דין מול דיירים, קבלנים וספקים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">האם החברה רשומה בפנקס הקבלנים?</strong> השאלה חשובה כשהיזם גם בונה בעצמו. במקרה כזה בדקו שהוא רשום, ושהסיווג שלו מתאים לגודל הפרויקט. אם קבלן אחר יבנה, שאלו עליו את אותה שאלה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כמה פרויקטי פינוי בינוי החברה מסרה?</strong> בקשו כתובות של בניינים שכבר גרים בהם. פרויקט בתכנון הוא לא ניסיון במסירה. לכו לראות לפחות בניין אחד, ודברו עם מי שגר בו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי עוד שותף בעסקה, ומי מקבל עמלה?</strong> בקשו רשימה של שותפים, משקיעים, מארגנים ומתווכים, ומה כל אחד מהם מקבל. שאלו מי מהם חותם על ההסכם. גם הסכם צדדי עם דייר או עם חבר נציגות צריך להיות גלוי לכולם.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ktegoria-2" title="נושא 2: הכסף (שאלות 6 עד 10)">
              <p>
                חמש שאלות על הכסף. אם היזם נעצר אחרי ההריסה, אין לכם דירה ישנה לחזור אליה, ולכן
                התשובות כאן חשובות יותר מעוד כמה מטרים.
              </p>
              <ol start={6} className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">האם תוכלו להציג דוח כספי אחרון?</strong> בקשו דוח מבוקר, או אישור של רואה חשבון על ההון העצמי. תנו לשמאי או לרואה חשבון מטעמכם לקרוא אותו. אם היזם מבקש סודיות, אפשר לסכם שרק הם יראו את הדוח.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי ילווה את הפרויקט בכסף?</strong> בקשו שם של בנק או של חברת ביטוח, ומכתב עדכני ממנו. ״יש לנו מימון״ היא לא תשובה. שאלו מה הגוף המלווה דורש לפני שהוא נכנס לפרויקט.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כמה הון עצמי יהיה בפרויקט, ומאיפה הוא מגיע?</strong> בקשו לראות את הסכום בדוח הכלכלי, ולא רק לשמוע אותו. שאלו אם יש הלוואות נוספות ומי נתן אותן. את השאלה אם הסכום מתאים לפרויקט שלכם תנו לשמאי של הדיירים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">אילו ערבויות נקבל, ומתי?</strong> ערבות על שווי הדירה החדשה, שנמסרת לפני הפינוי, ועוד ערבות לשכר הדירה. שאלו מי מוציא אותן, על איזה סכום ועד מתי הן בתוקף. בקשו לקרוא את הנוסח לפני שבוחרים יזם. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/eravut"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    ערבויות בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">האם החברה, או חברה קשורה, הייתה בהליך של חדלות פירעון?</strong> בקשו הצהרה בכתב, ותנו לעורך הדין שלכם לבדוק אותה. אם התשובה היא כן, שאלו מה קרה לדיירים, מי סיים את הבנייה ומה השתנה מאז.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="ktegoria-3" title="נושא 3: ניסיון בביצוע (שאלות 11 עד 15)">
              <p>
                חמש שאלות על מה שכבר נבנה ועל מי שיבנה אצלכם. כאן התשובה הטובה היא כתובת שאפשר לנסוע
                אליה.
              </p>
              <ol start={11} className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">תוכלו לתת פרטי קשר של דיירים בפרויקטים שמסרתם?</strong> בקשו יותר מאיש קשר אחד. דברו עם שני דיירים שגרו שם לפני ההריסה, ושאלו מה היו עושים אחרת בהסכם. אם מקבלים רק שם אחד שהיזם בחר, חפשו דייר נוסף בבניין.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה היה לוח הזמנים בפועל בפרויקטים האחרונים?</strong> בקשו שלושה תאריכים מכל פרויקט: חתימה ראשונה, היתר ומסירה, ומול כל אחד מה הובטח. לפי הערכת שוק התהליך לוקח 7 עד 12 שנים. מי שמבטיח הרבה פחות צריך להראות תוכנית מאושרת. ראו את המדריך על{" "}
                  <Link
                    href="/madrichim/luach-zmanim-pinui-binui-2026"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    לוח זמנים פינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">האם אפשר לבקר באתר בנייה פעיל?</strong> תאמו ביקור עם מלווה מטעם היזם. שאלו את מי שמנהל את האתר באיזה שלב הבנייה, מה היה המועד המקורי ומה גרם לשינוי. אם דוחים אתכם שוב ושוב, בקשו את הסיבה בכתב.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי הקבלן שמבצע את הבנייה בפועל?</strong> בקשו שם, ובדקו בפנקס הקבלנים שהוא רשום ושהסיווג שלו מתאים לגודל הפרויקט. שאלו מה כבר בנה עם היזם הזה, ומה קורה למועדים אם הקבלן מתחלף באמצע.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">איך מטופלים ליקויים אחרי המסירה?</strong> בקשו לראות בהסכם למי פונים, תוך כמה זמן מגיעים ומי משלם. לפני שמקבלים מפתח, שמאי או מהנדס של הדיירים בודק את הדירה מול ההסכם. שאלו דיירים בפרויקט קודם כמה זמן חיכו לתיקון.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ktegoria-4" title="נושא 4: תנאי ההסכם (שאלות 16 עד 20)">
              <p>
                חמש שאלות על מה שייכתב בהסכם. על כל תשובה שאלו באיזה סעיף היא מופיעה, ובקשו
                מעורך הדין שלכם לקרוא אותו.
              </p>
              <ol start={16} className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מה התמורה המוצעת לכל בעל דירה?</strong> במרכז הארץ מקובלת תוספת של 15 עד 35 מ״ר, לרוב עם חניה ומחסן, לפי הערכת שוק. בקשו שטח סופי, שיטת מדידה, קומה וכיוונים. תשלום בכסף נוסף על הדירה הוא חריג ולא כלל. שכר הדירה לתקופת הבנייה צריך סכום, הצמדה וערבות. טווחים לפי אזור במדריך על{" "}
                  <Link
                    href="/pinui-binui/temurot"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    תמורות בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה התנאים לקשישים?</strong> בקשו רשימה כתובה של החלופות לגיל 70 ולגיל 75 לפי חוק פינוי ובינוי, עם השווי של כל אחת, וגם עזרה במעבר. הגיל נקבע לפי היום שבו נחתמה העסקה הראשונה בבניין, ולכן בקשו גם את התאריך הזה בכתב. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/kshishim"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    זכויות קשישים בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה קורה אם אתם מאחרים?</strong> בקשו שכר דירה שממשיך עד המפתח ופיצוי קבוע לכל חודש איחור. בדקו שהערבויות נשארות בתוקף גם בתקופת האיחור, ולא נגמרות במועד המסירה המקורי.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה קורה אם אין הרוב הנדרש?</strong> בקשו מועד שעד אליו צריך להיאסף הרוב, ומה מתבטל אם הוא לא נאסף. שאלו גם מה קורה להערת האזהרה שנרשמה בטאבו. גם בחוק יש מועדים: אם היזם לא חתם עם מחצית מבעלי הדירות בבניין בתוך שנתיים מהעסקה הראשונה, רוב בעלי הדירות בבניין רשאים להחליט על ביטול. במתחמים מסוימים המועד ארוך יותר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">האם אפשר לשנות סעיפים בהסכם?</strong> שלחו רשימת תיקונים מעורך הדין שלכם ובקשו תשובה לכל סעיף. דרשו שכל שינוי בין הגרסאות יסומן. אם סעיף נשאר כמו שהיה, בקשו הסבר בכתב למה.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="ktegoria-5" title="נושא 5: הקשר עם הדיירים (שאלות 21 עד 25)">
              <p>
                חמש שאלות על הקשר עם היזם לאורך שנים. את התשובות כדאי להכניס להסכם או לנספח שלו.
              </p>
              <ol start={21} className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מי איש הקשר שלנו לאורך הפרויקט?</strong> בקשו שם וטלפון של אדם אחד, ומה הוא ניהל לפני כן. שאלו מי מחליף אותו אם הוא עוזב, ואיך תדעו על כך.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כל כמה זמן נפגשים עם הנציגות?</strong> קבעו קצב מראש, ומה גורם לפגישה נוספת, למשל דחייה של מועד. בקשו סיכום כתוב אחרי כל פגישה, שנשלח לכל בעלי הדירות.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">איך נדע מה התקדם?</strong> בקשו עדכון כתוב קבוע עם שלושה דברים: מה הוגש, מה אושר ומה נדחה. שאלו איפה אפשר לראות את התוכנית, את ההיתר ואת ההסכם בכל רגע.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה עושים כשיש מחלוקת בין דיירים?</strong> המחלוקת היא של הדיירים, והיזם לא צריך להכריע בה. בקשו שהטבות לדייר אחד יהיו גלויות לכולם, ושפניות לדייר שלא חתם יהיו מכבדות ובכתב. שאלו אם היזם מוכן לגישור ומי ישלם עליו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה אם בעל דירה רוצה למכור באמצע?</strong> שאלו אם ההסכם מגביל מכירה, ומה הקונה מקבל על עצמו. בקשו שיהיה כתוב בפירוש שהתמורה, הערבויות ושכר הדירה עוברים לקונה.
                </li>
              </ol>
              <p>
                הסבר כללי על התהליך יש בעמוד{" "}
                <a
                  href={SOURCES.pinuiKolzchut.href}
                  target="_blank"
                  rel="noopener nofollow"
                  className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                >
                  פינוי-בינוי באתר כל-זכות
                </a>
                {" "}ועל החוק עצמו בעמוד{" "}
                <a
                  href={SOURCES.pinuiLaw.href}
                  target="_blank"
                  rel="noopener nofollow"
                  className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                >
                  חוק פינוי ובינוי
                </a>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        {/* How to verify the answers */}
        <Section tone="white">
          <Reveal>
            <ContentSection id="dugma" title="איך בודקים את התשובות: ארבעה צעדים">
              <p>
                תשובה של יזם שווה משהו רק אם אפשר לבדוק אותה. אלה ארבע בדיקות שנציגות יכולה להתחיל לבד,
                עוד לפני הפגישה השנייה:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li><strong className="text-[var(--color-primary)]">חיפוש ברשות התאגידים.</strong> האם החברה פעילה, מתי הוקמה והאם יש עליה שעבודים. בודקים את החברה שחותמת על ההסכם, ולא רק את חברת האם.</li>
                <li><strong className="text-[var(--color-primary)]">שיחה עם נציגות של פרויקט שנמסר.</strong> שואלים מתי הובטחה המסירה, מתי היא הייתה, ומי שילם את שכר הדירה אם היה איחור.</li>
                <li><strong className="text-[var(--color-primary)]">אישור מרואה חשבון.</strong> אם היזם לא מוסר דוח כספי, מבקשים אישור של רואה חשבון על ההון העצמי ועל כך שאין בדוחות הערת עסק חי.</li>
                <li><strong className="text-[var(--color-primary)]">מכתב מהבנק המלווה.</strong> האם הבנק מכיר את הפרויקט, ומה התנאים שלו לליווי.</li>
              </ul>
              <p>
                יזם שמסרב לשתיים מהבדיקות האלה הוא לא בהכרח יזם רע, אבל אין לכם איך לדעת. במצב כזה כדאי
                לבקש הצעה נוספת לפני שממשיכים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="dgalim-adumim" title="ארבעה דגלים אדומים, ומה עושים איתם">
              <p>
                אלה ארבע תשובות שאחריהן כדאי לעצור ולברר לפני שממשיכים. הן לא מוכיחות שהיזם בעייתי, אבל
                כל אחת מהן נוגעת בדבר שקשה לתקן אחרי החתימה.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="דגלים אדומים בתשובות יזם"
                columns={[
                  { key: "degel", header: "איך זה נשמע" },
                  { key: "shamash", header: "מה עוד לא ידוע לכם" },
                  { key: "peulah", header: "מה עושים" },
                ]}
                rows={[
                  {
                    label: "אין מידע על הכסף",
                    cells: { degel: "״יש לנו מימון״, בלי שם ובלי מסמך", shamash: "מי ישלם על הבנייה ועל שכר הדירה", peulah: "מבקשים מכתב מהגוף המלווה ואישור רואה חשבון" },
                  },
                  {
                    label: "אין בניין שנמסר",
                    cells: { degel: "הדמיות ורשימה של פרויקטים בתכנון", shamash: "אם היזם יודע להגיע עד המפתח", peulah: "שואלים מי בצוות כבר מסר פרויקט, ומביאים הצעה נוספת" },
                  },
                  {
                    label: "לוח זמנים קצר מאוד",
                    cells: { degel: "הבטחה קצרה בהרבה מ-7 עד 12 שנים, הערכת השוק", shamash: "אם כבר יש תוכנית מאושרת למתחם", peulah: "מבקשים לראות את התוכנית, ומועדים בהסכם" },
                  },
                  {
                    label: "ההסכם סגור לשינויים",
                    cells: { degel: "״זה הנוסח, אין מה לתקן״", shamash: "אילו סיכונים נשארים אצלכם", peulah: "עורך הדין שולח רשימת תיקונים ומבקש תשובה לכל סעיף" },
                  },
                ]}
                footnote="סימן אחד מצדיק שאלה בכתב. שניים מצדיקים לעצור ולהביא הצעה מיזם נוסף."
              />
            </div>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "פינוי-בינוי, כל-זכות",
          url: SOURCES.pinuiKolzchut.href,
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              צריכים עזרה בבדיקת נאותות ליזם?
            </h2>
            <RevenueNote className="mb-6" />
          </div>
          <InlineLeadForm
            title="בדיקת נאותות ליזם פינוי בינוי"
            subtitle="השאירו שם וטלפון. נשאל על הכתובת, על מספר הדירות ועל היזמים שכבר פנו."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/sheelot-shalemot-leyazam"
        targets={[
          "pinui-binui-yazam",
          "madrichim-shealot-yazam",
          "madrichim-yazamim",
          "pinui-binui-eravut",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על בדיקת נאותות ליזם"
        tone="soft"
        includeSchema
      />
    </>
  );
}
