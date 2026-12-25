import type { Metadata } from "next";
import RevenueNote from "@/components/RevenueNote";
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
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import WithRail from "@/components/WithRail";

const PATH = "/madrichim/mechirat-dira-beyerusha";
const TITLE = "מכירת דירה בירושה 2026: מס שבח, צו ירושה ופטורים";
const DESCRIPTION =
  "ירשתם דירה ורוצים למכור? מדריך 2026: מה קורה עם מס שבח, איך מתחילים לפני צו ירושה, מה כשיש כמה יורשים, ולמי מוכרים דירת ירושה בלי להתרוצץ.";
const PUBLISHED_DATE = "2026-07-14";
const MODIFIED_DATE = "2026-12-25";

/** Official pages opened and read on 2026-12-25. */
const TAX_LAW = { name: "חוק מיסוי מקרקעין, נבו", href: "https://www.nevo.co.il/law_html/law01/276_002.htm" };
const INHERITANCE_LAW = { name: "חוק הירושה, נבו", href: "https://www.nevo.co.il/law_html/law00/72178.htm" };
const LAND_LAW = { name: "חוק המקרקעין, נבו", href: "https://www.nevo.co.il/law_html/law00/72897.htm" };
const REGISTRAR = {
  name: "ירושה, משרד המשפטים",
  href: "https://www.gov.il/he/departments/topics/inheritance_agor/govil-landing-page",
};
const EXEMPTION_GUIDE = {
  name: "פטור ממס שבח במכירת דירה שהתקבלה בירושה, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%A4%D7%98%D7%95%D7%A8_%D7%9E%D7%9E%D7%A1_%D7%A9%D7%91%D7%97_%D7%91%D7%9E%D7%9B%D7%99%D7%A8%D7%AA_%D7%93%D7%99%D7%A8%D7%94_%D7%A9%D7%94%D7%AA%D7%A7%D7%91%D7%9C%D7%94_%D7%91%D7%99%D7%A8%D7%95%D7%A9%D7%94",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "ירשתי דירה עם האחים שלי ואנחנו רוצים למכור, מאיפה מתחילים?",
    a: "מתחילים בבקשה לצו ירושה, או לצו קיום צוואה אם יש צוואה. מגישים אותה לרשם לענייני ירושה. אחר כך רושמים את היורשים כבעלים בטאבו. במקביל יושבים יחד ומחליטים: מוכרים את כל הדירה ומחלקים את הכסף, או שאחד מכם נשאר עם הדירה ומשלם לאחרים. את ההסכמה כותבים עם עורך דין, לפני שמדברים על מחיר עם קונה.",
  },
  {
    q: "אפשר למכור דירה ולהמשיך לגור בה?",
    a: "אפשר לבקש את זה, וזה תלוי בהסכמה של הקונה. כותבים בחוזה עד מתי המוכר נשאר בדירה, כמה הוא משלם על המגורים, מי משלם ארנונה ותיקונים, ומה קורה אם הוא צריך עוד זמן. אל תשאירו את זה בעל פה. לפני החתימה תנו לעורך דין מטעמכם לעבור על הסעיף הזה.",
  },
  {
    q: "מי קונה דירות ישנות בישראל?",
    a: "מי שמחפש דירה לגור בה, מי שקונה כדי להשקיע, וגם חברות. אנחנו קונים דירות, בניינים וקרקעות, ולפעמים מתווכים במכירה לקונה אחר. כל קונה בודק דברים אחרים, ולכן כדאי להשוות בין הצעות לפי המחיר, לוח התשלומים ומועד הפינוי. שמאי מטעמכם ייתן לכם מספר להשוות אליו.",
  },
  {
    q: "אפשר למכור דירת ירושה לפני שצו הירושה הושלם?",
    a: "אפשר להתחיל בהכנות: לאסוף מסמכים, להזמין שמאי ולדבר עם קונים. את הרישום על שם הקונה אי אפשר להשלים לפני שיש צו והיורשים נרשמו. כל עוד העיזבון לא חולק, יורש גם לא יכול להעביר את זכותו בדירה מסוימת מתוך העיזבון, לפי סעיף 7 לחוק הירושה. לכן לא חותמים על שום מסמך, גם לא על זיכרון דברים, לפני שעורך דין בדק אותו.",
  },
  {
    q: "מי משלם מס שבח על מכירת דירת ירושה?",
    a: "הירושה עצמה אינה מכירה לפי סעיף 4 לחוק מיסוי מקרקעין, ולכן אין עליה מס שבח. המס נבדק כשהיורשים מוכרים. סעיף 49ב(5) נותן פטור אם המוכר הוא בן זוג או צאצא של המוריש, או בן זוג של צאצא, אם למוריש הייתה דירת מגורים אחת בלבד, ואם גם הוא היה פטור אילו מכר. מומלץ להתייעץ עם עו״ד מקרקעין לפני החתימה.",
  },
  {
    q: "מה זה הסכם חלוקת עיזבון ולמה צריך אותו?",
    a: "זה הסכם שבו היורשים קובעים מי מקבל מה. למשל, אחת האחיות מקבלת את הדירה ומשלמת לאחרים, או שמוכרים הכול ומחלקים את הכסף. החלוקה הראשונה של העיזבון לא נחשבת מכירה במס שבח. אבל אם יורש משלם בכסף שלא הגיע מהעיזבון, החלק שעליו שילם נחשב כאילו נמכר, לפי סעיף 5(ג)(4) לחוק מיסוי מקרקעין. לכן בודקים את המס לפני שחותמים.",
  },
  {
    q: "מה קורה אם יורש אחד מתנגד למכירה?",
    a: "קודם מבררים למה. אם הוויכוח הוא על המחיר, שמאי שכולם מסכימים עליו יכול לעזור. אם אין הסכמה, פונים לבית המשפט. אם הצוואה לא קובעת אחרת, סעיף 113 לחוק הירושה אומר שנכס שאי אפשר לחלק נמסר ליורש שמציע עליו את המחיר הגבוה ביותר, ולא פחות ממחיר השוק. אם אף יורש לא רוצה לקנות, הנכס נמכר והכסף מתחלק. עורך דין יסביר מה מתאים למצב שלכם.",
  },
  {
    q: "אפשר למכור רק את החלק שלי בדירת ירושה?",
    a: "אחרי שהעיזבון חולק והיורשים רשומים, כל שותף יכול להעביר את חלקו בלי הסכמה של האחרים, אלא אם הסכם ביניהם מגביל את זה. כך כתוב בסעיף 34 לחוק המקרקעין. לפני החלוקה המצב אחר, ואי אפשר להעביר זכות בדירה מסוימת. גם כשמותר, הקונה נכנס לשותפות עם אנשים שהוא לא מכיר. כדאי להציע קודם את החלק ליורשים האחרים.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="מכירת דירה בירושה: מס שבח, צו ירושה, וכל הדרכים למכור"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "מכירת דירה בירושה", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריכים · ירושה ומכירת דירה"
        title="מכירת דירה בירושה: מס שבח, צו ירושה, וכל הדרכים למכור"
        subtitle="מדריך 2026 ליורשים שרוצים למכור דירה שירשו: שלבי הרישום, מס שבח ופטורים, מה עושים כשיש כמה יורשים, ולמי אפשר למכור בלי להתרוצץ."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "מכירת דירה בירושה", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/mechirat-dira-beyerusha">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>

              <div
                className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--color-soft)] p-6 md:p-7 mb-6"
                aria-labelledby="bekitzur-yerusha"
              >
                <h2 id="bekitzur-yerusha" className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-3">
                  בקצרה: מכירת דירה שירשתם
                </h2>
                <p className="text-base text-[var(--color-ink)] leading-8 mb-0">
                  על הירושה עצמה אין מס שבח. המס נבדק רק כשמוכרים, ויש פטור למי שעומד בתנאי
                  החוק. כדי להעביר את הדירה לקונה צריך צו ירושה או צו קיום צוואה, ורישום של
                  היורשים כבעלים. עד שהצו מגיע אפשר לאסוף מסמכים, להזמין שמאי ולהסכים ביניכם
                  מה עושים. אם אחד היורשים מתנגד ואין הסכמה, בית המשפט מחליט. לפני שחותמים על
                  מסמך כלשהו, קחו עורך דין מקרקעין.
                </p>
              </div>

              <p className="text-base text-[var(--color-ink)] leading-8">
                המדריך הזה מתאים ל
                <strong className="text-[var(--color-primary)]">כל דירה שעברה בירושה</strong>, בכל
                בניין. אם הדירה נמצאת במתחם{" "}
                <TextLink href="/pinui-binui">פינוי בינוי</TextLink> ואתם שוקלים למכור לפני שהפרויקט
                מסתיים, קראו את{" "}
                <TextLink href="/pinui-binui/mechirat-dira">מכירת דירה לפני פינוי בינוי</TextLink>. אם
                כבר יש הסכם חתום עם יזם ואתם רוצים להבין מה עבר אליכם, קראו את{" "}
                <TextLink href="/pinui-binui/yorshim">ירושה דירה בפינוי בינוי</TextLink>.
              </p>

              <p className="mt-4 text-base text-[var(--color-ink)] leading-8">
                כמה יורשים? התחילו מהחלק על{" "}
                <TextLink href="#kama-yorshim">הסכם חלוקת עיזבון</TextLink>. הסדר בין האחים קודם
                לשיחה עם קונה, כי קונה רציני ישאל מי מוכר ומי חותם.
              </p>

              <p className="mt-5 text-base text-[var(--color-ink)] leading-8">
                רוצים לדעת כמה שווה הדירה שירשתם, או לדבר עם מישהו לפני שמתחילים בתהליך?
                אפשר להתקשר ל
                <a
                  href={`tel:${site.phoneDial}`}
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  {site.phone}
                </a>
                .
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hashlavim" title="השלבים: מצו ירושה עד רישום בטאבו">
              <p>
                יש שלושה שלבים לפני שהדירה עוברת לקונה. את השלישי אפשר להתחיל כבר היום.
              </p>
              <ol className="mt-2 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">צו ירושה או צו קיום צוואה.</strong>{" "}
                  אם אין צוואה, מבקשים צו ירושה. אם יש צוואה, מבקשים צו קיום צוואה. את שתי הבקשות
                  מגישים לרשם לענייני ירושה, וגם באינטרנט. אם מישהו מתנגד לבקשה, היא עוברת לבית
                  המשפט לענייני משפחה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">רישום היורשים כבעלים.</strong>{" "}
                  אם המנוח גר בישראל, אפשר לבקש את הצו ואת הרישום בטאבו בבקשה אחת. אם הדירה לא
                  רשומה בטאבו, בררו עם עורך הדין איפה היא רשומה ומה צריך להגיש שם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">איסוף המסמכים.</strong>{" "}
                  נסח טאבו עדכני, חוזה הרכישה של המוריש, היתר בנייה אם יש, אישור על תשלום ארנונה
                  וועד בית, ותעודות זהות של כל היורשים. שימו הכול בתיק אחד שכל היורשים יכולים
                  לראות.
                </li>
              </ol>
              <SourceNote sources={[REGISTRAR, INHERITANCE_LAW]} />
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="מה אפשר להתחיל לפני צו הירושה, ומה מחייב להמתין לו"
                columns={[{ key: "status", header: "מצב" }]}
                rows={[
                  {
                    label: "בירור זהות היורשים ושיחה עם עורך דין מקרקעין",
                    cells: { status: "אפשר להתחיל מיד" },
                  },
                  {
                    label: "איסוף מסמכים, שמאי ושיחה ראשונה עם קונים",
                    cells: { status: "אפשר להתחיל לפני שיש צו" },
                  },
                  {
                    label: "חתימה על זיכרון דברים או על חוזה מכר",
                    cells: { status: "רק אחרי שעורך הדין שלכם אישר" },
                  },
                  {
                    label: "העברת הבעלות בפועל בטאבו לשם הקונה",
                    cells: { status: "אחרי הצו ואחרי שהיורשים נרשמו" },
                  },
                ]}
                footnote="כל עוד העיזבון לא חולק, יורש לא יכול להעביר את זכותו בנכס מסוים מתוכו. כך כתוב בסעיף 7 לחוק הירושה."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="mas-shevach" title="מס שבח על דירת ירושה">
              <p>
                כשדירה עוברת בירושה אין מס שבח, כי לפי סעיף 4 לחוק מיסוי מקרקעין הורשה איננה
                מכירה. השאלה עולה כשהיורשים מוכרים את הדירה.
              </p>
              <p>סעיף 49ב(5) לחוק נותן פטור במכירה של דירת ירושה. צריך לעמוד בשלושת התנאים:</p>
              <ul className="mt-2 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מי מוכר.</strong> בן הזוג של המוריש,
                  ילד, נכד או צאצא אחר שלו, או בן זוג של צאצא. אח שירש אח לא נכלל.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה היה למוריש.</strong> דירת מגורים
                  אחת בלבד לפני הפטירה. לפי כל-זכות, גם חלק בדירה נוספת יכול לשלול את הפטור.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה היה קורה אילו הוא מכר.</strong>{" "}
                  אם המוריש עצמו היה פטור ממס במכירה, התנאי מתקיים.
                </li>
              </ul>
              <p>
                הפטור ניתן עד תקרת שווי שקבועה בחוק. מי שלא עומד בתנאים יכול לבדוק פטור אחר, למשל אם
                זו הדירה היחידה שלו.
              </p>
              <p>
                אין פטור? אם המוריש נפטר ב-1 באפריל 1981 או אחר כך, שווי הרכישה הוא זה שהיה נקבע אילו
                הוא עצמו מכר את הדירה. כך כתוב בסעיף 26. לכן כדאי לחפש את חוזה הרכישה של ההורים לפני
                שפונים לבדיקת מס.
              </p>
              <SourceNote sources={[TAX_LAW, EXEMPTION_GUIDE]} />
              <p className="text-sm text-[var(--color-muted)]">
                זה הסבר כללי ולא ייעוץ מס. מומלץ להתייעץ עם עו״ד מקרקעין או עם רואה חשבון לפני
                שקובעים מחיר וחותמים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="kama-yorshim" title="כמה יורשים, לא תמיד מסכימים">
              <p>
                כמה יורשים הם שותפים בירושה, וכל אחד מהם רוצה לפעמים משהו אחר. יש שלוש דרכים
                להתקדם.
              </p>
              <ul className="mt-2 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מוכרים יחד.</strong> כולם חותמים על
                  חוזה אחד מול הקונה, והכסף מתחלק לפי החלק של כל אחד. קבעו מראש מי מדבר עם הקונה
                  ומה המחיר הנמוך ביותר שכולם מקבלים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הסכם חלוקת עיזבון.</strong>{" "}
                  היורשים מחליטים מי מקבל מה. יורש אחד יכול לקבל את הדירה ואחר נכס אחר. אם יורש
                  משלם לאחרים מכסף שלא היה בעיזבון, החלק הזה נחשב במס שבח כאילו נמכר, ולכן בודקים
                  את זה לפני החתימה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בית המשפט.</strong> אין הסכם? העיזבון
                  מתחלק לפי צו של בית המשפט. אם אין הוראה אחרת בצוואה, דירה שאי אפשר לחלק נמסרת ליורש שמציע את המחיר הגבוה
                  ביותר, ולא פחות ממחיר השוק. אם אף אחד מהם לא קונה, היא נמכרת והכסף מתחלק. שותפים
                  שכבר רשומים כבעלים יכולים לדרוש פירוק שיתוף.
                </li>
              </ul>
              <SourceNote sources={[INHERITANCE_LAW, LAND_LAW, TAX_LAW]} />
              <p className="mt-4">
                יורש אחד מתנגד? שאלו אותו למה לפני ששולחים מכתב מעורך דין. אולי הוא חושב שהמחיר נמוך,
                אולי הוא גר בדירה, ואולי קשה לו להיפרד מהבית. על מחיר אפשר להביא שמאי שכולם בחרו. על
                מועד פינוי אפשר להסכים בכתב. אם זה לא עוזר, בקשו מעורך הדין הערכה של הזמן והעלות של
                הליך בבית המשפט, ורק אז תחליטו.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl mb-8">
              <p className="text-base text-[var(--color-ink)] leading-8">
                רוצים לבדוק כמה שווה דירת הירושה שלכם, או פשוט לשאול שאלה לפני שמתחילים?
                השאירו פרטים או התקשרו ל
                <a
                  href={`tel:${site.phoneDial}`}
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  {site.phone}
                </a>
                .
              </p>
            </div>
            <SellerLeadForm defaultPropertyType="דירת ירושה" pageContext="madrichim-mechirat-dira-beyerusha" />
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="binyan-yashan" title="דירת ירושה בבניין ישן">
              <p>
                אם הדירה נמצאת בבניין ישן, בדקו במחלקת ההנדסה של העירייה אם יש תוכנית להתחדשות
                ברחוב. שאלו גם את השכנים אם כבר נבחר יזם. התשובה משפיעה על המחיר ועל המסמכים שקונה
                יבקש.
              </p>
              <p>
                אם הבניין במתחם <TextLink href="/pinui-binui">פינוי בינוי</TextLink> ועוד לא נחתם
                הסכם, השאלה היא אם למכור עכשיו או לחכות לפרויקט. על זה כתבנו בעמוד{" "}
                <TextLink href="/pinui-binui/mechirat-dira">מכירת דירה לפני פינוי בינוי</TextLink>.
              </p>
              <p>
                אם המוריש כבר חתם עם יזם, בקשו עותק של ההסכם ושל כל הנספחים. בדקו מה כתוב בו על
                פטירה, על יורשים ועל מכירה של הדירה. ההסבר נמצא בעמוד{" "}
                <TextLink href="/pinui-binui/yorshim">ירושה דירה בפינוי בינוי</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="bli-lehitrotzetz" title="למכור בלי להתרוצץ">
              <p>
                אפשר לפרסם מודעה, לפנות למתווך או לדבר עם קונה ישיר. בכל דרך, קבעו מראש יורש אחד
                שמרכז את הטלפונים ואת הביקורים בדירה. אלה הדרכים שבהן אנחנו יכולים להיות בתמונה:
              </p>
              <ul className="mt-2 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">קנייה ישירה.</strong>{" "}
                  לפעמים אנחנו הקונים, גם של דירות ירושה. אז אנחנו הצד השני בעסקה, ושמאי מטעמכם צריך
                  לבדוק את המחיר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מכירה לקונה אחר.</strong>{" "}
                  לפעמים אנחנו מתווכים. העמלה נקבעת בהסכם כתוב לפני שמתחילים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מישהו עדיין גר בדירה.</strong>{" "}
                  ספרו לנו על זה בשיחה הראשונה. אם מסכימים שהוא נשאר אחרי המכירה, כותבים בחוזה עד
                  מתי ובאילו תנאים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">עוד אין צו.</strong>{" "}
                  אפשר לדבר איתנו גם לפני הצו, לבדוק את הנכס ולהבין מה חסר. המכירה עצמה תחכה לצו
                  ולרישום.
                </li>
              </ul>
              <p className="mt-4">
                בכל אחת מהדרכים, קחו עורך דין שעובד רק בשבילכם. הוא צריך לקרוא את ההצעה ואת החוזה
                לפני שאתם חותמים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "חוק מיסוי מקרקעין (שבח ורכישה), נבו",
          url: TAX_LAW.href,
        }}
      />

      <Section tone="soft">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              ירשתם דירה ורוצים למכור? בואו נבדוק יחד מה השווי והאפשרויות.
            </h2>
            <p className="text-base text-[var(--color-ink)] leading-8 mb-6">
              לפעמים אנחנו קונים את הדירה, ולפעמים מוכרים אותה לקונה אחר. השיחה הראשונה ללא
              עלות וללא התחייבות.
            </p>
          </div>
          <RevenueNote seller className="mb-6" />
          <SellerLeadForm id="lead-end" defaultPropertyType="דירת ירושה" pageContext="madrichim-mechirat-dira-beyerusha" />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/mechirat-dira-beyerusha"
        targets={[
          "pinui-binui-mechirat-dira",
          "pinui-binui-yorshim",
          "madrichim-yorshim",
          "pinui-binui",
          "madrichim-hub",
          "contact",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על מכירת דירה בירושה"
        tone="soft"
        includeSchema
      />
    </>
  );
}
