import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import Bullets from "@/components/Bullets";
import ComparisonTable from "@/components/ComparisonTable";
import ExemptionNote, { EXEMPTION_TEXT } from "@/components/ExemptionNote";
import MamadDiagram from "@/components/MamadDiagram";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import PriceBars from "@/components/PriceBars";
import ProcessTimeline from "@/components/ProcessTimeline";
import TextLink from "@/components/TextLink";
import { ADRK_URL } from "@/lib/adrk";
import { PRICING } from "@/lib/data/pricing";
import { buildMetadata } from "@/lib/metadata";
import MamadPhotos, { MamadPhoto } from "@/components/MamadPhotos";
import { VISUALS } from "@/lib/visuals";
import JumpMenu from "@/components/JumpMenu";

const PATH = "/memad";
const DESCRIPTION =
  "ממ״ד לבית פרטי ולבניין קיים: ההבדל בין ממ״ד תקני, שיפור מיגון וממ״ד יביל, טווחי מחירים, אישור פיקוד העורף ומסלולי הרישוי. בדיקת היתכנות דרך ע.ד.ר.כ בנייה.";

export const metadata: Metadata = buildMetadata({
  title: "ממ״ד: סוגים, מחירים, אישורים ומי בונה",
  description: DESCRIPTION,
  path: PATH,
  ogImage: VISUALS.memad.src,
});

const { mamadStandard, migunImprovement, mamadYavilAllIn, mamadYavilUnitOnly } = PRICING;
const n = (v: number) => v.toLocaleString("en-US");
const range = (r: { min: number; max: number }) => `${n(r.min)} עד ${n(r.max)} ₪`;

const homes = [
  { href: "/memad/bayit-prati", title: "בית פרטי", text: "צמוד לבית, בחצר, על הגג או מתחת לקרקע." },
  { href: "/memad/dira-bekoma", title: "דירה בקומה", text: "חישוב עומסים, אישור ועדה ולפעמים הסכמת שכנים." },
  { href: "/memad/binyan-meshutaf", title: "בניין של 2 עד 8 דירות", text: "חדר לכל דירה, או מרחב אחד לכולם." },
  { href: "/memad/binyan-yashan", title: "בניין מלפני 1992", text: "מתחילים בבדיקת היתכנות הנדסית." },
  { href: "/memad/koma-elyona", title: "קומה עליונה וגג", text: "התוספת שוקלת 15 עד 25 טון, והגג צריך לשאת אותה." },
  { href: "/memad/tat-karkai", title: "מרתף ומתחת לקרקע", text: "חפירה, איטום ובדיקת מי תהום." },
];

const guides = [
  { href: "/guides/mamad-cost", title: "מחיר ממ״ד", text: "פירוט לפי סעיפים ולפי גודל." },
  { href: "/services/building-mamad", title: "בניית ממ״ד", text: "מה כוללת העבודה, מהסיור ועד המסירה." },
  { href: "/guides/mamad-process", title: "תהליך הבנייה", text: "השלבים לפי הסדר, וכמה זמן לוקח כל אחד." },
  { href: "/guides/home-front-command-approval", title: "אישור פיקוד העורף", text: "המסמכים, מי מגיש ומה בודקים." },
  { href: "/guides/mamad-specifications-2026", title: "המפרט", text: "מידות, דלת, חלון וסינון." },
  { href: "/guides/choosing-mamad-contractor", title: "בחירת קבלן", text: "מה לבקש בכתב לפני החתימה." },
];

