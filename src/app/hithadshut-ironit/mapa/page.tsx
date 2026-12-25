import type { Metadata } from "next";
import ArticlePage from "@/components/ArticlePage";
import Bullets from "@/components/Bullets";
import ComparisonTable from "@/components/ComparisonTable";
import CompoundFinder from "@/components/CompoundFinder";
import JsonLd from "@/components/JsonLd";
import RenewalMap from "@/components/RenewalMap";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import { renewalCities, renewalCityPath } from "@/content/renewal-cities";
import { buildMetadata } from "@/lib/metadata";
import { coordinatesSource } from "@/lib/renewal-map";
import { site } from "@/lib/site";
import { STATUS_LABEL, dateHe, fmt } from "@/lib/urban-renewal";
import { asOf, byStatus, cities, cityNames, largest, sourceUrl, totals } from "@/lib/urban-renewal-stats";
import { VISUALS } from "@/lib/visuals";

const PATH = "/hithadshut-ironit/mapa";
const DESCRIPTION =
  "מתחמי ההתחדשות העירונית בישראל לפי עיר: שלב התכנון, מספר הדירות הקיימות והמתוכננות. הנתונים ממאגר משרד הבינוי והשיכון. בדקו אם הבניין שלכם בתוך מתחם.";

export const metadata: Metadata = buildMetadata({
  title: "מפת התחדשות עירונית: מתחמי פינוי בינוי לפי עיר",
  description: DESCRIPTION,
  path: PATH,
  ogImage: VISUALS.mapa.src,
});

const date = dateHe(asOf);
const source = { name: "מתחמי התחדשות עירונית, משרד הבינוי והשיכון, data.gov.il", href: sourceUrl, date: `נתונים מיום ${date}` };
const cityPages = Object.fromEntries(renewalCities.map((c) => [c.dataName, `/pinui-binui/${c.slug}`]));
const top = cities[0];
const topFive = cities.slice(0, 5);
const topFiveCompounds = topFive.reduce((n, c) => n + c.compounds, 0);

const dataset = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  name: "מתחמי התחדשות עירונית ופינוי בינוי בישראל לפי עיר",
  description: `ריכוז לפי עיר של ${fmt(totals.compounds)} מתחמי התחדשות עירונית ב-${totals.cities} יישובים: מספר המתחמים, דירות קיימות, תוספת דירות ושלב התכנון. מעובד ממאגר משרד הבינוי והשיכון, נכון ל-${date}.`,
  url: `${site.url}${PATH}`,
  inLanguage: "he",
  isAccessibleForFree: true,
  dateModified: asOf,
  spatialCoverage: { "@type": "Place", name: "ישראל" },
  creator: { "@type": "GovernmentOrganization", name: "משרד הבינוי והשיכון" },
  publisher: { "@id": `${site.url}/#organization` },
  isBasedOn: sourceUrl,
  variableMeasured: ["מספר מתחמים", "דירות קיימות", "תוספת דירות", "מתחמים עם תוכנית מאושרת"],
};

