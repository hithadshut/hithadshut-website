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

const PATH = "/madrichim/matey-shipur-migun-adif";
const TITLE = "מתי שיפור מיגון עדיף על בניית ממ״ד חדש";
const DESCRIPTION =
  "שיפור מיגון אינו תחליף לממ״ד, אך הוא הפתרון הנכון בנסיבות מסוימות. מסגרת החלטה: מתי שיפור מיגון עדיף, מתי לא, ואיך להחליט.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

const MAMAD_PRICE = formatPriceRange(PRICING.mamadStandard);
const MIGUN_PRICE = formatPriceRange(PRICING.migunImprovement);

const MIGUN_SOURCE = {
  name: "שיפורי מיגון, תיקון 1 לתמ״א 40/א/1/1, מינהל התכנון",
  href: "https://www.gov.il/he/pages/adding_protected_space?chapterIndex=8",
  date: "נבדק 25.12.2026",
};
const MAMAD_QA_SOURCE = {
  name: "שאלות ותשובות על הקמת ממ״ד, מינהל התכנון",
  href: "https://www.gov.il/he/pages/ans_que_mamad",
  date: "נבדק 25.12.2026",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל המהותי בין שיפור מיגון לממ״ד תקני?",
    a: `ממ״ד תקני הוא חדר מוגן שנבנה לפי דרישות פיקוד העורף, עם דלת הדף, חלון הדף ומערכת אוורור וסינון. שיפור מיגון מחזק חדר שכבר קיים: קירות, חלון ודלת. הוא אינו ממ״ד, ולא מצפים ממנו לאותה הגנה. לפי הערכת שוק, ממ״ד תקני בבית פרטי עולה ${MAMAD_PRICE}, ושיפור מיגון ${MIGUN_PRICE}.`,
  },
  {
    q: "האם שיפור מיגון מספיק נגד טיל?",
    a: "אף אחד לא יכול להבטיח לכם את זה, ומי שמבטיח צריך להדליק אצלכם נורה אדומה. שיפור מיגון הוא חיזוק של חדר קיים, והוא לא מגיע למעמד של ממ״ד תקני. שאלו את המהנדס איזה חלק בחדר נשאר חלש גם אחרי העבודה. בזמן אזעקה פועלים לפי ההנחיות של פיקוד העורף לאזור שלכם.",
  },
  {
    q: "מתי לא כדאי להתחיל בשיפור מיגון?",
    a: "כשעוד לא בדקתם אם אפשר לבנות ממ״ד. זו הבדיקה הראשונה, כי שיפור מיגון נועד למקום שבו אי אפשר לבנות מרחב מוגן תקני. לא כדאי להתחיל גם כשאין מהנדס שראה את החדר, או כשהקבלן לא יודע להראות לפי איזה מפרט הוא עובד. בכל אחד מהמצבים האלה עוצרים ובודקים לפני שמשלמים.",
  },
  {
    q: "כמה זמן לוקח שיפור מיגון?",
    a: "אין מספר אחד שנכון לכל חדר. החלפה של דלת וחלון היא עבודה קצרה יותר מחיזוק של קירות ותקרה, וגם זמן האספקה של המוצרים משפיע. בקשו מהקבלן לוח זמנים כתוב: מתי מזמינים את הדלת והחלון, כמה ימים עובדים בתוך הדירה, ומתי החדר חוזר לשימוש. בקשו גם שייכתב מה קורה אם הוא מאחר.",
  },
  {
    q: "האם שיפור מיגון מעלה את ערך הבית?",
    a: "אין לנו נתון רשמי על זה, ולכן אנחנו לא נותנים אחוזים. קונים מבחינים בין דירה עם ממ״ד לבין דירה עם חדר מחוזק, ולכן אל תציגו שיפור מיגון כממ״ד במודעת מכירה. אם השווי חשוב להחלטה שלכם, שאלו שמאי מקרקעין שמכיר את השכונה. שמרו את התוכניות ואת האישורים של המוצרים, כי קונה יבקש לראות אותם.",
  },
  {
    q: "האם צריך אישור לשיפור מיגון?",
    a: "זה תלוי בעבודה. לפני שמתחילים שואלים את הוועדה המקומית אם צריך היתר, במיוחד כשמשנים את החזית, מחליפים חלון או נוגעים בקיר נושא. שואלים גם את פיקוד העורף איזה מפרט חל על החדר. בבית משותף בודקים אם העבודה נוגעת ברכוש המשותף. בקשו את התשובות בכתב, ואל תסתפקו במילה של הקבלן.",
  },
  {
    q: "מה אם הבית במתחם פינוי בינוי עתידי?",
    a: "בודקים קודם באיזה שלב הפרויקט באמת נמצא. פינוי בינוי לוקח 7 עד 12 שנים לפי הערכת שוק, ותוכנית שרק מדברים עליה היא לא תאריך. אם כבר יש היתר והפינוי קרוב, השקעה גדולה בדירה הישנה תיהרס עם הבניין. אם אין עדיין תוכנית מאושרת, אתם גרים בבית עוד שנים, והמיגון שלו חשוב.",
  },
  {
    q: "האם זה פתרון מתאים לאנשים מבוגרים?",
    a: "לפעמים. למי שמתקשה לרדת למקלט חשוב מאוד שהחדר המוגן יהיה בתוך הדירה וקרוב למיטה. קודם בודקים אם אפשר לבנות שם ממ״ד. אם אי אפשר, חיזוק של חדר השינה יכול להתאים. בדקו שאפשר לפתוח ולסגור את הדלת בלי מאמץ, שאין סף שנתקעים בו, ושיש מקום להליכון או לכיסא גלגלים.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="מתי שיפור מיגון עדיף על בניית ממ״ד חדש"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "מתי שיפור מיגון עדיף", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · מיגון"
        title="מתי שיפור מיגון עדיף על בניית ממ״ד חדש"
        subtitle="קודם בודקים אם אפשר לבנות ממ״ד. רק אחר כך משווים מחיר, זמן ותוכניות לבניין. ארבע שאלות וטעויות שכדאי להכיר."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "מתי שיפור מיגון", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/matey-shipur-migun-adif">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                שיפור מיגון עדיף בעיקר במצב אחד: כשבדקתם ואי אפשר לבנות ממ״ד תקני. הוא מחזק חדר קיים,
                ואינו תחליף לממ״ד. אם אפשר לבנות ממ״ד, הממ״ד עדיף. לפי הערכת שוק, שיפור מיגון עולה{" "}
                {MIGUN_PRICE}, וממ״ד תקני בבית פרטי {MAMAD_PRICE}. הטווחים קרובים זה לזה, ולכן לא
                מחליטים לפי המחיר לבד. מה כולל שיפור מיגון ואיך הוא נעשה, בעמוד{" "}
                <Link
                  href="/services/room-reinforcement"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  שיפור מיגון
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hashvaa-mehotit" title="ההשוואה המהותית">
              <p>
                ממ״ד תקני ושיפור מיגון מתחילים מאותו צורך, חדר מוגן בבית, ומגיעים לתוצאה שונה. ממ״ד הוא
                חדר מוגן שמתכננים ובונים לפי דרישות פיקוד העורף. שיפור מיגון הוא חיזוק של הקירות,
                החלונות והדלתות בחדר שכבר קיים, ואם צריך גם של הגג, לפי מפרט מיוחד של פיקוד העורף.
              </p>
              <SourceNote sources={[MIGUN_SOURCE, SOURCES.mamadStandards]} />
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="ממ״ד תקני לעומת שיפור מיגון"
                columns={[
                  { key: "mamad", header: "ממ״ד תקני" },
                  { key: "shipur", header: "שיפור מיגון" },
                ]}
                rows={[
                  {
                    label: "מה בונים",
                    cells: { mamad: "חדר מוגן, צמוד לדירה ונכנסים אליו מתוכה", shipur: "חיזוק של חדר קיים" },
                  },
                  {
                    label: "קירות",
                    cells: { mamad: "עובי ומידות לפי דרישות פיקוד העורף", shipur: "חיזוק על הקיר הקיים, לפי תכנון של מהנדס" },
                  },
                  {
                    label: "דלת וחלון",
                    cells: { mamad: "דלת הדף וחלון הדף לפי ת״י 4422", shipur: "לפי המפרט של העבודה. בקשו אישור לכל מוצר" },
                  },
                  {
                    label: "אוורור וסינון",
                    cells: { mamad: "מערכת לפי ת״י 4570", shipur: "שואלים מראש אם זה כלול" },
                  },
                  {
                    label: "מעמד",
                    cells: { mamad: "מרחב מוגן תקני, אחרי אישור פיקוד העורף", shipur: "חדר מחוזק. אינו ממ״ד" },
                  },
                  {
                    label: "מחיר, הערכת שוק",
                    cells: { mamad: `${MAMAD_PRICE}, בבית פרטי`, shipur: MIGUN_PRICE },
                  },
                  {
                    label: "מה קובע את הזמן",
                    cells: { mamad: "תכנון, אישורים, יסודות ויציקה", shipur: "היקף החיזוק ואספקה של דלת וחלון" },
                  },
                ]}
                footnote="שיפור מיגון אינו ממ״ד. הוא פתרון למקום שבו אי אפשר לבנות ממ״ד."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="metay-shipur-adif" title="מתי שיפור מיגון הוא הבחירה הנכונה">
              <p>
                יש מצב אחד ברור, ושלושה מצבים שבהם צריך לחשוב לפני שמחליטים:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">אי אפשר לבנות ממ״ד.</strong> זה המצב
                  הברור. מינהל התכנון מתאר שיפורי מיגון במקרים שבהם הוכח שאי אפשר לבנות מרחב מוגן תקני.
                  מהנדס בודק את המבנה, את המקום הפנוי ואת הגישה, וכותב מה מצא. איך בודקים בית ותיק,
                  במדריך על{" "}
                  <Link
                    href="/memad/binyan-yashan"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    ממ״ד לבניין ישן
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">התקציב מוגבל.</strong> שיפור מיגון עולה{" "}
                  {MIGUN_PRICE}, וממ״ד תקני בבית פרטי מתחיל ב-
                  {PRICING.mamadStandard.min.toLocaleString("en-US")} ₪ + מע״מ. בקשו הצעה כתובה לשני
                  הפתרונות לפני שמוותרים על ממ״ד. לפעמים ההפרש קטן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">צריך פתרון מהר.</strong> חיזוק של חדר
                  קיים לא מצריך יסודות חדשים. אבל גם כאן מחכים לתכנון, למוצרים ולפעמים לאישור. בקשו
                  תאריך סיום בכתב, והשוו אותו ללוח הזמנים של ממ״ד.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הבניין מיועד להתחדשות.</strong> אם
                  הדירה תיהרס בקרוב, השקעה גדולה בה לא תחזור אליכם. בדקו באיזה שלב נמצאת התוכנית, ולא
                  רק מה מספרים השכנים.
                </li>
              </ol>
              <SourceNote sources={[MIGUN_SOURCE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="metay-mamad-adif" title="מתי עדיף להתעקש על ממ״ד תקני">
              <p>
                בארבעה מצבים כדאי לבדוק ממ״ד עד הסוף, ולא להתפשר על חדר מחוזק:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">יש מקום לחדר נוסף.</strong> הגודל
                  הקבוע בתקנות הוא 9 מ״ר נטו לדירה. במקרים חריגים פיקוד העורף רשאי לאשר חדר קטן יותר,
                  אבל לא פחות מ-5 מ״ר נטו. לכן גם חצר קטנה שווה בדיקה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בונים או מרחיבים בית.</strong> כשיש כבר
                  מהנדס, קבלן ובטון באתר, מתכננים את הממ״ד יחד עם הבנייה. פירוט במדריך על{" "}
                  <Link
                    href="/memad/bayit-prati"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    ממ״ד לבית פרטי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">צריך אישור שזה ממ״ד.</strong> אם אתם
                  רוצים חדר שמוכר כמרחב מוגן תקני, חדר מחוזק לא ייתן לכם את זה. במסלול הפטור מהיתר,
                  למשל, אפשר היה להקים רק ממ״ד תקני או מוגדל, ולא פתרון אחר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חסר חדר בבית.</strong> ממ״ד משמש ביום
                  יום כחדר שינה או חדר עבודה. שיפור מיגון לא מוסיף מטרים, הוא רק מחזק חדר שכבר יש לכם.
                </li>
              </ol>
              <SourceNote sources={[MAMAD_QA_SOURCE]} />
              <p>
                גרים קרוב לגבול? דברו עם פיקוד העורף ועם מחלקת ההנדסה ברשות שלכם לפני שבוחרים פתרון. שם
                יודעים מה ההנחיות ליישוב, ואם יש תוכנית מיגון שאפשר להצטרף אליה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="masgeret-haclata" title="מסגרת החלטה: 4 שאלות">
              <p>
                ענו על השאלות לפי הסדר, ואל תדלגו על הראשונה:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">אפשר לבנות ממ״ד?</strong> מהנדס בודק,
                  לא קבלן שמוכר רק פתרון אחד. אם כן, ממשיכים עם ממ״ד. אם לא, מבקשים את הנימוק בכתב.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה המחיר המלא של כל אפשרות?</strong>{" "}
                  משווים שתי הצעות שכוללות תכנון, אישורים, מוצרים, עבודה, גמר ומע״מ. הצעה שמדברת רק על
                  דלת וחלון היא לא הצעה לחדר מוגן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כמה זמן תגורו כאן?</strong> בודקים אם
                  הבניין נמצא במתחם, אם יש תוכנית ואם יש היתר. בית שנשארים בו שנים מצדיק בדיקה רצינית של
                  ממ״ד.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי ישתמש בחדר?</strong> סופרים כמה
                  אנשים ייכנסו אליו, ובודקים שגם מי שהולך לאט יגיע אליו בזמן.
                </li>
              </ol>
              <p>
                את מסלולי הרישוי לתוספת ממ״ד לבית קיים מסביר{" "}
                <TextLink href={MAMAD_QA_SOURCE.href}>מינהל התכנון באתר gov.il</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="taoyt-pat" title="טעויות נפוצות בבחירה">
              <p>
                חמש טעויות שכדאי להכיר לפני שחותמים עם קבלן:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">בוחרים לפי מחיר בלבד.</strong> שיפור
                  מיגון זול יותר, אבל אם אפשר היה לבנות ממ״ד, שילמתם על פתרון חלש יותר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">שוכחים את התוכניות לבניין.</strong> לפני
                  השקעה גדולה בודקים במחלקת ההנדסה אם יש תוכנית להריסה, ובאיזה שלב היא.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מאמינים להבטחה ״זה כמו ממ״ד״.</strong>{" "}
                  חדר מחוזק הוא לא ממ״ד. בקשו לראות את המפרט של פיקוד העורף שלפיו הקבלן עובד, ואת
                  האישור של כל מוצר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חוסכים על הדלת.</strong> דלת כניסה חזקה
                  אינה דלת הדף. בקשו בהצעה את שם היצרן, את הדגם ואת התקן, ובדקו שזה מה שהגיע לבית.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">דוחים את ההחלטה.</strong> ״נחכה לפינוי
                  בינוי״ יכול להימשך שנים. גם אם לא בונים עכשיו, קבעו היום לאן נכנסים באזעקה, ובדקו
                  שכולם מגיעים לשם בזמן.
                </li>
              </ul>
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

      <MamadPartnerCTA
        title="ממ״ד או שיפור מיגון?"
        text="בודקים קודם אם אפשר לבנות ממ״ד. שיפור מיגון הוא הפתרון כשהתשובה היא לא."
      />

      <RelatedLinks
        seed="madrichim/shipur-migun"
        targets={["room-reinforcement", "building-mamad", "memad-binyan-yashan"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על שיפור מיגון מול ממ״ד"
        tone="soft"
        includeSchema
      />
    </>
  );
}
