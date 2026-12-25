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
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import PinuiBinuiCalculator from "@/components/calculators/PinuiBinuiCalculator";
import WithRail from "@/components/WithRail";

const PATH = "/pinui-binui/machshvon-temurot";
const TITLE = "מחשבון פינוי בינוי 2026: בדקו אם ההצעה הוגנת";
const DESCRIPTION =
  "מחשבון פינוי בינוי 2026: הזינו את פרטי הדירה הישנה ואת ההצעה של היזם, וקבלו ציון ראשוני מול הערכת השוק באזור שלכם. ייעוץ ראשוני ללא עלות.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "מחשבון פינוי בינוי",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "ILS",
  },
  description:
    "כלי הערכה אינטראקטיבי לבדיקת הצעת יזם בפינוי בינוי. בודק 5 פרמטרים מרכזיים (תוספת מ״ר, חניה, מחסן, פיצוי, וזכויות גיל) לעומת הערכות שוק ל-2026.",
  url: "https://hithadshut.co.il/pinui-binui/machshvon-temurot",
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "איך לבדוק אם הצעה לפינוי בינוי הוגנת",
  description:
    "מדריך 4 שלבים לבדיקת הצעת יזם בפרויקט פינוי בינוי באמצעות מחשבון שמשווה אותה להערכת השוק לפי אזור.",
  tool: [{ "@type": "HowToTool", name: "מחשבון פינוי בינוי" }],
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "הזינו את פרטי הדירה הישנה",
      text: "בחרו את האזור הגיאוגרפי, הזינו את גודל הדירה במ״ר, גיל הבניין, ומספר היחידות במתחם.",
      url: "https://hithadshut.co.il/pinui-binui/machshvon-temurot#step-1",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "הזינו את פרטי ההצעה של היזם",
      text: "ציינו את תוספת המ״ר שהיזם מציע, האם יש חניה תת-קרקעית, האם יש מחסן, האם יש פיצוי כספי ומה גיל הדייר הראשי.",
      url: "https://hithadshut.co.il/pinui-binui/machshvon-temurot#step-2",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "הזינו את פרטיכם האישיים",
      text: "השאירו שם, טלפון ואימייל כדי לראות את התוצאה ולקבל מאיתנו שיחה על ההצעה.",
      url: "https://hithadshut.co.il/pinui-binui/machshvon-temurot#step-3",
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "קבלו את התוצאה",
      text: "המחשבון מציג ציון מ-0 עד 100, רשימת נקודות חיוביות, ורשימת נקודות שדורשות שיפור במו״מ עם היזם.",
      url: "https://hithadshut.co.il/pinui-binui/machshvon-temurot#step-4",
    },
  ],
};

