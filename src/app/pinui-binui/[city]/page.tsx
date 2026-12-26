import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import ComparisonTable from "@/components/ComparisonTable";
import CompoundTable from "@/components/CompoundTable";
import JsonLd from "@/components/JsonLd";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import { getArea } from "@/content/areas";
import { national, renewalCities, renewalCity } from "@/content/renewal-cities";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { STATUS_LABEL, dateHe, fmt } from "@/lib/urban-renewal";
import { asOf, sourceUrl } from "@/lib/urban-renewal-stats";
import { cityVisual } from "@/lib/visuals";

type Params = Promise<{ city: string }>;

export const dynamicParams = false;
export function generateStaticParams() {
  return renewalCities.map((c) => ({ city: c.slug }));
}

const date = dateHe(asOf);

/** Cities of this list that share a border, for people who live near it. */
const NEAR: Record<string, string[]> = {
  "tel-aviv": ["ramat-gan", "givatayim", "holon"], "ramat-gan": ["givatayim", "tel-aviv", "kiryat-ono"], givatayim: ["ramat-gan", "tel-aviv"],
  "bat-yam": ["holon", "rishon-lezion"], holon: ["bat-yam", "rishon-lezion"], "rishon-lezion": ["holon", "rehovot", "ramla"],
  "kiryat-ono": ["ramat-gan", "petah-tikva"], "petah-tikva": ["ramat-gan", "kiryat-ono"], herzliya: ["tel-aviv", "netanya"],
  netanya: ["hadera", "herzliya"], hadera: ["netanya"], ramla: ["rishon-lezion", "rehovot"], rehovot: ["yavne", "rishon-lezion", "ramla"],
  yavne: ["rehovot", "ashdod"], ashdod: ["yavne", "rehovot"], "beer-sheva": ["ashdod"],
};

/**
 * Cities with a state framework agreement for 2026 and 2027 (true: renewed, false: joined now).
 * Source: nadlancenter.co.il/article/16212, 24.12.2026. Read it again when the agreements end.
 */
const FRAMEWORK: Record<string, boolean> = {
  jerusalem: true, "ramat-gan": true, haifa: true, netanya: true, "bat-yam": true, givatayim: true, hadera: true, ashdod: true,
  "beer-sheva": false, "rishon-lezion": false, rehovot: false, yavne: false,
};

const titleOf = (name: string, n: number) => `פינוי בינוי ב${name}: ${n} מתחמים, שלב ומפה`;
const descriptionOf = (name: string, n: number, ok: number) =>
  `${n} מתחמי פינוי בינוי רשומים ב${name}, ל-${ok} מהם תוכנית מאושרת. מצאו את הרחוב שלכם, ראו כמה דירות מתוכננות ובאיזה שלב, ומה לברר לפני שחותמים.`;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const c = renewalCity((await params).city);
  if (!c) return {};
  return buildMetadata({
    title: titleOf(c.name, c.f.n),
    description: descriptionOf(c.name, c.f.n, c.f.ok),
    path: `/pinui-binui/${c.slug}`,
    ogImage: cityVisual(c.slug).src,
  });
}