const faqs = [
  {
    q: "מה זה ממ״ד?",
    a: "ממ״ד הוא מרחב מוגן דירתי: חדר מבטון מזוין בתוך הדירה, עם דלת הדף, חלון הדף ומערכת אוורור וסינון. השטח שלו 9 מ״ר לפחות והנפח 22.5 מ״ק לפחות. ביום יום משתמשים בו כחדר שינה או חדר עבודה, ובאזעקה נכנסים וסוגרים.",
  },
  {
    q: "כמה עולה ממ״ד?",
    a: `ממ״ד תקני בבית פרטי עולה ${range(mamadStandard)} לפני מע״מ. ממ״ד יביל מותקן, עם יסוד, הובלה וחיבורים, עולה ${range(mamadYavilAllIn)} לפני מע״מ. שיפור מיגון של חדר קיים עולה ${range(migunImprovement)} לפני מע״מ. אלה הערכות שוק, והמחיר נקבע אחרי ביקור בבית.`,
  },
  {
    q: "צריך היתר בנייה לממ״ד?",
    a: `${EXEMPTION_TEXT} אישור של פיקוד העורף צריך בכל מסלול, גם כשאין צורך בהיתר.`,
  },
  {
    q: "כמה זמן לוקח לבנות ממ״ד?",
    a: "הביצוע של ממ״ד סטנדרטי בבית פרטי לוקח 6 עד 10 שבועות. לפניו יש תכנון והגשה לפיקוד העורף, שמשיב בדרך כלל בתוך 14 ימי עבודה כשהתיק מלא. אם צריך היתר בנייה, מוסיפים את הזמן של הוועדה המקומית.",
  },
  {
    q: "מה ההבדל בין ממ״ד לממ״ד יביל?",
    a: "שניהם יכולים להיות תקניים. ממ״ד רגיל יוצקים באתר, ואפשר להתאים אותו לבית. ממ״ד יביל מיוצר במפעל ומגיע במשאית, ולכן צריך גישה למנוף ומשטח יציב. אישור של הדגם לא מספיק: צריך אישור של פיקוד העורף לכתובת שלכם.",
  },
  {
    q: "מיגונית מתאימה לבית פרטי?",
    a: "במרכז הארץ ובאזור החוף לא. מיגונית היא מבנה קטן לשטחים ציבוריים ולאזורי גבול, והיא לא תחליף לחדר מוגן בבית. בבית פרטי בודקים ממ״ד תקני, ואם אי אפשר לבנות אותו, שיפור מיגון של חדר קיים.",
  },
  {
    q: "מי בונה את הממ״ד?",
    a: "ע.ד.ר.כ בנייה, עסק אחות של התחדשות. היא עושה את בדיקת ההיתכנות ואת הבנייה. באתר הזה נמצאים המדריכים: סוגים, מחירים, אישורים וטעויות שכדאי להימנע מהן.",
  },
];