const faqs = [
  {
    q: "איך יודעים אם הבניין שלי במתחם פינוי בינוי?",
    a: "בחרו את העיר ברשימה שבראש העמוד וחפשו את הרחוב. ליד כל מתחם יש קישור למפה הממשלתית, ושם רואים את הגבול המדויק. שם המתחם לא תמיד כולל את כל הרחובות שבו, ולכן כדאי לפתוח את המפה גם אם השם לא מוכר לכם.",
  },
  {
    q: "הבניין לא מופיע. זה אומר שלא יהיה פרויקט?",
    a: "לא. המאגר כולל מתחמים שנרשמו במשרד הבינוי והשיכון. התארגנות של דיירים, שיחות עם יזם או בניין בודד בחלופת שקד לא חייבים להופיע בו. את המצב הסופי בודקים במחלקת ההנדסה של הרשות המקומית, לפי כתובת או לפי גוש וחלקה.",
  },
  {
    q: "מה זה תכנון סטטוטורי?",
    a: `השלב שבו התוכנית כבר מקודמת במוסדות התכנון ועוד לא אושרה. בשלב הזה אפשר לקרוא את מסמכי התוכנית ולהגיש התנגדות בתקופה שנקבעה. נכון ל-${date} נמצאים בשלב הזה ${byStatus("statutory")} מתחמים מתוך ${fmt(totals.compounds)}.`,
  },
  {
    q: "באיזו עיר יש הכי הרבה מתחמים?",
    a: `ב${top.city}, עם ${top.compounds} מתחמים. אחריה ${topFive.slice(1).map((c) => `${c.city} (${c.compounds})`).join(", ")}. הנתונים ממאגר משרד הבינוי והשיכון, נכון ל-${date}. מספר גדול של מתחמים לא אומר שהפרויקטים מתקדמים מהר, ולכן בטבלה מופיע גם מספר המתחמים עם תוכנית מאושרת.`,
  },
  {
    q: "המתחם שלי רשום עם תוכנית מאושרת. מתי מתחילים לבנות?",
    a: `תוכנית מאושרת קובעת מה מותר לבנות, והיא עוד לא היתר. אחריה באים היתר בנייה, ערבויות ופינוי. ב-${byStatus("approved")} מתחמים התוכנית אושרה והמימוש עוד לא התחיל. שאלו את הנציגות או את העירייה אם הוגשה בקשה להיתר, ובאיזה תאריך.`,
  },
  {
    q: "כל כמה זמן הנתונים מתעדכנים?",
    a: `משרד הבינוי והשיכון מעדכן את המאגר באתר data.gov.il פעם בשבוע. התאריך של הנתונים בעמוד הזה הוא ${date}. כשצריך החלטה, למשל לפני מכירה או חתימה, בדקו את המתחם גם במפה הממשלתית ובמחלקת ההנדסה.`,
  },
];

