import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import TldrBlock from "@/components/TldrBlock";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import JsonLd from "@/components/JsonLd";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import WithRail from "@/components/WithRail";

// Owner-supplied article, published verbatim from
// docs/sources/tosefet-mamad-binyan-kayam.source.md. Do not add, remove or
// rephrase sentences here; the only edits vs. the source are paragraph
// breaks, H2s derived from paragraph topics, typographic quotes, a clean
// anchor instead of the bare URL in paragraph 4, and dropping the opening
// "לסיכום," of the last paragraph (banned phrase, owner-approved).
// 2026-12-25 fact sweep: the system description is attributed to the maker, and
// the Givat Shmuel project is described the way its linked source describes it,
// as a general building extension. The source does not say mamad units were added.

const PATH = "/madrichim/tosefet-mamad-binyan-kayam";
const H1 = "תוספת ממ״ד לבניין קיים: מה אפשר לעשות בלי לפנות דיירים";
const TITLE = "תוספת ממ״ד לבניין קיים ופינוי דיירים";
const DESCRIPTION =
  "האם אפשר להוסיף ממ״ד לבניין מגורים קיים בלי לפנות דיירים? אין תשובה אחידה, אבל האופן שבו העבודה מתחלקת בין המפעל לאתר משפיע ישירות על ההשפעה על הדיירים.";
const PUBLISHED_DATE = "2026-09-22";
const MODIFIED_DATE = "2026-12-25";

const IFORM_TOSEFET_BINYAN = "https://iform.co.il/mamad/tosefet-binyan/";
const IFORM_GIVAT_SHMUEL = "https://iform.co.il/projects/givat-shmuel/";