const faqs = [
  {
    q: "כמה מדויק המחשבון?",
    a: "המחשבון מספק הערכה ראשונית לפי טווחים שהם הערכת שוק ל-2026, ולא נתון רשמי. הוא בוחן 5 פרמטרים מרכזיים, אך בהצעה לפינוי בינוי יש סעיפים רבים נוספים. המחשבון לא יכול להחליף בדיקה מקצועית של עורך דין דיירים ושמאי בלתי תלוי. הוא כלי שיעזור לכם להבין אם ההצעה בכיוון הכללי, ועל מה כדאי להתמקד בבדיקה המקצועית.",
  },
  {
    q: "למה צריך להשאיר פרטים כדי לראות את התוצאה?",
    a: "הציון עצמו מחושב רק לפי מה שהזנתם בשני השלבים הראשונים. את הפרטים אנחנו מבקשים כדי לחזור אליכם, לעבור איתכם על ההצעה ולענות על שאלות. אנחנו לא מוכרים מידע אישי, ולא שולחים דברי פרסומת בלי הסכמה מפורשת שלכם. ליזם נעביר פרטים רק אם ביקשתם שנחבר ביניכם. מי שלא רוצה להשאיר פרטים יכול לפנות אלינו ישירות, בלי המחשבון.",
  },
  {
    q: "האם המחשבון מתאים לכל אזור בארץ?",
    a: "אפשר לבחור בו אחד מ-5 אזורים, ממרכז הארץ הצפוף ועד הפריפריה הרחוקה, ולכל אזור יש טווח משלו. כל הטווחים הם הערכת שוק ולא נתון רשמי. בפריפריה הרחוקה הטווח הוא 8 עד 18 מ״ר, ולפעמים מציעים פחות. גם בתוך אותה עיר ההצעות שונות לפי הרחוב, צפיפות הבנייה והתוכנית. לכן כדאי להתייעץ עם שמאי שמכיר את האזור שלכם.",
  },
  {
    q: "ההצעה שלי קיבלה ציון נמוך, מה זה אומר?",
    a: "ציון נמוך אומר שההצעה כפי שהיא מוצגת היום נמצאת מתחת להערכת השוק באזור שבחרתם, או שחסרים בה סעיפים. זה לא בהכרח אומר שהיזם הוא לא טוב או שהפרויקט נכשל. זה אומר שיש מקום לשיפור, ושכדאי להגיע לשולחן המו״מ עם נתונים ביד. בקשו מהיזם הסבר בכתב לכל סעיף שהמחשבון סימן, ותנו לשמאי של הדיירים לבדוק את התשובה.",
  },
  {
    q: "ההצעה שלי קיבלה ציון גבוה, האם אני יכול לחתום?",
    a: "לא בלי בדיקה מקצועית מלאה. ציון גבוה במחשבון אומר שהפרמטרים העיקריים שבדקנו קרובים להערכת השוק. אבל הסכם פינוי בינוי כולל סעיפים רבים נוספים: ערבויות, זמני מסירה, פיצויים על איחור, סעיפי גיל, סעיפי יורשים, מסלולי ביטוח. כל אחד מהסעיפים הללו יכול להפוך הצעה טובה לבעייתית. עורך דין דיירים בלתי תלוי ביזם הוא הכרחי לפני כל חתימה.",
  },
  {
    q: "האם המחשבון מתחשב בגיל הדייר?",
    a: "כן. אם הזנתם שאתם או הדייר העיקרי בגיל 70+ או 75+, המחשבון מציג התראות ספציפיות על הזכויות שמגיעות לדיירים מבוגרים בפינוי בינוי. מגיל 70 היזם חייב להציע חלופה אחת לפחות מלבד דירת התמורה. מגיל 75 הוא חייב להציע בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. המחשבון מסמן אם זה חסר בהצעה.",
  },
  {
    q: "מה אם אין לי את כל הנתונים שהמחשבון דורש?",
    a: "רוב הנתונים אפשר למצוא בהצעה הראשונית של היזם או בטיוטת ההסכם. אם משהו לא ברור, אפשר לבחור 'לא צוין' באפשרויות הרלוונטיות, והמחשבון יסמן זאת כסעיף שדורש בירור. אם אין לכם הצעה רשמית עדיין, המחשבון פחות שימושי. חזרו אליו אחרי שתקבלו הצעה ראשונית מהיזם.",
  },
  {
    q: "האם אתם משתמשים בפרטים שלי לפרסום?",
    a: "לא, אלא אם נתתם לכך הסכמה מפורשת. הפרטים משמשים כדי לחזור אליכם ולענות על שאלות. אנחנו לא מוכרים אותם. ליזם, לקונה או למוכר נעביר פרטים רק אם ביקשתם שנחבר ביניכם. ספקים שמפעילים עבורנו את האתר ואת המערכות מעבדים את המידע לפי ההנחיות שלנו. פרטי פנייה שלא הבשילה להתקשרות נמחקים או הופכים לאנונימיים בתוך תקופה סבירה. הכול כתוב במדיניות הפרטיות באתר.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="מחשבון פינוי בינוי 2026: בדקו אם ההצעה של היזם הוגנת"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "פינוי בינוי", url: "/pinui-binui" },
          { name: "מחשבון פינוי בינוי", url: PATH },
        ]}
      />
      <JsonLd data={softwareApplicationJsonLd} />
      <JsonLd data={howToJsonLd} />

      <PageHero
        eyebrow="פינוי בינוי · מחשבון"
        title="מחשבון פינוי בינוי 2026: בדקו אם ההצעה של היזם הוגנת"
        subtitle="כלי הערכה ראשוני להשוואת ההצעה שקיבלתם לסטנדרט השוק במרכז הארץ. הטווחים הם הערכת שוק ל-2026."
        crumbs={[
          { name: "פינוי בינוי", href: "/pinui-binui" },
          { name: "מחשבון", href: PATH },
        ]}
      />

      <WithRail path="/pinui-binui/machshvon-temurot">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                מחשבון{" "}
                <Link
                  href="/pinui-binui"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  פינוי בינוי
                </Link>{" "}
                הוא כלי הערכה ראשוני שעוזר לכם לדעת אם ההצעה של היזם תואמת את סטנדרט השוק במרכז הארץ ב-2026. הזינו את גודל הדירה הישנה, האזור הגיאוגרפי, ואת תנאי ההצעה: תוספת מ״ר, חניה, מחסן, פיצוי כספי. המחשבון משווה את הנתונים לטווחים שהם הערכת שוק ולא נתון רשמי, ומספק הערכה ראשונית של ההצעה. שימו לב: זהו כלי הערכה ראשוני בלבד. החלטה סופית דורשת בדיקה מקצועית של עורך דין דיירים ושמאי בלתי תלויים.
              </p>
              <div className="mt-8 flex flex-col items-start gap-2">
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center bg-[var(--color-primary)] text-white font-extrabold px-7 py-3.5 rounded-xl hover:brightness-110 transition text-lg"
                >
                  התחילו את הבדיקה: 3 שלבים קצרים ←
                </a>
                <p className="text-sm text-[var(--color-muted)]">
                  ייעוץ ראשוני ללא עלות. ללא התחייבות.
                </p>
              </div>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ech-oved" title="איך עובד המחשבון?">
              <p>
                המחשבון משווה את ההצעה שלכם לטווח המקובל באזור שבחרתם, לפי הערכת שוק. הוא בוחן 5 פרמטרים: תוספת מ״ר, חניה, מחסן, פיצוי כספי, וזכויות גיל. הוא מחזיר ציון מצרפי וניתוח של החוזקות והחולשות בהצעה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="mekorot" title="מאיפה המספרים במחשבון">
              <p>
                הטווחים במחשבון הם הערכת שוק ולא נתון רשמי. הם נותנים סדר גודל להשוואה מול ההצעה שקיבלתם, ושמאי מטעם הדיירים קובע את המספר לדירה שלכם. מידע כללי על התחום מפרסמת{" "}
                <a
                  href="https://www.gov.il/he/departments/government_authority_for_urban_renewal"
                  target="_blank"
                  rel="noopener nofollow"
                  className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                >
                  הרשות הממשלתית להתחדשות עירונית
                </a>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <div className="max-w-5xl">
              <div className="text-center mb-8">
                <div className="text-sm font-extrabold text-[var(--color-accent-text)] mb-2">
                  מספרים מ-2026
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)]">
                  המספרים של המחשבון
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5 text-center">
                  <div className="text-3xl md:text-4xl font-black text-[var(--color-primary)] mb-1">7 עד 12</div>
                  <div className="text-sm text-[var(--color-muted)] leading-snug">שנים מההתארגנות עד המפתח, הערכת שוק</div>
                </div>
                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5 text-center">
                  <div className="text-3xl md:text-4xl font-black text-[var(--color-primary)] mb-1">כ-25 מ״ר</div>
                  <div className="text-sm text-[var(--color-muted)] leading-snug">תוספת מקובלת לדירה במרכז הארץ, הערכת שוק</div>
                </div>
                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5 text-center">
                  <div className="text-3xl md:text-4xl font-black text-[var(--color-primary)] mb-1">5</div>
                  <div className="text-sm text-[var(--color-muted)] leading-snug">פרמטרים מרכזיים נבדקים</div>
                </div>
                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5 text-center">
                  <div className="text-3xl md:text-4xl font-black text-[var(--color-primary)] mb-1">5</div>
                  <div className="text-sm text-[var(--color-muted)] leading-snug">אזורים בארץ, ולכל אזור טווח משלו</div>
                </div>
              </div>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-kolel" title="מה כולל המחשבון">
              <p>
                המחשבון בודק 5 פרמטרים מרכזיים בהצעה: תוספת מ״ר לעומת סטנדרט האזור, חניה תת-קרקעית, מחסן, פיצוי כספי, וזכויות גיל לדיירים בני 70 ומעלה. הוא משווה את הנתונים לטווחים שהם הערכת שוק ל-2026. הטווחים אינם נתון רשמי.
              </p>
              <p>
                הציון הסופי הוא סכום הנקודות של הפרמטרים, בטווח של 0 עד 100: עד 45 על תוספת מ״ר, 25 על חניה, 20 על מחסן ו-10 על פיצוי כספי. ציון 75 ומעלה (רמה 1) מצביע על הצעה תואמת סטנדרט או טובה ממנו. ציון 55 עד 74 (רמה 2) מצביע על הצעה סבירה עם סעיפים שדורשים תשומת לב. ציון 35 עד 54 (רמה 3) מצביע על הצעה מתחת לסטנדרט בכמה היבטים. ציון מתחת ל-35 (רמה 4) מצביע על הצעה נמוכה משמעותית מהערכת השוק. חלוקת הנקודות היא בחירה שלנו, לא כלל שכתוב בחוק.
              </p>
              <p>
                מעבר לציון, המחשבון מציג רשימה של נקודות חיוביות ונקודות שדורשות תשומת לב. רשימת הנקודות מסייעת להבין על אילו סעיפים בהצעה אפשר לבקש שיפור במו״מ עם היזם, ובאילו סעיפים ההצעה כבר בטווח המקובל. הציון תלוי באזור שבחרתם ובתנאי ההצעה שהזנתם.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="standart-2026" title="סטנדרט השוק לפי אזור 2026">
              <p>
                טבלת הסטנדרט שלהלן היא הבסיס שעליו המחשבון משווה את הצעת היזם. אלה הערכות שוק ל-2026, לא נתונים רשמיים, והן משתנות לפי עיר ופרויקט. שיוך הערים לאזורים הוא של המחשבון.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="טווחי תוספת מ״ר, חניה ומחסן לפי אזור גיאוגרפי, הערכת שוק (2026)"
                columns={[
                  { key: "range", header: "תוספת מ״ר טיפוסית" },
                  { key: "parking", header: "חניה" },
                  { key: "storage", header: "מחסן" },
                ]}
                rows={[
                  {
                    label: "מרכז הארץ צפוף (תל אביב, רמת גן, גבעתיים, גבעת שמואל)",
                    cells: { range: "20 עד 35 מ״ר", parking: "מקובלת", storage: "קיים ברוב הפרויקטים" },
                  },
                  {
                    label: "ערי לוויין מרכזיות (פתח תקווה, ראשון לציון, חולון, בת ים, רחובות, נס ציונה)",
                    cells: { range: "15 עד 25 מ״ר", parking: "מקובלת", storage: "קיים ברוב הפרויקטים" },
                  },
                  {
                    label: "גוש דן רחב (כפר סבא, רעננה, הרצליה, הוד השרון, רמת השרון)",
                    cells: { range: "18 עד 28 מ״ר", parking: "מקובלת", storage: "קיים ברוב הפרויקטים" },
                  },
                  {
                    label: "ערים פריפריאליות-מרכזיות (נתניה, אשדוד, חדרה, מודיעין)",
                    cells: { range: "12 עד 22 מ״ר", parking: "תלוי בפרויקט", storage: "תלוי בפרויקט" },
                  },
                  {
                    label: "פריפריה רחוקה (באר שבע, קרית שמונה, אילת, אזורים אחרים)",
                    cells: { range: "8 עד 18 מ״ר", parking: "תלוי בפרויקט", storage: "תלוי בפרויקט" },
                  },
                ]}
                footnote="אלה הערכות ולא נתון רשמי. בתוך אותה עיר ההצעות שונות לפי הרחוב, צפיפות הבנייה והתוכנית. למידע מקיף ראו את המדריך על תמורות בפינוי בינוי."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-bodek" title="מה המחשבון בודק בכל פרמטר">
              <p>
                לכל אחד מ-5 הפרמטרים יש לוגיקת הערכה משלו. השקיפות בלוגיקה מאפשרת לכם להבין למה הציון הוא כפי שהוא, ועל מה אפשר לעבוד במו״מ עם היזם.
              </p>
              <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">תוספת מ״ר</h3>
              <p>
                ההערכה: תוספת בקצה העליון של הטווח באזור או מעליו = 45 נקודות. תוספת בתוך הטווח = 35 נקודות. תוספת מתחת לטווח בעד 5 מ״ר = 20 נקודות + סימון לתשומת לב. תוספת נמוכה יותר = 5 נקודות + סימון לבעיה. למידע על טווחי השוק ראו את המדריך על{" "}
                <Link
                  href="/pinui-binui/temurot"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  תמורות בפינוי בינוי
                </Link>
                .
              </p>
              <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">חניה</h3>
              <p>
                ההערכה: חניה תת-קרקעית כלולה במפורש בהסכם = 25 נקודות. חניה לא צוינה בהסכם = 10 נקודות + סימון לבירור. אין חניה בהצעה = אפס. מה שלא כתוב במפורש בהסכם, לא קיים. ניסוח כללי כמו &ldquo;חניה במידת האפשר&rdquo; אינו מקבל ניקוד מלא.
              </p>
              <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">מחסן</h3>
              <p>
                ההערכה: מחסן כלול במפורש = 20 נקודות. מחסן שלא צוין = 8 נקודות + סימון לבירור. אין מחסן = אפס. במרכז הארץ מחסן קיים ברוב הפרויקטים, לפי הערכת שוק. בקשו שיהיו כתובים בהסכם השטח, הקומה וההצמדה בטאבו. ״מחסן״ בלי שטח יכול להיות ארון.
              </p>
              <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">פיצוי כספי</h3>
              <p>
                ההערכה: פיצוי כספי הוא תוספת בונוס, לא דרישה. פיצוי של 100,000 ש״ח ומעלה מוסיף 10 נקודות, ופיצוי קטן יותר מוסיף 5. הסף הזה הוא בחירה של המחשבון ולא נתון שוק. היעדר פיצוי כספי אינו מפחית מהציון. תשלום בכסף נוסף על הדירה הוא חריג ולא כלל, כמו שמוסבר בעמוד תמורות בפינוי בינוי.
              </p>
              <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">זכויות גיל</h3>
              <p>
                ההערכה משלבת את גיל הדייר עם נוכחות סעיף החלופות בהסכם. דייר בגיל 70 עד 74 שההסכם שלו כולל סעיף חלופות (חלופה אחת לפחות): אין השפעה שלילית. סעיף חסר כליל בגיל 70+: הציון מוגבל לרמה 2 לכל היותר. מגיל 75 היזם חייב להציע בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. חוסר ודאות בסעיף בגיל 75+ מפחית 15 נקודות. סעיף חסר כליל בגיל 75+: הציון מוגבל לרמה 3 לכל היותר. למידע מקיף ראו את המדריך על{" "}
                <Link
                  href="/pinui-binui/kshishim"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  זכויות קשישים בפינוי בינוי
                </Link>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <div className="max-w-5xl">
              <div className="text-center mb-8">
                <div className="text-sm font-extrabold text-[var(--color-accent-text)] mb-2">
                  דוגמאות להמחשה
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
                  שלוש הצעות, לפני ואחרי משא ומתן
                </h2>
                <p className="text-base text-[var(--color-muted)] max-w-3xl mx-auto leading-8">
                  הדוגמאות הומצאו כדי להראות איך המחשבון נותן ציון ומה משנה אותו. הן לא פרויקטים שבוצעו.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5">
                  <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-3">דירה 70 מ״ר בחולון</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-bold text-[var(--color-ink)] mb-1">ההצעה הראשונה של היזם</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>תוספת 18 מ״ר</li>
                        <li>חניה תת-קרקעית</li>
                        <li>ללא מחסן</li>
                      </ul>
                      <div className="mt-2 inline-block bg-amber-100 text-amber-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון מחשבון: 60/100 (רמה 2)
                      </div>
                    </div>
                    <div className="border-t border-[var(--color-border)] pt-3">
                      <div className="font-bold text-[var(--color-ink)] mb-1">אחרי מו״מ עם הנציגות</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>תוספת 23 מ״ר</li>
                        <li>חניה תת-קרקעית</li>
                        <li>מחסן 6 מ״ר</li>
                      </ul>
                      <div className="mt-2 inline-block bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון אחרי שיפור: 80/100 (רמה 1)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5">
                  <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-3">דירה 65 מ״ר בכפר סבא</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-bold text-[var(--color-ink)] mb-1">ההצעה הראשונה של היזם</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>תוספת 14 מ״ר</li>
                        <li>חניה לא ברורה בהסכם</li>
                        <li>ללא מחסן</li>
                      </ul>
                      <div className="mt-2 inline-block bg-rose-100 text-rose-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון מחשבון: 30/100 (רמה 4)
                      </div>
                    </div>
                    <div className="border-t border-[var(--color-border)] pt-3">
                      <div className="font-bold text-[var(--color-ink)] mb-1">אחרי מו״מ עם הנציגות</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>תוספת 22 מ״ר</li>
                        <li>חניה תת-קרקעית מעוגנת</li>
                        <li>מחסן + 80,000 ש״ח פיצוי</li>
                      </ul>
                      <div className="mt-2 inline-block bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון אחרי שיפור: 85/100 (רמה 1)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-[var(--color-border)] rounded-2xl p-5">
                  <h3 className="font-extrabold text-[var(--color-primary)] text-lg mb-3">דירה 90 מ״ר ברמת גן (דייר בן 78)</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="font-bold text-[var(--color-ink)] mb-1">ההצעה הראשונה של היזם</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>תוספת 28 מ״ר</li>
                        <li>חניה ומחסן</li>
                        <li>ללא סעיף חלופות לקשיש</li>
                      </ul>
                      <div className="mt-2 inline-block bg-rose-100 text-rose-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון מחשבון: 40/100 (מוגבל לרמה 3 בגלל הסעיף החסר)
                      </div>
                    </div>
                    <div className="border-t border-[var(--color-border)] pt-3">
                      <div className="font-bold text-[var(--color-ink)] mb-1">אחרי מו״מ עם הנציגות</div>
                      <ul className="text-[var(--color-muted)] space-y-0.5 list-disc pr-4">
                        <li>הבחירה לגיל 75 ומעלה כתובה בהסכם</li>
                        <li>שאר התנאים זהים</li>
                      </ul>
                      <div className="mt-2 inline-block bg-emerald-100 text-emerald-900 font-bold text-xs px-2.5 py-1 rounded-full">
                        ציון אחרי שיפור: 80/100 (רמה 1)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-[var(--color-muted)] mt-6 text-center max-w-3xl mx-auto leading-relaxed">
                הציון הוא כלי להשוואה בלבד. הוא לא מחליף שמאי מטעם הדיירים.
              </p>
              <div className="mt-8 text-center">
                <a
                  href="#calculator"
                  className="inline-flex items-center justify-center bg-[var(--color-primary)] text-white font-extrabold px-7 py-3.5 rounded-xl hover:brightness-110 transition"
                >
                  התחילו את הבדיקה שלכם ←
                </a>
              </div>
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <div id="calculator" className="max-w-3xl mx-auto scroll-mt-20">
              <PinuiBinuiCalculator />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-laasot" title="מה לעשות עם התוצאה?">
              <p>
                התוצאה של המחשבון היא נקודת התחלה. שלושה צעדים מומלצים אחרי קבלת התוצאה:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">בחנו את רשימת הנקודות שדורשות תשומת לב.</strong> כל נקודה היא נושא למו״מ. אם המחשבון מסמן שחסר מחסן בהצעה, זה הסעיף הראשון לבקש שיפור.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">השוו ל-2 הצעות נוספות.</strong> אפילו עם תוצאה חיובית, השוואה לעוד 2 יזמים מספקת קנה מידה ומגדילה את כוח המיקוח.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פנו לבדיקה מקצועית מלאה.</strong> המחשבון בודק 5 פרמטרים. הסכם פינוי בינוי כולל סעיפים רבים נוספים. עורך דין דיירים ושמאי בלתי תלוי הם הכרחיים לפני חתימה.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="ma-lo-bodek" title="מה המחשבון לא בודק?">
              <p>
                המחשבון בודק 5 פרמטרים. סעיפים רבים אחרים בהסכם לא נכנסים למחשבון, ודורשים בדיקה נפרדת:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">ערבויות בנקאיות.</strong> סעיף קריטי שמבטיח את הביטחון הכלכלי. דורש בדיקה משפטית. למידע מקיף ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/eravut"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    ערבויות בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">זמני מסירה ופיצוי על איחור.</strong> מועד מסירה מחייב, פיצוי על כל חודש איחור, ערבות נפרדת. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/temurot"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    תמורות בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">זהות היזם וניסיון.</strong> 12 שאלות שחובה לשאול את היזם, 8 דגלים אדומים. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/yazam"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    איך בוחרים יזם פינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מס שבח והיטל השבחה.</strong> הפטורים תלויים בתנאים, ולכן בהסכם צריך להיות כתוב מי משלם אם הפטור לא חל. מומלץ להתייעץ עם עו״ד מקרקעין. למידע על יורשים ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/yorshim"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    ירושת דירה בפינוי בינוי
                  </Link>
                  . עיון נוסף ב
                  <a
                    href="https://www.taxes.gov.il/"
                    target="_blank"
                    rel="noopener nofollow"
                    className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                  >
                    רשות המסים
                  </a>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">זכויות גיל מפורטות.</strong> המחשבון מסמן בלבד. הסעיפים המדויקים וחלופות החובה דורשים בדיקה משפטית. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/kshishim"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    זכויות קשישים בפינוי בינוי
                  </Link>
                  .
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">סעיף סרבנים.</strong> מה קורה אם דייר במתחם אינו מסכים, חוק 67%, הליך תביעה. ראו את המדריך על{" "}
                  <Link
                    href="/pinui-binui/sarvan"
                    className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                  >
                    דייר סרבן בפינוי בינוי
                  </Link>
                  .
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
          label: "הרשות הממשלתית להתחדשות עירונית",
          url: "https://www.gov.il/he/departments/government_authority_for_urban_renewal",
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              רוצים בדיקה מקצועית מלאה של ההצעה?
            </h2>
            <RevenueNote className="mb-6" />
          </div>
          <InlineLeadForm
            title="בדיקה מקצועית של ההצעה: בואו נדבר"
            subtitle="השאירו שם וטלפון. נחזור אליכם לשיחה ראשונית על ההצעה שקיבלתם."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <Section tone="soft">
        <Reveal>
          <ContentSection id="quick-answers" title="תשובות מהירות לשאלות הנפוצות">
            <p>
              שלוש תשובות מובנות בתבנית קצרה למי שמחפש את התמצית. לעיון מעמיק ראו את הקטעים הספציפיים בעמוד או את ה-FAQ שבסוף.
            </p>
            <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">איך מחשבון פינוי בינוי בודק אם ההצעה של היזם הוגנת?</h3>
            <p>
              המחשבון משווה את ההצעה ל-5 פרמטרים מרכזיים: תוספת מ״ר לעומת סטנדרט האזור הגיאוגרפי, חניה תת-קרקעית, מחסן, פיצוי כספי, וזכויות גיל לדיירים בני 70 ומעלה. הציון נע בין 0 ל-100, עם 4 רמות: 75+ הצעה תואמת סטנדרט, 55 עד 74 סבירה עם הסתייגויות, 35 עד 54 מתחת לסטנדרט, מתחת ל-35 נמוכה משמעותית. הטווחים הם הערכת שוק ל-2026. מידע כללי על המסלולים מפרסמת{" "}
              <a
                href="https://www.gov.il/he/departments/government_authority_for_urban_renewal"
                target="_blank"
                rel="noopener nofollow"
                className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
              >
                הרשות הממשלתית להתחדשות עירונית
              </a>
              . למידע מפורט על חוק 67% ראו את המדריך על{" "}
              <Link
                href="/pinui-binui/chok-67"
                className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
              >
                חוק 67% בפינוי בינוי
              </Link>
              .
            </p>
            <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">מה הסטנדרט לתוספת מ״ר בפינוי בינוי במרכז הארץ ב-2026?</h3>
            <p>
              במרכז הארץ הצפוף (תל אביב, רמת גן, גבעתיים) מקובלת תוספת של 20 עד 35 מ״ר, לפי הערכת שוק. בערי הלוויין המרכזיות (פתח תקווה, ראשון לציון, חולון, בת ים) הטווח הוא 15 עד 25 מ״ר. בגוש דן הרחב (כפר סבא, רעננה, הרצליה) 18 עד 28 מ״ר. בערי פריפריה מרכזיות (נתניה, אשדוד, חדרה, מודיעין) 12 עד 22 מ״ר. בפריפריה רחוקה הטווח הוא 8 עד 18 מ״ר. הצעה מתחת לטווח דורשת מו״מ. לפירוט מלא ראו את המדריך על{" "}
              <Link
                href="/pinui-binui/temurot"
                className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
              >
                תמורות בפינוי בינוי
              </Link>
              .
            </p>
            <h3 className="text-lg font-extrabold text-[var(--color-primary)] mt-6 mb-2">מה זכויות דייר בן 75 ומעלה בפרויקט פינוי בינוי?</h3>
            <p>
              היזם חייב להציע לו, מלבד דירת התמורה, בחירה בין מעבר לבית הורים, דירה חלופית וכסף לרכישת דירה, בשווי דומה לשווי של דירת התמורה כשמחשבים אותו להיום. בגיל 70 עד 74 חובה להציע חלופה אחת לפחות, והיזם בוחר איזו. אם ההצעה לא ניתנה, הסירוב לחתום לא ייחשב בלתי סביר. מומלץ להתייעץ עם עו״ד מקרקעין. למידע מקיף ראו את המדריך על{" "}
              <Link
                href="/pinui-binui/kshishim"
                className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
              >
                זכויות קשישים בפינוי בינוי
              </Link>
              .
            </p>
          </ContentSection>
        </Reveal>
      </Section>

      <RelatedLinks
        seed="pinui-binui/machshvon"
        targets={["pinui-binui", "pinui-binui-temurot", "pinui-binui-kshishim"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על מחשבון פינוי בינוי"
        tone="soft"
        includeSchema
      />
    </>
  );
}