export default function Page() {
  return (
    <>
      <JsonLd data={dataset} />
      <ArticlePage
        path={PATH}
        description={DESCRIPTION}
        h1="מפת התחדשות עירונית: מתחמי פינוי בינוי בישראל לפי עיר"
        eyebrow={`נתונים מיום ${date}`}
        answer={`${fmt(totals.compounds)} מתחמים ב-${totals.cities} יישובים. בחרו עיר וחפשו את הרחוב שלכם.`}
        facts={[
          { value: fmt(totals.compounds), label: "מתחמים רשומים" },
          { value: fmt(totals.approved), label: "מהם עם תוכנית מאושרת" },
          { value: fmt(totals.units), label: "דירות קיימות במתחמים" },
        ]}
        crumbs={[
          { name: "התחדשות עירונית", href: "/hithadshut-ironit" },
          { name: "מפת מתחמים", href: PATH },
        ]}
        published="2026-12-25"
        modified="2026-12-25"
        intro={
          <>
            <p>
              בחרו עיר ותראו אילו מתחמי התחדשות עירונית רשומים בה, באיזה שלב כל אחד, כמה דירות יש בו
              היום וכמה מתוכננות. הנתונים מגיעים ממאגר משרד הבינוי והשיכון באתר data.gov.il ומתעדכנים
              שם פעם בשבוע.
            </p>
            <SourceNote sources={[source]} />
          </>
        }
        sections={[
          {
            id: "mapa",
            title: "המפה: כמה מתחמים יש בכל עיר",
            body: (
              <p>
                ל-{renewalCities.length} ערים יש עמוד משלהן, עם הרשימה המלאה. בשאר היישובים הלחיצה פותחת את הרשימה כאן למטה. מעדיפים לחפש לפי שם?{" "}
                <TextLink href="#chipus">עברו ישר לחיפוש</TextLink>.
              </p>
            ),
            wide: <RenewalMap />,
          },
          {
            id: "chipus",
            title: "מצאו את המתחם שלכם",
            body: (
              <p>
                אחרי שבוחרים עיר נפתחת רשימת המתחמים שלה. לכל מתחם יש קישור למפה הממשלתית, ושם רואים
                אם הבניין שלכם בתוך הגבול.
              </p>
            ),
            wide: (
              <>
                <CompoundFinder cities={cityNames} cityPages={cityPages} />
                <p className="mt-6 max-w-[720px] text-base leading-8 text-[var(--color-ink)]">
                  בניין שלא מופיע כאן יכול להיות בתחילת התארגנות או במסלול שלא נרשם במאגר. את המצב
                  הסופי בודקים במחלקת ההנדסה של הרשות המקומית.
                </p>
              </>
            ),
          },
          {
            id: "shlavim",
            title: "מה אומר השלב שרשום ליד המתחם",
            image: VISUALS.mapa,
            body: (
              <>
                <p>
                  השלב אומר לכם כמה ודאות יש. ב-{fmt(totals.approved)} מתחמים, {Math.round((totals.approved / totals.compounds) * 100)}%
                  מהרשימה, התוכנית כבר אושרה. בשאר היא עוד יכולה להשתנות.
                </p>
                <Bullets
                  items={[
                    { title: `${STATUS_LABEL.initial} (${byStatus("initial")} מתחמים).`, body: "בודקים גבולות ומספר דירות. זה הזמן להתארגן ולבחור עורך דין." },
                    { title: `${STATUS_LABEL.statutory} (${byStatus("statutory")}).`, body: "התוכנית מקודמת במוסדות התכנון. אפשר לקרוא אותה ולהגיש התנגדות במועד." },
                    { title: `${STATUS_LABEL.approved} (${byStatus("approved")}).`, body: "ידוע כמה דירות מותר לבנות. השלב הבא הוא היתר." },
                    { title: `${STATUS_LABEL.permitted} (${byStatus("permitted")}).`, body: "כבר ניתנו היתרים במתחם. בודקים אם גם הבניין שלכם כלול בהם." },
                    { title: `${STATUS_LABEL.building} (${byStatus("building")}).`, body: "המימוש התחיל, לפעמים רק בחלק מהמתחם." },
                  ]}
                />
                <p>
                  השלבים שאחרי האישור מוסברים בעמוד{" "}
                  <TextLink href="/pinui-binui">התהליך של פינוי בינוי, שלב אחר שלב</TextLink>.
                </p>
              </>
            ),
          },
          {
            id: "gdolim",
            title: "10 המתחמים עם תוספת הדירות הגדולה ביותר",
            body: (
              <p>
                התוספת היא מספר הדירות שמתוכננות מעבר לקיימות, כפי שנרשם במאגר ב-{date}. הדירוג לא
                כולל {totals.conflicts} מתחמים שבהם התוספת סותרת את סך הדירות שרשום באותה שורה.
              </p>
            ),
            wide: (
              <ComparisonTable
                caption="מתחמים לפי תוספת דירות"
                columns={[
                  { key: "city", header: "עיר" },
                  { key: "units", header: "דירות היום" },
                  { key: "added", header: "תוספת דירות" },
                  { key: "status", header: "שלב" },
                  { key: "map", header: "מפה" },
                ]}
                rows={largest.map((c) => ({
                  label: c.name,
                  cells: {
                    city: c.city,
                    units: c.units === null ? "לא נרשם" : fmt(c.units),
                    added: c.added === null ? "לא נרשם" : fmt(c.added),
                    status: STATUS_LABEL[c.status],
                    map: <TextLink href={c.mapUrl}>פתחו במפה</TextLink>,
                  },
                }))}
              />
            ),
          },
          {
            id: "tavla",
            title: "כל היישובים: מתחמים, דירות ותוכניות מאושרות",
            body: (
              <p>
                {topFive.map((c) => c.city).join(", ")} הן חמש הערים עם מספר המתחמים הגבוה ביותר, יחד{" "}
                {topFiveCompounds} מתוך {fmt(totals.compounds)}. הטבלה מסודרת לפי מספר המתחמים.
              </p>
            ),
            wide: (
              <div>
                <table className="w-full border-collapse bg-white text-sm shadow-[var(--shadow-card)] md:text-base">
                  <caption className="mb-3 text-start text-base font-bold text-[var(--color-primary)]">
                    מתחמי התחדשות עירונית לפי יישוב, נכון ל-{date}
                  </caption>
                  <thead>
                    <tr className="bg-[var(--color-primary)] text-white">
                      {["יישוב", "מתחמים", "עם תוכנית מאושרת", "דירות היום", "תוספת דירות"].map((h) => (
                        <th key={h} scope="col" className="px-2 py-3 text-start align-bottom font-bold leading-snug md:px-4">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cities.map((c) => (
                      <tr key={c.city} className="border-b border-[var(--color-border)] even:bg-[var(--color-soft)]">
                        <th scope="row" className="px-2 py-3 text-start font-bold text-[var(--color-primary)] md:px-4">
                          {renewalCityPath(c.city) ? <TextLink href={renewalCityPath(c.city)!}>{c.city}</TextLink> : c.city}
                        </th>
                        <td className="px-2 py-3 tabular-nums md:px-4">{c.compounds}</td>
                        <td className="px-2 py-3 tabular-nums md:px-4">{c.approved}</td>
                        <td className="px-2 py-3 tabular-nums md:px-4">{fmt(c.units)}</td>
                        <td className="px-2 py-3 tabular-nums md:px-4">{fmt(c.added ?? 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 max-w-[720px] text-base leading-8 text-[var(--color-ink)]">
                  בניין שלא מופיע כאן יכול להיות בתחילת התארגנות או במסלול שלא נרשם במאגר. את המצב
                  הסופי בודקים במחלקת ההנדסה של הרשות המקומית.
                </p>
              </div>
            ),
          },
          {
            id: "eich-asinu",
            title: "איך חישבנו, ומה לא נכנס",
            body: (
              <>
                <p>
                  סיכמנו את השורות של המאגר לפי יישוב, בלי להוסיף הערכות. {totals.dropped === 1 ? "שורה אחת" : `${totals.dropped} שורות`}{" "}
                  עם עמודות משובשות לא נכנסה. ב-{totals.unknownNumbers} מתחמים מספר הדירות לא נרשם, והם
                  נספרים כמתחמים בלבד.
                </p>
                <p>
                  ב-{totals.conflicts} מתחמים התוספת הרשומה רחוקה ביותר מ-50% מסך הדירות של אותה שורה.
                  הם מופיעים ברשימה, אבל התוספת שלהם לא נכנסה לסיכום. לכן סכום התוספת בטבלה,{" "}
                  {fmt(totals.added)} דירות, הוא סדר גודל ולא תחזית.
                </p>
                <p>
                  המיקום של כל יישוב במפה מגיע מקובץ היישובים של הלשכה המרכזית לסטטיסטיקה. עיגולים
                  שהיו מסתירים זה את זה הוזזו הצידה, בסביבת ירושלים עד כ-10 קילומטרים, כדי שאפשר יהיה לראות את כולם
                  וללחוץ עליהם.
                </p>
                <SourceNote sources={[source, coordinatesSource]} />
              </>
            ),
          },
          {
            id: "ma-osim",
            title: "מצאתם את הבניין. מה עושים עכשיו",
            body: (
              <>
                <Bullets
                  ordered
                  items={[
                    { title: "פותחים את המפה ואת מסמכי התוכנית.", body: "בודקים שהבניין בתוך הגבול וכמה דירות מתוכננות במגרש שלכם." },
                    { title: "שואלים את השכנים אם יש נציגות.", body: "אם יש, מבקשים לראות אילו מסמכים כבר נחתמו ועם מי." },
                    { title: "בודקים מה מקובל לקבל.", body: <>הטווחים לפי אזור בעמוד <TextLink href="/pinui-binui/temurot">תמורות בפינוי בינוי</TextLink>.</> },
                    { title: "שוקלים מכירה?", body: <>השלב של המתחם משפיע על המחיר. ההסבר בעמוד <TextLink href="/pinui-binui/mechirat-dira">מכירת דירה במתחם</TextLink>.</> },
                  ]}
                />
                <p>
                  בניין בודד שלא נמצא באף מתחם יכול לבדוק{" "}
                  <TextLink href="/chalufat-shaked">חלופת שקד</TextLink>, מ-4 דירות.
                </p>
              </>
            ),
          },
        ]}
        source={{ label: "מתחמי התחדשות עירונית, data.gov.il", url: sourceUrl }}
        cta={{
          title: "יש לכם דירה באחד המתחמים?",
          formTitle: "יש לכם דירה במתחם? דברו איתנו",
          formSubtitle: "שם וטלפון. נבדוק באיזה שלב המתחם, ונגיד מה כדאי לברר לפני חתימה או מכירה.",
          note: "אנחנו בודקים איתכם באיזה שלב המתחם ומה כתוב בתוכנית.",
        }}
        related={["hithadshut-ironit", "pinui-binui", "pinui-binui-machshvon", "pinui-binui-chok-67", "chalufat-shaked", "madrichim-shealot-yazam"]}
        faqs={faqs}
        faqTitle="שאלות על מפת המתחמים"
      />
    </>
  );
}
