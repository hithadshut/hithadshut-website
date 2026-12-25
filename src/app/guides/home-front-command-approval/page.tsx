import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section, { Prose } from "@/components/Section";
import FAQ from "@/components/FAQ";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import JsonLd from "@/components/JsonLd";
import AnswerBlock from "@/components/AnswerBlock";
import TldrBlock from "@/components/TldrBlock";
import RelatedLinks from "@/components/RelatedLinks";
import ReadingTimeBadge from "@/components/ReadingTimeBadge";
import Byline from "@/components/Byline";
import TableOfContents from "@/components/TableOfContents";
import RelatedArticles from "@/components/RelatedArticles";
import KeyStats from "@/components/KeyStats";
import { buildMetadata } from "@/lib/metadata";
import {
  articleJsonLd,
  howToJsonLd,
} from "@/lib/schema";
import { RailActions } from "@/components/WithRail";
import TextLink from "@/components/TextLink";

const DATE_PUBLISHED = "2026-04-15";
const DATE_MODIFIED = "2026-07-17";

// Word count estimated from prose sections on this page.
const WORD_COUNT = 650;

const TOC_ITEMS = [
  { id: "who-needs-it", label: "מי צריך אישור פיקוד העורף" },
  { id: "why-important", label: "למה האישור הזה חשוב" },
  { id: "process", label: "התהליך בקצרה" },
  { id: "whats-checked", label: "מה בודקים בבקשה" },
  { id: "contact-channels", label: "ערוצי פנייה רשמיים לפקע״ר" },
  { id: "delays", label: "שלוש טעויות שמעכבות אישור" },
  { id: "our-approach", label: "מי מטפל בהיתר" },
];

