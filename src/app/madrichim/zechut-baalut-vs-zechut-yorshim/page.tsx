import type { Metadata } from "next";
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
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";

const PATH = "/madrichim/zechut-baalut-vs-zechut-yorshim";
const TITLE = "זכות בעלות מול זכות יורשים בפינוי בינוי";
const DESCRIPTION =
  "מי חותם על הסכם פינוי בינוי, ההורה או הילדים? מה משתנה אחרי פטירה, איך מתחלקת דירה בין יורשים כשאין צוואה, ואילו ארבעה סעיפים לבקש בהסכם.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

/** Official pages this guide relies on. All opened and read on 2026-12-25. */
const CHECKED = "נבדק 25.12.2026";
const ESTATES = {
  name: "צוואות, ירושות ועזבונות, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%A6%D7%95%D7%95%D7%90%D7%95%D7%AA,_%D7%99%D7%A8%D7%95%D7%A9%D7%95%D7%AA_%D7%95%D7%A2%D7%96%D7%91%D7%95%D7%A0%D7%95%D7%AA",
  date: CHECKED,
};
const ESTATE_ORDER = {
  name: "מימוש עזבון של אדם שנפטר, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%9E%D7%99%D7%9E%D7%95%D7%A9_%D7%A2%D7%96%D7%91%D7%95%D7%9F_%D7%A9%D7%9C_%D7%90%D7%93%D7%9D_%D7%A9%D7%A0%D7%A4%D7%98%D7%A8",
  date: CHECKED,
};
const LEGAL_HEIRS = {
  name: "יורשים על פי דין, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%99%D7%95%D7%A8%D7%A9%D7%99%D7%9D_%D7%A2%D7%9C_%D7%A4%D7%99_%D7%93%D7%99%D7%9F",
  date: CHECKED,
};
const ESTATE_DEALS = {
  name: "ביצוע עסקאות בירושה, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%91%D7%99%D7%A6%D7%95%D7%A2_%D7%A2%D7%A1%D7%A7%D7%90%D7%95%D7%AA_%D7%91%D7%99%D7%A8%D7%95%D7%A9%D7%94",
  date: CHECKED,
};
const HEIRS_REGISTRATION = {
  name: "רישום זכויות יורשים במקרקעין, כל-זכות",
  href: "https://www.kolzchut.org.il/he/%D7%A8%D7%99%D7%A9%D7%95%D7%9D_%D7%96%D7%9B%D7%95%D7%99%D7%95%D7%AA_%D7%99%D7%95%D7%A8%D7%A9%D7%99%D7%9D_%D7%91%D7%9E%D7%A7%D7%A8%D7%A7%D7%A2%D7%99%D7%9F",
  date: CHECKED,
};
const INHERITANCE_LAW = {
  name: "חוק הירושה, נבו",
  href: "https://www.nevo.co.il/law_html/law00/72178.htm",
  date: CHECKED,
};
const TAX_LAW = {
  name: "חוק מיסוי מקרקעין, נבו",
  href: "https://www.nevo.co.il/law_html/law01/276_002.htm",
  date: CHECKED,
};
const PAPER_SALE = {
  name: "נייר עמדה 3/2026, מכירת דירת ירושה בהתחדשות עירונית, רשות המסים",
  href: "https://www.gov.il/BlobFolder/policy/procedures-220326-1/he/realestate_procedures-220326-1.pdf",
  date: "19.3.2026",
};
const PAPER_SENIORS = {
  name: "נייר עמדה 10/2026, מיסוי יורשי קשישים, רשות המסים",
  href: "https://www.gov.il/BlobFolder/policy/procedures-091126-1/he/realestate_procedures-091126-1.pdf",
  date: "8.11.2026",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל המשפטי בין בעלות לזכות יורשים?",
    a: "בעל הדירה הוא מי שהדירה שלו היום. הוא חותם על ההסכם עם היזם, והוא מקבל את מה שכתוב בו. מי שעתיד לרשת לא מחזיק בדירה כל עוד ההורה חי. הנכסים עוברים ליורשים רק עם הפטירה, לפי הצוואה, ואם אין צוואה לפי חוק הירושה. עד אז ההורה מחליט, והוא יכול גם לשנות את הצוואה.",
  },
  {
    q: "האם יורש יכול לחתום על הסכם פינוי בינוי?",
    a: "כל עוד ההורה חי, הוא בעל הדירה והוא חותם. אחרי הפטירה היורשים הם שמחליטים וחותמים. כדי לממש את הירושה מגישים לרשם לענייני ירושה בקשה לצו ירושה, או לצו קיום צוואה אם יש צוואה. אם אתם כמה יורשים, כל אחד חותם על החלק שלו. חתימה של אח אחד לא מחליפה את האחרים.",
  },
  {
    q: "מה קורה אם המוריש נפטר באמצע הפרויקט?",
    a: "הדירה עוברת ליורשים, ואיתה צריך לבדוק את ההסכם שההורה חתם עליו. לפי חוות דעת של המשנה ליועצת המשפטית לממשלה, גם תמורה מיוחדת שהובטחה לבעל דירה קשיש עוברת ליורשים, אם ההסכם לא קובע אחרת. מעבר לבית הורים לא עובר. המס נבדק בנפרד, ותלוי אם הפטירה הייתה לפני יום המכירה או אחריו.",
  },
  {
    q: "מה זה 'זכות עתידית'?",
    a: "כך מתארים בשפה פשוטה את המצב של מי שמצפה לרשת. ההורה חי, הדירה שלו, והילדים עוד לא מחזיקים בה. הם לא חותמים מול היזם ולא מקבלים ממנו שכר דירה. מה שהם כן יכולים לעשות הוא לשבת עם ההורה בפגישות, לקרוא איתו את ההסכם ולוודא שכתוב בו מה קורה אם הוא נפטר.",
  },
  {
    q: "האם המוריש יכול להוריש דירה במהלך הפרויקט?",
    a: "כן, בצוואה. הצוואה האחרונה היא הקובעת, ולכן כדאי לבדוק אם היא נכתבה לפני שהפרויקט התחיל. אם כתוב בה רק ״הדירה ברחוב פלוני״, שאלו עורך דין אם היא מכסה גם את הדירה החדשה, את שכר הדירה ואת הערבויות. אם אין צוואה, היורשים נקבעים לפי חוק הירושה. מומלץ להתייעץ עם עו״ד שעוסק בירושות.",
  },
  {
    q: "איך הזכויות מחולקות בין כמה יורשים?",
    a: "אם יש צוואה, לפי מה שכתוב בה. אם אין צוואה, לפי חוק הירושה. כשנשארו בן זוג וילדים, חצי מהחלק של ההורה בדירה עובר לבן הזוג וחצי מתחלק בין הילדים. כשאין בן זוג, הילדים יורשים הכול. היורשים יכולים גם להסכים ביניהם על חלוקה אחרת, אחרי שניתן צו ירושה או צו קיום צוואה.",
  },
  {
    q: "מה אם יש מחלוקת בין היורשים?",
    a: "קודם מפרידים בין מחלוקת על הירושה לבין מחלוקת על הפרויקט. בראשונה מטפלים מול הרשם לענייני ירושה ועורך דין שעוסק בירושות. בשנייה כדאי לשבת יחד עם עורך דין מקרקעין ולהשוות שלוש אפשרויות: להישאר שותפים, למכור לאח אחד, או למכור את הדירה. לפני שאח אחד משלם לאחרים, בדקו מה המשמעות לעניין מס.",
  },
  {
    q: "מה לעגן בהסכם פינוי בינוי לעניין יורשים?",
    a: "ארבעה סעיפים. סעיף שאומר מה עובר ליורשים, סעיף על תמורה שנקבעה בגלל הגיל, סעיף לתקופה שבין הפטירה לצו הירושה, וסעיף שמבהיר איך היורשים מממשים את הערבויות. הזמן הנוח לבקש אותם הוא לפני החתימה. אם ההסכם כבר נחתם, אפשר לבקש תוספת בכתב, והיזם צריך להסכים לה.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="זכות בעלות מול זכות יורשים בפינוי בינוי"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "זכות בעלות מול יורשים", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · ירושה ויורשים"
        title="זכות בעלות מול זכות יורשים בפינוי בינוי"
        subtitle="מי מחליט ומי חותם כל עוד ההורה חי, מה משתנה אחרי הפטירה, ואילו סעיפים לבקש בהסכם."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "בעלות מול יורשים", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/zechut-baalut-vs-zechut-yorshim">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                כל עוד ההורה חי, הדירה שלו. הוא מחליט אם להצטרף לפינוי בינוי, הוא חותם, והוא מקבל את
                התמורה. לילדים שעתידים לרשת אין עדיין חלק בדירה. אחרי הפטירה הנכסים עוברים ליורשים,
                לפי הצוואה או לפי חוק הירושה, ומאותו רגע ההחלטות הן שלהם. פרויקט נמשך 7 עד 12 שנים
                לפי הערכת שוק, ולכן כדאי להתכונן גם לאפשרות שהבעלים יתחלפו באמצע. מה קורה למס ולתמורה
                אחרי פטירה מוסבר בעמוד{" "}
                <TextLink href="/pinui-binui/yorshim">ירושת דירה בפינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[ESTATES]} className="mt-3" />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hevdel-mishpati" title="ההבדל המשפטי הבסיסי">
              <p>
                בעלות היא זכות של היום. בעל הדירה גר בה, משכיר אותה, מוכר אותה או חותם עליה עם יזם. מי
                הבעלים בודקים בנסח טאבו, ולא לפי מי שגר בדירה או משלם את הארנונה. אם אתם לא בטוחים,
                הזמינו נסח לפני הפגישה הראשונה עם היזם.
              </p>
              <p>
                יורש מקבל את הזכות רק עם הפטירה. עד אז ההורה יכול לכתוב צוואה חדשה, והצוואה האחרונה היא
                הקובעת. לפי סעיף 8 לחוק הירושה, הסכם על ירושה של אדם שעוד חי הוא בטל, וגם ויתור עליה
                בטל. לכן אל תסמכו על הסכמה בין אחים כמו ״אתה תקבל את הדירה החדשה״. שאלו עורך דין איך
                ההורה יכול לכתוב את זה בצוואה.
              </p>
              <p>
                אחרי הפטירה המצב מתהפך. היורשים מגישים בקשה לצו ירושה או לצו קיום צוואה, ואחרי שיש צו
                רושמים אותם בטאבו. את הבקשה לרישום אפשר להגיש יחד עם הבקשה לצו.
              </p>
              <SourceNote sources={[INHERITANCE_LAW, ESTATE_ORDER, ESTATE_DEALS, HEIRS_REGISTRATION]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hashlachot-pinui" title="השלכות בפרויקט פינוי בינוי">
              <p>
                הטבלה משווה בין שני מצבים: בעל הדירה עצמו, ומי שעתיד לרשת אותו כל עוד הוא חי. עברו
                עליה עם ההורה לפני שהוא נפגש עם היזם.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="זכות בעלות לעומת זכות יורשים: השלכות בפרויקט"
                columns={[
                  { key: "baalut", header: "בעל הדירה" },
                  { key: "yorshim", header: "מי שעתיד לרשת, לפני הפטירה" },
                ]}
                rows={[
                  {
                    label: "חתימה על הסכם",
                    cells: { baalut: "חותם בעצמו", yorshim: "לא חותם כבעלים" },
                  },
                  {
                    label: "נציגות הדיירים",
                    cells: { baalut: "בוחר ויכול להיבחר", yorshim: "לא כבעל דירה. אפשר ללוות את ההורה לאסיפה" },
                  },
                  {
                    label: "קבלת תמורה",
                    cells: { baalut: "לפי ההסכם שלו", yorshim: "רק אחרי הפטירה, אם הוא יורש" },
                  },
                  {
                    label: "מס",
                    cells: { baalut: "נבדק לפי התנאים שלו", yorshim: "אם ההורה נפטר לפני יום המכירה, נבדק לפי התנאים של היורש" },
                  },
                  {
                    label: "ערבויות",
                    cells: { baalut: "נרשמות לטובתו", yorshim: "צריך לכתוב בהסכם איך היורשים מממשים אותן" },
                  },
                  {
                    label: "זכויות לפי גיל",
                    cells: { baalut: "נבדקות לפי הגיל שלו", yorshim: "הגיל של מי שעתיד לרשת לא משנה" },
                  },
                  {
                    label: "מכירת הדירה",
                    cells: { baalut: "מחליט ומוכר", yorshim: "אין דירה למכור. לפני כל התחייבות מתייעצים עם עו״ד" },
                  },
                  {
                    label: "ההחלטות בפרויקט",
                    cells: { baalut: "שלו", yorshim: "יכול לייעץ, לא להחליט" },
                  },
                ]}
                footnote="אחרי הפטירה היורשים עוברים לעמודה של בעל הדירה, אבל המס והזכויות לפי גיל נבדקים מחדש."
              />
            </div>
            <SourceNote sources={[SOURCES.renewalGuide, PAPER_SENIORS]} className="mt-4" />
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="moresh-bemamerech" title="כשהמוריש נפטר במהלך הפרויקט">
              <p>
                מה שקובע הוא השלב. בררו מתי נחתם ההסכם, מתי היה ״יום המכירה״ לצורך מס, ומתי הבניין נהרס
                או ייהרס. שלושת התאריכים האלה עונים על רוב השאלות.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">לפני חתימת ההסכם:</strong> היורשים הם
                שמחליטים אם לחתום. הם רשאים לקרוא את ההסכם מההתחלה, לשאול ולנהל משא ומתן, גם אם ההורה
                אמר בעל פה שהוא מסכים.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">אחרי החתימה, לפני יום המכירה:</strong>{" "}
                לעניין מס רואים ביורש מי שירש את הדירה הישנה, והוא החייב במס כשמגיע יום המכירה. אם
                ההורה בחר תמורה מיוחדת בגלל הגיל, הטבות המס נבדקות לפי התנאים של היורשים.
              </p>
              <p>
                <strong className="text-[var(--color-primary)]">אחרי יום המכירה, לפני המסירה:</strong>{" "}
                היורש ירש את הזכות לקבל את הדירה החדשה. לפי נייר עמדה 3/2026, ירושה כזאת אחרי 18.11.2021
                נחשבת ירושה של דירת מגורים, גם אם הבניין כבר נהרס. הטבלה המלאה והתנאים נמצאים בעמוד{" "}
                <TextLink href="/pinui-binui/yorshim">זכויות ומס ליורשים בפינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[PAPER_SALE, PAPER_SENIORS]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="zechuyot-gil-yorshim" title="זכויות גיל ויורשים: ההגנה הכפולה">
              <p>
                מגיל 70 היזם חייב להציע חלופה אחת לפחות מלבד דירת התמורה. מגיל 75 הוא חייב להציע בחירה
                בין בית הורים, דירה חלופית וכסף לרכישת דירה. הגיל נבדק ביום שנחתמה העסקה הראשונה
                בבניין, ובעל הדירה צריך לגור בה שנתיים לפחות.
              </p>
              <p>
                ומה קורה אם בעל הדירה נפטר? לפי חוות דעת של המשנה ליועצת המשפטית לממשלה מ-14.12.2025,
                אם ההסכם לא קובע אחרת, הזכות לתמורה המיוחדת היא חלק מהעיזבון ועוברת ליורשים. מעבר לבית
                הורים הוא זכות אישית, והוא לא עובר. חוות הדעת לא עוסקת במס.
              </p>
              <p>
                על המס יש נייר עמדה נפרד של רשות המסים, 10/2026. לכן ההגנה כפולה: מה שכתוב בהסכם, ומה
                שהיורשים זכאים לו בעצמם לפי חוק המס. את החלופות לפי גיל תמצאו בעמוד{" "}
                <TextLink href="/pinui-binui/kshishim">זכויות קשישים בפינוי בינוי</TextLink>.
              </p>
              <SourceNote sources={[SOURCES.pinuiLawText, PAPER_SENIORS]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="ma-le-agen" title="מה לעגן בהסכם להגנת יורשים">
              <p>
                ארבעה סעיפים שכדאי לבקש לפני שההורה חותם. קראו אותם יחד, כדי שגם הילדים יידעו מה סוכם:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מה עובר ליורשים.</strong> דירת התמורה,
                  החניה, המחסן, שכר הדירה בזמן הבנייה והפיצוי על איחור. בקשו רשימה, ולא רק את המילים
                  ״כל הזכויות״.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">תמורה לפי גיל.</strong> אם ההורה בחר
                  חלופה בגלל הגיל, כתבו מה היורשים מקבלים אם הוא נפטר לפני שקיבל אותה. הסעיף הזה חשוב
                  במיוחד כשנבחר מעבר לבית הורים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">התקופה שעד הצו.</strong> מי מקבל את
                  שכר הדירה ואת ההודעות מהיזם עד שיש צו ירושה, ומי מדבר בשם המשפחה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ערבויות.</strong> בקשו לראות את נוסח
                  הערבות, ובדקו אילו מסמכים היורשים צריכים להביא כדי לממש אותה.
                </li>
              </ol>
              <p>
                מידע רשמי על צו ירושה, על צוואה ועל רישום בטאבו יש באתר{" "}
                <TextLink href={ESTATES.href}>כל-זכות</TextLink>, ובו גם פרטי הקשר של הרשם לענייני
                ירושה.
              </p>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="machloket-yorshim" title="מחלוקת בין יורשים: איך מתמודדים">
              <p>
                כשיש כמה יורשים, כדאי לשבת יחד לפני שמישהו חותם. שלושה מצבים, ומה אפשר לעשות בכל אחד:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">חלק רוצים להמשיך וחלק רוצים כסף.</strong>{" "}
                  אח אחד יכול לקנות את החלק של האחרים. שימו לב למס: החוק לא רואה בחלוקה הראשונה של
                  העיזבון מכירה, אבל תשלום בכסף שלא בא מהעיזבון נחשב כאילו החלק הזה נמכר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לא מרוצים מההסכם שההורה חתם.</strong>{" "}
                  שינוי דורש הסכמה של היזם. כתבו מה חסר, למשל ערבות או מועד, ובקשו תוספת להסכם. בקשה
                  אחת מכל היורשים ברורה יותר מכמה מכתבים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לא ברור מי יורש כמה.</strong> אם אין
                  צוואה ונשארו בן זוג וילדים, חצי מהחלק של ההורה בדירה עובר לבן הזוג, וחצי מתחלק בין
                  הילדים. אם נשארו שלושה ילדים בלי בן זוג, כל אחד מקבל שליש. אם הצוואה לא ברורה, פונים לעורך דין שעוסק
                  בירושות.
                </li>
              </ul>
              <SourceNote sources={[INHERITANCE_LAW, LEGAL_HEIRS, TAX_LAW]} />
              <p>
                עורך דין שעוסק בירושות ועורך דין מקרקעין בודקים דברים שונים. מומלץ להתייעץ עם שניהם
                לפני שחותמים על הסכם בין היורשים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "כל-זכות: צוואות, ירושות ועזבונות",
          url: ESTATES.href,
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              ירשתם דירה במתחם פינוי בינוי? בדקו את הזכויות.
            </h2>
            <RevenueNote className="mb-6"
              lead="אנחנו עוברים עם היורשים על ההסכם ועל מה שנרשם בטאבו."
            />
          </div>
          <InlineLeadForm
            title="זכויות יורשים: בואו נדבר"
            subtitle="שם וטלפון. נשאל מי רשום בטאבו, מה כתוב בהסכם ובאיזה שלב הפרויקט."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/yorshim"
        targets={["pinui-binui-yorshim", "pinui-binui-kshishim", "pinui-binui"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על בעלות וזכות יורשים"
        tone="soft"
        includeSchema
      />
    </>
  );
}
