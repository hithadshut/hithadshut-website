import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import FAQ from "@/components/FAQ";
import SellerLeadForm from "@/components/SellerLeadForm";
import AboutBuyer from "@/components/AboutBuyer";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import WithRail from "@/components/WithRail";

const PATH = "/mechira/yerusha";
const TITLE = "ירשתי בניין או נחלה: מה עושים לפני מכירה 2026";
const DESCRIPTION =
  "ירשתם בניין שלם, נחלה או קרקע עם היתר? צו ירושה, מה קורה כשהיורשים לא מסכימים, ואיך מכירה משותפת ישירה חוסכת פירוק שיתוף בבית המשפט. מדריך 2026 ליורשים.";
const PUBLISHED_DATE = "2026-07-28";
const MODIFIED_DATE = "2026-07-28";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "ירשתי בניין, מה עושים קודם כל?",
    a: "ראשית, יש להסדיר צו ירושה או צו קיום צוואה, שקובע רשמית מי היורשים וחלקם בעיזבון. עד שהצו יצא, אי אפשר להשלים רישום או מכירה. במקביל אפשר להתחיל בבירורים מקדימים: הפקת נסח טאבו, בירור זכויות בנייה, ובדיקת מצב הבניין, כדי לחסוך זמן ברגע שהצו מוסדר.",
  },
  {
    q: "ירשתי נחלה, מה עושים קודם כל?",
    a: "מעבר לצו ירושה, בנחלה נדרש גם להסדיר את קביעת בן ממשיך מול רשות מקרקעי ישראל, שכן נחלה אינה מתפצלת אוטומטית בין כל היורשים כמו נכס בבעלות פרטית. הפירוט המלא במדריך מכירת נחלה.",
  },
  {
    q: "כל היורשים חייבים להסכים כדי למכור נכס בירושה?",
    a: "ככלל, כל בעלי הזכויות הרשומים לפי צו הירושה נדרשים לחתום על חוזה המכר. אם חלק מהיורשים אינם מעוניינים למכור, האפשרויות הן הסכמה על חלוקה אחרת של העיזבון, מכירת החלק היחסי בלבד, או פנייה לבית המשפט לענייני משפחה לפירוק שיתוף. הסדרה מוקדמת בין היורשים, לפני פנייה לקונה, חוסכת זמן ועלויות משפטיות.",
  },
  {
    q: "מה זה פירוק שיתוף, ואיך נמנעים ממנו?",
    a: "פירוק שיתוף הוא הליך משפטי שבו בית המשפט לענייני משפחה מכריע על חלוקת נכס בין שותפים שאינם מסכימים, לעיתים באמצעות הוראה למכור את הנכס ולחלק את התמורה. ההליך יכול לארוך זמן רב ולעלות כסף. מכירה מוסכמת ישירה של כל היורשים לקונה אחד, לפני שהמחלוקת מגיעה לבית משפט, היא הדרך הנפוצה להימנע מפירוק שיתוף.",
  },
  {
    q: "בניין שירשתי מושכר לדיירים, מה עובר אליי כיורש?",
    a: "היורשים נכנסים בנעלי המוריש: חוזי השכירות הקיימים ממשיכים לחול, וההתחייבויות כלפי הדיירים (כולל תחזוקה שוטפת ואחריות ועד הבית אם יש) עוברות ליורשים באופן משותף עד להסדרת המכירה או החלוקה. ריכוז כל חוזי השכירות והבנת ההתחייבויות הקיימות הוא צעד ראשון חשוב לפני כל החלטה.",
  },
  {
    q: "אפשר למכור בניין או נחלה בירושה לפני שהצו הושלם?",
    a: "אפשר להתחיל בבדיקות מקדימות ובפניות ראשוניות לקונה פוטנציאלי לפני שהצו יצא, אבל השלמת עסקת המכר בפועל, כולל חתימה על חוזה מחייב והעברת זכויות, תלויה בכך שצו הירושה או צו קיום הצוואה כבר הוסדר.",
  },
  {
    q: "מה קורה אם אחד היורשים לא ניתן לאיתור או מסרב לשתף פעולה?",
    a: "מצב כזה עלול לעכב משמעותית כל מכירה, כי נדרשת חתימת כל בעלי הזכויות. במקרים כאלה מומלץ להתייעץ עם עורך דין העוסק בדיני ירושה בשלב מוקדם ככל האפשר, כדי לברר את האפשרויות המשפטיות העומדות לרשות שאר היורשים.",
  },
  {
    q: "מי קונה בניין, נחלה או קרקע שירשו כמה יורשים יחד?",
    a: "בעיקר חברות רכישה ישירה שמתמחות בעסקאות מול כמה יורשים בעת ובעונה אחת, ומשקיעים המעוניינים בנכס שלם. בהתחדשות בינוי ויזמות רוכשים ישירות מכל היורשים יחד, במסלול אחד ומרוכז, במקום עסקאות נפרדות או פירוק שיתוף.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline={TITLE}
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מכירת בניין, נחלה או קרקע", url: "/mechira" },
          { name: "ירשתי בניין או נחלה", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מכירת נכסים גדולים · ירושה"
        title="ירשתי בניין או נחלה: מה עושים לפני מכירה"
        subtitle="מדריך 2026 ליורשים של בניין שלם, נחלה או קרקע עם היתר: צו ירושה, מה קורה כשלא כולם מסכימים, ואיך נמנעים מפירוק שיתוף בבית המשפט."
        crumbs={[
          { name: "מכירת בניין, נחלה או קרקע", href: "/mechira" },
          { name: "ירשתי בניין או נחלה", href: PATH },
        ]}
      />

      <WithRail path="/mechira/yerusha">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>

              <div
                className="rounded-2xl border-2 border-[var(--color-accent)] bg-[var(--color-soft)] p-6 md:p-7 mb-6"
                aria-labelledby="bekitzur-yerusha"
              >
                <h2 id="bekitzur-yerusha" className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-3">
                  בקצרה
                </h2>
                <p className="text-base text-[var(--color-ink)] leading-8 mb-0">
                  יורשים של בניין שלם, נחלה או קרקע עם היתר צריכים קודם כל צו ירושה או צו קיום
                  צוואה, ובנחלה גם קביעת בן ממשיך מול רמ״י. כשכל היורשים מסכימים למכור יחד, אפשר
                  לפעול ישירות מול קונה אחד. כשאין הסכמה, האפשרות היא הסכם חלוקה בין היורשים או
                  פנייה לבית המשפט לפירוק שיתוף, הליך שלוקח זמן ועולה כסף. מכירה מוסכמת מראש
                  חוסכת את שני אלה.
                </p>
              </div>

              <p className="text-base text-[var(--color-ink)] leading-8">
                מדריך זה עוסק ביורשים שקיבלו בירושה נכס גדול: בניין שלם, נחלה במושב, או קרקע עם
                היתר בנייה, ולא דירה בודדת. אם ירשתם דירה, המדריך המתאים הוא{" "}
                <Link
                  href="/madrichim/mechirat-dira-beyerusha"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת דירה בירושה
                </Link>
                , ואם מדובר בדירה שכבר נמצאת בבניין בפרויקט פינוי בינוי פעיל, המדריך המתאים הוא{" "}
                <Link
                  href="/pinui-binui/yorshim-mechira"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת דירת ירושה בפינוי בינוי
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="lemi-mateim" title="למי מיועד המדריך הזה">
              <p>
                המדריך מיועד ליורשים, בדרך כלל כמה יורשים יחד, שקיבלו בירושה בניין שלם בבעלות
                פרטית, נחלה במושב, או קרקע עם היתר בנייה בתוקף. הוא רלוונטי גם כשהמוריש כבר החל
                בבירורים לגבי מכירה לפני פטירתו, וגם כשהנכס עבר בירושה בלי שנעשה בו דבר במשך שנים.
              </p>
              <p>
                המדריך אינו עוסק בירושת דירה בודדת בבניין משותף רגיל, שיש לה מדריך ייעודי, ואינו
                עוסק ביורשים של דירה בבניין שכבר נמצא בהליך פינוי בינוי פעיל, מצב שדורש התייחסות
                שונה לזכויות שצבר המוריש בהסכם. שני המצבים האלה מקושרים למעלה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="tzav-yerusha" title="צו ירושה: התנאי המקדים לכל מכירה">
              <p>
                לפני שאפשר להשלים מכירה של נכס בירושה, יש להסדיר צו ירושה (כשאין צוואה) או צו
                קיום צוואה (כשיש צוואה), הניתנים על ידי הרשם לענייני ירושה או בית המשפט לענייני
                משפחה. הצו קובע רשמית מי היורשים, ומהו חלקו של כל אחד בעיזבון. עד שהצו יצא, אי
                אפשר לרשום שינוי בעלות בטאבו, ובנחלה גם אי אפשר להשלים את הכרת רמ״י בזכאי החדש.
              </p>
              <p>
                אפשר, ורצוי, להתחיל בבירורים מקדימים עוד לפני שהצו מוכן: הפקת נסח טאבו עדכני,
                בירור זכויות בנייה, ובדיקת מצב הנכס הפיזי. כך ברגע שהצו מוסדר, ניתן להתקדם מהר
                יותר אל שלב המכירה בפועל, בלי לאבד זמן על בדיקות שאפשר היה לעשות קודם.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="piruk-shituf" title="כשלא כל היורשים מסכימים: פירוק שיתוף">
              <p>
                נכס שהתקבל בירושה על ידי כמה יורשים נמצא, מרגע הצו, בבעלות משותפת של כולם. לפי
                חוק הירושה, יורשים יכולים להסכים ביניהם על אופן חלוקת העיזבון, כולל מכירת נכס
                משותף וחלוקת התמורה. כשאין הסכמה, כל אחד מהשותפים רשאי לפנות לבית המשפט לענייני
                משפחה בבקשה לפירוק השיתוף, ובית המשפט מוסמך להורות על חלוקה, ולעיתים על מכירת
                הנכס וחלוקת התמורה בין השותפים.
              </p>
              <p>
                הליך פירוק שיתוף משפטי יכול לארוך זמן רב, לעלות בשכר טרחת עורכי דין משני הצדדים,
                ולרוב מותיר מתח משפחתי ממושך. במקרים רבים, מכירה מוסכמת של כל היורשים יחד לקונה
                אחד, המבוצעת לפני שהמחלוקת מגיעה לכתלי בית המשפט, חוסכת את הזמן ואת העלות של
                ההליך המשפטי, ומאפשרת לכל היורשים לקבל את חלקם בלי להמתין לפסק דין.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="binyan-beyerusha" title="בניין שלם בירושה: מה שונה מדירה בודדת">
              <p>
                ירושת בניין שלם, ולא דירה בודדת, מביאה איתה אתגרים ייחודיים שיורשי דירה בודדת לא
                נתקלים בהם. אם בבניין מתגוררים דיירים שוכרים, היורשים נכנסים בנעלי המוריש כמשכירים:
                חוזי השכירות הקיימים ממשיכים לחול, וההתחייבויות כלפי הדיירים, כולל תחזוקה שוטפת
                ואחריות ועד בית אם יש, עוברות ליורשים במשותף. ריכוז כל חוזי השכירות ומסמכי הניהול
                הקיימים הוא צעד ראשון הכרחי.
              </p>
              <p>
                אתגר נוסף: תחזוקה נדחית שהצטברה על פני שנים. בניין ותיק שהמוריש לא שיפץ באופן
                שוטף עשוי לדרוש השקעה משמעותית מצד היורשים אם יבחרו להחזיק בו, מה שהופך מכירה
                ישירה לקונה שמוכן לקחת על עצמו את ההשקעה הזו לאופציה מעשית עבור יורשים שאינם
                מעוניינים, או לא מסוגלים, לנהל שיפוץ מקיף כשותפים.
              </p>
              <p>
                פירוט מלא של מה צריך להכין ומה קובע את השווי במדריך{" "}
                <Link
                  href="/mechira/binyan-shalem"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת בניין שלם
                </Link>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="nachla-beyerusha" title="נחלה בירושה: בן ממשיך לפני כל דבר">
              <p>
                ירושת נחלה שונה מהותית מירושת בניין, כי נחלה אינה מתפצלת אוטומטית בין כל היורשים.
                רשות מקרקעי ישראל מכירה ב״בן ממשיך״ אחד כמחזיק המוסמך בזכויות, ולכן לפני כל מכירה
                יש לוודא שקביעת בן ממשיך הוסדרה רשמית מול רמ״י, גם כשכל היורשים מסכימים ביניהם
                שרוצים למכור יחד ולחלק את התמורה.
              </p>
              <p>
                מצב נפוץ נוסף: בן ממשיך שנקבע ואינו מעוניין להמשיך להחזיק בנחלה, ומעדיף למכור.
                גם כאן, שינוי הזכאי הרשום מול רמ״י הוא הליך פורמלי שדורש טיפול משפטי ייעודי, לא
                רק הסכמה משפחתית. הפירוט המלא, כולל פיצול נחלה והיוון, במדריך{" "}
                <Link
                  href="/mechira/nachla"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת נחלה
                </Link>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="karka-beyerusha" title="קרקע עם היתר בירושה">
              <p>
                ירושת מגרש או קרקע עם היתר בנייה מצריכה, מעבר לצו הירושה, בדיקה של תוקף ההיתר
                עצמו. היתר שהוצא למוריש עשוי להתקרב לתפוגה, ולכן כדאי לברר מול הרשות המקומית את
                תאריך התפוגה המדויק מוקדם ככל האפשר, שכן היתר עם זמן רב שנותר שווה בדרך כלל יותר
                לקונה. הפירוט המלא במדריך{" "}
                <Link
                  href="/mechira/karka-im-heter"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  מכירת קרקע עם היתר בנייה
                </Link>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="mechira-meshutefet" title="למה מכירה משותפת ישירה עדיפה על פירוק שיתוף">
              <p>
                כשכמה יורשים מחזיקים יחד בנכס גדול, ורוצים לממש אותו, הדרך המהירה והפשוטה ביותר
                היא הסכמה משותפת על מכירה לקונה אחד, במקום שכל יורש ינסה למכור את חלקו בנפרד או
                שהמחלוקת תגיע לבית המשפט. קונה שרוכש נכסים גדולים במסלול ישיר יכול לנהל משא ומתן
                אחד מול כל היורשים יחד, ולחלק את התמורה בהתאם לחלקו של כל אחד בצו הירושה, בלי
                שהיורשים צריכים לתאם בעצמם מספר עסקאות נפרדות.
              </p>
              <p>
                זה גם המסלול המומלץ כשיש חילוקי דעות קלים בין היורשים, לא רק הסכמה מלאה: קונה
                אחד שמציע הערכה ברורה לנכס כולו נותן לכל היורשים בסיס משותף למשא ומתן, במקום
                שכל אחד יעריך את חלקו בנפרד ויתווכח עם השאר על המספרים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="tzaadim" title="צעדים מעשיים ליורשים לפני פנייה לקונה">
              <p>
                סדר פעולות מומלץ ליורשים שמתחילים לשקול מכירה משותפת של נכס גדול, לפני כל פנייה
                לקונה פוטנציאלי.
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">הסדרת צו ירושה או צו קיום צוואה.</strong>{" "}
                  השלב הראשון וההכרחי, ללא תלות בסוג הנכס.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בנחלה: הסדרת בן ממשיך מול רמ״י.</strong>{" "}
                  שלב נוסף שאין לו מקבילה בירושת בניין או קרקע בבעלות פרטית.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הסכמה בין כל היורשים על מסלול אחד.</strong>{" "}
                  מכירה משותפת, חלוקה אחרת, או פירוק שיתוף, לפני שממשיכים לשלב הבא.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ריכוז מסמכי הזכויות והנכס.</strong>{" "}
                  נסח טאבו, זכויות בנייה, היתרים, וחוזי שכירות קיימים אם יש.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">התייעצות עם עורך דין ורואה חשבון מיסוי מקרקעין.</strong>{" "}
                  הבנת חבות המס הצפויה וחלוקתה בין היורשים, לפני קביעת מחיר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">קבלת הערכה ראשונית אחת לכל הנכס.</strong>{" "}
                  פנייה משותפת לגורם שרוכש נכסים גדולים, במקום הערכות נפרדות לכל יורש.
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="taoyot" title="טעויות נפוצות של יורשים לפני מכירה">
              <ul className="mt-2 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">התחלת מכירה לפני שהצו מוכן.</strong>{" "}
                  אפשר לבצע בדיקות מקדימות, אבל השלמת עסקה תלויה בצו ירושה או צו קיום צוואה
                  מוסדר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">בנחלה: דילוג על הסדרת בן ממשיך.</strong>{" "}
                  מכירה בלי הסדרה רשמית מול רמ״י עלולה להיתקע באמצע הדרך, גם עם הסכמה משפחתית
                  מלאה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">כל יורש מנהל משא ומתן בנפרד.</strong>{" "}
                  מרובה עסקאות נפרדות מבלבל קונים, מאריך את התהליך, ולרוב מוריד את המחיר הכולל
                  שכל יורש מקבל בפועל.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פנייה לבית משפט כצעד ראשון.</strong>{" "}
                  פירוק שיתוף הוא לרוב האפשרות היקרה והאיטית ביותר. כדאי לבחון מכירה מוסכמת ישירה
                  לפני שפונים להליך משפטי.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">אי-בירור התחייבויות קיימות.</strong>{" "}
                  בבניין מושכר במיוחד, יורשים שלא בודקים את חוזי השכירות הקיימים עלולים לגלות
                  התחייבויות לא צפויות רק אחרי שהחליטו למכור.
                </li>
              </ul>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="misui" title="מיסוי נכס בירושה">
              <p>
                מכירת נכס שהתקבל בירושה כפופה ככלל למיסוי מקרקעין, כמו כל עסקת מקרקעין אחרת,
                בכפוף לחישוב שווי הרכישה המקורי (של המוריש) מול שווי המכירה, ולפטורים הרלוונטיים
                אם קיימים. חישוב המס עשוי להיות מורכב במיוחד בנכס בירושה עם כמה יורשים, ובנחלה גם
                בשילוב עם מעמד בן ממשיך ודמי היוון. מומלץ להתייעץ עם רואה חשבון או עורך דין מיסוי
                מקרקעין המכיר עסקאות ירושה באופן ספציפי, לפני קביעת מחיר סופי או חלוקה בין
                היורשים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "כל זכות: פירוק שיתוף במקרקעין בין יורשים",
          url: "https://www.kolzchut.org.il/he/%D7%A4%D7%99%D7%A8%D7%95%D7%A7_%D7%A9%D7%99%D7%AA%D7%95%D7%A3_%D7%91%D7%9E%D7%A7%D7%A8%D7%A7%D7%A2%D7%99%D7%9F",
        }}
      />

      <Section tone="soft">
        <Reveal>
          <AboutBuyer variant="compact" />
        </Reveal>
      </Section>

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              ירשתם בניין, נחלה או קרקע ורוצים למכור?
            </h2>
            <p className="text-base text-[var(--color-ink)] leading-8 mb-6">
              בהתחדשות בינוי ויזמות רוכשים ישירות מכל היורשים יחד, במסלול אחד ומרוכז. השאירו
              פרטים ונחזור אליכם עם הערכה ראשונית, ללא עלות וללא התחייבות.
            </p>
          </div>
          <SellerLeadForm defaultPropertyType="בניין שלם" pageContext="mechira-yerusha" />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="mechira/yerusha"
        targets={[
          "mechira-hub",
          "mechira-binyan-shalem",
          "mechira-nachla",
          "mechira-karka-im-heter",
          "madrichim-mechirat-dira-beyerusha",
        ]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות של יורשים לפני מכירה"
        tone="soft"
        includeSchema
      />
    </>
  );
}
