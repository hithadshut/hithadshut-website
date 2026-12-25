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
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import TextLink from "@/components/TextLink";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

/** The tax law, opened and read on 2026-12-25. */
const TAX_LAW = "https://www.nevo.co.il/law_html/law01/276_002.htm";

const PATH = "/madrichim/dirot-temura-vs-dirot-mukdamot";
const TITLE = "דירת תמורה מול דירה מוקדמת בפינוי בינוי";
const DESCRIPTION =
  "דירת תמורה היא הדירה החדשה במתחם. דירה מוקדמת היא דירה קיימת במקום אחר. מה ההבדל, מה מגיע מגיל 70 ומגיל 75, ומה לבדוק לפני שמוותרים על הדירה החדשה.";
const PUBLISHED_DATE = "2026-05-05";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל הבסיסי בין דירת תמורה לדירה מוקדמת?",
    a: "דירת תמורה היא הדירה החדשה שתיבנה במתחם. לפי הערכת שוק מקבלים אותה 7 עד 12 שנים אחרי תחילת ההתארגנות. דירה מוקדמת היא דירה קיימת במקום אחר, שהיזם קונה עבור בעל הדירה. מי שמקבל אותה מוותר על הדירה החדשה. דירת תמורה מציעים לכל בעל דירה. דירה מוקדמת מקבל רק מי שהחוק או ההסכם נותנים לו אותה.",
  },
  {
    q: "מי זכאי לדירה מוקדמת?",
    a: "מגיל 75 היזם חייב לכלול דירה חלופית בין האפשרויות שהוא מציע, ובעל הדירה בוחר. בגיל 70 עד 74 היזם חייב להציע חלופה אחת לפחות, והוא בוחר איזו, כך שזו לא תמיד תהיה דירה אחרת. בשני הגילים צריך לגור בדירה שנתיים לפחות ביום שנחתמה העסקה הראשונה בבניין. מתחת לגיל 70 זה בדרך כלל עניין של משא ומתן, והיזם יכול לסרב.",
  },
  {
    q: "האם דירה מוקדמת שווה כספית לדירת תמורה?",
    a: "כשהדירה המוקדמת היא החלופה שהחוק נותן לקשיש, השווי שלה צריך להיות דומה לשווי המהוון של דירת התמורה, כלומר לשווי שלה כשמחשבים אותו להיום. בגיל צעיר יותר השווי נקבע במשא ומתן, ואין מספר שמחייב את היזם. בקשו משמאי שמייצג את הדיירים להעריך את שתי הדירות, ולכתוב ממה נובע ההפרש ביניהן. כך רואים על כמה כסף מוותרים כדי לא לחכות.",
  },
  {
    q: "מה היתרונות של דירה מוקדמת?",
    a: "הדירה כבר קיימת, אפשר לראות אותה לפני שחותמים, ועוברים פעם אחת במקום פעמיים. אפשר גם לבקש מקום אחר, למשל ליד הילדים או בבניין עם מעלית. החיסרון הוא שמוותרים על הדירה החדשה במתחם. לפני שמחליטים כדאי לבדוק את מצב הדירה, את הרישום בטאבו ואת המועד שבו היא נמסרת לכם.",
  },
  {
    q: "האם קשיש חייב לקבל דירה מוקדמת?",
    a: "לא. דירת התמורה תמיד נשארת אפשרית. מגיל 70 היזם חייב להציע חלופה אחת לפחות מלבדה. מגיל 75 הוא חייב להציע בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה, ובעל הדירה מחליט. מי שרוצה את הדירה החדשה במתחם מקבל אותה. הפירוט בעמוד זכויות קשישים בפינוי בינוי.",
  },
  {
    q: "האם הדירה המוקדמת יכולה להיות באזור אחר לגמרי?",
    a: "כן, אם היזם מסכים וזה כתוב בהסכם. כדאי להגיע לשיחה עם רשימה קצרה: עיר או שכונה, קומה, מעלית, מספר חדרים ומרחק מהמשפחה. בקשו שההסכם יתאר דירה מסוימת ולא ״דירה דומה באזור״. אם הדירה עוד לא נבחרה, כתבו עד מתי בוחרים אותה ומה קורה אם לא מצאתם דירה מתאימה עד אז.",
  },
  {
    q: "מה קורה למיסים בדירה מוקדמת?",
    a: "הפטור ממס שבח בפינוי בינוי נמצא בסעיף 49כב לחוק מיסוי מקרקעין, והוא תלוי בתנאים ובתקרת שווי. לקשישים יש בחוק סעיפים נפרדים על מכירת הדירה החלופית ועל רכישת דירה אחרת. לכן התשובה תלויה בגיל ובמבנה העסקה. מומלץ להתייעץ עם עו״ד מקרקעין לפני החתימה, ולכתוב בהסכם מי משלם אם הפטור לא חל.",
  },
  {
    q: "מתי כדאי לבחור דירה מוקדמת?",
    a: "כדאי לבדוק אותה כשקשה לחכות 7 עד 12 שנים, כששני מעברים הם עומס גדול מדי, או כשממילא רציתם לעבור לעיר אחרת. במשפחה עם כמה יורשים צריך קודם להסכים מה מעדיפים. מי שרוצה להישאר בשכונה ומסוגל לעבור פעמיים יכול להעדיף את דירת התמורה. לפני שבוחרים, תנו לשמאי ולעורך הדין של הדיירים לראות את שתי ההצעות.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="דירת תמורה מול דירה מוקדמת בפינוי בינוי"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "דירת תמורה מול דירה מוקדמת", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · השוואת מודלים"
        title="דירת תמורה מול דירה מוקדמת בפינוי בינוי"
        subtitle="דירה חדשה במתחם בעוד כמה שנים, או דירה קיימת במקום אחר. מה ההבדל, למי מתאימה כל אפשרות, ומה לבדוק לפני שחותמים."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "דירת תמורה מול דירה מוקדמת", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/dirot-temura-vs-dirot-mukdamot">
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
                  <strong>דירת תמורה היא הדירה החדשה שתיבנה במתחם, ודירה מוקדמת היא דירה קיימת שהיזם קונה עבורכם במקומה.</strong> לדירת התמורה מחכים 7 עד 12 שנים מתחילת ההתארגנות, לפי הערכת שוק. לדירה מוקדמת לא מחכים עד סוף הבנייה, אבל מוותרים על הדירה החדשה. מגיל 75 היזם חייב להציע גם דירה חלופית, ובעל הדירה בוחר. בגיל 70 עד 74 הוא חייב להציע חלופה אחת לפחות, והוא בוחר איזו. בגיל צעיר יותר צריך בדרך כלל להסכים על זה עם היזם. לפני שבוחרים, שמאי של הדיירים משווה בין השווי של שתי הדירות.
                </p>
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                דירת תמורה מציעים לכל בעל דירה. דירה מוקדמת תלויה בהסכמה של היזם, אלא אם בעל הדירה קשיש והחוק מחייב להציע לו חלופה. בהמשך יש טבלת השוואה, חישוב לפי גיל וארבע מלכודות. למסגרת רחבה ראו את המדריך על{" "}
                <TextLink href="/pinui-binui/temurot">תמורות בפינוי בינוי</TextLink>.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hagdara" title="דירת תמורה היא הדירה החדשה במקום">
              <p>
                דירת תמורה היא הדירה החדשה שתיבנה במתחם במקום הדירה הישנה. במרכז הארץ היא גדולה בדרך כלל ב-15 עד 35 מ״ר, לפי הערכת שוק. מקבלים אותה אחרי שהבניין הישן נהרס והחדש נבנה, 7 עד 12 שנים מתחילת ההתארגנות. בזמן הבנייה גרים בשכירות, והיזם משלם את שכר הדירה עד המפתח.
              </p>
              <p>
                זו התמורה הרגילה, ומציעים אותה לכל בעל דירה בכל גיל. לרוב יש לה מרפסת, חניה ומחסן, אבל החוק לא קובע תמורה. מה שקובע הוא ההסכם. בקשו שיופיעו בו מספר הדירה, הקומה, הכיוונים, השטח ושיטת המדידה. מפרט הגמר צריך להיות בנספח, עם פירוט ולא במילים כלליות.
              </p>
              <p>
                הסיכון הגדול הוא יזם שנעצר אחרי ההריסה. לכן לפני הפינוי צריכה להיות אצל עורך הדין שלכם ערבות על שווי הדירה החדשה. הסוגים מוסברים בעמוד{" "}
                <TextLink href="/pinui-binui/eravut">ערבויות בפינוי בינוי</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hagdara-2" title="דירה מוקדמת היא דירה שכבר קיימת">
              <p>
                דירה מוקדמת היא דירה קיימת במקום אחר, שהיזם קונה עבור בעל הדירה במקום הדירה החדשה במתחם. בחוק פינוי ובינוי כתוב ״דירה חלופית״, וזו אחת החלופות לבעלי דירות מגיל 70. עוברים פעם אחת, ולא חוזרים למתחם אחרי הבנייה.
              </p>
              <p>
                השם מטעה מעט. ״מוקדמת״ לא אומר שהדירה מחכה לכם ביום החתימה. בקשו שיהיה בהסכם תאריך מסירה, ושהוא יהיה לפני הפינוי. עד שהדירה רשומה על שמכם, או עד שיש ערבות על השווי שלה, אל תמסרו את המפתח של הדירה הישנה.
              </p>
              <p>
                אפשרות דומה היא כסף לרכישת דירה: היזם משלם, ואתם מחפשים וקונים לבד. זה נותן חופש לבחור, ודורש ליווי של עורך דין גם ברכישה. מי שלא רוצה לחכות ולא מקבל הצעה כזאת מהיזם יכול לבדוק{" "}
                <TextLink href="/pinui-binui/mechirat-dira">מכירת דירה לפני פינוי בינוי</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hashvaa" title="טבלת השוואה: שני המודלים זה מול זה">
              <p>
                הטבלה משווה 8 נושאים. המספרים הם הערכת שוק ולא זכות שכתובה בחוק. מה שמחייב את היזם הוא ההסכם שלכם.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="השוואה: דירת תמורה מול דירה מוקדמת"
                columns={[
                  { key: "temura", header: "דירת תמורה" },
                  { key: "mukdemet", header: "דירה מוקדמת" },
                ]}
                rows={[
                  {
                    label: "מתי מקבלים",
                    cells: { temura: "7 עד 12 שנים מתחילת ההתארגנות, הערכת שוק", mukdemet: "במועד שכתוב בהסכם. כחלופה לקשיש, עד מועד הפינוי" },
                  },
                  {
                    label: "במה זה תלוי",
                    cells: { temura: "באישור התוכנית, בהיתר ובסיום הבנייה", mukdemet: "ברכישה של הדירה וברישום שלה על שמכם" },
                  },
                  {
                    label: "מיקום",
                    cells: { temura: "באותו מתחם, בבניין חדש", mukdemet: "במקום שתסכמו עליו עם היזם" },
                  },
                  {
                    label: "שטח",
                    cells: { temura: "גדולה ב-15 עד 35 מ״ר במרכז הארץ, הערכת שוק", mukdemet: "לפי הדירה שנבחרה" },
                  },
                  {
                    label: "שווי",
                    cells: { temura: "נקבע לפי שמאי", mukdemet: "כחלופה לקשיש, דומה לשווי דירת התמורה בחישוב להיום (שווי מהוון). אחרת, לפי ההסכם" },
                  },
                  {
                    label: "כמה פעמים עוברים",
                    cells: { temura: "פעמיים: לשכירות ובחזרה", mukdemet: "פעם אחת" },
                  },
                  {
                    label: "תקופת ביניים",
                    cells: { temura: "שכירות בזמן הבנייה, 24 עד 60 חודשים, הערכת שוק", mukdemet: "אין, אם הדירה נמסרת לפני הפינוי" },
                  },
                  {
                    label: "למי מציעים",
                    cells: { temura: "לכל בעל דירה", mukdemet: "חובה להציע מגיל 75. בגיל 70 עד 74 אם היזם בחר בחלופה הזאת. בגיל צעיר יותר, בהסכמה" },
                  },
                ]}
                footnote="מומלץ להתייעץ עם עו״ד מקרקעין ועם שמאי שמייצגים רק את הדיירים."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="kashishim" title="מגיל 70: היזם חייב להציע חלופה">
              <p>
                לבעל דירה שמלאו לו 70 ביום שנחתמה העסקה הראשונה בבניין, וגר בה שנתיים לפחות, חוק פינוי
                ובינוי נותן יותר מדירת תמורה. אם לא הוצעה לו חלופה, הסירוב לחתום לא ייחשב בלתי סביר.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li><strong className="text-[var(--color-primary)]">גיל 70 עד 74.</strong> היזם מציע חלופה אחת לפחות, והוא בוחר איזו: שתי דירות קטנות, דירה קטנה עם תשלומי איזון, או אפשרות שתבחרו בעצמכם בין בית הורים, דירה אחרת וכסף לרכישתה.</li>
                <li><strong className="text-[var(--color-primary)]">גיל 75 ומעלה.</strong> היזם חייב להציע את הבחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. בעל הדירה מחליט.</li>
              </ul>
              <p>
                הכלל של גיל 75 חל גם על חולה הנוטה למות ועל מי שזכאי לגמלת סיעוד ברמה 5 או 6. למי שצעיר מגיל 70 ולא נמצא באחד המצבים האלה היזם לא חייב להציע חלופה, ודירה מוקדמת היא נושא למשא ומתן. החוק מוסבר ב
                <TextLink href={SOURCES.pinuiLaw.href}>כל-זכות</TextLink>, והפירוט המלא נמצא בעמוד{" "}
                <TextLink href="/pinui-binui/kshishim">זכויות קשישים בפינוי בינוי</TextLink>.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="dugma" title="חישוב לדוגמה: בני כמה תהיו כשתקבלו את המפתח">
              <p>
                זה חישוב להמחשה, לא מקרה אמיתי. לוקחים את הגיל ביום שמתחילים להתארגן ומוסיפים 7 עד 12 שנים, לפי הערכת שוק. מי שבן 78 יגיע לדירה החדשה בגיל 85 עד 90. מי שבן 60 יגיע אליה בגיל 67 עד 72. אם הפרויקט כבר התקדם, בקשו מהנציגות תאריך משוער וחשבו ממנו.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">אם אתם נוטים לדירת התמורה:</strong> איפה תגורו בזמן הבנייה, מי יעזור בשני המעברים, ומה כתוב בהסכם על מה שמקבלים היורשים אם בעל הדירה נפטר לפני המסירה.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">אם אתם נוטים לדירה מוקדמת:</strong> איפה טוב לגור בשנים הקרובות, האם יש מעלית ורופא קרוב, ומה חשוב לכם להשאיר לילדים. שמאי בודק שהשווי של הדירה נקבע לפי דירת התמורה ולא לפי מחיר הדירה הישנה.
              </p>
              <p>
                כתבו את התשובות על דף אחד לפני הפגישה עם היזם. כדאי שגם הילדים יראו אותו, כי הם אלה שיעזרו במעבר.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="malkodot" title="ארבע מלכודות בדירה מוקדמת">
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">השוואה לדירה הלא נכונה.</strong> אם משווים את הדירה המוקדמת לדירה הישנה, היא עלולה להיראות כמו הצעה טובה. ההשוואה הנכונה לקשיש היא לדירת התמורה. בקשו משמאי של הדיירים חוות דעת על שתיהן, ושאלו אותו כמה הופחת בגלל המסירה המוקדמת. <TextLink href={SOURCES.pinuiLawText.href}>החוק</TextLink> מדבר על שווי מהוון, כלומר על השווי של דירת התמורה כשמחשבים אותו להיום.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">דירה במצב גרוע.</strong> רטיבות, צנרת ישנה או בניין מוזנח עולים כסף אחרי המעבר. בקשו בדיקה של מהנדס לפני החתימה, וסכמו בכתב מי משלם על התיקונים ומתי הם נעשים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ויתור על שאר החלופות.</strong> אם מציעים לבן 75 ומעלה רק דירה מוקדמת, חסרות לו שתי אפשרויות: בית הורים וכסף לרכישת דירה. עורך הדין של הדיירים בודק שכל החלופות כתובות בהסכם, עם השווי של כל אחת ועם מועד לבחירה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מס שלא דיברו עליו.</strong> הפטור ממס שבח כתוב ב
                  <TextLink href={TAX_LAW}>סעיף 49כב לחוק מיסוי מקרקעין</TextLink>, ויש בו תנאים ותקרת שווי. כשמקבלים דירה מחוץ לפרויקט או כסף, צריך לבדוק את התנאים מחדש. כתבו בהסכם מי משלם אם הפטור לא חל. הרקע נמצא במדריך על{" "}
                  <TextLink href="/madrichim/tax-meturgam-pinui-binui-2026">מסים בפינוי בינוי</TextLink>.
                </li>
              </ol>
              <p>
                מידע רשמי על התחום מפרסמת{" "}
                <TextLink href="https://www.gov.il/he/departments/government_authority_for_urban_renewal">הרשות הממשלתית להתחדשות עירונית</TextLink>. מומלץ להתייעץ עם עו״ד מקרקעין לפני שמוותרים על דירת התמורה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "הרשות הממשלתית להתחדשות עירונית",
          url: "https://www.gov.il/he/departments/government_authority_for_urban_renewal",
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              מתלבטים בין דירת תמורה לדירה מוקדמת? בואו נדבר.
            </h2>
            <RevenueNote className="mb-6" />
          </div>
          <InlineLeadForm
            title="דירת תמורה או דירה מוקדמת?"
            subtitle="השאירו שם וטלפון. נעבור איתכם על ההצעה ונראה מה כתוב בה ומה חסר."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/dirot-temura-vs-mukdamot"
        targets={[
          "pinui-binui-temurot",
          "pinui-binui-kshishim",
          "pinui-binui-yorshim",
          "pinui-binui",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על דירת תמורה ודירה מוקדמת"
        tone="soft"
        includeSchema
      />
    </>
  );
}