const PATH = "/guides/home-front-command-approval";
const TITLE = "אישור פיקוד העורף לממ״ד 2026: רישוי, מסלולים והיתר";
const DESCRIPTION =
  "אישור פיקוד העורף לממ״ד: לרוב עד 14 ימי עבודה מהגשה מלאה, המסמכים הנדרשים וערוצי פנייה רשמיים לפקע״ר. מדריך 2026 לשלושת מסלולי הרישוי וטעויות שמעכבות אישור.";

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const faqs = [
  {
    q: "כמה זמן לוקח לקבל אישור פיקוד העורף?",
    a: "בהגשה אלקטרונית מסודרת, מקובל שפיקוד העורף משיב בתוך ~14 ימי עבודה. אם יש הערות, התיקון וההגשה החוזרת מוסיפים כשבוע נוסף. הזמנים משתנים לפי עומסים ומועדי הבקשה.",
  },
  {
    q: "אילו מסמכים נדרשים?",
    a: "בקשה חתומה על ידי עורך הבקשה (אדריכל/מהנדס), תכניות אדריכליות של הממ\"ד, תכנית קונסטרוקטיבית, מפרט טכני של דלת וחלון, מפרט מערכת אוורור/סינון, והצהרות נדרשות. ברישוי מקוצר/רגיל נדרשים מסמכים נוספים. הרשימה הרשמית והעדכנית מפורסמת באתר פיקוד העורף (oref.org.il) ובאתר מינהל התכנון (gov.il).",
  },
  {
    q: "מי מגיש את הבקשה?",
    a: "עורך הבקשה, בדרך כלל האדריכל או מהנדס הבניין. לא הקבלן. הגשה עצמית של בעל הנכס אפשרית רק עבור עבודות מצומצמות מאוד.",
  },
  {
    q: "האם אפשר להתחיל בנייה לפני קבלת האישור?",
    a: "לא. ביצוע ממ\"ד לפני אישור פיקוד העורף עלול להוביל לסירוב לאישור סופי, לחיובים בתיקונים יקרים, או במקרים חמורים להליך משפטי. ממתינים לאישור, ואז מתחילים.",
  },
  {
    q: "מה עושים אם הבקשה חוזרת עם הערות?",
    a: "זה נורמלי. קוראים את ההערות היטב, מתקנים את התכניות/המפרטים, ומגישים מחדש. בדרך כלל לא מדובר בדחייה אלא בשיפורים נדרשים. חשוב שעורך הבקשה יטפל בהערות ישירות ולא 'מעגל את הפינות'.",
  },
  {
    q: "מה בודק פיקוד העורף בבקשה?",
    a: "מידות מינימום (שטח, נפח, גובה), עובי קירות ותקרה, דלת הדף מתוצרת מאושרת, חלון תקני, מערכת אוורור/סינון מאושרת, חישוב סטטי מקצועי, מיקום והתאמה למבנה. המטרה: לוודא שהחדר יעמוד בסטנדרט המיגון הנדרש.",
  },
  {
    q: "מה קורה אחרי סיום הבנייה?",
    a: "במסלול פטור מהיתר, עורך הבקשה מגיש לרשות הרישוי ולפקע\"ר הודעה על סיום הביצוע, לרוב בתוך 45 ימים. יש לצרף מסמכים ותצהירים כנדרש, שלעיתים כוללים תיעוד ביצוע (תמונות, אישורי בדיקה). רק לאחר מכן הממ\"ד 'סגור' פורמלית.",
  },
  {
    q: "מה ההבדל בין אישור פקע\"ר לאישור הוועדה המקומית?",
    a: "אלה שני אישורים שונים. פקע\"ר בודק שהממ\"ד עומד בדרישות המיגון. הוועדה המקומית מטפלת בהיבטים של תכנון ובנייה (הרחבת זכויות, תב\"ע, קווי בניין). במסלול פטור לא נדרש אישור ועדה רגיל, רק הודעה. במסלולים אחרים שני האישורים נדרשים.",
  },
  {
    q: "מה הקשר בין אישור פיקוד העורף לטופס 4?",
    a: "טופס 4 (אישור אכלוס) מותנה בכך שהמיגון עומד בדרישות פיקוד העורף. מאז 2024, מערכת אוורור וסינון אב\"כ לפי תקן 4570 היא חובה לטופס 4. לכן יש להשלים את אישור פיקוד העורף ואת המערכות התקניות לפני קבלת טופס 4.",
  },
  {
    q: "מהן הדרישות של פיקוד העורף לממ\"ד?",
    a: "הדרישות העיקריות לאישור: שטח מינימלי כ-9 מ\"ר לממ\"ד דירתי (5 מ\"ר במקרים חריגים), נפח פנימי כ-22.5 מ\"ק, חישוב קונסטרוקטיבי של קירות ותקרה, דלת וחלון הדף לפי ת״י 4422, ומערכת אוורור וסינון אב\"כ לפי ת״י 4570. פיקוד העורף בודק שכל אלה מתקיימים לפני האישור.",
  },
  {
    q: "האם מגישים את הבקשה לפיקוד העורף באופן מקוון?",
    a: "כן. הבקשה מוגשת אלקטרונית במערכת הרישוי המקוונת של פיקוד העורף (rishuy.org.il). הגשה מקוונת ומסודרת מקצרת את זמן האישור לכ-14 ימי עבודה, לעומת 30 ימים ומעלה בהגשה ידנית. לתיק שלם ומסודר התשובה מגיעה לעיתים תוך 7 עד 10 ימים.",
  },
  {
    q: "מה מספר הטלפון של פיקוד העורף לאישור ממ״ד?",
    a: "אין קו טלפון מרכזי אחד לכל הארץ. פיקוד העורף מפרסם טלפונים ושעות קבלת קהל נפרדים לכל מחוז (מרכז, צפון, דרום, ירושלים) בעמוד יצירת הקשר הרשמי שלו באתר oref.org.il. מומלץ לבדוק שם את הפרטים העדכניים לפי המחוז הרלוונטי, מכיוון שהם עשויים להשתנות. הערוץ המרכזי לטיפול בבקשה עצמה הוא מערכת הרישוי המקוונת בכתובת oref-rishuy.org.il, לא טלפון.",
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="מדריך רישוי ואישורים"
        title="אישור פיקוד העורף והוצאת היתר לממ״ד"
        subtitle="איך מוציאים היתר לממ״ד: איזה מסלול רישוי מתאים לבית שלכם, כמה זמן זה באמת לוקח, ואיך מכינים בקשה שעוברת בפעם הראשונה."
        crumbs={[{ name: "מדריכים", href: "/madrichim" }, { name: "הוצאת היתר ואישור פקע״ר", href: PATH }]}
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
          // HowTo mirrors the visible "התהליך בקצרה" steps below (factual, no invented data).
          howToJsonLd({
            name: "איך מקבלים אישור פיקוד העורף לממ״ד",
            description:
              "השלבים לקבלת אישור פיקוד העורף לממ״ד תקני: הכנת תיק, הגשה אלקטרונית, המתנה לתשובה, תיקון הערות, קבלת אישור, והודעת סיום ביצוע.",
            steps: [
              { name: "הכנת תיק הגשה", text: "עורך הבקשה (אדריכל או מהנדס) מכין תיק הגשה מלא: תכניות אדריכליות וקונסטרוקטיביות, מפרטי דלת וחלון הדף, מפרט מערכת אוורור וסינון, וחישוב סטטי." },
              { name: "הגשה אלקטרונית", text: "הבקשה מוגשת אלקטרונית במערכת הרישוי של פיקוד העורף או מינהל התכנון." },
              { name: "המתנה לתשובה", text: "לרוב בתוך כ-14 ימי עבודה בהגשה אלקטרונית מסודרת." },
              { name: "תיקון הערות", text: "אם מתקבלות הערות, עורך הבקשה מתקן את התכניות והמפרטים ומגיש מחדש." },
              { name: "קבלת אישור", text: "לאחר אישור פיקוד העורף אפשר להתחיל בביצוע הממ״ד." },
              { name: "הודעת סיום ביצוע", text: "במסלול פטור עורך הבקשה מגיש הודעת סיום לרשות הרישוי ולפיקוד העורף, לרוב בתוך 45 ימים מתום העבודה." },
            ],
          }),
        ]}
      />

      <AnswerBlock
        service="אישורי פיקוד העורף ובניית ממ״ד תקני"
        process="תכנון, הגשה אלקטרונית לפקע״ר, מענה להערות וקבלת אישור"
        answer={
          <>
            אישור פיקוד העורף הוא תנאי חובה לכל ממ״ד חוקי בישראל. עורך הבקשה (אדריכל או מהנדס מורשה)
            מגיש בקשה אלקטרונית למערכת הרישוי של פקע״ר, והתשובה מגיעה לרוב תוך כ-14 ימי עבודה בהגשה
            מסודרת. האישור בודק מידות, עובי קירות, דלת הדף, חלון ומערכת סינון מאושרים, וחישוב סטטי.
            בהתחדשות בינוי ויזמות מטפלים בתהליך מהתכנון ועד האישור הסופי.
          </>
        }
        faqs={[
          {
            q: "מה זה פקע״ר רישוי?",
            a: "פקע״ר רישוי הוא הליך אישור המרחב המוגן מול מערכת הרישוי של פיקוד העורף. עורך הבקשה מגיש תכניות ומפרטים, ופיקוד העורף מאשר שהממ״ד עומד בתקן המיגון לפני תחילת הביצוע.",
          },
          {
            q: "מה ההבדל בין אישור פיקוד העורף לאישור הג״א?",
            a: "הג״א (הגנה אזרחית) הוא הגוף שקדם לפיקוד העורף בתחום המיגון. כיום הגוף המאשר ממ״דים הוא פיקוד העורף, ולכן 'אישור הג״א לממ״ד' ו'אישור פיקוד העורף' מתייחסים בפועל לאותו אישור מיגון.",
          },
          {
            q: "האם פיקוד העורף מנפיק היתר בנייה?",
            a: "לא. פיקוד העורף מאשר את תקינות המיגון בלבד. היתר הבנייה, או הפטור ממנו, מגיע מהוועדה המקומית. במסלול הפטור נדרשים אישור פקע״ר והצהרת עורך בקשה, בלי הליך היתר רגיל.",
          },
          {
            q: "מי מגיש את הבקשה לפיקוד העורף?",
            a: "עורך הבקשה: אדריכל או מהנדס מורשה. לא הקבלן ולא בעל הנכס. הגשה אלקטרונית מסודרת מקצרת את זמן האישור לעומת הגשה ידנית.",
          },
        ]}
      />

      <TldrBlock
        bullets={[
          <><strong>שלושה מסלולי רישוי:</strong> פטור מהיתר (הוראת שעה שנקבעה עד 26.10.2026, צריך לבדוק אם הוארכה), רישוי מקוצר (ועדה מקומית עם מסמכים מצומצמים), ורישוי רגיל (היתר בנייה מלא). בכל המסלולים אישור פיקוד העורף הוא תנאי חובה.</>,
          <><strong>זמן אישור: עד כ-14 ימי עבודה</strong> בהגשה אלקטרונית מסודרת. תיקון הערות והגשה חוזרת מוסיפים שבוע נוסף. הזמנים משתנים לפי עומסים.</>,
          <><strong>מסמכים נדרשים:</strong> בקשה חתומה על ידי עורך בקשה (אדריכל/מהנדס), תכניות אדריכליות וקונסטרוקטיביות, מפרט דלת הדף וחלון תקני, מפרט מערכת אוורור וסינון מאושרת, וחישוב סטטי.</>,
          <><strong>בסיום העבודה במסלול פטור:</strong> עורך הבקשה מגיש הודעת סיום לרשות הרישוי ולפקע״ר בתוך 45 ימים מתום הביצוע. בלעדיה הממ״ד לא &quot;סגור&quot; פורמלית.</>,
        ]}
      />

      <Section tone="white">
        <div className="flex flex-wrap justify-center items-center gap-3">
          <Byline author="hithadshut-team" dateModified={DATE_MODIFIED} />
          <ReadingTimeBadge words={WORD_COUNT} />
        </div>
      </Section>

      <Section>
        <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-10">
          <Prose>
          <h2 id="who-needs-it">מי צריך אישור פיקוד העורף</h2>
          <p>
            כל מי שבונה ממ״ד חדש, מרחיב ממ״ד קיים, מציב ממ״ד יביל, או מבצע מיגון של חדר קיים חייב
            באישור פיקוד העורף, בלי קשר לגודל הבית או לסוג המסלול (פטור מהיתר, רישוי מקוצר או רישוי
            רגיל). האישור נדרש הן לבתים פרטיים והן לדירות בבניינים משותפים. את הבקשה מגיש עורך הבקשה,
            אדריכל או מהנדס מורשה מטעם בעל הנכס, ולא בעל הנכס בעצמו ולא הקבלן.
          </p>

          <h2 id="bekitzur">בקצרה: לוח הזמנים והמסמכים הנדרשים</h2>
          <p>
            אישור פיקוד העורף לממ״ד תקני במסלול הפטור המהיר (תקנה 30ב׳) ניתן תוך
            <strong> 14 ימי עבודה</strong> מהגשת הבקשה במערכת הרישוי של פיקוד העורף.
            במסלול רישוי רגיל, התהליך אורך עד 45 ימים. הבקשה מוגשת על ידי אדריכל
            או מהנדס מורשה וכוללת תכנית אדריכלית של המרחב המוגן בקנה מידה 1:50,
            תוכנית קונסטרוקציה ופרטי הריתום, ותעודות ת״י 4422 לדלת ההדף
            ולחלון ההדף. הוראת השעה שפטרה תוספת ממ״ד מהיתר בנייה נקבעה עד 26.10.2026. לפני
            שמתחילים, בדקו בוועדה המקומית או באתר מינהל התכנון אם היא הוארכה ואיזה מסלול חל
            על הבית שלכם.
            מאז 2024 מערכת אוורור וסינון אב״כ לפי תקן 4570 היא חובה לטופס 4.
          </p>

          <h2 id="why-important">למה האישור הזה חשוב</h2>
          <p>
            אישור פיקוד העורף הוא תנאי בלעדיו אין לכל ממ״ד חוקי בישראל. הוא האישור שמאשר
            שהתכנון והביצוע עומדים בדרישות המיגון: עובי קירות, דלת, חלון, מערכת אוורור וסינון,
            חישוב סטטי ותפקוד בחירום. בלי האישור, מה שבניתם אינו ממ״ד.{" "}
              מה הופך חדר לממ״ד מוסבר בעמוד <TextLink href="/memad">ממ״ד: סוגים, מחירים ואישורים</TextLink>.
            </p>
          <p>
            ההנחיות הרשמיות, טפסי הבקשה והנחיות הביצוע מפורסמים באתר{" "}
            <a
              href="https://www.oref.org.il/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent-text)]"
            >
              פיקוד העורף (oref.org.il)
            </a>
            . מסלולי הרישוי, היתרים והפטור מפורסמים באתר{" "}
            <a
              href="https://www.gov.il/he/departments/topics/planning_and_building/govil-landing-page"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent-text)]"
            >
              מינהל התכנון (gov.il)
            </a>
            .
          </p>

          </Prose>

          <KeyStats
            eyebrow="מספרים והערכות · אישור פקע״ר"
            title="המספרים החשובים"
            stats={[
              {
                value: "עד 14 ימי עבודה",
                label: "זמן אישור פקע״ר",
                note: "במסלול פטור עם הגשה אלקטרונית מסודרת.",
                source: {
                  label: "פיקוד העורף: מערכת רישוי",
                  href: "https://www.oref-rishuy.org.il",
                },
              },
              {
                value: "9 מ״ר",
                label: "שטח מינימלי לממ״ד דירתי",
                note: "במקרים חריגים: 5 מ״ר.",
                source: {
                  label: "פיקוד העורף",
                  href: "https://www.oref.org.il",
                },
              },
              {
                value: "22.5 מ״ק",
                label: "נפח פנימי מינימלי",
                note: "ממ״ד דירתי סטנדרטי.",
                source: {
                  label: "פיקוד העורף",
                  href: "https://www.oref.org.il",
                },
              },
              {
                value: "45 ימים",
                label: "הודעת סיום ביצוע",
                note: "במסלול פטור: עורך הבקשה מודיע לרשות הרישוי ולפקע״ר.",
                source: {
                  label: "מינהל התכנון",
                  href: "https://www.iplan.gov.il",
                },
              },
              {
                value: "3 מסלולים",
                label: "פטור מהיתר / מקוצר / רגיל",
                note: "פיקוד העורף נדרש בכל המסלולים.",
                source: {
                  label: "מינהל התכנון: מסלולי רישוי",
                  href: "https://www.gov.il/he/departments/topics/planning_and_building",
                },
              },
              {
                value: "אדריכל / מהנדס",
                label: "מי מגיש את הבקשה",
                note: "עורך הבקשה: לא הקבלן ולא בעל הנכס.",
                source: {
                  label: "פיקוד העורף",
                  href: "https://www.oref.org.il",
                },
              },
            ]}
          />

          <Prose>
          <h2 id="process">התהליך בקצרה</h2>
          <ol>
            <li><strong>הכנת תיק הגשה</strong> אצל עורך הבקשה (אדריכל/מהנדס).</li>
            <li><strong>הגשה אלקטרונית</strong> במערכת של פיקוד העורף/מינהל התכנון.</li>
            <li><strong>המתנה לתשובה:</strong> לרוב בתוך ~14 ימי עבודה.</li>
            <li><strong>תיקון הערות</strong> (אם יש) והגשה חוזרת.</li>
            <li><strong>קבלת אישור:</strong> אפשר להתחיל ביצוע.</li>
            <li><strong>הודעה על סיום הביצוע:</strong> לרוב בתוך 45 ימים מתום העבודה.</li>
          </ol>

          <h2 id="whats-checked">מה בודקים בבקשה</h2>
          <ul>
            <li>מידות: שטח מינימום 9 מ״ר (לפעמים 5 מ״ר במקרים חריגים), נפח 22.5 מ״ק, גובה תקני.</li>
            <li>עובי קירות ותקרה לפי האזור (באזורי קו קדמי דרישה מחמירה יותר).</li>
            <li>דלת הדף תקנית מיצרן מאושר.</li>
            <li>חלון ממ״ד תקני.</li>
            <li>מערכת אוורור וסינון מאושרת.</li>
            <li>חישוב סטטי של קונסטרוקטור.</li>
            <li>התאמה הנדסית למבנה הקיים.</li>
          </ul>

          <h2 id="contact-channels">ערוצי פנייה רשמיים לפקע״ר</h2>
          {/* Source: https://www.oref.org.il/heb/contact-page/ (retrieved 2026-07-17).
              No central national phone number is published there; contact is by district.
              Do not publish a specific phone number here without a live, dated re-check
              of that page - the official page states these details may change. */}
          <p>
            הערוץ הראשי לטיפול בבקשת אישור הוא <strong>מערכת הרישוי המקוונת</strong>{" "}
            של פיקוד העורף בכתובת{" "}
            <a
              href="https://www.oref-rishuy.org.il"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent-text)]"
            >
              oref-rishuy.org.il
            </a>
            . שם מגיש עורך הבקשה את התיק, עוקב אחר הסטטוס, ומקבל את תשובת פקע״ר. אין קו טלפון
            מרכזי אחד לכל הארץ: פיקוד העורף מפרסם טלפונים ושעות קבלת קהל לפי מחוז (מרכז, צפון,
            דרום, ירושלים) בעמוד יצירת הקשר הרשמי שלו. מאחר שפרטי הקשר עשויים להתעדכן, יש לבדוק
            את המספר והשעות העדכניים ישירות בעמוד{" "}
            <a
              href="https://www.oref.org.il/heb/contact-page/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent-text)]"
            >
              יצירת קשר של פיקוד העורף (oref.org.il)
            </a>
            {" "}לפי המחוז הרלוונטי לכתובת הנכס. עורך הבקשה שמלווה את התהליך שלכם אמור לדעת לאיזה
            מחוז לפנות ולוודא שהתיק שהוגש דרך המערכת המקוונת אכן התקבל לטיפול.
          </p>

          <h2 id="delays">שלוש טעויות שמעכבות אישור</h2>
          <ol>
            <li>
              <strong>הגשה לא מסודרת: מסמכים חסרים או פורמטים לא נכונים.</strong> עורך בקשה מנוסה
              מכין תיק &quot;מוכן לאישור&quot; מראש.
            </li>
            <li>
              <strong>דלת/חלון/מערכת סינון לא מיצרן מאושר.</strong> פריט אחד לא תקני עלול להחזיר
              את כל הבקשה.
            </li>
            <li>
              <strong>חישוב סטטי רגיל במקום קונסטרוקטיבי ייעודי.</strong> ממ״ד הוא אלמנט קונסטרוקטיבי
              מיוחד, לא כל קונסטרוקטור מתמחה בו.
            </li>
          </ol>

          <h2 id="our-approach">מי מטפל בהיתר ובאישור</h2>
          <p>
            את הבקשה חותמים אדריכל או מהנדס, וקונסטרוקטור מצרף חישוב סטטי. את בדיקת ההיתכנות, ההגשה
            והבנייה מבצעת ע.ד.ר.כ בנייה, עסק אחות של התחדשות. מה כוללת העבודה עצמה כתוב בעמוד{" "}
            <Link href="/services/building-mamad">בניית ממ״ד תקני</Link>, והסדר המלא במדריך{" "}
            <Link href="/guides/mamad-process">תהליך בניית ממ״ד שלב אחר שלב</Link>.
          </p>
          <p>
            המסלול המתאים תלוי בסוג ההיתר. במסלול הפטור המהיר ראו את המדריך על{" "}
            <Link href="/guides/mamad-permit-exemption-2026">פטור מהיתר לממ״ד (תקנה 30ב׳)</Link>, ולמסלול
            חלופת שקד ראו{" "}
            <Link href="/chalufat-shaked">חלופת שקד</Link>. מתלבטים אם נדרש ממ״ד חדש או שמספיק שיפור מיגון
            קיים? ראו את ההשוואה{" "}
            <Link href="/guides/mamad-vs-shelter">ההבדל בין ממ״ד למיגונית</Link>.
          </p>
          <p>
            לפרטים על אישור ספציפי לפי סוג הבית: דירה בקומה דורשת לעיתים אישור ועדה מקומית בנוסף לפיקוד העורף, ראו את המדריך על{" "}
            <Link href="/memad/dira-bekoma">ממ״ד בדירה בקומה</Link>. לדירות גג ופנטהאוזים יש שיקולים נוספים של חיזוק קונסטרוקציה ואישור הסכמת דיירים, ראו את המדריך על{" "}
            <Link href="/memad/koma-elyona">ממ״ד בקומה עליונה</Link>.
          </p>
          </Prose>

          <aside>
            <TableOfContents items={TOC_ITEMS} actions={<RailActions path="/guides/home-front-command-approval" />} />
          </aside>
        </div>
      </Section>

      {/* Track B GEO/entity layer: company-managed process answer (no individual professional named;
          authority-intake.json has no verified named engineer/architect, so only company-level facts). */}
      <AnswerBlock
        id="who-executes"
        title="מי מבצע את התהליך"
        service="אישור פיקוד העורף לממ״ד"
        process="תיאום עורך הבקשה והחתימה ההנדסית, הגשה, מענה להערות ומעקב עד האישור"
        answer={
          <>
            אדריכל או מהנדס מורשה עורך את הבקשה וחותם עליה, וקונסטרוקטור חותם על החישוב הסטטי. הם
            בוחרים את מסלול הרישוי, מגישים דרך המערכת המקוונת ועונים להערות עד האישור. הקבלן לא
            מגיש את הבקשה. מי שמעדיף גורם אחד לתיאום, לתכנון ולבנייה פונה לע.ד.ר.כ בנייה, עסק אחות
            של התחדשות.
          </>
        }
        faqs={[
          {
            q: "האם צריך אדריכל או מהנדס בנפרד כדי לקבל אישור פיקוד העורף לממ״ד?",
            a: "כן. החתימה על הבקשה והחישוב הסטטי נדרשים מעורך בקשה מוסמך, אדריכל או מהנדס בניין, ומקונסטרוקטור, וזו דרישת חובה לאישור פיקוד העורף. אפשר לשכור אותם בנפרד, או לבקש מהקבלן הצעה שכוללת אותם ולוודא ששמותיהם מופיעים בה.",
          },
        ]}
      />

      {/* Trust differentiators: three sharp angles for pikud haoref approval. */}
      <Section tone="white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8 text-center">
            <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
              למה בקשות נדחות
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)]">
              שלושה דברים שלא תמיד אומרים על אישור פיקוד העורף
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <article
              className="h-full p-6 rounded-2xl border-2 border-red-200 bg-red-50/40"
              aria-labelledby="hfc-warn-uncertified"
            >
              <h3 id="hfc-warn-uncertified" className="font-extrabold text-red-900 text-lg mb-2">
                פריט אחד לא מאושר מחזיר את כל הבקשה
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                דלת הדף, חלון, או מערכת סינון מיצרן <strong>לא מאושר פקע״ר</strong> אינם
                בעיה &ldquo;קוסמטית&rdquo;. פריט אחד לא תקני יחזיר את כל הבקשה. דרשו
                מהקבלן בכתב, לפני חתימה, רשימת דגמים מאושרים עם מספרי אישור פקע״ר ותעודות
                בתוקף.{" "}
              איך מזהים <TextLink href="/guides/mamad-air-filter-system">מערכת סינון מאושרת</TextLink> מוסבר במדריך נפרד.
            </p>
            </article>

            <article
              className="h-full p-6 rounded-2xl border-2 border-amber-200 bg-amber-50/40"
              aria-labelledby="hfc-hidden-static"
            >
              <h3 id="hfc-hidden-static" className="font-extrabold text-amber-900 text-lg mb-2">
                לא כל קונסטרוקטור יודע ממ״ד
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                ממ״ד הוא אלמנט קונסטרוקטיבי מיוחד עם דרישות של פיקוד העורף. <strong>לא כל
                קונסטרוקטור מתמחה בו</strong>. חישוב סטטי שלא נעשה לפי תקן הממ״ד יחזיר
                את הבקשה עם הערות. עלות חישוב ייעודי: 4,000-8,000 ₪. עלות חישוב שצריך
                להגיש מחדש: כפול, ועיכוב של 4-6 שבועות.
              </p>
            </article>

            <article
              className="h-full p-6 rounded-2xl border-2 border-emerald-200 bg-emerald-50/40"
              aria-labelledby="hfc-savings-electronic"
            >
              <h3 id="hfc-savings-electronic" className="font-extrabold text-emerald-900 text-lg mb-2">
                הגשה אלקטרונית מקצרת בשבועיים
              </h3>
              <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                הגשה דרך מערכת{" "}
                <a
                  href="https://www.oref-rishuy.org.il"
                  target="_blank"
                  rel="noopener nofollow"
                  className="font-bold text-emerald-900 underline underline-offset-4"
                >
                  rishuy.org.il
                </a>{" "}
                של פיקוד העורף מקצרת את לוח הזמנים ל-<strong>14 ימי עבודה</strong>{" "}
                במקום 30+ של הגשה ידנית. לתיק שלם ומסודר, התשובה מגיעה לעיתים תוך 7-10 ימים.
                בקשו מהקבלן וידוא שההגשה אלקטרונית.
              </p>
            </article>
          </div>
        </div>
      </Section>

      <FAQ items={faqs} />

      <RelatedArticles currentSlug="home-front-command-approval" />

      <RelatedLinks
        seed="guides/home-front-command-approval"
        targets={[
          "building-mamad",
          "prefab-mamad",
          "compare-main",
          "mamad-process",
          "mamad-cost",
        ]}
      />

      <MamadPartnerCTA
        title="רוצים שמישהו יגיש בשבילכם?"
        text="לפני ההגשה צריך לדעת איפה הממ״ד ייכנס ואיזה מסלול חל על הבית. זו בדיקת ההיתכנות."
      />
    </>
  );
}
