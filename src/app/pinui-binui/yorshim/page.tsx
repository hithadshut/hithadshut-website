import type { Metadata } from "next";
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
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/pinui-binui/yorshim";
const TITLE = "ירושת דירה בפרויקט פינוי בינוי: זכויות ומס";
const DESCRIPTION =
  "ירשתם דירה שכבר נמצאת בפרויקט פינוי בינוי? מה עובר ליורשים, מתי יש פטור ממס שבח לפי שני ניירות עמדה של רשות המסים מ-2026, ומה לבדוק בהסכם.";
const PUBLISHED_DATE = "2026-05-03";
const MODIFIED_DATE = "2026-12-25";

/** Official documents this page relies on. All opened and read on 2026-12-25. */
const PAPER_SALE = {
  name: "נייר עמדה 3/2026, מכירת דירת ירושה בהתחדשות עירונית, רשות המסים",
  href: "https://www.gov.il/BlobFolder/policy/procedures-220326-1/he/realestate_procedures-220326-1.pdf",
  date: "19.3.2026",
};
const PAPER_SENIORS = {
  name: "נייר עמדה 10/2026, מיסוי יורשי קשישים, רשות המסים",
  href: "https://www.gov.il/BlobFolder/policy/procedures-091126-1/he/realestate_procedures-091126-1.pdf",
  date: "8.11.2026",
};
const TAX_LAW = {
  name: "חוק מיסוי מקרקעין, נבו",
  href: "https://www.nevo.co.il/law_html/law01/276_002.htm",
  date: "נבדק 25.12.2026",
};
const HEIRS_REGISTRATION = {
  name: "רישום זכויות יורשים במקרקעין, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%A8%D7%99%D7%A9%D7%95%D7%9D_%D7%96%D7%9B%D7%95%D7%99%D7%95%D7%AA_%D7%99%D7%95%D7%A8%D7%A9%D7%99%D7%9D_%D7%91%D7%9E%D7%A7%D7%A8%D7%A7%D7%A2%D7%99%D7%9F",
  date: "נבדק 25.12.2026",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "ירשתי דירה בפינוי בינוי, האם אני משלם מס שבח?",
    a: "על הירושה עצמה לא, כי לפי חוק מיסוי מקרקעין הורשה אינה מכירה. המס נבדק כשהדירה נמכרת ליזם, ושוב כשמוכרים את הדירה החדשה. בשני השלבים יש פטורים, והם תלויים בתנאים, למשל שווי הדירה החדשה, הקרבה שלכם למוריש ומספר הדירות שהיו לו. הפטור לא אוטומטי. מומלץ להתייעץ עם עו״ד מקרקעין לפני שמדווחים לרשות המסים.",
  },
  {
    q: "מה זה מלכוד היורשים בפינוי בינוי?",
    a: "זה כינוי למצב שבו הבניין כבר נהרס והדירה החדשה עוד לא נבנתה. היורש מחזיק בזכות לקבל דירה, ולא בדירה עצמה, ולכן לא היה ברור אם מגיע לו הפטור שיש במכירה של דירת ירושה. תיקון 96 לחוק מיסוי מקרקעין קבע שבתקופת הבנייה רואים בזכות הזאת דירת מגורים, אם יום המכירה היה אחרי 18.11.2021.",
  },
  {
    q: "מה השתנה בנייר העמדה של רשות המסים?",
    a: "ב-2026 פורסמו שני ניירות. נייר 3/2026 מחודש מרץ מסביר מתי יורש יכול למכור בפטור דירה שנמצאת בפרויקט, גם אם הבניין נהרס. נייר 10/2026 מחודש נובמבר עוסק בבעל דירה קשיש שנפטר לפני יום המכירה. לפי הנייר הזה, הטבות המס נבדקות לפי התנאים של היורשים ולא לפי הגיל של מי שנפטר.",
  },
  {
    q: "אבי הוריש לי דירה במתחם פינוי בינוי, מה לעשות?",
    a: "מתחילים בצו ירושה או בצו קיום צוואה, ורושמים את היורשים בטאבו. במקביל מבקשים מהנציגות או מעורך הדין של הדיירים את ההסכם המלא ושואלים באיזה שלב הפרויקט. אחר כך בודקים שלושה דברים: מה כתוב בהסכם על פטירה, האם הגיע יום המכירה לצורך מס, ועל שם מי רשומות הערבויות. מומלץ להתייעץ עם עו״ד מקרקעין לפני שחותמים על תוספת.",
  },
  {
    q: "האם זכויות הגיל של אבא בן 80 שנפטר עוברות אליי?",
    a: "חלק מהן, ותלוי מה כתוב בהסכם. לפי חוות דעת של המשנה ליועצת המשפטית לממשלה מ-14.12.2025, אם ההסכם לא קובע אחרת, תמורה ייחודית שהיזם התחייב עליה היא חלק מהעיזבון ועוברת ליורשים. מעבר לבית הורים הוא זכות אישית ולא עובר. המס הוא שאלה נפרדת: אם אבא נפטר לפני יום המכירה, ההטבות נבדקות לפי התנאים שלכם.",
  },
  {
    q: "מה אם ההסכם נחתם לפני שאבא נפטר?",
    a: "בקשו את ההסכם המלא וחפשו בו סעיף על פטירה של בעל הדירה. אם נקבעה לאבא תמורה בגלל הגיל, בדקו מה ההסכם אומר עליה. אפשר גם לסכם עם היזם על תמורה אחרת. אם מסכמים על זה לפני יום המכירה, מגישים לרשות המסים הודעה מתוקנת עם פרטי היורשים ופרטי ההתקשרות. את הנוסח צריך לבדוק עורך דין שמייצג אתכם.",
  },
  {
    q: "מה אם אבא נפטר אחרי החתימה אבל לפני המסירה?",
    a: "השאלה הראשונה היא אם הגיע יום המכירה לצורך מס. אם הפטירה הייתה לפניו, רואים בכם מי שירש את הדירה הישנה. אם היא הייתה אחריו, ירשתם את הזכות לדירה החדשה. ירושה כזאת לפני סוף הבנייה ואחרי 18.11.2021 נחשבת ירושה של דירת מגורים, ואפשר למכור אותה בפטור לפי סעיף 49ב(5) אם עומדים בכל התנאים שלו.",
  },
  {
    q: "האם צריך לעדכן את ההסכם בשמי לאחר הירושה?",
    a: "כדאי להסדיר את זה בכתב. שלחו ליזם ולעורך הדין של הדיירים העתק של צו הירושה או של צו קיום הצוואה, ובקשו אישור שהיורשים הם בעלי הדירה לפי ההסכם. בדקו על שם מי רשומה כל ערבות, לאיזה חשבון מגיע שכר הדירה, ומי מקבל את ההודעות אם אתם כמה יורשים. כל תוספת להסכם תעבור קודם אצל עורך דין מקרקעין.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="ירושה דירה בפינוי בינוי 2026: זכויות יורשים, מס שבח, ומלכוד היורשים"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "פינוי בינוי", url: "/pinui-binui" },
          { name: "ירושת דירה בפינוי בינוי", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="פינוי בינוי · ירושה ויורשים"
        title="ירושה דירה בפינוי בינוי 2026: זכויות יורשים, מס שבח, ומלכוד היורשים"
        subtitle="מה עובר ליורשים, מה אומרים שני ניירות העמדה של רשות המסים מ-2026, ואילו סעיפים לבדוק בהסכם הפינוי."
        crumbs={[
          { name: "פינוי בינוי", href: "/pinui-binui" },
          { name: "ירושה ויורשים", href: PATH },
        ]}
      />

      <WithRail path="/pinui-binui/yorshim">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                מי שיורש דירה ב<TextLink href="/pinui-binui">פינוי בינוי</TextLink> נכנס לפרויקט
                באמצע. הדירה עוברת אליו, ואת מה שהיזם התחייב לתת צריך לחפש בהסכם שההורה חתם עליו.
                המס נבדק בנפרד, לפי תאריך הפטירה, לפי יום המכירה ולפי התנאים של היורש עצמו. ב-2026
                פרסמה רשות המסים שני ניירות עמדה בנושא: האחד על מכירה של דירת ירושה שנמצאת בפרויקט,
                והשני על יורשים של בעל דירה קשיש. כאן מוסבר מה כתוב בהם, ומה לבדוק לפני שחותמים.
              </p>
              <SourceNote sources={[PAPER_SALE, PAPER_SENIORS]} className="mt-3" />
              <p className="mt-4 text-base text-[var(--color-ink)] leading-8">
                העמוד הזה מיועד ליורשים של דירה שכבר נמצאת{" "}
                <strong className="text-[var(--color-primary)]">בתוך פרויקט פינוי בינוי פעיל</strong>.
                כלומר, ההורה כבר חתם על הסכם, או שהבניין כבר בתהליך. אם אתם מחפשים מידע כללי על
                מכירה של דירה שירשתם, בכל בניין ובכל מצב, כולל מס שבח וצו ירושה, המדריך המתאים הוא{" "}
                <TextLink href="/madrichim/mechirat-dira-beyerusha">מכירת דירה בירושה</TextLink>. ואם
                כבר ירשתם דירה כזאת ואתם שוקלים למכור אותה, ולא רק להבין את הזכויות, ראו את המדריך{" "}
                <TextLink href="/pinui-binui/yorshim-mechira">מכירת דירת ירושה בפינוי בינוי</TextLink>.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="malkod" title='מה זה "מלכוד היורשים" שהיה?'>
              <p>
                אחרי ההריסה הדירה הישנה כבר לא קיימת, והדירה החדשה עוד לא נבנתה. מי שיורש בשלב הזה
                מקבל זכות לדירה עתידית, ולא דירה שאפשר להיכנס אליה או למכור כמו שהיא.
              </p>
              <p>
                בחוק מיסוי מקרקעין יש פטור ממס שבח במכירה של דירה שהתקבלה בירושה, בסעיף 49ב(5). הסעיף
                מדבר על דירת מגורים. מכאן השאלה: האם זכות לדירה שעוד לא נבנתה נחשבת דירת מגורים? זה
                המלכוד. אותה משפחה, אותה דירה, ותשובה שיכולה להשתנות לפי השלב שבו הבניין נמצא.
              </p>
              <p>
                תיקון 96 לחוק ענה על השאלה. מההריסה ועד סוף הבנייה רואים בזכות לדירה החדשה דירת
                מגורים, גם לעניין מס שבח. התיקון חל על עסקאות שיום המכירה שלהן היה אחרי 18.11.2021.
                מי שירש אחרי יום המכירה ולפני סוף הבנייה, אבל לפני התאריך הזה, לא יקבל את הפטור של
                דירת ירושה, גם אם הדירה תימכר אחרי שהבנייה תסתיים.
              </p>
              <SourceNote sources={[PAPER_SALE, TAX_LAW]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="neyar-emda" title="נייר העמדה של רשות המסים">
              <p>
                יש שני ניירות עמדה, וכל אחד עונה על שאלה אחרת. נייר 3/2026 עוסק ביורש שרוצה למכור את
                הדירה בפטור לפי סעיף 49ב(5). הפטור הזה דורש שלושה תנאים יחד:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">קרבה.</strong> המוכר הוא בן הזוג של
                  המוריש, צאצא שלו, או בן הזוג של צאצא.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">דירה אחת.</strong> לפני הפטירה הייתה
                  למוריש דירת מגורים אחת בלבד.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הפטור של המוריש.</strong> אם המוריש
                  היה חי ומוכר את הדירה בעצמו, הוא היה פטור ממס.
                </li>
              </ol>
              <p>
                הנייר מוגבל להתחדשות עירונית, ולמצב שבו התקבלה דירה חדשה אחת בפטור מלא. במקרה אחר
                הרשות מפנה למחלקה המקצועית בחטיבת מיסוי מקרקעין.
              </p>
              <p>
                נייר 10/2026 עוסק בבעל דירה קשיש שהיזם התחייב לתת לו תמורה מיוחדת, והוא נפטר לפני יום
                המכירה. הכלל בנייר: הטבות המס נבדקות ביום המכירה, לפי התנאים של היורשים.
              </p>
              <p>
                שני הניירות תלויים ב״יום המכירה״, וזה לא בהכרח היום שבו חתמתם. לפי סעיף 49כ לחוק, אם
                נמסרה הודעה לרשות המסים, זה המוקדם מבין אלה: התקיים התנאי שנקבע בהסכם, מומשה האופציה,
                או שהיזם התחיל לבנות. בקשו מעורך הדין של הדיירים את התאריך בכתב.
              </p>
              <SourceNote sources={[PAPER_SALE, PAPER_SENIORS, TAX_LAW]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="metay-chal" title="באילו מצבים הפטור חל?">
              <p>
                הטבלה עוסקת בפטור במכירה של דירת ירושה, לפי נייר עמדה 3/2026. מצאו את השורה לפי תאריך
                הפטירה, ורק אחר כך בדקו את שלושת התנאים.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="מתי אפשר למכור בפטור לפי סעיף 49ב(5), לפי מועד הפטירה"
                columns={[
                  { key: "what", header: "מה ירשתם" },
                  { key: "zakaut", header: "פטור במכירה" },
                ]}
                rows={[
                  {
                    label: "לפני יום המכירה, גם אם כבר נחתם הסכם",
                    cells: {
                      what: "את הדירה הישנה. ביום המכירה החייב במס הוא היורש",
                      zakaut: "אפשרי במכירת הדירה החדשה, אם בעסקה עם היזם נוצל הפטור של פינוי בינוי",
                    },
                  },
                  {
                    label: "אחרי יום המכירה ולפני סוף הבנייה, אחרי 18.11.2021",
                    cells: {
                      what: "את הזכות לדירה החדשה",
                      zakaut: "אפשרי, לפני סוף הבנייה או אחריה",
                    },
                  },
                  {
                    label: "אחרי יום המכירה ולפני סוף הבנייה, לפני 18.11.2021",
                    cells: {
                      what: "את הזכות לדירה החדשה",
                      zakaut: "לא לפי סעיף 49ב(5), גם אם מוכרים אחרי סוף הבנייה",
                    },
                  },
                  {
                    label: "אחרי שהבנייה הושלמה",
                    cells: { what: "את הדירה החדשה", zakaut: "אפשרי" },
                  },
                ]}
                footnote="״אפשרי״ פירושו שצריך לעמוד גם בשלושת התנאים של הסעיף. כל מקרה דורש בדיקה עם עו״ד מקרקעין או יועץ מס."
              />
            </div>
            <SourceNote sources={[PAPER_SALE]} className="mt-4" />
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="saifei-haskem" title="סעיפי הסכם פינוי בינוי שמגנים על יורשים">
              <p>
                הכי קל להסדיר את הירושה לפני שחותמים. גם חוות הדעת של המשנה ליועצת המשפטית לממשלה,
                שמוזכרת בנייר עמדה 10/2026, מציעה לכתוב בהסכם במפורש מה קורה לתמורה של קשיש אם הוא
                נפטר. חפשו ארבעה סעיפים, גם בהסכם חדש וגם בהסכם שכבר נחתם:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">סעיף יורשים.</strong> כתוב בו שכל
                  מה שמגיע לבעל הדירה מגיע ליורשים: דירת התמורה, החניה, המחסן ושכר הדירה בזמן הבנייה.
                  מה נהוג לקבל מוסבר בעמוד{" "}
                  <TextLink href="/pinui-binui/temurot">תמורות בפינוי בינוי</TextLink>.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">סעיף על תמורה לפי גיל.</strong> אם
                  בעל הדירה בן 70 ומעלה ובחר חלופה אחרת מדירת התמורה, כתוב בו מה היורשים מקבלים
                  במקומה, ועד מתי הם יכולים לבחור.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">סעיף לתקופה שעד הצו.</strong> עד
                  שיש צו ירושה עובר זמן. בקשו שההסכם יגיד מי מקבל בינתיים את שכר
                  הדירה, מי מקבל הודעות מהיזם, ושאף מועד לא ייחשב להפרה בתקופה הזאת.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">סעיף ערבויות.</strong> בקשו לראות
                  את נוסח הערבות, ובדקו שהיורשים יכולים לממש אותה. אם היא רשומה על שם מי שנפטר, בקשו
                  מהבנק ומהיזם לעדכן אותה.
                </li>
              </ol>
              <SourceNote sources={[PAPER_SENIORS]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="moresh-lo-chatam" title="מה אם המוריש לא חתם על הסכם פינוי בינוי?">
              <p>
                אם ההורה נפטר לפני שחתם, היורשים הם בעלי הדירה, והם אלה שמחליטים אם לחתום. הם יכולים
                לבקש את כל המסמכים, לבוא לאסיפות ולבחור את נציגות הדיירים, כמו כל בעל דירה אחר.
              </p>
              <p>
                מה תקבלו נקבע בהסכם שאתם תחתמו עליו. לכן כדאי להשוות אותו להסכמים של השכנים: שטח
                הדירה, הקומה, החניה, שכר הדירה בזמן הבנייה והערבות. בקשו הסבר בכתב לכל הבדל.
              </p>
              <p>
                ירשתם כמה אחים יחד? כל אחד מכם בעלים של חלק מהדירה, וכל אחד צריך לחתום בעצמו. החתימה
                של אח אחד לא מחייבת את האחרים. גם מי שסופר את הרוב בבניין צריך לשים לב לזה, ולכן כדאי
                לבקש אישור של עורך הדין על דירות בירושה. איך סופרים, ומה הרוב מאפשר, מוסבר בעמוד{" "}
                <TextLink href="/pinui-binui/chok-67">חוק 67%</TextLink>. החוק הזה מאפשר לתבוע בעל דירה
                שמסרב בלי סיבה סבירה. הוא לא מחייב אף אחד לחתום, ובית המשפט הוא שמחליט.
              </p>
              <SourceNote sources={[SOURCES.renewalGuide]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="zechuyot-gil" title="זכויות יורשים שירשו מבעל זכויות גיל 70+/75+">
              <p>
                כאן צריך להפריד בין שתי שאלות: מה היזם חייב לתת לכם, ואיך זה ימוסה. על השאלה הראשונה
                עונה חוות דעת של המשנה ליועצת המשפטית לממשלה מ-14.12.2025. אם ההסכם לא קובע אחרת, הזכות
                של הקשיש לתמורה ייחודית היא חלק מהעיזבון ועוברת ליורשים. החריג הוא מעבר לבית הורים. זו
                זכות אישית, והיא לא עוברת בירושה.
              </p>
              <p>
                על המס עונה נייר עמדה 10/2026. אם ההורה נפטר לפני יום המכירה, ההטבות נבדקות לפי התנאים
                שלכם, ולא לפי הגיל שלו. אם לא חתמתם עם היזם על תמורה אחרת, כך זה עובד:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">שתי דירות קטנות.</strong> שני יורשים
                  לפחות יכולים לקבל שתי דירות, אם הם עומדים בתנאי החוק. יורש אחד יקבל פטור על דירה אחת,
                  אלא אם הוא זכאי בעצמו לשתיים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">דירה קטנה עם תוספת כסף.</strong> אפשר
                  לבקש את ההטבה, אם היורשים עומדים בתנאים שהחוק קובע לשילוב כזה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">
                    מכירת הדירה החדשה ורכישת דירה מחוץ לפרויקט.
                  </strong>{" "}
                  אם ההורה הספיק למכור לפני שנפטר, היורשים לא יכולים לבקש את ההטבה שהגיעה לו.
                </li>
              </ul>
              <p>
                ואם ההורה נפטר אחרי יום המכירה? אז ממשיכות לחול הוראות החוק שחלות על קשישים. את החלופות
                עצמן, ומה ההבדל בין גיל 70 לגיל 75, תמצאו בעמוד{" "}
                <TextLink href="/pinui-binui/kshishim">זכויות קשישים בפינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[PAPER_SENIORS]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hitnahalut" title="התנהלות פרקטית ליורשים שכבר ירשו דירה במתחם">
              <p>
                שישה צעדים, לפי הסדר. את הראשון אפשר להתחיל עוד לפני שיש צו.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">לברר מה המסלול.</strong> האם זה פינוי
                  בינוי, חלופת שקד לבניין אחד, או פרויקט שקיבל היתר לפי תמ״א 38 לפני שהתוכנית פקעה.
                  שאלו את הנציגות ואת מחלקת ההנדסה בעירייה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">להוציא צו ולרשום בטאבו.</strong> צריך
                  צו ירושה, או צו קיום צוואה אם יש צוואה. את הבקשה לרישום בטאבו אפשר להגיש יחד עם
                  הבקשה לצו, וכך לא מגישים פעמיים. אם הקרקע מנוהלת ברשות מקרקעי ישראל, בררו
                  מולה איך מעבירים את הזכויות.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לקחת עורך דין משלכם.</strong> לא את
                  עורך הדין של היזם. שאלו אותו כמה יורשים בפרויקטים כאלה הוא ייצג, ומי משלם לו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לבדוק את השלב.</strong> האם נחתם
                  הסכם, האם הגיע יום המכירה, האם הבניין נהרס, ומתי אמורה להיות המסירה. רשמו ליד כל
                  אחד תאריך.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לקרוא את ההסכם.</strong> סעיף יורשים,
                  סעיף על תמורה לפי גיל, ערבויות ושכר דירה. אם משהו חסר, פנו ליזם בכתב ושמרו את
                  ההתכתבות.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לבדוק את המס לפני כל חתימה.</strong>{" "}
                  בקשו חישוב לשני מצבים: מוכרים עכשיו, או מחכים לדירה החדשה. הביאו לפגישה את הצו, את
                  ההסכם ורשימה של הדירות שהיו להורה.
                </li>
              </ol>
              <SourceNote sources={[HEIRS_REGISTRATION]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="misui" title="שאלות מס בפינוי בינוי ליורשים">
              <p>
                ארבעה נושאים שכדאי להעלות בפגישה. זו תמונה כללית ולא ייעוץ מס.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מס שבח.</strong> בעסקה עם היזם יש
                  פטור לפי סעיף 49כב, עד תקרת שווי שהחוק קובע. כשכל הזכויות בדירה התקבלו בירושה, החלק
                  של יורש בדירה החדשה יכול להיות גדול מהחלק שהיה לו בדירה הישנה, אבל לא קטן ממנו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מס רכישה.</strong> סעיף 49כד פוטר את
                  מי שמכר לפי סעיף 49כב ממס רכישה על הדירה החלופית.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">היטל השבחה.</strong> משתנה לפי העיר
                  והתוכנית. בדקו מה כתוב בהסכם: מי משלם אם יש חיוב.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חלוקה בין היורשים.</strong> החוק לא
                  רואה בירושה מכירה, וגם לא בחלוקה הראשונה של נכסי העיזבון בין היורשים. אבל אם אח אחד
                  משלם לאחרים בכסף שלא בא מהעיזבון, החלק הזה נחשב כאילו נמכר. בדקו את זה לפני שמעבירים
                  כסף.
                </li>
              </ul>
              <SourceNote sources={[TAX_LAW]} />
              <p>
                הסבר רחב יותר נמצא במדריך{" "}
                <TextLink href="/madrichim/tax-meturgam-pinui-binui-2026">המיסים בפינוי בינוי</TextLink>.
                מומלץ להתייעץ עם עו״ד מקרקעין ועם יועץ מס לפני שמחליטים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "רשות המסים, נייר עמדה 3/2026",
          url: PAPER_SALE.href,
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              ירשתם דירה במתחם פינוי בינוי? בדקו את הזכויות לפני שתחתמו.
            </h2>
            <RevenueNote className="mb-6"
              lead="אנחנו עוברים עם היורשים על ההסכם ועל מה שנרשם בטאבו."
            />
          </div>
          <InlineLeadForm
            title="ירושת דירה בפינוי בינוי: בואו נדבר"
            subtitle="שם וטלפון. נשאל באיזה שלב הפרויקט, כמה יורשים אתם ומה כתוב בהסכם."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="pinui-binui/yorshim"
        targets={[
          "pinui-binui",
          "pinui-binui-temurot",
          "pinui-binui-kshishim",
          "madrichim-yorshim",
          "madrichim-mechirat-dira-beyerusha",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על ירושת דירה בפינוי בינוי"
        tone="soft"
        includeSchema
      />
    </>
  );
}