const linkClass =
  "font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: H1,
  description: DESCRIPTION,
  inLanguage: "he",
  datePublished: `${PUBLISHED_DATE}T00:00:00+03:00`,
  dateModified: `${MODIFIED_DATE}T00:00:00+03:00`,
  author: {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    url: site.url,
  },
  publisher: {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo-full-vertical.png`,
    },
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${site.url}${PATH}`,
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={articleSchema} />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "תוספת ממ״ד לבניין קיים", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · מיגון"
        title={H1}
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "תוספת ממ״ד לבניין קיים", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/tosefet-mamad-binyan-kayam">
        <TldrBlock
          bullets={[
            "השאלה “האם אפשר להוסיף ממ״ד לבניין קיים בלי לפנות דיירים” היא שאלה לגיטימית שאין לה תשובה אחידה מראש.",
            "האופן שבו מתחלקת העבודה בין המפעל לאתר משפיע ישירות על משך הזמן שבו יש פעילות בנייה צמודה לבניין המגורים.",
            "ככל שיותר עבודה מתבצעת מראש מחוץ לאתר, כך יש פחות ימים של עבודה כבדה בפועל ליד הדיירים.",
          ]}
        />

        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                אחת השאלות הראשונות שעולות בוועד בית ששוקל להוסיף מרחב מוגן (ממ״ד){" "}
                <Link href="/memad/binyan-meshutaf" className={linkClass}>
                  לבניין מגורים קיים
                </Link>{" "}
                היא מה קורה בפועל לדיירים בזמן העבודה. האם צריך לפנות דירות למשך תקופת הבנייה? האם יש רעש וריצוד ממושכים בחצר המשותפת? התשובה המדויקת תלויה בכל מקרה בגורמים ספציפיים לבניין, אבל אפשר להצביע על כמה עקרונות כלליים שמסבירים למה השאלה הזו כל כך רלוונטית, ולמה שיטת הביצוע שנבחרת משפיעה ישירות על התשובה.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="atar-mul-mifal" title="בנייה באתר לעומת ייצור מוקדם במפעל">
              <p>
                בבנייה “רגילה” של תוספת בטון, חלק ניכר מהעבודה מתבצע בפועל בשטח: הקמת תבניות, קשירת ברזל, יציקה, פירוק תבניות, ולעיתים עבודה נוספת של ימים או שבועות ליד קירות הבניין הקיים. ככל שיותר שלבים מתבצעים באתר עצמו, כך גדל משך הזמן שבו יש פעילות בנייה צמודה לבניין המגורים, וכתוצאה מכך גם ההשפעה על הדיירים, על הגישה לחניה, ועל השימוש בשטחים המשותפים.
              </p>
              <p>
                לעומת זאת, בגישות שבהן חלק גדול מהעבודה מבוצע מחוץ לאתר, במפעל, לפני ההגעה לבניין, שלב העבודה בפועל ליד הבניין מתקצר. הרעיון הבסיסי הוא פשוט: אם המעטפת של המרחב המוגן, כולל בידוד, צנרת וחשמל, כבר מיוצרת ומוכנה במפעל, נותר לבצע באתר בעיקר את ההרמה, ההרכבה והיציקה עצמה, ולא את כל שלבי הבנייה מהתחלה. זה לא אומר אוטומטית שאין צורך בשום התארגנות מול הדיירים, אבל זה כן משנה את מאזן הזמן: פחות ימי עבודה כבדה בפועל צמוד לבניין, ולכן פחות ימים שבהם יש שיבוש משמעותי לשגרה.
              </p>
              <p>
                מערכת אחת שפועלת לפי העיקרון הזה נקראת מערכת iForm. לפי אתר החברה, במערכת הזו מעטפת הממ״ד מיוצרת מראש במפעל, כולל בידוד, צנרת וחשמל מובנים, ומגיעה לאתר מוכנה להרכבה. באתר עצמו היא מורמת ומורכבת במקומה בעזרת מנוף, ולאחר ההרכבה נוצק הבטון בפועל, בשטח, כך שמתקבל מרחב מוגן מבטון שנוצק במקום, מחובר לבניין הקיים. מי שרוצה להבין את כל שלבי התהליך של תוספת ממ״ד לבניין קיים בשיטה הזו יכול לקרוא על כך בהרחבה{" "}
                <a href={IFORM_TOSEFET_BINYAN} target="_blank" rel="noopener" className={linkClass}>
                  בעמוד הייעודי של החברה
                </a>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-livdok" title="מה ועד הבית צריך לבדוק לפני שמתקדמים">
              <p>
                מעבר לשאלת הזמן באתר, יש כמובן שאלות נוספות שכל ועד בית צריך לבדוק לפני שמתקדמים: איזה{" "}
                <Link href="/guides/mamad-permit-exemption-2026" className={linkClass}>
                  היתר בנייה
                </Link>{" "}
                נדרש בבניין הספציפי, איך נראית גישת המנוף לחצר או לחזית הבניין, ומה קורה עם חניות וכניסות בזמן ההרמה וההרכבה. אלה שאלות שהתשובה עליהן תלויה במבנה הספציפי, בתכנון ההנדסי, ובעבודה מול בעל מקצוע שמכיר את הבניין. אין תשובה גורפת שמתאימה לכל בניין, אבל ככל שהעבודה בפועל באתר מתומצתת יותר, כך קל יותר לצמצם את משך ההשפעה על השגרה של הדיירים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="givat-shmuel" title="דוגמה: פרויקט בגבעת שמואל">
              <p>
                דוגמה אחת לשיטת העבודה הזו היא פרויקט בגבעת שמואל. לפי אתר החברה, זו הייתה תוספת בנייה לבניין מגורים קיים, במסלול היתר בנייה רגיל. אייפורם סיפקה את המערכת עבור הפרויקט הזה: הקבלן ביצע את הכנת הקרקע והביסוס, יצק את הבטון באתר, וביצע את עבודות הגמר, כולל צבע, שליכט, איטום וריצוף. האלמנטים הונפו במנוף אל הבניין, ולאחר ההרכבה נוצק הבטון בשטח, בדיוק לפי אותו עיקרון שתואר למעלה: ייצור מוקדם של המעטפת, והשלמת העבודה הרטובה באתר עצמו. פרטים נוספים על הפרויקט הזה מופיעים במקור בסוף הכתבה.
              </p>
              <p>
                חשוב להדגיש: הפרויקט בגבעת שמואל מדגים עיקרון עבודה, לא הבטחה גורפת שאף דייר לעולם לא צריך לפנות דירה בפרויקט תוספת ממ״ד. כל בניין שונה, וההחלטה אם נדרש פינוי חלקי, זמני או מלא של דיירים תלויה במיקום המדויק של התוספת ביחס לדירות הקיימות, בסוג העבודות הנלוות (כמו חיזוק יסודות או עבודות תשתית), ובדרישות הבטיחות הספציפיות שקובע המהנדס האחראי על הפרויקט. ועד בית ששוקל תוספת כזו כדאי שישאל את בעל המקצוע המלווה שאלה ברורה: אילו שלבים בפרויקט הספציפי הזה, בבניין הזה, דורשים בפועל פינוי או הגבלת גישה, ולכמה זמן.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="rishui-raash-chanaya" title="מסלול הרישוי, רעש וחניה">
              <p>
                שאלה נוספת שקשורה ישירות לנושא הפינוי היא{" "}
                <Link href="/guides/home-front-command-approval" className={linkClass}>
                  מסלול הרישוי
                </Link>
                . תוספת מרחב מוגן לבניין קיים יכולה להתקדם במסלולים שונים, בהתאם לסוג הבניין, למצב התכנוני שלו ולתקנות שחלות עליו באותה עת. מסלול הרישוי הנבחר משפיע לא רק על משך הזמן הכולל של הפרויקט מרגע ההחלטה ועד הביצוע בפועל, אלא גם על סדר השלבים באתר: מתי מתחילות עבודות הביסוס, מתי מגיעה ההרמה בפועל, ומתי מתבצעות עבודות הגמר. ועד בית שרוצה להעריך נכון את ההשפעה הצפויה על השגרה שלו כדאי שיבקש מבעל המקצוע המלווה לוח זמנים כללי לכל שלב, ולא רק הערכה כוללת אחת לכל הפרויקט, כי לכל שלב יש רמת הפרעה שונה לדיירים.
              </p>
              <p>
                חשוב גם להפריד בין שאלת הפינוי לבין שאלות נלוות כמו רעש, אבק וזמינות חניה בזמן העבודה. גם כשלא נדרש פינוי של דירות, סביר שיהיו ימים שבהם יש עבודה רועשת יותר בחצר או בסמוך לחזית הבניין, בעיקר בשלבי ההרמה במנוף והיציקה עצמה. תיאום מראש מול הדיירים לגבי הימים הצפויים לכך, כולל שעות עבודה וסידורי חניה חלופיים, הוא חלק בסיסי מניהול פרויקט כזה בכל שיטת ביצוע, ולא תלוי דווקא באיזו מערכת בנייה נבחרה.
              </p>
              <p>
                השאלה “האם אפשר להוסיף ממ״ד לבניין קיים בלי לפנות דיירים” היא שאלה לגיטימית שאין לה תשובה אחידה מראש. מה שכן ברור הוא שהאופן שבו מתחלקת העבודה בין המפעל לאתר משפיע ישירות על משך הזמן שבו יש פעילות בנייה צמודה לבניין המגורים, ושככל שיותר עבודה מתבצעת מראש מחוץ לאתר, כך יש פחות ימים של עבודה כבדה בפועל ליד הדיירים. זו נקודת המוצא הנכונה לכל שיחה עם בעל מקצוע לפני קבלת החלטה על תוספת מרחב מוגן לבניין קיים.
              </p>
              <p>
                <strong>מקורות:</strong>{" "}
                <a
                  href={IFORM_GIVAT_SHMUEL}
                  target="_blank"
                  rel="noopener"
                  dir="ltr"
                  className={linkClass}
                >
                  {IFORM_GIVAT_SHMUEL}
                </a>
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock publishedDate={PUBLISHED_DATE} modifiedDate={MODIFIED_DATE} />

      <MamadPartnerCTA />
    </>
  );
}
