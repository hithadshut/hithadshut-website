import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import Bullets from "@/components/Bullets";
import BuildingCheck from "@/components/BuildingCheck";
import InlineLeadForm from "@/components/InlineLeadForm";
import RevenueNote, { DISCLOSURE_HREF } from "@/components/RevenueNote";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import { renewalCityPath } from "@/content/renewal-cities";
import { CHECK_PATH, RESULTS } from "@/lib/building-check";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import { dateHe, fmt } from "@/lib/urban-renewal";
import { asOf, cities, cityNames, sourceUrl, totals } from "@/lib/urban-renewal-stats";
import { VISUALS } from "@/lib/visuals";
import { CheckVisual } from "@/components/WindowGrid";

const TITLE = "בדיקת זכאות לפינוי בינוי: 4 שאלות על הבניין";
const H1 = "הבניין שלכם מתאים לפינוי בינוי? 4 שאלות ותשובה";
const DESCRIPTION =
  "עונים על 4 שאלות ורואים איזה מסלול פתוח לבניין: פינוי בינוי, חלופת שקד או תוכנית עירונית. לפי מספר הדירות, שנת ההיתר ורשימת המתחמים הממשלתית.";
const DAY = "2026-12-25";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: CHECK_PATH, ogImage: VISUALS.check.src });

const byName = new Map(cities.map((c) => [c.city, c]));
const checkCities = cityNames.map((name) => {
  const c = byName.get(name)!;
  return { city: name, compounds: c.compounds, approved: c.approved, path: renewalCityPath(name) ?? undefined };
});
const source = { name: "מתחמי התחדשות עירונית, משרד הבינוי והשיכון, data.gov.il", href: sourceUrl, date: `נתונים מיום ${dateHe(asOf)}` };

const faqs = [
  {
    q: "איך יודעים אם הבניין שלי זכאי לפינוי בינוי?",
    a: "סופרים את הדירות. פינוי בינוי מתאים למתחם של 24 דירות קיימות לפחות, בדרך כלל בכמה בניינים יחד. אם בבניין שלכם יש פחות, בודקים אם בניינים ישנים לידכם יכולים להצטרף. אחר כך מבררים במחלקת ההנדסה אם יש תוכנית שחלה על הרחוב, ומחפשים את הרחוב ברשימת המתחמים הממשלתית.",
  },
  {
    q: "מה עושים כשיש בבניין פחות מ-24 דירות ואין שכנים שמצטרפים?",
    a: "בודקים חלופת שקד. היא מיועדת לבניין אחד, עם 4 דירות לפחות ויותר משני בעלים, שההיתר שלו ניתן לפני 1.1.1980. להיתר מ-1980 עד סוף 1984 צריך חוות דעת של מהנדס מבנים. ההיתר מאוחר יותר? שואלים בעירייה אם יש תוכנית לרחוב.",
  },
  {
    q: "הבניין שלי מופיע ברשימת המתחמים. זה אומר שיהיה פרויקט?",
    a: "לא. הרשימה אומרת שהמתחם נרשם ובאיזה שלב התכנון שלו. גם אחרי שהתוכנית מאושרת צריך יזם, הסכמים עם בעלי הדירות, היתר ומימון. בקשו לדעת מה מספר התוכנית, מתי היא עודכנה ואם יש יזם שכבר הגיש מסמכים לעירייה.",
  },
  {
    q: "כמה בעלי דירות צריכים להסכים?",
    a: "כדי לתבוע בעל דירה שמסרב לפינוי בינוי צריך בעלים של שני שלישים מהדירות במתחם, של 60% מהדירות בכל בניין, ויותר ממחצית הרכוש המשותף בכל בניין. בחלופת שקד, בהריסה ובנייה מחדש, צריך בעלים של שני שלישים מהדירות ושל שני שלישים מהרכוש המשותף.",
  },
  {
    q: "אפשר עדיין להגיש בקשה לתמ״א 38?",
    a: "לא. התוכנית הארצית הסתיימה ב-29.8.2024, וברשויות שקיבלו הארכה היא חלה עד 18.5.2026. מי שכבר קיבל היתר ממשיך לפי הוראות המעבר. בניין שלא קיבל היתר בודק היום חלופת שקד, פינוי בינוי עם בניינים סמוכים, או תוכנית של הרשות.",
  },
];

