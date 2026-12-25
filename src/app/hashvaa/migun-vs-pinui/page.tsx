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
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { formatPriceRange, PRICING } from "@/lib/data/pricing";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/hashvaa/migun-vs-pinui";
const TITLE = "מיגון מול פינוי בינוי 2026: מתי מה מתאים";
const DESCRIPTION =
  "שיפור מיגון מחזק חדר אחד בדירה. פינוי בינוי הורס מתחם שלם ובונה חדש, ולוקח 7 עד 12 שנים. איך מחליטים לפי מספר הדירות, מצב הבניין, הגיל והתקציב.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

const MIGUN_PRICE = formatPriceRange(PRICING.migunImprovement);
const MAMAD_PRICE = formatPriceRange(PRICING.mamadStandard);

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
    q: "מה ההבדל המהותי בין שיפור מיגון לפינוי בינוי?",
    a: `שיפור מיגון מחזק חדר אחד בדירה שלכם, והבניין נשאר כמו שהוא. לפי הערכת שוק הוא עולה ${MIGUN_PRICE}, ואתם משלמים. בפינוי בינוי הורסים מתחם שלם, עם 24 דירות קיימות לפחות, ובונים חדש. בעל דירה לא משלם על הבנייה, אבל לפי הערכת שוק זה לוקח 7 עד 12 שנים.`,
  },
  {
    q: "מתי שיפור מיגון מתאים?",
    a: "כשבדקתם ואי אפשר לבנות ממ״ד תקני, ואתם צריכים חדר מחוזק בדירה שבה אתם גרים. זה נכון גם אם מדברים בבניין על פינוי בינוי, כל עוד אין תוכנית מאושרת. שיפור מיגון אינו ממ״ד, ולכן קודם שואלים מהנדס אם אפשר לבנות ממ״ד, ומבקשים תשובה בכתב.",
  },
  {
    q: "מתי פינוי בינוי הפתרון הנכון?",
    a: "כשיש במתחם 24 דירות קיימות לפחות, כשהבניינים ישנים והבעיה גדולה מחדר אחד, וכשהשכנים מוכנים להתארגן. צריך גם שהעירייה תאשר מספיק דירות חדשות, כי המכירה שלהן מממנת את הפרויקט. מי שצריך פתרון בשנתיים הקרובות לא יקבל אותו כאן, כי התהליך לוקח שנים.",
  },
  {
    q: "האם שניהם מספקים אותה רמת הגנה?",
    a: "לא. בדירה חדשה יש לרוב ממ״ד שמתוכנן יחד עם הבניין. שיפור מיגון הוא חיזוק של חדר קיים, והוא לא מגיע למעמד של ממ״ד תקני. מצד שני, הממ״ד בדירה החדשה מגיע רק במסירת המפתח. עד אז אתם צריכים מקום מוגן בדירה הישנה, או מקלט שאפשר להגיע אליו בזמן.",
  },
  {
    q: "איך מחליטים בין השניים?",
    a: "עונים על ארבע שאלות. כמה דירות יש במתחם? האם יש כבר תוכנית, ובאיזה שלב היא? האם השכנים רוצים להתקדם? ומתי אתם צריכים את החדר המוגן? שתי השאלות הראשונות נבדקות במחלקת ההנדסה של העירייה. אם אין תוכנית והצורך דחוף, מתחילים בבדיקה של מיגון לדירה שלכם.",
  },
  {
    q: "האם אפשר לעשות שיפור מיגון ואז פינוי בינוי?",
    a: "כן. החיזוק בדירה לא מונע מהבניין להתקדם. השאלה היא כמה שנים תיהנו ממנו, כי בסוף הבניין נהרס יחד עם החדר. בקשו מהנציגות או מהעירייה לדעת אם התוכנית אושרה ואם יש היתר. אל תסמכו על כך שהיזם יחזיר לכם את ההשקעה, אלא אם זה כתוב בהסכם.",
  },
  {
    q: "האם זה עניין של גיל הדייר?",
    a: "גם, אבל לא חייבים לחכות לסוף הבנייה. מי שמלאו לו 70 ביום שנחתמה העסקה הראשונה בבניין, וגר בדירה שנתיים לפחות, זכאי להצעה נוספת מלבד דירת התמורה. מגיל 75 הבחירה רחבה יותר: בית הורים, דירה חלופית או כסף לרכישת דירה. מומלץ להתייעץ עם עו״ד מקרקעין.",
  },
  {
    q: "מה עם בניין שאינו במתחם של 24 יחידות?",
    a: "מתחת ל-24 דירות קיימות אין פינוי בינוי. לדירה אחת בודקים ממ״ד, ואם אי אפשר לבנות אותו, שיפור מיגון. לבניין כולו בודקים חלופת שקד, אם יש בו ארבע דירות לפחות ויותר משני בעלים. שם, תביעה נגד בעל דירה שמסרב דורשת בעלים של שני שלישים מהדירות ומהרכוש המשותף.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="שיפור מיגון מול פינוי בינוי 2026: מתי כל פתרון מתאים"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "השוואות", url: "/hashvaa" },
          { name: "שיפור מיגון מול פינוי בינוי", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="השוואה · התחדשות עירונית"
        title="שיפור מיגון מול פינוי בינוי 2026: מתי כל פתרון מתאים"
        subtitle="האחד מחזק חדר בדירה שלכם. השני מחליף את כל הבניין. מתי כל אחד מתאים, מה משתנה מגיל 70, ומה בודקים לפני שמחליטים."
        crumbs={[
          { name: "השוואות", href: "/hashvaa" },
          { name: "שיפור מיגון מול פינוי בינוי", href: PATH },
        ]}
      />

      <WithRail path="/hashvaa/migun-vs-pinui">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                שיפור מיגון מתאים למי שצריך חדר מחוזק בדירה שבה הוא גר, ואי אפשר לבנות לו ממ״ד. פינוי
                בינוי מתאים למתחם של 24 דירות קיימות לפחות, שבו השכנים מוכנים להתארגן לתהליך של 7 עד 12
                שנים, לפי הערכת שוק. שיפור מיגון עולה {MIGUN_PRICE}, ואתם משלמים. בפינוי בינוי בעל הדירה
                לא משלם על הבנייה. ההחלטה תלויה במספר הדירות, במצב הבניין, בתקציב ובזמן שיש לכם.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="shtei-gishot" title="שתי גישות שונות לחלוטין">
              <p>
                שיפור מיגון ופינוי בינוי לא מתחרים זה בזה. הם פותרים בעיות שונות.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">שיפור מיגון</strong> הוא החלטה של דירה
                אחת. מחזקים את הקירות, החלונות והדלתות של חדר קיים, לפי מפרט של פיקוד העורף. מינהל התכנון
                מתאר אותו למקרים שבהם הוכח שאי אפשר לבנות מרחב מוגן תקני. המחיר הוא {MIGUN_PRICE}, לפי
                הערכת שוק. הבניין נשאר כמו שהוא, והדירה נשארת אותה דירה עם חדר מחוזק.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">פינוי בינוי</strong> הוא החלטה של מתחם
                שלם. הורסים את הבניינים ובונים חדשים במקומם. בעל דירה לא משלם על הבנייה, ומקבל דירה חדשה,
                לרוב עם ממ״ד. במרכז הארץ היא גדולה בדרך כלל ב-15 עד 35 מ״ר, לפי הערכת שוק. מה שמחייב הוא
                מה שכתוב בהסכם.
              </p>
              <SourceNote sources={[MIGUN_SOURCE, SOURCES.pinuiLaw]} />
              <p>
                לכן לא שואלים מה עדיף, אלא איזה פתרון מתאים למצב שלכם. מה כולל{" "}
                <Link
                  href="/services/room-reinforcement"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  שיפור מיגון
                </Link>
                {" "}מוסבר בעמוד השירות, והשלבים והסיכונים של{" "}
                <Link
                  href="/pinui-binui"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  פינוי בינוי
                </Link>
                {" "}במדריך המלא.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hashvaa-mefurtett" title="השוואה מפורטת">
              <p>
                שמונה הבדלים בין שיפור מיגון לפינוי בינוי:
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="שיפור מיגון לעומת פינוי בינוי"
                columns={[
                  { key: "migun", header: "שיפור מיגון" },
                  { key: "pinui", header: "פינוי בינוי" },
                ]}
                rows={[
                  {
                    label: "מה עושים",
                    cells: { migun: "מחזקים חדר קיים בדירה", pinui: "הורסים מתחם ובונים חדש" },
                  },
                  {
                    label: "היקף",
                    cells: { migun: "דירה אחת", pinui: "24 דירות קיימות לפחות" },
                  },
                  {
                    label: "זמן",
                    cells: { migun: "לפי היקף העבודה והאישורים. בקשו לוח זמנים בכתב", pinui: "7 עד 12 שנים, הערכת שוק" },
                  },
                  {
                    label: "מחיר לבעל הדירה",
                    cells: { migun: `${MIGUN_PRICE}, הערכת שוק`, pinui: "לא משלמים על הבנייה" },
                  },
                  {
                    label: "מה מקבלים בסוף",
                    cells: { migun: "אותה דירה עם חדר מחוזק, שאינו ממ״ד", pinui: "דירה חדשה, לרוב גדולה יותר ועם ממ״ד" },
                  },
                  {
                    label: "איפה גרים בזמן העבודה",
                    cells: { migun: "שואלים את הקבלן אם אפשר להישאר בדירה", pinui: "בשכירות, מהפינוי ועד המפתח" },
                  },
                  {
                    label: "מי מחליט",
                    cells: { migun: "אתם. אם העבודה נוגעת ברכוש המשותף, גם השכנים", pinui: "בעלי הדירות יחד, מול יזם ועירייה" },
                  },
                  {
                    label: "אם מישהו מסרב",
                    cells: {
                      migun: "העבודה בתוך הדירה לא תלויה בפרויקט של כל הבניין",
                      pinui: "לתביעה צריך בעלים של שני שלישים מהדירות במתחם, 60% בכל בניין ויותר ממחצית הרכוש המשותף בכל בניין",
                    },
                  },
                ]}
                footnote="הרוב בפינוי בינוי מאפשר לתבוע. הוא לא מחייב אף אחד לחתום, ובית המשפט מחליט."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="metay-migun" title="מתי שיפור מיגון מספיק">
              <p>
                אף חדר מחוזק הוא לא ממ״ד. ובכל זאת, בארבעה מצבים שיפור מיגון הוא צעד הגיוני:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">אי אפשר לבנות ממ״ד.</strong> מהנדס בדק
                  את המבנה ואת המקום, וכתב למה. זו הסיבה הראשית לבחור בשיפור מיגון.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">התקציב מוגבל.</strong> שיפור מיגון עולה{" "}
                  {MIGUN_PRICE}, וממ״ד תקני בבית פרטי {MAMAD_PRICE}. הטווחים קרובים, ולכן מבקשים הצעה גם
                  לממ״ד לפני שמוותרים עליו. את ההבדלים מסביר עמוד{" "}
                  <TextLink href="/memad">סוגי הממ״ד והמיגון</TextLink>.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הצורך הוא עכשיו.</strong> פינוי בינוי לא
                  ייתן לכם חדר מוגן השנה. גם אם הבניין בתחילת הדרך, צריך לדעת לאן נכנסים באזעקה הבאה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">אין פרויקט באופק.</strong> הבניין לא
                  במתחם, השכנים לא מאורגנים, או שהעירייה לא מאשרת תוכנית ברחוב שלכם.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="metay-pinui" title="מתי פינוי בינוי הפתרון הנכון">
              <p>
                פינוי בינוי שווה בדיקה כשארבעת הדברים האלה מתקיימים יחד:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">יש מספיק דירות.</strong> צריך מתחם של 24
                  דירות קיימות לפחות. סופרים את כל הבניינים שנכנסים לתוכנית, לא רק את שלכם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הבעיה גדולה מחדר אחד.</strong> אם
                  הצנרת, המדרגות והשלד ישנים, חיזוק של חדר בדירה לא ישנה את מצב הבניין. בקשו ממהנדס
                  מבנים חוות דעת על הבניין כולו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">יש ליזם מה למכור.</strong> הדירות
                  הנוספות מממנות את הבנייה ואת שכר הדירה שלכם. אם העירייה מאשרת מעט דירות, הפרויקט לא
                  יחזיק.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">השכנים רוצים.</strong> תביעה נגד דייר
                  סרבן אפשרית רק כשיש בעלים של שני שלישים מהדירות במתחם, 60% בכל בניין ויותר ממחצית
                  הרכוש המשותף בכל בניין. עדיף להגיע להסכמה ולא לבית משפט.
                </li>
              </ul>
              <SourceNote sources={[SOURCES.pinuiLaw, SOURCES.pinuiKolzchut]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="masgeret-haclata" title="מסגרת החלטה לפי גיל ובניין">
              <p>
                בגיל 70 ומעלה השאלה הראשונה היא הזמן. פינוי בינוי לוקח 7 עד 12 שנים לפי הערכת שוק, וזה
                זמן ארוך. אבל לא תמיד צריך לחכות לסוף.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">מה יש בפינוי בינוי לבני 70 ומעלה:</strong>{" "}
                מגיל 70 היזם חייב להציע חלופה נוספת לדירת התמורה, ומגיל 75 בחירה בין בית הורים, דירה
                חלופית וכסף לרכישת דירה. הגיל נקבע ביום שנחתמה העסקה הראשונה בבניין, וצריך לגור בדירה
                שנתיים לפחות. התנאים המלאים במדריך על{" "}
                <Link
                  href="/pinui-binui/kshishim"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  זכויות קשישים בפינוי בינוי
                </Link>
                .
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">מה יש בשיפור מיגון:</strong> אתם נשארים
                בבית ובשכונה, ולא תלויים בחתימה של כל השכנים. החיסרון הוא שהבניין לא משתנה: אין מעלית
                חדשה, והחדר אינו ממ״ד. לפני שמתחילים בודקים שהדלת החדשה נפתחת ונסגרת בלי מאמץ, ושהחדר
                קרוב למקום שבו ישנים. מה עושים בפועל, בעמוד{" "}
                <Link
                  href="/services/room-reinforcement"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  חיזוק חדר קיים
                </Link>
                .
              </p>
              <p>
                מי שמתכנן לגור בדירה עוד שנים רבות יכול לקדם את שני הדברים: לבדוק מיגון לדירה עכשיו,
                ולהתארגן עם השכנים לפרויקט. שואלים קודם אם יש תוכנית, כדי לא להשקיע בחדר שייהרס בקרוב.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="ma-livchok" title="מה לבדוק לפני החלטה">
              <p>
                חמש בדיקות, לפי הסדר:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">כמה דירות יש במתחם.</strong> מ-24 דירות
                  קיימות בודקים פינוי בינוי. בבניין אחד בודקים חלופת שקד.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה מצב הבניין.</strong> מזמינים מהנדס
                  מבנים, ושואלים אותו שתי שאלות: מה מצב השלד, ואם אפשר להוסיף ממ״ד לדירה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה חושבים השכנים.</strong> עוברים בין
                  הדירות לפני שמדברים עם יזם, ורושמים מי בעד, מי נגד ומה מפריע לו.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כמה זמן תגורו כאן.</strong> אם אתם
                  צריכים לעבור בשנתיים הקרובות, פינוי בינוי לא יספיק.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כמה כסף יש עכשיו.</strong> שיפור מיגון
                  עולה {MIGUN_PRICE}, ואתם משלמים. בקשו הצעה שכוללת תכנון, מוצרים, עבודה וגמר.
                </li>
              </ol>
              <p>
                מידע רשמי על התהליך ועל הזכויות יש ב
                <TextLink href={SOURCES.renewalGuide.href}>מדריך להתחדשות עירונית של כל-זכות</TextLink>,
                ועל תוספת ממ״ד לדירה קיימת ב
                <TextLink href="https://www.gov.il/he/pages/ans_que_mamad">
                  שאלות ובתשובות של מינהל התכנון
                </TextLink>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "שיפורי מיגון, מינהל התכנון",
          url: MIGUN_SOURCE.href,
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              מתלבטים בין שיפור מיגון לפינוי בינוי? בדקו את המצב הספציפי.
            </h2>
            <RevenueNote className="mb-6"
              lead="נבדוק אם הבניין מתאים לפינוי בינוי, או שכדאי לבדוק מיגון לדירה שלכם."
            />
          </div>
          <InlineLeadForm
            title="שיפור מיגון או פינוי בינוי: בואו נדבר"
            subtitle="השאירו שם וטלפון. נבחן את המצב של הבניין שלכם."
            defaultService="mamad"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="hashvaa/migun-vs-pinui"
        targets={["room-reinforcement", "pinui-binui", "pinui-binui-kshishim"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על שיפור מיגון מול פינוי בינוי"
        tone="soft"
        includeSchema
      />
    </>
  );
}