export default async function Page({ params }: { params: Params }) {
  const c = renewalCity((await params).city);
  if (!c) notFound();
  const { f, name } = c;
  const path = `/pinui-binui/${c.slug}`;
  const description = descriptionOf(name, f.n, f.ok);
  const big = c.compounds.slice(0, 5);
  const source = { name: "מתחמי התחדשות עירונית, משרד הבינוי והשיכון, data.gov.il", href: sourceUrl, date: `נתונים מיום ${date}` };
  const memadArea = getArea(c.slug);
  const near = (NEAR[c.slug] ?? []).map((slug) => renewalCity(slug)!);

  const faqs = [
    {
      q: `כמה מתחמי פינוי בינוי יש ב${name}?`,
      a: `${f.n} מתחמים רשומים במאגר משרד הבינוי והשיכון, נכון ל-${date}, ויש בהם ${fmt(f.units)} דירות קיימות. ל-${f.ok} מהם יש תוכנית מאושרת, ו-${f.n - f.ok} עדיין בתכנון.`,
    },
    {
      q: `מה המתחם הגדול ביותר ב${name}?`,
      a: `${big[0].name}, עם ${fmt(big[0].units ?? 0)} דירות היום. השלב שרשום לידו: ${STATUS_LABEL[big[0].status]}. אחריו ברשימה: ${big.slice(1, 4).map((x) => `${x.name} (${fmt(x.units ?? 0)})`).join(", ")}.`,
    },
    {
      q: `איך יודעים אם הבניין שלי ב${name} נמצא במתחם?`,
      a: `חפשו את שם הרחוב ברשימה שבעמוד ופתחו את המפה הממשלתית שליד המתחם. שם רואים את הגבול המדויק. שם המתחם לא תמיד כולל את כל הרחובות שבו. לא מצאתם? שאלו את ${c.office.name}, לפי כתובת או לפי גוש וחלקה.`,
    },
    {
      q: `התוכנית במתחם שלי ב${name} מאושרת. מתי מתחילים לבנות?`,
      a: `אחרי תוכנית מאושרת צריך עוד היתר בנייה, ולפי הערכת שוק זה לוקח 12 עד 24 חודשים. ${f.permitted + f.building} מתחמים ב${name} כבר עברו את השלב הזה. לפני שמפנים דירה, הערבויות צריכות להיות אצל עורך הדין שלכם.`,
    },
    {
      q: `הבניין שלי ב${name} לא ברשימה. מה עושים?`,
      a: "לא כל התארגנות רשומה במאגר. אם יחד עם הבניינים הסמוכים אתם מגיעים ל-24 דירות, אפשר להתחיל להתארגן לפינוי בינוי. בניין אחד, עם 4 דירות לפחות, בודק חלופת שקד.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `מתחמי פינוי בינוי ב${name}`,
          description,
          url: `${site.url}${path}`,
          inLanguage: "he",
          isAccessibleForFree: true,
          dateModified: asOf,
          spatialCoverage: { "@type": "City", name },
          creator: { "@type": "GovernmentOrganization", name: "משרד הבינוי והשיכון" },
          publisher: { "@id": `${site.url}/#organization` },
          isBasedOn: sourceUrl,
        }}
      />
      <ArticlePage
        path={path}
        description={description}
        h1={`פינוי בינוי ב${name}: כל ${f.n} המתחמים, ובאיזה שלב כל אחד`}
        eyebrow={`נתונים מיום ${date}`}
        answer={`ל-${f.ok} מתוך ${f.n} המתחמים יש תוכנית מאושרת. חפשו את הרחוב שלכם ברשימה.`}
        scene={{ ratio: Number(f.ratio), labels: ["היום", `מתוכנן: פי ${f.ratio} דירות`] }}
        facts={[
          { value: fmt(f.n), label: "מתחמים רשומים" },
          { value: fmt(f.ok), label: "מהם עם תוכנית מאושרת" },
          { value: fmt(f.units), label: "דירות קיימות במתחמים" },
        ]}
        crumbs={[
          { name: "פינוי בינוי", href: "/pinui-binui" },
          { name, href: path },
        ]}
        published="2026-12-25"
        modified="2026-12-25"
        intro={
          <>
            <p>{c.introText}</p>
            <SourceNote sources={[source]} />
          </>
        }
        sections={[
          {
            id: "ba-ir",
            title: c.localTitle,
            body: (
              <>
                {c.localText.map((t) => <p key={t}>{t}</p>)}
                {c.slug in FRAMEWORK && (
                  <>
                    <p>
                      {name} {FRAMEWORK[c.slug] ? "חידשה את הסכם המסגרת" : "הצטרפה להסכם מסגרת"} עם הרשות הממשלתית להתחדשות עירונית, לשנים 2026 ו-2027.
                      העירייה מקבלת 15,000 עד 38,000 ₪ על כל דירה נוספת שמקבלת היתר, מעל יעד שנתי. לבעלי הדירות זה לא מוסיף כסף, אבל זו סיבה לעירייה לקדם היתרים.
                    </p>
                    <SourceNote sources={[{ name: "מרכז הנדל״ן", href: "https://www.nadlancenter.co.il/article/16212", date: "24.12.2026" }]} />
                  </>
                )}
              </>
            ),
          },
          {
            id: "mitchamim",
            title: `כל המתחמים ב${name}, לפי שלב`,
            image: cityVisual(c.slug),
            body: <p>מהמתחמים שהכי קרובים לבנייה ועד לתכנון הראשוני. בתוך כל שלב, הגדולים קודם.</p>,
            wide: (
              <CompoundTable city={name} compounds={c.compounds} />
            ),
          },
          {
            id: "mul-haaretz",
            title: `${name} מול כל הארץ`,
            body: (
              <>
                <p>שלושה מספרים שעוזרים להבין איפה העיר עומדת. החציוני הוא המתחם שבאמצע הרשימה: חצי גדולים ממנו וחצי קטנים.</p>
                {near.length > 0 && (
                  <p>
                    גרים ליד גבול העיר? בדקו גם את המתחמים{" "}
                    {near.map((n, i) => (
                      <Fragment key={n.slug}>
                        {i > 0 && " או "}
                        <TextLink href={`/pinui-binui/${n.slug}`}>ב{n.name}</TextLink>
                      </Fragment>
                    ))}
                    .
                  </p>
                )}
              </>
            ),
            wide: (
              <ComparisonTable
                caption={`נכון ל-${date}`}
                columns={[{ key: "city", header: name, highlight: true }, { key: "all", header: "כל הארץ" }]}
                rows={[
                  { label: "מתחמים עם תוכנית מאושרת", cells: { city: `${f.okPct}%`, all: `${national.okPct}%` } },
                  { label: "דירות היום במתחם החציוני", cells: { city: fmt(f.medianUnits), all: fmt(national.medianUnits) } },
                  { label: "דירות מתוכננות במקום כל דירה קיימת, במתחם החציוני", cells: { city: f.ratio, all: national.ratio } },
                ]}
              />
            ),
          },
          {
            id: "ma-osim",
            title: "מצאתם את הבניין? שלוש בדיקות לפני שמדברים עם יזם",
            body: (
              <>
                <p>
                  פותחים את התוכנית שליד המתחם ומחפשים את מספר הדירות במגרש שלכם. אחר כך שואלים את{" "}
                  {c.office.href ? <TextLink href={c.office.href}>{c.office.name}</TextLink> : c.office.name} אם יש יזם שכבר הגיש מסמכים. ולבסוף
                  בודקים כמה שכנים חתמו ועל מה, מול <TextLink href="/pinui-binui/chok-67">הרוב שהחוק דורש</TextLink>.
                </p>
                <p>
                  קיבלתם הצעה? השוו אותה ל<TextLink href="/pinui-binui/temurot">תמורות המקובלות</TextLink>. שוקלים למכור? השלב של המתחם
                  משפיע על המחיר, וההסבר בעמוד <TextLink href="/pinui-binui/mechirat-dira">מכירת דירה לפני פינוי בינוי</TextLink>.
                  {memadArea && !memadArea.noindexReason && (
                    <> בניין שלא ייכנס לפרויקט בקרוב יכול לבדוק <TextLink href={`/areas/${c.slug}`}>{`ממ״ד ב${name}`}</TextLink>.</>
                  )}
                </p>
              </>
            ),
          },
        ]}
        source={{ label: "מתחמי התחדשות עירונית, data.gov.il", url: sourceUrl }}
        cta={{
          title: `יש לכם דירה במתחם ב${name}?`,
          formTitle: "דברו איתנו על המתחם שלכם",
          formSubtitle: "שם וטלפון. נשאל על הכתובת, ונגיד באיזה שלב המתחם ומה כדאי לברר לפני חתימה או מכירה.",
          note: "אנחנו בודקים איתכם באיזה שלב המתחם ומה כתוב בתוכנית.",
        }}
        related={["hithadshut-ironit-mapa", "pinui-binui", "pinui-binui-machshvon", "pinui-binui-yazam", "pinui-binui-mechirat-dira", "chalufat-shaked"]}
        faqs={faqs}
        faqTitle={`שאלות על פינוי בינוי ב${name}`}
      />
    </>
  );
}
