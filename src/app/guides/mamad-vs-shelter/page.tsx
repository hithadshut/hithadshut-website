import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section, { Prose } from "@/components/Section";
import FAQ from "@/components/FAQ";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import { PRICING, formatPriceRange } from "@/lib/data/pricing";
import JsonLd from "@/components/JsonLd";
import TldrBlock from "@/components/TldrBlock";
import RelatedLinks from "@/components/RelatedLinks";
import ReadingTimeBadge from "@/components/ReadingTimeBadge";
import Byline from "@/components/Byline";
import KeyStats from "@/components/KeyStats";
import { buildMetadata } from "@/lib/metadata";
import {
  articleJsonLd,
} from "@/lib/schema";
import WithRail from "@/components/WithRail";
import TextLink from "@/components/TextLink";

const PATH = "/guides/mamad-vs-shelter";
const TITLE = "ממ״ד מול מקלט בבניין: מה ההבדל ולמה זה משנה";
const DESCRIPTION =
  "ממ״ד דירתי מול מקלט בבניין: ההבדלים בקצב הגעה, ברמת ההגנה, ביישום ובתחזוקה. למי כדאי ממ״ד פרטי, מתי המקלט המשותף מספיק, ואיך לבחור.";
const DATE_PUBLISHED = "2026-04-30";
const DATE_MODIFIED = "2026-04-30";
const WORD_COUNT = 1500;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const faqs = [
  {
    q: "מה ההבדל המרכזי בין ממ״ד למקלט?",
    a: "ממ״ד הוא מרחב מוגן דירתי בתוך הדירה או הבית הפרטי, נגיש בשניות. מקלט בבניין הוא חדר משותף בקומת הקרקע או במרתף, נגיש בכ-90 שניות (לפי אזור) ומשמש את כל דיירי הבניין. ממ״ד ניתן לשימוש כחדר רגיל ביום-יום; מקלט בבניין לא, והוא לרוב במצב טכני בעייתי.",
  },
  {
    q: "מה זמן ההתרעה הרלוונטי לכל אזור?",
    a: "זמני ההתרעה משתנים לפי אזור ולפי איום. בעורף הקלאסי הזמן יכול להיות 90 שניות; באזורי גבול דרומיים או צפוניים הזמן עלול להיות 15 שניות בלבד או פחות. כשזמן ההתרעה קצר, מרחב מוגן בתוך הדירה (ממ״ד) הוא הדרך היחידה להגיע למיגון לפני הפיצוץ.",
  },
  {
    q: "אם יש מקלט בבניין, צריך ממ״ד דירתי?",
    a: "תלוי באזור ובאיום. בעורף הקלאסי בבניין עם מקלט תקני ופעיל, מקלט המשותף הוא פתרון תקני. באזורי גבול הזמנים קצרים מדי לרדת למקלט, ולכן ממ״ד דירתי הוא חיוני. גם בעורף, רבים בוחרים להוסיף ממ״ד או למגן חדר בדירה לשיפור איכות החיים בחירום, במיוחד למשפחות עם ילדים קטנים, קשישים, או בעלי מוגבלות.",
  },
  {
    q: "מקלט בבניין הוא תקני?",
    a: "מקלט שנבנה לפי תקן בעת הבנייה ושנשמר במצב תחזוקה תקין הוא תקני. בפועל, חלק מהמקלטים הותיקים נמצאים במצב ירוד: הצטברות חפצים, דלת לא נסגרת, אוורור לא תקין, מנעולים תקועים. אחריות התחזוקה היא של ועד הבית והעירייה. בדיקת מצב המקלט בבניין שלכם רלוונטית.",
  },
  {
    q: "מה רמת ההגנה של מקלט לעומת ממ״ד?",
    a: "מקלט בקומת מרתף לרוב חזק יותר מבחינה קונסטרוקטיבית מממ״ד דירתי, כי הוא מתחת לפני הקרקע. אבל ההבדל בקטגוריה הוא קטן: שניהם מספקים הגנה מוטמעת לפי תקן הג״א. ההבדל המרכזי הוא בנגישות, לא בעמידות.",
  },
  {
    q: "אפשר להפוך מקלט בבניין לממ״ד דירתי?",
    a: "לא. מקלט הוא נכס משותף בבניין; ממ״ד הוא נכס פרטי בתוך דירה. ניתן רק לבנות ממ״ד נוסף בתוך הדירה (אם המבנה מאפשר) או להמיר חדר קיים למיגון תקני. את המקלט בבניין לא ניתן להמיר ליחידה פרטית.",
  },
  {
    q: "כמה עולה ממ״ד דירתי לעומת השתתפות במקלט הקיים?",
    a: "המקלט בבניין כבר קיים ולא דורש השקעה נוספת מעבר לדמי תחזוקה משותפים. לממ״ד חדש בדירה בקומה אין טווח אחיד, והמחיר נקבע אחרי בדיקה של מהנדס. מיגון חדר קיים בדירה כפתרון ביניים: 120,000-150,000 ₪ + מע״מ. ההחלטה בין השלושה תלויה באזור, בזמן ההתרעה, ובהרכב המשפחה.",
  },
  {
    q: "בבית פרטי ללא מקלט: חייב לבנות ממ״ד?",
    a: "החוק מחייב מקלט תקני בכל מבנה חדש מ-1992. בבתים שנבנו לפני 1992 אין חובה רטרואקטיבית, אבל המעשה הוא שמשפחות בונות ממ״ד או ממגנות חדר כדי שיהיה להן פתרון. בבתי קומות חדשים ממ״ד דירתי כבר חלק מהתכנון; בבתים פרטיים תוספת ממ״ד היא צעד מוצדק.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="מדריך השוואתי"
        title="ממ״ד מול מקלט בבניין: מה ההבדל ולמה זה משנה"
        subtitle="שני פתרונות מיגון תקניים. נגישות שונה, רמת הגנה דומה, החלטה שונה לפי אזור ומשפחה."
        crumbs={[{ name: "מדריכים", href: "/madrichim" }, { name: "ממ״ד מול מקלט", href: PATH }]}
      />

      <JsonLd
        data={[
          articleJsonLd({
            headline: TITLE,
            description: DESCRIPTION,
            url: PATH,
            datePublished: DATE_PUBLISHED,
            dateModified: DATE_MODIFIED,
          }),
        ]}
      />

      <WithRail path="/guides/mamad-vs-shelter">
        <TldrBlock
          bullets={[
            <><strong>ממ״ד</strong> הוא מרחב מוגן דירתי <em>בתוך הדירה</em>, נגיש בשניות בודדות, מתאים לזמני התרעה קצרים. <strong>מקלט בבניין</strong> הוא חדר משותף במרתף, נגיש בכ-90 שניות, משרת את כל דיירי הבניין.</>,
            <><strong>זמני התרעה משתנים לפי אזור:</strong> 90 שניות בעורף, 15 שניות או פחות באזורי גבול. כשזמן ההתרעה קצר, ממ״ד דירתי הוא הדרך היחידה להגיע למיגון בזמן.</>,
            <><strong>רמת ההגנה דומה</strong> בין ממ״ד למקלט בקומת מרתף. שניהם נבנים לפי תקן הג״א. ההבדל הוא נגישות ושימוש שגרתי, לא עמידות.</>,
            <><strong>ההחלטה הפרטית:</strong> בעורף עם מקלט תקני וזמן התרעה ארוך, מקלט מספיק לחלק מהמשפחות. במשפחות עם ילדים קטנים, קשישים, או בעלי מוגבלות, ובאזורי גבול, ממ״ד דירתי הוא לרוב הצעד הנדרש.</>,
          ]}
        />

        <Section tone="white">
          <div className="flex flex-wrap justify-center items-center gap-3">
            <Byline author="hithadshut-team" dateModified={DATE_MODIFIED} />
            <ReadingTimeBadge words={WORD_COUNT} />
          </div>
        </Section>

        <Section>
          <Prose>
            <h2 id="confusion">מה הבלבול הנפוץ</h2>
            <p>
              ישראלים רבים משתמשים במונחים &quot;ממ״ד&quot; ו-&quot;מקלט&quot; לסירוגין. בפועל אלו
              שני פתרונות שונים, עם אותה מטרה (הגנה מטילים ומגלי הדף) אבל יישום שונה לחלוטין.
              הבלבול הזה משפיע על החלטות יקרות: לקוחות מבקשים &quot;לבנות מקלט&quot; כשהם מתכוונים
              לממ״ד, או חושבים שהמקלט בבניין מספיק כשהם באזור גבול. המדריך הזה מסדר את ההבחנה.{" "}
              הסבר קצר על <TextLink href="/memad">ממ״ד לבית קיים</TextLink> יעזור להבין את ההבדל.
            </p>

            <h2 id="key-differences">ההבדלים המרכזיים</h2>
            <h3>מיקום</h3>
            <p>
              <strong>ממ״ד</strong> נמצא בתוך הדירה או בבית הפרטי. זה חדר ייעודי או חדר רגיל
              ששודרג לעמידה בתקן.{" "}
              <strong>מקלט בבניין</strong> נמצא בקומת המרתף או בקומת הקרקע, משותף לכל הדיירים.{" "}
              מציעים לכם ״חמ״ד״? קראו קודם <TextLink href="/compare/mamad-vs-hamad">מה זה חמ״ד</TextLink>.
            </p>
            <h3>נגישות</h3>
            <p>
              ממ״ד דירתי נגיש בשניות בודדות מכל פינה בדירה. מקלט דורש ירידה במדרגות, מעבר במסדרונות
              ופתיחת דלת משותפת. בדרך כלל 60-120 שניות.
            </p>
            <h3>שימוש בשגרה</h3>
            <p>
              ממ״ד משמש כחדר שינה, חדר עבודה או חדר ילדים ביום-יום. הוא חדר חי בבית. המקלט נשאר
              סגור ברוב הזמן, ולעיתים מצטברים בו חפצים או חוסר תחזוקה.
            </p>
            <h3>אחריות תחזוקה</h3>
            <p>
              תחזוקת ממ״ד דירתי באחריות בעל הדירה: בדיקת דלת תקופתית, החלפת פילטר, ניקיון. מקלט
              בבניין באחריות ועד הבית והעירייה, לכן בפועל לרוב פחות מתוחזק.
            </p>
            <h3>עלות</h3>
            <p>
              מקלט בבניין כבר קיים, אין עלות בנייה נוספת. ממ״ד דורש בנייה: בבית פרטי
              {formatPriceRange(PRICING.mamadStandard)}. לדירה בקומה אין טווח אחיד, והמחיר נקבע אחרי
              בדיקה של מהנדס.
            </p>
          </Prose>

          <KeyStats
            eyebrow="מספרים מאומתים"
            title="מה כדאי לזכור"
            stats={[
              {
                value: "~90 שניות",
                label: "זמן התרעה בעורף קלאסי",
                note: "מספיק לרדת למקלט במרבית המקרים.",
                source: { label: "פיקוד העורף", href: "https://www.oref.org.il" },
              },
              {
                value: "15 שניות",
                label: "זמן התרעה בקו קדמי",
                note: "אזורי גבול דרום וצפון. חייבים מרחב צמוד.",
                source: { label: "פיקוד העורף", href: "https://www.oref.org.il" },
              },
              {
                value: "1992",
                label: "שנת חובת מקלט בבניין חדש",
                note: "מבנים מ-1992 ואילך חייבים מקלט תקני.",
                source: { label: "מינהל התכנון", href: "https://www.iplan.gov.il" },
              },
              {
                value: "9 מ״ר",
                label: "שטח ממ״ד דירתי סטנדרטי",
                note: "הסף הקטן ביותר במקרים חריגים: 5 מ״ר.",
                source: { label: "פיקוד העורף", href: "https://www.oref.org.il" },
              },
              {
                value: "200-260K ₪",
                label: "ממ״ד דירתי בקומה",
                note: "+ מע״מ. תלוי בגודל ובגישה.",
                source: { label: "התחדשות בינוי ויזמות" },
              },
              {
                value: "120-150K ₪",
                label: "מיגון חדר קיים בדירה",
                note: "+ מע״מ. פתרון ביניים.",
                source: { label: "התחדשות בינוי ויזמות" },
              },
            ]}
          />

          <Prose>
            <h2 id="who-needs-what">מי באמת זקוק לממ״ד דירתי</h2>
            <p>
              ההחלטה אם להוסיף ממ״ד דירתי לבית או דירה כשיש מקלט בבניין תלויה בגורמים אישיים
              וגאוגרפיים:
            </p>
            <ul>
              <li>
                <strong>אזור הבית.</strong> בקו קדמי הזמן קצר מדי לירידה למקלט, הממ״ד הדירתי הוא
                חיוני.
              </li>
              <li>
                <strong>הרכב המשפחה.</strong> ילדים קטנים, קשישים, או בעלי מוגבלות לא תמיד יכולים
                לרדת מהר. ממ״ד דירתי שומר עליהם בלילה ובשעות שבהן ירידה הוא לא ריאלית.
              </li>
              <li>
                <strong>מצב המקלט הקיים.</strong> אם המקלט בבניין שלכם במצב ירוד (חוסם, לא
                נגיש, דלת לא תקנית), הוא בפועל לא פתרון.
              </li>
              <li>
                <strong>שעות השינה.</strong> רוב המשפחות לא רוצות לרדת למקלט בלילה עם ילדים
                ישנים. ממ״ד דירתי הופך את שגרת החירום לסבירה.
              </li>
              <li>
                <strong>שווי הנכס.</strong> הוספת ממ״ד מאשר משפיעה לטובה על שווי השוק, במיוחד
                בעיר עם ביקוש לדירות מוגנות.
              </li>
            </ul>

            <h2 id="when-shelter-is-enough">מתי המקלט מספיק</h2>
            <p>
              במצבים הבאים, המקלט בבניין הוא פתרון תקני וסביר:
            </p>
            <ul>
              <li>בעורף הקלאסי, עם מקלט במצב תחזוקה תקין ודלת תקנית.</li>
              <li>בבניין שמשתפים בו פעולה לתחזוקה ולבדיקות תקופתיות.</li>
              <li>במשפחות צעירות וניידות שיכולות לרדת מהר.</li>
              <li>במצב כלכלי שלא מאפשר השקעה של 200K+ ₪ לממ״ד דירתי.</li>
              <li>במבנים שבהם תוספת ממ״ד דירתי טכנית לא אפשרית (למשל בלי גישה לחיזוק
                קונסטרוקטיבי, או בלי זכויות בנייה).</li>
            </ul>

            <h2 id="alternatives">פתרון ביניים: מיגון חדר קיים</h2>
            <p>
              עבור משפחות שצריכות שדרוג מהמקלט אבל ממ״ד דירתי תקני יקר מדי או לא אפשרי, יש
              פתרון ביניים: <Link href="/services/room-reinforcement">מיגון חדר קיים</Link>.
              זה לא ממ״ד תקני פיקוד העורף, אבל הוא משפר את רמת ההגנה משמעותית: דלת הדף, חלון
              תקני, חיזוק קירות. עלות 120-150 אלף ₪ + מע״מ.{" "}
              כל האפשרויות, ולמי כל אחת מתאימה, נמצאות במדריך <TextLink href="/guides/migun-solutions">פתרונות מיגון</TextLink>.
            </p>
            <p>
              השוואה מלאה בין כל פתרונות המיגון:{" "}
              <Link href="/compare/mamad-vs-miggun-vs-migunit">ממ״ד מול מיגון חדר מול מיגונית</Link>.
            </p>

            <h2 id="our-approach">איך מחליטים</h2>
            <p>
              מדדו כמה זמן לוקח להגיע מהמיטה למקלט, עם הילדים או עם אדם מבוגר, והשוו לזמן ההתרעה
              באזור שלכם. אם אתם לא מספיקים, המקלט לא פותר את הבעיה גם אם הוא במצב מצוין. אז בודקים
              ממ״ד, ואם אי אפשר לבנות אותו, שיפור מיגון של חדר קיים.
            </p>
          </Prose>
        </Section>
      </WithRail>

      <MamadPartnerCTA
        title="המקלט רחוק מדי מהדירה?"
        text="בודקים אם אפשר להוסיף ממ״ד בדירה, ואם לא, אם אפשר לחזק חדר קיים."
      />

      {/* Trust differentiators: three sharp angles for mamad vs shelter. */}
      <Section tone="white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
              שלושה דברים שמכריעים
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)]">
              מתי המקלט המשותף לא מספיק והעדיפות עוברת לממ״ד דירתי
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <article
              className="h-full p-6 rounded-2xl border-2 border-red-200 bg-red-50/40"
              aria-labelledby="vs-shelter-warn-time"
            >
              <h3 id="vs-shelter-warn-time" className="font-extrabold text-red-900 text-lg mb-2">
                זמן הגעה למקלט בבניין מבוגר
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                בערים עם <strong>חלון התרעה של 60-90 שניות</strong>, ירידה למקלט
                בבניין הכוללת מעלית או מדרגות עלולה לחרוג מזמן ההתרעה. במשפחות עם
                ילדים קטנים, קשישים, או בעלי מוגבלות, הפער קריטי. ממ״ד דירתי תוך-דירתי
                מבטל את משתנה הזמן לחלוטין.
              </p>
            </article>

            <article
              className="h-full p-6 rounded-2xl border-2 border-amber-200 bg-amber-50/40"
              aria-labelledby="vs-shelter-hidden-condition"
            >
              <h3 id="vs-shelter-hidden-condition" className="font-extrabold text-amber-900 text-lg mb-2">
                מצב המקלט המשותף בפועל
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                במקלטים רבים בבניינים ישנים: <strong>אין מערכת סינון פעילה, פתחי
                אוורור לא נסגרים תקנית, דלת ההדף שחוקה</strong>. גם אם המקלט קיים על
                הנייר, רמת ההגנה בפועל יכולה להיות נמוכה משמעותית. בקשו מדו״ח בדיקה
                של פיקוד העורף לפני שאתם נשענים עליו.
              </p>
            </article>

            <article
              className="h-full p-6 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40"
              aria-labelledby="vs-shelter-savings-value"
            >
              <h3 id="vs-shelter-savings-value" className="font-extrabold text-emerald-900 text-lg mb-2">
                ממ״ד דירתי מעלה את שווי הדירה
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                דירה עם ממ״ד דירתי נמכרת ב-<strong>8.2-21% יותר</strong> מדירה ללא ממ״ד
                באותו אזור (פער שמשתנה לפי מיקום). מעבר לערך השוק, הממ״ד גם מנוצל ביום
                יום כחדר רגיל. למידע מפורט על השפעת המחיר ראו את{" "}
                <Link
                  href="/guides/mamad-cost"
                  className="font-bold text-emerald-900 underline underline-offset-4"
                >
                  מדריך מחיר ממ״ד
                </Link>
                .
              </p>
            </article>
          </div>
        </div>
      </Section>

      <FAQ items={faqs} title="שאלות נפוצות: ממ״ד מול מקלט" />

      <RelatedLinks
        seed="guides/mamad-vs-shelter"
        targets={[
          "building-mamad",
          "room-reinforcement",
          "compare-main",
          "mamad-cost",
          "contact",
        ]}
      />
    </>
  );
}
