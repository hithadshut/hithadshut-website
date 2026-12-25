import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { formatPriceRange, PRICING } from "@/lib/data/pricing";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/memad/dira-bekoma";
const TITLE = "ממ״ד בדירה בקומה 2026: עלויות, אישורים, פתרונות";
const DESCRIPTION =
  "ממ״ד בדירה בקומה דורש חישוב עומסים, אישור פיקוד העורף ולפעמים החלטה של בעלי 60% מהדירות. מסלולי הרישוי, שלושה פתרונות, ומה בודקים לפני שמשלמים.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

const MAMAD_PRICE = formatPriceRange(PRICING.mamadStandard);
const MIGUN_PRICE = formatPriceRange(PRICING.migunImprovement);
const YAVIL_PRICE = formatPriceRange(PRICING.mamadYavilAllIn);

const LAND_LAW_SOURCE = {
  name: "חוק המקרקעין, סעיפים 71א עד 71ד, נבו",
  href: "https://www.nevo.co.il/law_html/law00/72897.htm",
  date: "נבדק 25.12.2026",
};
const MAMAD_QA_SOURCE = {
  name: "שאלות ותשובות על הקמת ממ״ד, מינהל התכנון",
  href: "https://www.gov.il/he/pages/ans_que_mamad",
  date: "נבדק 25.12.2026",
};
const MIGUN_SOURCE = {
  name: "שיפורי מיגון, תיקון 1 לתמ״א 40/א/1/1, מינהל התכנון",
  href: "https://www.gov.il/he/pages/adding_protected_space?chapterIndex=8",
  date: "נבדק 25.12.2026",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "כמה זמן לוקח לבנות ממ״ד בדירה בקומה?",
    a: "אין מספר אחד שנכון לכל בניין. הזמן מתחלק לארבעה: בדיקה ותכנון, החלטה של השכנים, אישורים, ועבודה בשטח. בבניין של יותר משתי קומות צריך היתר, ולכן זה לוקח יותר זמן ממסלול של פטור. בקשו מהמתכנן לוח זמנים בכתב, עם תאריך לכל שלב ועם שם של מי שאחראי עליו.",
  },
  {
    q: "האם צריך הסכמת שכנים?",
    a: "אם החדר החדש תופס חלק מהרכוש המשותף, כן. חצר, גג וקירות חיצוניים שייכים לכל בעלי הדירות, אלא אם הם רשומים כחלק מדירה מסוימת. חוק המקרקעין מאפשר לבעלים של 60% מהדירות להחליט להעביר חלק כזה לדירה אחת, כדי לבנות בה ממ״ד. מי שמתנגד וטוען שנפגע יכול לפנות למפקח על המקרקעין. מומלץ להתייעץ עם עו״ד מקרקעין.",
  },
  {
    q: "מה אם הדירה בקומה רביעית או יותר?",
    a: "ככל שעולים, צריך לתכנן יותר. בודקים איך הבטון והברזל מגיעים למעלה, איפה עומד המנוף, ומה נושא את החדר החדש. לפעמים מוסיפים עמודת ממ״דים מהקרקע עד למעלה, ואז כמה דירות בונות יחד וצריך להסכים על חלוקת העלויות. בקשו מהקבלן לפרט בהצעה את ההנפה בנפרד.",
  },
  {
    q: "מה ההבדל בין ממ״ד לשיפור מיגון?",
    a: "ממ״ד תקני הוא חדר מוגן שנבנה לפי דרישות פיקוד העורף, עם דלת הדף, חלון הדף ומערכת אוורור וסינון. שיפור מיגון מחזק חדר שכבר קיים בדירה: קירות, חלון ודלת. הוא מיועד למקום שבו אי אפשר לבנות ממ״ד. הוא אינו ממ״ד, ולא מצפים ממנו לאותה הגנה.",
  },
  {
    q: "האם אפשר ממ״ד יביל בגג בניין?",
    a: `זה תלוי בארבעה דברים: אם הגג יכול לשאת את המשקל, אם יש לכם זכויות בגג, אם הוועדה המקומית מאשרת, ואם פיקוד העורף אישר את הדגם ואת ההצבה בכתובת שלכם. לפי הערכת שוק, ממ״ד יביל מותקן עולה ${YAVIL_PRICE}. בדקו שההצעה כוללת הנפה לגג, ושאלו מי משלם אם צריך לחזק אותו.`,
  },
  {
    q: "כמה זה עולה לעומת ממ״ד פרטי?",
    a: `בבית פרטי ממ״ד תקני עולה ${MAMAD_PRICE}, לפי הערכת שוק. לדירה בקומה אין טווח אחיד, כי המחיר תלוי ביסודות, בגובה, בגישה למנוף ובחיזוק של המבנה. לכן מבקשים הצעה רק אחרי חישוב עומסים. שיפור מיגון לחדר קיים עולה ${MIGUN_PRICE}, והוא פתרון אחר, למקום שבו אי אפשר לבנות ממ״ד.`,
  },
  {
    q: "מה אם המבנה ישן?",
    a: "מתחילים במהנדס מבנים. הוא בודק את השלד, את היסודות ואת הקירות הנושאים, ואומר אם אפשר לחבר חדר חדש לבניין. אם התשובה שלילית, בקשו ממנו נימוק בכתב ובדקו שיפור מיגון. אם הבניין כולו במצב רע, שאלו במחלקת ההנדסה גם על התחדשות עירונית. שם הדירה החדשה מגיעה לרוב עם ממ״ד.",
  },
  {
    q: "האם זה מעלה את ערך הדירה?",
    a: "אין לנו נתון רשמי, ולכן אנחנו לא נותנים אחוזים. חדר נוסף ומוגן הוא יתרון כשמוכרים דירה, אבל ההשפעה על המחיר תלויה בשכונה, בגודל הדירה ובמה שנבנה סביבה. אם השווי חשוב להחלטה, שאלו שמאי מקרקעין לפני שמתחילים. שמרו את ההיתר ואת האישורים, כי קונה יבקש לראות אותם.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="ממ״ד בדירה בקומה 2026: האם אפשר, איך עושים, וכמה עולה"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "ממ״ד", url: "/services/building-mamad" },
          { name: "ממ״ד בדירה בקומה", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="ממ״ד · דירה בקומה"
        title="ממ״ד בדירה בקומה 2026: האם אפשר, איך עושים, וכמה עולה"
        subtitle="מדריך לבעלי דירות בקומה: שלושה פתרונות, מתי כל אחד מתאים, מה משפיע על המחיר, אילו אישורים צריך ומה קורה לבניין הקיים."
        crumbs={[
          { name: "ממ״ד", href: "/services/building-mamad" },
          { name: "דירה בקומה", href: PATH },
        ]}
      />

      <WithRail path="/memad/dira-bekoma">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                אפשר להוסיף ממ״ד לדירה בקומה כשהמבנה יכול לשאת אותו, כשיש לו מקום צמוד לדירה וכשמתקבלים
                האישורים. זה מורכב יותר מ
                <Link
                  href="/services/building-mamad"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  בניית ממ״ד
                </Link>{" "}
                בבית פרטי: צריך חישוב עומסים, אישור של פיקוד העורף, מסלול רישוי לפי גובה הבניין, ולפעמים
                החלטה של בעלי 60% מהדירות. בבית פרטי ממ״ד תקני עולה {MAMAD_PRICE}, לפי הערכת שוק. לדירה
                בקומה אין טווח אחיד, והמחיר נקבע אחרי בדיקה של מהנדס. אם אי אפשר לבנות, בודקים שיפור
                מיגון לחדר קיים.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="lama-mesubechet" title="למה בנייה בקומה מורכבת יותר?">
              <p>
                בבית פרטי הממ״ד עומד על הקרקע שלכם. בדירה בקומה יש ארבעה דברים שצריך לפתור: מה נושא את
                החדר החדש, איך מביאים את החומרים למעלה, אילו אישורים צריך, ומה זה עושה לשכנים.
              </p>
              <p>
                מתחילים מהמשקל. ממ״ד הוא חדר מבטון, והבניין שלכם לא בהכרח תוכנן לשאת אותו. לכן מהנדס
                מבנים בודק את התוכניות המקוריות, את היסודות ואת העמודים, ומחליט על מה החדר יעמוד: על
                הבניין הקיים, על יסודות חדשים מהקרקע, או על חיזוק שצריך לתכנן. לפעמים התשובה היא שאי אפשר.
              </p>
              <p>
                אחר כך בודקים את הגישה. בטון, ברזל, דלת וחלון צריכים להגיע לקומה שלכם. שואלים איפה יעמוד
                המנוף, אם הוא חוסם חניה או כניסה, ואיך מגינים על הדירות שמתחת. אם גרים בדירה בזמן העבודה,
                מתאמים מראש אילו חדרים נסגרים ולכמה ימים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="metay-efshar" title="מתי אפשר לבנות ממ״ד בדירה בקומה?">
              <p>
                לא בכל דירה בקומה אפשר לבנות ממ״ד תקני. ארבעה תנאים צריכים להתקיים, וכדאי לבדוק אותם לפני
                שמשלמים על תכנון מפורט.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">המבנה יכול לשאת את החדר.</strong> מהנדס
                  מבנים עושה חישוב ראשוני. הביאו לו את תיק הבניין מהוועדה המקומית, כי שם נמצאות התוכניות
                  המקוריות והתוספות שאושרו מאז.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">יש מקום צמוד לדירה.</strong> הגודל הקבוע
                  בתקנות הוא 9 מ״ר נטו, בלי הקירות. במקרים חריגים פיקוד העורף רשאי לאשר חדר קטן יותר, אבל
                  לא פחות מ-5 מ״ר נטו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">יש מסלול רישוי.</strong> הוא תלוי בגובה
                  הבניין. הפירוט בפרק האישורים בהמשך.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">יש הסכמה כשצריך.</strong> חדר שיוצא
                  מקווי הדירה נבנה לרוב על שטח משותף, ואז צריך החלטה של השכנים. פותחים בשיחה איתם, לא
                  במכתב מעורך דין.
                </li>
              </ul>
              <SourceNote sources={[MAMAD_QA_SOURCE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="3-pitronot" title="3 פתרונות בקומה">
              <p>
                לדירה בקומה בודקים שלושה פתרונות, לפי הסדר. קודם ממ״ד תקני, אחר כך ממ״ד יביל אם יש לכם
                גג, ורק אם שניהם לא אפשריים, שיפור מיגון.{" "}
              ההשוואה הכללית ביניהם נמצאת במדריך <TextLink href="/memad">הממ״ד הראשי</TextLink>.
            </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="שלושה פתרונות מיגון לדירה בקומה"
                columns={[
                  { key: "alut", header: "מחיר, הערכת שוק" },
                  { key: "haganah", header: "מה מקבלים" },
                  { key: "zman", header: "מה קובע את הזמן" },
                  { key: "matim", header: "מתי מתאים" },
                ]}
                rows={[
                  {
                    label: "ממ״ד דירתי תקני",
                    cells: {
                      alut: `אין טווח אחיד לקומה. להשוואה, בבית פרטי: ${MAMAD_PRICE}`,
                      haganah: "מרחב מוגן תקני, אחרי אישור פיקוד העורף",
                      zman: "החלטת השכנים, הרישוי ותכנון היסודות",
                      matim: "המבנה מתאים ויש מקום צמוד לדירה",
                    },
                  },
                  {
                    label: "ממ״ד יביל בגג",
                    cells: {
                      alut: `${YAVIL_PRICE}, מותקן. שואלים בנפרד על חיזוק של הגג`,
                      haganah: "מרחב מוגן, אם פיקוד העורף אישר את הדגם ואת ההצבה בכתובת",
                      zman: "אישורים, חיזוק הגג ותיאום ההנפה",
                      matim: "דירה עליונה עם זכויות בגג",
                    },
                  },
                  {
                    label: "שיפור מיגון לחדר קיים",
                    cells: {
                      alut: MIGUN_PRICE,
                      haganah: "חדר מחוזק. אינו ממ״ד, וההגנה נמוכה יותר",
                      zman: "היקף החיזוק ואספקה של דלת וחלון",
                      matim: "כשאי אפשר לבנות ממ״ד",
                    },
                  },
                ]}
                footnote="המחירים הם הערכות שוק לשנת 2026. מחיר לדירה שלכם מקבלים רק אחרי ביקור וחישוב עומסים."
              />
              <p className="mt-6 text-base text-[var(--color-ink)] leading-8">
                גרים בקומה האחרונה? ממ״ד יביל הוא רק אחת הדרכים. ראו את המדריך המלא על{" "}
                <Link
                  href="/memad/koma-elyona"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  ממ״ד בקומה עליונה
                </Link>
                {" "}שמסביר גם על בנייה על הגג, על חיזוק המבנה ועל האישורים.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="aluyot-luchot" title="עלויות ולוחות זמנים">
              <p>
                נקודת הייחוס היא בית פרטי: ממ״ד תקני עולה שם {MAMAD_PRICE}, לפי הערכת שוק. בדירה בקומה
                מוסיפים לחשבון את הסעיפים שמייחדים את הבניין שלכם: יסודות או עמודים מהקרקע, חיזוק של
                המבנה, הנפה, פיגומים, ותיקון של החזית והמדרגות בסוף העבודה. בקשו מחיר נפרד לכל סעיף. כך
                רואים מה מייקר, ואפשר להשוות בין שתי הצעות.
              </p>
              <p>
                יש גם סעיף שלא משלמים. לפי מינהל התכנון אין חובת היטל השבחה על הקמה של ממ״ד תקני, עד 9
                מ״ר נטו. לפני שחותמים שואלים את הוועדה המקומית אילו אגרות ותשלומים אחרים חלים על הבקשה.
              </p>
              <p>
                לוח הזמנים מתחיל לרוץ רק אחרי שיש תוכנית שהמהנדס חתם עליה. שני הדברים שלא תלויים בקבלן הם
                ההחלטה של השכנים והאישורים, ולכן מתחילים בהם. כתבו בהסכם מתי משלמים כל תשלום, וקשרו אותו
                לשלב שהסתיים ולא לתאריך.
              </p>
              <p>
                שיפור מיגון לחדר קיים עולה {MIGUN_PRICE}. הוא לא מצריך יסודות חדשים, אבל הוא גם לא ממ״ד.
                משווים בין השניים רק אחרי שיודעים אם אפשר לבנות.
              </p>
              <SourceNote sources={[MAMAD_QA_SOURCE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ishurim" title="אישורים נדרשים בדירה בקומה">
              <p>
                שלושה גורמים צריכים לאשר, וכל אחד בודק משהו אחר. כדאי להתחיל איתם במקביל.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">פיקוד העורף.</strong> המתכנן מגיש את
                  התוכנית במערכת המקוונת. במסלול הפטור מהיתר הבדיקה נמשכת עד 14 ימים, ואם יש הערות מתקנים
                  ומגישים שוב. לא מתחילים לבנות לפני האישור. מה מגישים ואיך, במדריך על{" "}
                  <Link
                    href="/guides/home-front-command-approval"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    אישורי פיקוד העורף
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הוועדה המקומית.</strong> המסלול תלוי
                  בגובה. בבניין של יותר משתי קומות ועד 29 מטר אפשר לפעול ברישוי בדרך מקוצרת, בלי פרסום
                  להתנגדויות. בבניין גבוה יותר הולכים לרישוי מלא, והוא ארוך יותר. בבניין של עד שתי קומות
                  הייתה הוראת שעה שפטרה מהיתר. היא נקבעה עד 26.10.2026, וצריך לבדוק בוועדה אם היא הוארכה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">השכנים.</strong> כשהחדר תופס חלק מהרכוש
                  המשותף, חוק המקרקעין מאפשר לבעלים של 60% מהדירות להחליט להעביר את החלק הזה לדירה שלכם
                  לצורך ממ״ד. בבניין עם כמה אגפים אפשר לספור את האגף לבד, אם לא בונים באגף אחר.
                </li>
              </ol>
              <p>
                ההחלטה לא יכולה לפגוע בזכות של שכן אחר להרחיב את הדירה שלו. לפעמים צריך גם לשלם תשלומי
                איזון למי שאין לו מה להרחיב. מי שמתנגד וטוען לפגיעה מהותית יכול לפנות למפקח על המקרקעין
                בתוך 30 ימים מיום ההחלטה, ואם לא היה באסיפה, מהיום שמסרו לו עליה. רשמו פרוטוקול מסודר של האסיפה, ומומלץ להתייעץ עם עו״ד מקרקעין.
              </p>
              <SourceNote sources={[LAND_LAW_SOURCE, MAMAD_QA_SOURCE]} />
              <p>
                הדלת, החלון והסינון צריכים להתאים לתקן, ואת האישורים שלהם מצרפים בסוף העבודה. דלת ההדף
                וחלון ההדף לפי ת״י 4422. מערכת האוורור והסינון לפי ת״י 4570. עובי הקירות ומידות החדר לפי
                דרישות פיקוד העורף.
              </p>
              <SourceNote sources={[SOURCES.mamadStandards]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hashpaa" title="השפעה על המבנה הקיים">
              <p>
                חדר חדש משפיע על כל הבניין, לא רק על הדירה שלכם. ארבעה דברים שמסכמים עם המהנדס ועם השכנים
                לפני שמתחילים:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">השלד.</strong> החדר מוסיף עומס או נשען
                  על יסודות חדשים. המהנדס כותב איך מחברים אותו לבניין, ומאשר בסוף שהיציבות לא נפגעה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">רעש ורעידות.</strong> חפירה, קידוח
                  ויציקה מורגשים בכל הדירות. צלמו לפני העבודה את הקירות אצל השכנים, כדי שלא יהיה ויכוח על
                  סדק ישן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">איטום.</strong> התפר בין הממ״ד לקיר הישן
                  הוא המקום שבו נכנסים מים. בקשו בהצעה פירוט של האיטום ואחריות כתובה עליו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">צנרת וחשמל.</strong> בודקים מה עובר בקיר
                  לפני שפותחים אותו: מים, ביוב, חשמל, גז ותקשורת של דירות אחרות.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="shipur-migun" title="מתי שיפור מיגון עדיף על ממ״ד תקני">
              <p>
                שיפור מיגון אינו תחליף לממ״ד. הוא עדיף רק כשאי אפשר לבנות ממ״ד. ב
                <Link
                  href="/services/room-reinforcement"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  שיפור מיגון
                </Link>{" "}
                מחזקים את הקירות, החלונות והדלתות של חדר קיים, לפי מפרט מיוחד של פיקוד העורף.
              </p>
              <p>
                מינהל התכנון מתאר את הפתרון הזה למקרים שבהם הוכח שאי אפשר לבנות מרחב מוגן תקני. לכן מבקשים
                מהמהנדס תשובה כתובה: מה נבדק, ולמה ממ״ד לא מתאים. גם מחסור במקום צריך בדיקה, כי לפעמים
                אפשר לאשר חדר קטן מ-9 מ״ר. אם התשובה היא רק ״זה יקר״, בקשו הצעת מחיר ואל תוותרו מראש.
              </p>
              <p>
                חשוב לדעת מה לא מקבלים. חדר מחוזק הוא לא ממ״ד, וההגנה שלו נמוכה יותר. אף קבלן לא יכול
                להבטיח שהוא יעמוד בכל פגיעה. שאלו מה נשאר חלש אחרי העבודה, ובזמן אזעקה פעלו לפי ההנחיות
                של פיקוד העורף לאזור שלכם. ואם יש במרחק הליכה מקלט תקין, השוו בין השניים.
              </p>
              <p>
                גם כאן יכולה להידרש החלטה של השכנים. בבית משותף שאי אפשר לבנות בו ממ״ד, הכללים של חוק
                המקרקעין על הרחבת דירה לצורך ממ״ד חלים גם על שיפורי מיגון.
              </p>
              <SourceNote sources={[MIGUN_SOURCE, LAND_LAW_SOURCE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="shlavim" title="שלבי הביצוע">
              <p>
                שבעה שלבים, מהבדיקה הראשונה ועד תיק המסמכים. אל תשלמו על שלב לפני שהקודם הסתיים.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">בדיקת היתכנות.</strong> מהנדס מבקר
                  בדירה ובבניין, ואומר אם ממ״ד תקני אפשרי ואיפה. שאלו מראש כמה עולה הביקור.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">תכנון וחישוב.</strong> אדריכל או מהנדס
                  מכין את התוכנית, ומהנדס מבנים מחשב את העומסים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">שיחה עם השכנים.</strong> מראים להם את
                  התוכנית, מסבירים איפה יעמוד המנוף ומתי יהיה רעש, ומקבלים החלטה באסיפה אם צריך.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הגשה.</strong> מגישים לפיקוד העורף
                  ולוועדה המקומית, ומתקנים לפי ההערות.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בנייה.</strong> מפנים את החדר הסמוך,
                  מכינים את היסודות או את החיזוק, ויוצקים קירות ותקרה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">דלת, חלון ומערכות.</strong> חברות
                  מאושרות מתקינות אותם, ונותנות אישור לכל מוצר. בודקים גם שהחדר אטום.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">גמר ומסמכים.</strong> טיח, צבע וחשמל,
                  ואחריהם תיק מסודר: אישור המהנדס, בדיקות המעבדה, אישורי המוצרים והתמונות. שמרו אותו גם
                  למכירה.
                </li>
              </ol>
              <p>
                גרים עם שכנים שגם להם אין ממ״ד? לפני שמזמינים תכנון לדירה אחת, שאלו אם עוד דירות רוצות
                להצטרף. איך זה עובד בבניין קטן, במדריך על{" "}
                <TextLink href="/memad/binyan-meshutaf">ממ״ד בבניין משותף</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "הקמת ממ״ד, שאלות ותשובות, מינהל התכנון",
          url: MAMAD_QA_SOURCE.href,
        }}
      />

      <MamadPartnerCTA
        title="בודקים ממ״ד בדירה בקומה?"
        text="מתחילים בחישוב עומסים ובבדיקה מה הוועדה מאשרת בבניין שלכם. אם אי אפשר לבנות חדר חדש, עוברים לשיפור מיגון."
      />

      <RelatedLinks
        seed="memad/dira-bekoma"
        targets={["building-mamad", "room-reinforcement", "memad-bayit-prati"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על ממ״ד בדירה בקומה"
        tone="soft"
        includeSchema
      />
    </>
  );
}