export default function Page() {
  return (
    <ArticlePage
      path={CHECK_PATH}
      description={DESCRIPTION}
      h1={H1}
      answer="עיר, מספר דירות, בניינים סמוכים ושנת ההיתר. התשובה מופיעה כאן, בלי להשאיר פרטים."
      heroVisual={<CheckVisual />}
      crumbs={[
        { name: "התחדשות עירונית", href: "/hithadshut-ironit" },
        { name: "בדיקת בניין", href: CHECK_PATH },
      ]}
      heroAction={{ href: "#lead", label: "דברו איתנו על הבניין" }}
      published={DAY}
      modified={DAY}
      intro={
        <p>
          פינוי בינוי מתאים למתחם של 24 דירות קיימות לפחות, בדרך כלל בכמה בניינים. בניין אחד, עם 4
          דירות לפחות והיתר מלפני 1980, הולך לחלופת שקד. הבדיקה כאן נעשית לפי מספר הדירות, שנת
          ההיתר ורשימת המתחמים הממשלתית. היא לא מחליפה בירור במחלקת ההנדסה של הרשות.
        </p>
      }
      sections={[
        {
          id: "bdika",
          title: "4 שאלות על הבניין",
          body: <p>אם אתם לא בטוחים בתשובה, סמנו ״לא יודעים״. גם אז תקבלו תשובה.</p>,
          wide: (
            <BuildingCheck cities={checkCities}>
              <RevenueNote lead="אפשר לעבור איתנו על התשובה ועל מה שכדאי לברר בעירייה." />
            </BuildingCheck>
          ),
        },
        {
          id: "dabru",
          title: "רוצים שנעבור איתכם על התשובה?",
          body: (
            <p>
              השאירו שם וטלפון. אם עניתם על השאלות, העיר והתשובה יגיעו אלינו יחד עם הפנייה. מי משלם לנו
              ומתי, כתוב בעמוד <TextLink href={DISCLOSURE_HREF}>איך אנחנו מרוויחים</TextLink>.
            </p>
          ),
          wide: (
            <InlineLeadForm
              title="דברו איתנו על הבניין שלכם"
              subtitle="נשאל על הכתובת, נבדוק אם הרחוב בתוך מתחם רשום, ונגיד מה כדאי לברר בעירייה לפני שמדברים עם יזם."
              defaultService="urban-renewal"
            />
          ),
        },
        {
          id: "kol-hatshuvot",
          title: "כל התשובות בטבלה אחת",
          image: VISUALS.check,
          body: <p>קוראים מלמעלה למטה, ועוצרים בשורה הראשונה שמתאימה לבניין שלכם.</p>,
          wide: (
            <table className="block w-full text-base leading-7 md:table">
              <caption className="sr-only">שישה מצבים של בניין, והמסלול שבודקים בכל אחד</caption>
              <thead className="hidden bg-[var(--color-primary)] text-white md:table-header-group">
                <tr>
                  <th scope="col" className="w-[30%] px-4 py-3 text-start">הבניין</th>
                  <th scope="col" className="w-[24%] px-4 py-3 text-start">התשובה</th>
                  <th scope="col" className="px-4 py-3 text-start">מה זה אומר</th>
                </tr>
              </thead>
              <tbody className="block space-y-4 md:table-row-group">
                {RESULTS.map((r) => (
                  <tr key={r.id} className="block rounded-2xl border border-[var(--color-border)] bg-white p-5 md:table-row md:p-0">
                    <th scope="row" className="block text-start font-bold text-[var(--color-ink)] md:table-cell md:border-b md:border-[var(--color-border)] md:px-4 md:py-4 md:align-top">{r.when}</th>
                    <td className="mt-2 block text-lg font-extrabold text-[var(--color-primary)] md:table-cell md:border-b md:border-[var(--color-border)] md:px-4 md:py-4 md:align-top md:text-base">{r.title}</td>
                    <td className="mt-1 block md:table-cell md:border-b md:border-[var(--color-border)] md:px-4 md:py-4 md:align-top">
                      {r.text} <TextLink href={r.links[0].href}>{r.links[0].label}</TextLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ),
        },
        {
          id: "meayin",
          title: "מאיפה התנאים, ומה הבדיקה לא יודעת",
          body: (
            <>
              <p>
                המינימום של 24 דירות מגיע מחוק פינוי ובינוי. התנאים לבניין אחד, 4 דירות ושנת ההיתר,
                מגיעים מתיקון 139 לחוק התכנון והבנייה, חלופת שקד. מספר המתחמים בכל עיר מחושב
                מהרשימה של משרד הבינוי והשיכון, {fmt(totals.compounds)} מתחמים ב-{totals.cities} יישובים.
              </p>
              <p>שלושה דברים הבדיקה לא יכולה לדעת, ואותם שואלים במחלקת ההנדסה:</p>
              <Bullets
                items={[
                  { title: "אם יש תוכנית לרחוב.", body: "בלי תוכנית של הוועדה המקומית אי אפשר להתקדם בחלופת שקד." },
                  { title: "כמה מותר לבנות.", body: "זה קובע אם הפרויקט משתלם ליזם, ואיזו דירה אפשר לתת לכם." },
                  { title: "מה כתוב בתיק הבניין.", body: "שם נמצאים ההיתר המקורי, שנת ההיתר ותוספות שנבנו אחר כך." },
                ]}
              />
              <p>
                רוצים לקרוא לפני שמתקשרים? התנאים המלאים נמצאים בעמוד{" "}
                <TextLink href="/chalufat-shaked">חלופת שקד לבניין אחד</TextLink>, ומה קורה במתחם גדול
                בעמוד <TextLink href="/pinui-binui">פינוי בינוי, התהליך והסיכונים</TextLink>.
              </p>
              <SourceNote sources={[SOURCES.pinuiLawText, SOURCES.amendment139, source]} />
            </>
          ),
        },
      ]}
      source={{ label: source.name, url: source.href }}
      related={["hithadshut-ironit", "hithadshut-ironit-mapa", "pinui-binui", "chalufat-shaked", "pinui-binui-chok-67", "mechira-binyan-shalem"]}
      faqs={faqs}
      faqTitle="שאלות על בדיקת הבניין"
    />
  );
}
