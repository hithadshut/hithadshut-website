import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import FAQ from "@/components/FAQ";
import RevenueNote from "@/components/RevenueNote";
import InlineLeadForm from "@/components/InlineLeadForm";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import Bullets from "@/components/Bullets";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import { buildMetadata } from "@/lib/metadata";
import { PINUI_STAGES } from "@/lib/pinui-stages";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/madrichim/heskem-pinui-binui-shel-2-amudim";
const TITLE = "הסכם פינוי בינוי: מפה ל-12 פרקים";
const DESCRIPTION =
  "הסכם פינוי בינוי, פרק אחר פרק: מה בודקים בתמורה, במועדים, בערבויות ובסעיפי הביטול, אילו סעיפים כדאי לדרוש ומה לשאול את עורך הדין לפני שחותמים.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

const CHECKED = "נבדק 25.12.2026";

/** Official pages of the Government Authority for Urban Renewal, opened on the date above. */
const GOV = {
  tenantGuide: {
    name: "מדריך לדיירים להתקשרות עם יזם, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/madrich_pinuy_binuy",
    date: CHECKED,
  },
  guideAgreement: {
    name: "פרק ״ההסכם״ במדריך לדיירים, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=5",
    date: CHECKED,
  },
  guideReturn: {
    name: "פרק ״התמורה״ במדריך לדיירים, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=6",
    date: CHECKED,
  },
  guideSecurity: {
    name: "פרק ״ביטחונות״ במדריך לדיירים, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=7",
    date: CHECKED,
  },
  faq: {
    name: "שאלות ותשובות, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/renewal_faq",
    date: CHECKED,
  },
  sample: {
    name: "הסכם לדוגמה בין בעלי דירות ליזם, הרשות הממשלתית להתחדשות עירונית",
    href: "https://www.gov.il/he/pages/heskem-pinuy-binuy-ledugma",
    date: CHECKED,
  },
};