function LinkGrid({ items }: { items: { href: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((h) => (
        <li key={h.href} className="rounded-xl border border-[var(--color-border)] bg-white p-5">
          <h3 className="text-xl">
            <TextLink href={h.href}>{h.title}</TextLink>
          </h3>
          <p className="mt-2 text-base leading-7 text-[var(--color-ink)]">{h.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <ArticlePage
      path={PATH}
      description={DESCRIPTION}
      h1="ממ״ד: סוגים, מחירים, אישורים ומי בונה"
      eyebrow="מדריך הממ״ד"
      answer="שלושה פתרונות לבית קיים. לפני שמשווים מחירים בודקים מה אפשר לבנות אצלכם."
      heroVisual={<MamadPhoto slug="mamad-walls-cast" dark eager />}
      facts={[
        { value: "9 מ״ר", label: "השטח המינימלי של ממ״ד דירתי" },
        { value: "14 ימי עבודה", label: "תשובה של פיקוד העורף, בדרך כלל, לתיק מלא" },
        { value: "6 עד 10 שבועות", label: "ביצוע בבית פרטי" },
      ]}
      crumbs={[{ name: "ממ״ד", href: PATH }]}
      published="2026-12-25"
      modified="2026-12-25"
      intro={
        <>
          <p>
            ממ״ד (מרחב מוגן דירתי) הוא חדר מבטון מזוין שנבנה כחלק מהדירה לפי מפרט פיקוד העורף.
            ממ״ד תקני בבית פרטי עולה {n(mamadStandard.min)} עד {n(mamadStandard.max)} ₪ לפני מע״מ.
            את בדיקת ההיתכנות והבנייה מבצעת <TextLink href={ADRK_URL}>ע.ד.ר.כ בנייה</TextLink>, עסק
            אחות של התחדשות.
          </p>
          <p>
            מי שמחפש ״ממד״ מתכוון לפעמים לדברים שונים: חדר חדש, חיזוק של חדר קיים או יחידה
            שמגיעה מהמפעל. ההבדל ביניהם הוא ברמת ההגנה, באישור ובמחיר.
          </p>
          <JumpMenu
            items={[
              { id: "hashvaa", label: "איזה סוג מתאים" },
              { id: "mechir", label: "כמה עולה" },
              { id: "eize-bayit", label: "לפי סוג הבית" },
              { id: "ishurim", label: "אישורים" },
              { id: "lifnei", label: "לפני שחותמים" },
            ]}
          />
        </>
      }
      sections={[
        {
          id: "ma-yesh-bo",
          title: "מה הופך חדר לממ״ד",
          body: (
            <p>
              חמישה דברים, וכולם נבדקים. חסר אחד מהם, והחדר הוא חדר חזק אבל לא ממ״ד. עובי הקירות
              תלוי באזור, ולכן הצעת מחיר מעיר אחרת לא תמיד מתאימה לכם. הדרישות המלאות בעמוד{" "}
              <TextLink href="/guides/mamad-specifications-2026">מפרט ממ״ד תקני</TextLink>.
            </p>
          ),
          wide: <MamadDiagram />,
        },
        {
          id: "ba-shetach",
          title: "ממ״ד בשטח: היסוד והקירות",
          body: (
            <p>
              שתי תמונות מעבודות של ע.ד.ר.כ בנייה. בראשונה רשת הזיון של היסוד לפני היציקה, צמוד לבית
              קיים. בשנייה קירות הבטון אחרי היציקה, עם זיון שממתין לתקרה. אלה השלבים שבהם כדאי לבקר
              באתר, כי אחרי הגמר כבר אי אפשר לראות את הזיון.
            </p>
          ),
          wide: <MamadPhotos />,
        },
        {
          id: "hashvaa",
          title: "ממ״ד תקני, שיפור מיגון או ממ״ד יביל",
          body: (
            <p>
              התחילו מממ״ד תקני. הוא נותן את ההגנה המלאה ונשאר חדר לכל דבר. אם המהנדס אומר שאי אפשר
              להוסיף חדר, עוברים לשיפור מיגון, ויודעים מראש שההגנה חלקית. ממ״ד יביל מתאים לחצר
              שמשאית ומנוף מגיעים אליה.
            </p>
          ),
          wide: (
            <ComparisonTable
              caption="שלושת הפתרונות לבית קיים"
              columns={[
                { key: "standard", header: "ממ״ד תקני", highlight: true },
                { key: "migun", header: "שיפור מיגון" },
                { key: "yavil", header: "ממ״ד יביל" },
              ]}
              rows={[
                { label: "מה זה", cells: { standard: "חדר חדש שיוצקים באתר", migun: "חיזוק של חדר שכבר קיים", yavil: "יחידה מהמפעל שמונחת על יסוד" } },
                { label: "רמת ההגנה", cells: { standard: "מלאה, לפי המפרט", migun: "חלקית, ולא נחשבת ממ״ד", yavil: "מלאה, רק עם אישור לכתובת שלכם" } },
                { label: "אישור פיקוד העורף", cells: { standard: "חובה", migun: "לפי היקף העבודה", yavil: "חובה, לכל כתובת בנפרד" } },
                { label: "מחיר לפני מע״מ", cells: { standard: range(mamadStandard), migun: range(migunImprovement), yavil: `${range(mamadYavilAllIn)}, מותקן` } },
                { label: "זמן ביצוע", cells: { standard: "6 עד 10 שבועות", migun: "שבועיים עד חודשיים", yavil: "ימים להצבה, אחרי הכנת היסוד" } },
                { label: "לא מתאים", cells: { standard: "כשאין מקום או שהמבנה לא נושא", migun: "כשהקיר החיצוני מגבס או רובו חלונות", yavil: "כשאין גישה למשאית ולמנוף" } },
                {
                  label: "לקריאה",
                  cells: {
                    standard: <TextLink href="/services/building-mamad">בניית ממ״ד תקני</TextLink>,
                    migun: <TextLink href="/services/room-reinforcement">שיפור מיגון לחדר קיים</TextLink>,
                    yavil: <TextLink href="/services/prefab-mamad">ממ״ד יביל מהמפעל</TextLink>,
                  },
                },
              ]}
              footnote="מיגונית לא מופיעה בטבלה. היא מיועדת לאזורי גבול ולשטחים ציבוריים, ולא לבית פרטי במרכז הארץ או באזור החוף."
            />
          ),
        },
        {
          id: "mechir",
          title: "כמה עולה ממ״ד",
          body: (
            <>
              <p>
                אלה הערכות שוק ל-2026, לפני מע״מ. גודל החדר הוא הסעיף הגדול ביותר, ואחריו הגישה
                לאתר. באזורי קו קדמי הקירות עבים יותר והמחיר עולה ב-15% עד 25%.
              </p>
              <p>
                פרסום של ״ממ״ד יביל ב-{n(mamadYavilUnitOnly.min)} ₪״ מתייחס בדרך כלל ליחידה בלבד,
                לפני יסוד, הובלה, מנוף, חיבורים ואישור. בקשו מחיר מותקן, בכתב, ואז השוו.
              </p>
            </>
          ),
          wide: (
            <>
              <PriceBars
                scaleMax={260_000}
                bars={[
                  { label: "ממ״ד תקני בבית פרטי", min: mamadStandard.min, max: mamadStandard.max, note: "9 עד 12 מ״ר, כולל דלת, חלון, סינון וגמר." },
                  { label: "ממ״ד יביל, מותקן", min: mamadYavilAllIn.min, max: mamadYavilAllIn.max, note: "כולל יסוד, הובלה, מנוף, חיבורים ואישור." },
                  { label: "ממ״ד יביל, היחידה בלבד", min: mamadYavilUnitOnly.min, max: mamadYavilUnitOnly.max, note: "בשער המפעל, בלי ההתקנה." },
                  { label: "שיפור מיגון", min: migunImprovement.min, max: migunImprovement.max, note: "הצד הנמוך הוא דלת, חלון ואטימה. הצד הגבוה כולל חיזוק קירות." },
                ]}
              />
              <p className="mt-8 max-w-[720px] text-base leading-8 text-[var(--color-ink)]">
                פירוט לפי סעיפים, מתכנון ועד צבע, בעמוד{" "}
                <TextLink href="/guides/mamad-cost">מחיר ממ״ד</TextLink>.
              </p>
            </>
          ),
        },
        {
          id: "eize-bayit",
          title: "איפה אתם גרים",
          body: (
            <p>
              סוג הבית קובע את הקושי יותר מהגודל. בבית פרטי עם חצר הביצוע לוקח 6 עד 10 שבועות.
              בדירה בקומה צריך לבדוק עומסים, גישה ורכוש משותף, והמחיר גבוה ב-30% עד 50%, לפי הערכת
              שוק.
            </p>
          ),
          wide: <LinkGrid items={homes} />,
        },
        {
          id: "ishurim",
          title: "האישורים: מי מאשר ומה",
          body: (
            <>
              <p>
                שני גופים שונים מאשרים. פיקוד העורף בודק שהחדר עומד במפרט. הוועדה המקומית בודקת
                שמותר להוסיף אותו במגרש שלכם. אישור של האחד לא מחליף את השני.
              </p>
              <ExemptionNote />
              <p>
                את הבקשה מגיש אדריכל או מהנדס, לא הקבלן. מתחילים לבנות רק כשהאישור ביד. ההנחיות
                והטפסים באתר{" "}
                <TextLink href="https://www.oref.org.il/">פיקוד העורף</TextLink>.
              </p>
            </>
          ),
          wide: (
            <ProcessTimeline
              steps={[
                { title: "בדיקת היתכנות", text: "מהנדס בודק איפה אפשר להוסיף חדר ומה המבנה יכול לשאת. בבניין ישן בדיקה כזאת עולה 5,000 עד 15,000 ₪, לפי הערכת שוק." },
                { title: "תכנון", time: "4 עד 8 שבועות, יחד עם הרישוי", text: "אדריכל מכין תוכניות וקונסטרוקטור מחשב את הקירות, התקרה והיסוד." },
                { title: "אישור פיקוד העורף", time: "14 ימי עבודה, בדרך כלל", text: "כשהתיק מלא ומוגש דרך המערכת המקוונת. הערות מוסיפות כשבוע." },
                { title: "הוועדה המקומית", text: "היתר, או מסלול מקוצר, לפי מה שחל ביום ההגשה. שואלים את הוועדה לפני שמתכננים." },
                { title: "ביצוע", time: "6 עד 10 שבועות", text: "יסוד, יציקה, דלת וחלון, מערכת סינון וגמר." },
                { title: "בדיקה וסגירת התיק", text: "בדיקת אטימות והודעה על סיום העבודה. שמרו את האישורים, קונה עתידי יבקש אותם." },
              ]}
            />
          ),
        },
        {
          id: "lifnei",
          title: "לפני שחותמים עם קבלן",
          body: (
            <>
              <p>
                רוב הוויכוחים מתחילים בסעיף שלא נכתב. חמישה דברים צריכים להופיע בהצעה עוד לפני
                החתימה:
              </p>
              <Bullets
                items={[
                  { title: "מחיר לפי סעיפים.", body: "תכנון, יסוד, בטון, דלת, חלון, סינון וגמר, כל אחד בשורה שלו." },
                  { title: "מי מגיש ומי משלם.", body: "שם עורך הבקשה, האגרות, ומה קורה אם התיק חוזר עם הערות." },
                  { title: "אישורי יצרן.", body: "לדלת, לחלון ולמערכת הסינון. פריט לא מאושר יכול להחזיר את כל הבקשה." },
                  { title: "תשלום לפי שלבים.", body: "כל תשלום אחרי שלב שהסתיים, והאחרון אחרי שהתיק נסגר." },
                  { title: "רישום וביטוח.", body: <>מספר בפנקס הקבלנים ופוליסה בתוקף. השאר ברשימה של <TextLink href="/guides/choosing-mamad-contractor">איך בוחרים קבלן ממ״ד</TextLink>.</> },
                ]}
              />
              <p>
                אם הבניין ישן ויש בו ובבניינים שלידו 24 דירות או יותר, בדקו קודם אם הוא מועמד{" "}
                <TextLink href="/pinui-binui">לפינוי בינוי</TextLink>. בדירה חדשה יש ממ״ד, והוצאה של{" "}
                {n(mamadStandard.min)} ₪ על דירה שתיהרס לא תחזור אליכם.
              </p>
            </>
          ),
        },
        {
          id: "madrichim",
          title: "המדריכים",
          body: <p>כל עמוד עונה על שאלה אחת, עם מספרים ל-2026.</p>,
          wide: <LinkGrid items={guides} />,
        },
      ]}
      closing={<MamadPartnerCTA />}
      source={{ label: "פיקוד העורף", url: "https://www.oref.org.il/" }}
      related={["compare-main", "compare-tzamud", "mamad-mistakes", "hashvaa-migun-vs-pinui"]}
      faqs={faqs}
      faqTitle="שאלות נפוצות על ממ״ד"
    />
  );
}