/** What to ask for in the agreement next to each stage. The durations come from the shared timeline. */
const MILESTONES = [
  { stage: "תוכנית בוועדה", ask: "תאריך להגשת התוכנית ותאריך לאישור שלה." },
  { stage: "היתר בנייה", ask: "תאריך לקבלת ההיתר, ומה קורה אם הוא עבר." },
  { stage: "פינוי", ask: "כמה זמן מראש מודיעים לכם, ושלא מפנים לפני שיש היתר וערבויות." },
  { stage: "הריסה ובנייה", ask: "מועד לתחילת הבנייה ומועד לסיום שלה." },
  { stage: "מסירה ורישום", ask: "תאריך למסירת המפתח ומועד לרישום הדירה על שמכם." },
].map((m) => ({ ...m, time: PINUI_STAGES.find((s) => s.title === m.stage)?.time }));

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "כמה עמודים יש בהסכם פינוי בינוי?",
    a: "אין אורך קבוע. בקשו את ההסכם המלא עם כל הנספחים, כי חלק מההתחייבויות של היזם נמצאות דווקא שם: המפרט, התשריט ונוסח הערבויות. אל תסתפקו במצגת או בדף סיכום. אם בגוף ההסכם מוזכר נספח שלא קיבלתם, בקשו אותו בכתב ואל תחתמו לפני שעורך הדין שלכם קרא אותו.",
  },
  {
    q: "מי בודק את ההסכם לפני חתימה?",
    a: "עורך דין שמייצג רק את הדיירים. הוא לא יכול לייצג גם אתכם וגם את היזם. מקובל שהיזם משלם את שכר הטרחה שלו, אבל אתם בוחרים אותו. לצידו כדאי שיהיה שמאי מטעם הדיירים, שיבדוק אם התמורה סבירה. שאלו את שניהם אם יש להם קשר עבודה עם היזם.",
  },
  {
    q: "איזה פרק הכי חשוב בהסכם?",
    a: "שלושה פרקים קובעים כמעט הכול: התמורה, לוח הזמנים והערבויות. התמורה אומרת מה תקבלו, לוח הזמנים אומר מתי, והערבויות מגינות עליכם אם היזם נעצר באמצע. קראו אותם יחד. דירה גדולה בלי ערבות על השווי שלה היא הבטחה, ותאריך בלי תוצאה על איחור הוא רק הערכה.",
  },
  {
    q: "אילו סעיפים כדאי לדרוש בכל הסכם?",
    a: "שמונה: ערבות על שווי הדירה החדשה, שכר דירה עד קבלת המפתח, ערבות לשכר הדירה, פיצוי על כל חודש איחור, זכות לבטל אם מועד עבר, מי משלם כל מס, חלופות לבני 70 ומעלה, ומה קורה אם בעל הדירה נפטר. אם אחד מהם חסר, שאלו את עורך הדין למה, ובקשו להוסיף אותו לפני החתימה.",
  },
  {
    q: "אילו ניסוחים בהסכם מחייבים שאלה?",
    a: "ארבעה: ערבות שנגמרת בתאריך קבוע, גם אם הדירה עוד לא נמסרה לכם, ״דירה במתחם״ בלי שטח וקומה, התחייבות של היזם ״לעשות מאמץ סביר״ בלי תאריך, וחובה שלכם לחתום על כל מסמך שיידרש בלי הגבלה. סמנו כל ניסוח כזה, ובקשו מעורך הדין שלכם להציע נוסח אחר ולהסביר מה הוא משנה.",
  },
  {
    q: "כמה זמן לוקח לעבור על ההסכם ולחתום?",
    a: "לפי הערכת שוק, שלב ההסכם והחתימות נמשך 6 עד 18 חודשים, כולל המשא ומתן ואיסוף החתימות. הזמן שנדרש לקריאה עצמה משתנה לפי ההסכם. אל תסכימו לחתום בפגישה הראשונה. קחו את המסמך הביתה, קראו אותו עם בן משפחה, ותאמו פגישה עם עורך הדין של הדיירים כדי לשאול שאלות.",
  },
  {
    q: "אפשר לשנות את ההסכם אחרי שחתמנו?",
    a: "בקשו לכתוב בהסכם שכל שינוי נעשה רק בכתב ובחתימה של שני הצדדים. לפני שחותמים על תוספת, בקשו מעורך הדין שלכם להשוות אותה להסכם המקורי ולהסביר מה השתנה בתמורה, במועדים ובערבויות. אם היזם נותן לאחד השכנים תמורה שונה באופן ממשי, הוא צריך לדווח על כך לשאר בעלי הדירות.",
  },
  {
    q: "הנציגות יכולה לחתום על ההסכם בשמנו?",
    a: "לא. הנציגות אינה גוף משפטי, והיא לא מוסמכת לחתום במקום בעלי הדירות או להחליט בשמם החלטות מהותיות. היא מנהלת את הקשר עם היזם ועם אנשי המקצוע ומעדכנת אתכם. אם ההסכם נותן לה סמכות להחליט, בקשו להגביל אותה לעניינים שוטפים בלבד, ולכתוב אילו החלטות חוזרות אל כל בעלי הדירות.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="הסכם פינוי בינוי: מפה ל-12 פרקים"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "הסכם פינוי בינוי", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · בדיקת חוזה"
        title="הסכם פינוי בינוי: מפה ל-12 פרקים"
        subtitle="מה כל פרק בהסכם עושה, אילו סעיפים כדאי לדרוש, ואילו ניסוחים מחייבים שאלה לעורך הדין."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "הסכם פינוי בינוי", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/heskem-pinui-binui-shel-2-amudim">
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
                  <strong>הסכם פינוי בינוי הוא חוזה שבו בעל דירה מתחייב למכור ליזם את הזכויות בדירה הישנה, והיזם מתחייב להרוס, לבנות ולמסור לו דירה חדשה.</strong> חילקנו אותו כאן ל-12 פרקים: הגדרות, הצדדים, המתחם, התמורה, לוח זמנים, חובות הדיירים, חובות היזם, ערבויות, הוראות מיוחדות, הפרה, הוראות כלליות ונספחים. בהסכם שלכם הסדר יכול להיות אחר. התחילו מהתמורה, מלוח הזמנים ומהערבויות. לפני שחותמים, תנו לעורך דין שמייצג רק את הדיירים לבדוק את הכול.
                </p>
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                המפה הזאת לא מחליפה עורך דין. היא עוזרת לכם להגיע לפגישה איתו עם שאלות. ליד כל פרק כתוב מה לחפש, מה לבקש ומה מחייב הסבר. את התהליך כולו, מההתארגנות ועד המפתח, תמצאו במדריך על{" "}
                <TextLink href="/pinui-binui">פינוי בינוי</TextLink>.
              </p>
              <SourceNote className="mt-4" sources={[GOV.sample, GOV.tenantGuide]} />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-zo" title="הסכם פינוי בינוי: מה חייב להופיע בו">
              <p>
                ההסכם נחתם בין היזם לבין כל בעל דירה. לפי הרשות הממשלתית להתחדשות עירונית, הוא כולל בין השאר ארבעה דברים. חפשו אותם לפני הכול:
              </p>
              <Bullets
                items={[
                  { title: "התמורה.", body: "העקרונות שלפיהם קובעים מה יקבל כל בעל דירה." },
                  { title: "המועדים.", body: "המועד המרבי לקבלת היתר בנייה והמועד המרבי למסירת הדירה החדשה." },
                  { title: "מי בונה.", body: "פרטי הקבלן והניסיון שלו, או התנאים שלפיהם יבחרו אותו." },
                  { title: "הערבויות.", body: "התחייבות של היזם לתת ערבויות שיבטיחו את מה שהבטיח." },
                ]}
              />
              <p>
                בפרויקט שהעסקה הראשונה בו נחתמה אחרי 14.2.2022, היזם חייב לכנס את בעלי הדירות לפני החתימה הראשונה בבניין. שבועיים לפחות לפני אותה חתימה הוא צריך למסור לכולם מסמך עם עיקרי ההצעה: מידע על העסקה ועל היזם, ההתחייבויות שלו, עלויות צפויות והמועד שבו ההצעה מסתיימת. לא קיבלתם מסמך כזה? בקשו אותו.
              </p>
              <p>
                כל מי שמקבל שכר מהיזם, או ששכרו תלוי בעסקה, חייב להצהיר על כך כבר בפנייה הראשונה אליכם, וגם בהסכם עצמו. שאלו את זה כל מי שדופק בדלת. גם אנחנו מקבלים עמלה מיזם, אם תבחרו יזם שהגיע דרכנו.
              </p>
              <SourceNote sources={[GOV.faq, { name: "פרק ״גילוי ושקיפות״ במדריך לדיירים", href: "https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=10", date: CHECKED }]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="prakim-1-3" title="פרקים 1 עד 3: הגדרות, צדדים, מתחם">
              <ol className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 1: הגדרות.</strong> כאן כתוב מה פירוש המילים בהמשך ההסכם: &ldquo;דירה&rdquo;, &ldquo;מתחם&rdquo;, &ldquo;היתר&rdquo;, &ldquo;מסירה&rdquo;, &ldquo;תקופת ביניים&rdquo;, &ldquo;ערבות&rdquo;. מה לבדוק: שכל מילה מוגדרת פעם אחת, ובאופן ברור. דגל אדום: הגדרה שהיזם יכול לפרש לבד. למשל, אם &ldquo;מסירה&rdquo; היא היום שבו הבניין גמור ולא היום שבו קיבלתם מפתח, שכר הדירה יכול להיפסק מוקדם מדי.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 2: הצדדים.</strong> כאן מופיעים שם החברה, מספר החברה, מי מוסמך לחתום בשמה, ופרטי בעלי הדירות. מה לבדוק: שהשם והמספר בהסכם זהים לרישום. <TextLink href="https://www.gov.il/he/service/company_extract">מידע בסיסי על חברה</TextLink> אפשר לקבל בחינם מרשות התאגידים. דגל אדום: חברה חדשה שהוקמה רק בשביל הפרויקט, בלי ערבות מחברת האם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 3: המתחם.</strong> כאן רשומים הבניינים שנכללים בפרויקט, עם גוש, חלקה וכתובות, ולרוב גם מפה. מה לבדוק: שהבניין והדירה שלכם מופיעים נכון, לפי נסח הטאבו. שאלו גם כמה בעלי דירות יש בכל בניין וכמה מהם חתמו. כך תוכלו לבדוק את <TextLink href="/pinui-binui/chok-67">הרוב שהחוק דורש</TextLink>.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="prek-4" title="פרק 4: התמורה, מה כל בעל דירה מקבל">
              <p>
                כל מה שהובטח לכם בעל פה צריך להופיע כאן במספרים. הטווחים ברשימה הם הערכות שוק למרכז הארץ, לא זכויות שכתובות בחוק. פירוט לפי אזור נמצא בעמוד <TextLink href="/pinui-binui/temurot">תמורות בפינוי בינוי</TextLink>.
              </p>
              <Bullets
                items={[
                  { title: "דירה חדשה.", body: "מספר דירה, קומה, כיוונים ותשריט. במרכז הארץ מקובלת תוספת של 15 עד 35 מ״ר. בקשו שטח סופי במספר, ושיטת מדידה אחת לדירה הישנה ולדירה החדשה." },
                  { title: "חניה.", body: "מקובל לקבל אחת. בקשו לכתוב כמה חניות, איפה הן, והאם מדובר במתקן מכני." },
                  { title: "מחסן.", body: "אם הובטח מחסן, כתבו את השטח שלו, את הקומה, ושהוא יוצמד לדירה בטאבו." },
                  { title: "שכר דירה.", body: "הרשות ממליצה על סכום שלא נמוך מהמקובל באזור לדירה דומה, מהפינוי ועד הכניסה לדירה החדשה. בקשו לכתוב סכום, מועדי תשלום ומנגנון הצמדה." },
                  { title: "הובלות.", body: "עוברים דירה פעמיים. כתבו שהיזם משלם על שתי ההובלות, כמה ומתי." },
                  { title: "מפרט.", body: "רמת הגמר בדירות שלכם צריכה להיות דומה לזו של הדירות שהיזם מוכר. בקשו שזה ייכתב, ושהמפרט יצורף כנספח." },
                  { title: "מיסים.", body: "מי משלם כל מס, גם אם הפטור לא חל עליכם. מומלץ להתייעץ עם עו״ד מקרקעין." },
                ]}
              />
              <p>
                בקשו גם סעיף שוויון: בעלי דירות דומות מקבלים תמורה על בסיס דומה, וכל חריגה מדווחת לכולם. אם אתם לא בטוחים שההצעה סבירה, תנו לשמאי מטעם הדיירים לבדוק אותה לפני שממשיכים.
              </p>
              <SourceNote sources={[GOV.guideReturn]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="prek-5" title="פרק 5: לוח זמנים, וזכות לבטל אם הוא לא מתקיים">
              <p>
                לכל שלב צריך להיות תאריך, ולכל תאריך צריכה להיות תוצאה אם הוא עבר. הזמנים ברשימה הם הערכות שוק, וחלק מהשלבים חופפים. ההסכם שלכם צריך לקבוע מועדים משלו.
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                {MILESTONES.map((m) => (
                  <li key={m.stage}>
                    <strong className="text-[var(--color-primary)]">{m.stage}, {m.time}.</strong> {m.ask}
                  </li>
                ))}
              </ul>
              <p>
                הרשות ממליצה לקבוע מראש מנגנון של ביטול או פיצוי למקרה שמועד לא התקיים, ולכתוב איזה רוב של בעלי הדירות יכול להחליט על ביטול. בקשו גם זכות לבטל אם התוכנית שאושרה נותנת לכם הרבה פחות ממה שהובטח.
              </p>
              <p>
                גם בחוק יש מועדים. למשל, אם היזם לא חתם עם מחצית מבעלי הדירות בבניין בתוך שנתיים מהעסקה הראשונה, רוב בעלי הדירות בבניין רשאים להחליט באסיפה שמותר לבטל. יש מתחמים שבהם המועדים ארוכים יותר, ועורך דין בודק מה חל עליכם.
              </p>
              <p>
                כל השלבים, ומה מאריך או מקצר אותם, נמצאים במדריך <TextLink href="/madrichim/luach-zmanim-pinui-binui-2026">לוח זמנים פינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[GOV.guideAgreement, SOURCES.pinuiLawText]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="prakim-6-7" title="פרקים 6 ו-7: חובות הדיירים וחובות היזם">
              <ol start={6} className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 6: חובות הדיירים.</strong> כאן כתוב למה אתם מתחייבים: לפנות את הדירה במועד, לחתום על מסמכים ולתת ייפוי כוח ליזם או לעורך דין מטעמו. מה לבדוק: אילו פעולות ייפוי הכוח מאפשר, ומתי הוא פוקע. בדקו גם אם יש מגבלה על מכירת הדירה לפני הפינוי. דגל אדום: חובה בלי גבול, כמו &ldquo;כל מסמך שהיזם יבקש&rdquo;.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 7: חובות היזם.</strong> כאן כתוב מה היזם עושה ומה הוא משלם. דרשו שיבנה קבלן רשום, בסיווג שמתאים לגודל הפרויקט. בקשו אישור מחברת ביטוח שיש ביטוח לעבודות, לעובדים ולנזק לאחרים. מה לבדוק: שליד כל התחייבות יש מספר או תאריך. דגל אדום: מילים כמו &ldquo;מאמץ סביר&rdquo; במקום התחייבות.
                </li>
              </ol>
              <p>
                מקובל שהיזם נושא בכל עלויות הפרויקט, כולל התכנון והבנייה. חובות ישנים על הדירה, כמו ארנונה שלא שולמה, נשארים שלכם. גם אחרי המעבר יהיו לכם הוצאות: הארנונה ודמי הניהול בבניין חדש יכולים להיות גבוהים יותר. שאלו אם היזם משתתף בהם בתקופה הראשונה, ולכמה זמן.
              </p>
              <SourceNote sources={[GOV.tenantGuide, GOV.faq]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="prek-8" title="פרק 8: ערבויות, אם היזם נעצר באמצע">
              <p>
                אחרי ההריסה אין לכם דירה ישנה לחזור אליה. לכן הערבויות צריכות להיות אצל עורך הדין שלכם לפני שמוסרים את המפתח. אלה הסעיפים שמחפשים:
            </p>
              <Bullets
                items={[
                  { title: "ערבות על שווי הדירה החדשה.", body: "מקובל שהיזם מוסר ערבות בנוסח חוק המכר (דירות) (הבטחת השקעות של רוכשי דירות), התשל״ה-1974, סמוך לפינוי וכתנאי לו. בקשו ששמאי יקבע את הסכום, ושהערבות תישאר בתוקף עד שהדירה נמסרה לכם, וגם נרשמה על שמכם או שנרשמה לטובתכם הערת אזהרה." },
                  { title: "ערבות לשכר הדירה.", body: "ערבות בנקאית נפרדת, עד מסירת הדירה החדשה. בדקו אם הסכום שלה יורד עם התקדמות הבנייה, ומתי." },
                  { title: "ערבות למיסים.", body: "שאלו מה מבטיח את המיסים שהיזם לקח על עצמו, ועד מתי." },
                  { title: "משכנתה קיימת.", body: "אם יש משכנתה או עיקול על הדירה, ההסכם צריך לומר איך היזם מסדיר את זה מול הבנק שלכם." },
                  { title: "תיקון ליקויים.", body: "בקשו לכתוב שהיזם אחראי לדירה החדשה לפי חוק המכר (דירות), התשל״ג-1973, ולתקופות הבדק והאחריות שבו." },
                ]}
              />
              <p>
                במדריך נפרד יש השוואה בין{" "}
                <TextLink href="/madrichim/eravut-bankait-vs-chok-mehor">שני סוגי הערבויות</TextLink>.
              </p>
              <p>
                דגל אדום: ערבות אישית של בעל החברה, או התחייבות של חברת הפרויקט, במקום ערבות של בנק או של חברת ביטוח. בקשו לקבל את נוסח הערבות כבר בשלב ההצעות. ההבדל בין הסוגים מוסבר בעמוד <TextLink href="/pinui-binui/eravut">ערבויות בפינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[GOV.guideSecurity, { name: "פרק ״בדק ואחריות״ במדריך לדיירים", href: "https://www.gov.il/he/pages/madrich_pinuy_binuy?chapterIndex=8", date: CHECKED }]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="prek-9" title="פרק 9: הוראות לקשישים, ליורשים ולאנשים עם מוגבלות">
              <p>
                הפרק הזה עוסק במצבים אישיים. אם אחד מהם נוגע לכם, בקשו שהסעיף ייכתב עם השם שלכם ולא רק באופן כללי.
              </p>
              <Bullets
                items={[
                  { title: "בני 70 ומעלה.", body: <>מי שמלאו לו 70 ביום שנחתמה העסקה הראשונה בבניין, וגר בדירה שנתיים לפחות, זכאי להצעה לחלופה אחת לפחות מלבד דירת התמורה. מגיל 75 היזם חייב להציע בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. כך קובע סעיף 2 לחוק פינוי ובינוי. הפירוט בעמוד <TextLink href="/pinui-binui/kshishim">זכויות קשישים בפינוי בינוי</TextLink>.</> },
                  { title: "יורשים.", body: <>פרויקט נמשך שנים, ובעל דירה יכול ללכת לעולמו לפני המסירה. בקשו לכתוב מה עובר ליורשים, מי מקבל את שכר הדירה ומי חותם במקומו. קראו על <TextLink href="/pinui-binui/yorshim">ירושת דירה בפינוי בינוי</TextLink>.</> },
                  { title: "אנשים עם מוגבלות.", body: "אם לבעל הדירה או לבן משפחה שגר איתו יש מוגבלות, הדירה החלופית והדירה החדשה צריכות לכלול את ההתאמות שהוא זקוק להן. צרפו להסכם רשימה של ההתאמות." },
                ]}
              />
              <SourceNote sources={[SOURCES.pinuiLawText]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="prakim-10-12" title="פרקים 10 עד 12: הפרה, הוראות כלליות, נספחים">
              <ol start={10} className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 10: הפרת ההסכם.</strong> כאן כתוב מה נחשב הפרה ומה קורה אחריה. מה לבדוק: פיצוי קבוע לכל חודש איחור, בלי צורך להוכיח נזק, ושכר דירה שממשיך עד המפתח. השוו בין הצדדים. אם אתם משלמים סכום גבוה על איחור של שבוע בפינוי, והיזם משלם מעט על איחור של שנה, בקשו לתקן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 11: הוראות כלליות.</strong> כאן כתוב איך משנים את ההסכם, איך שולחים הודעות ואיפה מבררים מחלוקת. מה לבדוק: אם היזם יכול להעביר את ההסכם לחברה אחרת. בקשו שזה יקרה רק בהסכמה שלכם בכתב, ועם אותן ערבויות. שימו לב לסעיפים שבהם אתם מוותרים על טענות, ובקשו מעורך הדין להסביר כל אחד.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פרק 12: נספחים.</strong> מפה, תוכנית ראשונית, מפרט, נוסח הערבויות, ייפוי כוח ורשימת הדירות. מה לבדוק: שכל נספח שמוזכר בגוף ההסכם באמת מצורף, שהתאריך עליו נכון, ושכתוב מה גובר אם יש סתירה בין הנספח להסכם.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="dugma" title="דוגמה רשמית: ההסכם לדוגמה של הרשות הממשלתית">
              <p>
                אפשר להשוות את מה שקיבלתם לנוסח רשמי. הרשות הממשלתית להתחדשות עירונית פרסמה <TextLink href="https://www.gov.il/he/pages/heskem-pinuy-binuy-ledugma">הסכם לדוגמה בין בעלי דירות ליזם</TextLink>, יחד עם מדריך שמסביר אותו. הוא מתייחס לכל שלבי הפרויקט, מההתארגנות ועד תקופת הבדק שאחרי האכלוס.
              </p>
              <p>
                שני דברים חשוב לדעת לפני שמשתמשים בו. הוא נוסח מנחה, ומותר לחתום על הסכם אחר. והוא נכון למצב החוק לפני התיקונים של נובמבר 2021 ויוני 2023, ולכן עורך הדין צריך להשלים את מה שהשתנה מאז.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">איך עובדים איתו בבית:</strong>
              </p>
              <Bullets
                ordered
                items={[
                  { body: "פתחו את שני המסמכים זה לצד זה, ועברו קודם על התמורה, על המועדים ועל הערבויות." },
                  { body: "סמנו כל נושא שמופיע בהסכם לדוגמה וחסר בהסכם שלכם." },
                  { body: "שלחו את הרשימה לעורך הדין של הדיירים, ובקשו תשובה בכתב על כל שורה: להוסיף, לשנות או לוותר, ולמה." },
                ]}
              />
              <SourceNote sources={[GOV.sample]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="checklist" title="צ׳קליסט בדיקת הסכם: 10 שאלות לעורך הדין">
              <ol className="mt-4 space-y-2 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>האם יש בהגדרות מילה שאפשר לפרש לרעתנו?</li>
                <li>מי החברה שחותמת, ומה מצבה ברשות התאגידים?</li>
                <li>האם הדירה והבניין שלי רשומים נכון?</li>
                <li>מה השטח של הדירה החדשה, ואיך מדדו אותו?</li>
                <li>מה קורה בכל מועד שהיזם לא עומד בו?</li>
                <li>אילו התחייבויות של היזם כתובות בלי מספר ובלי תאריך?</li>
                <li>איזו ערבות אני מקבל, על איזה סכום, ומתי היא מסתיימת?</li>
                <li>האם החלופות לבני 70 ומעלה והזכויות של היורשים כתובות?</li>
                <li>מה אני משלם אם אני מאחר, ומה היזם משלם אם הוא מאחר?</li>
                <li>האם כל הנספחים מצורפים, וקראתם את כולם?</li>
              </ol>
              <p>
                הדפיסו את הרשימה וקחו אותה לפגישה. לקריאה נוספת יש <TextLink href="https://www.gov.il/he/pages/madrich_pinuy_binuy">מדריך לדיירים להתקשרות עם יזם</TextLink> באתר הרשות הממשלתית להתחדשות עירונית. ההחלטה אם לחתום היא שלכם. מומלץ להתייעץ עם עו״ד מקרקעין.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{ label: GOV.tenantGuide.name, url: GOV.tenantGuide.href }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              קיבלתם הסכם פינוי בינוי? לפני שחותמים, בואו נדבר.
            </h2>
            <RevenueNote className="mb-6" />
          </div>
          <InlineLeadForm
            title="הסכם פינוי בינוי: בדיקה ראשונית"
            subtitle="שם וטלפון. נשאל באיזה שלב אתם ומה הציעו לכם. אנחנו לא עורכי דין, ואת ההסכם צריך לבדוק עורך דין מטעמכם."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/heskem-pinui-binui"
        targets={[
          "pinui-binui-temurot",
          "pinui-binui-eravut",
          "pinui-binui-kshishim",
          "pinui-binui-yorshim",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על הסכם פינוי בינוי"
        tone="soft"
        includeSchema
      />
    </>
  );
}
