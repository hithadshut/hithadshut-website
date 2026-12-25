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
import TrustBlock from "@/components/TrustBlock";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import WithRail from "@/components/WithRail";

const PATH = "/madrichim/eravut-bankait-vs-chok-mehor";
const TITLE = "ערבות בנקאית מול ערבות חוק מכר: ההבדל הקריטי";
const DESCRIPTION =
  "ערבות חוק מכר כתובה בנוסח שקבוע בתקנות. ערבות בנקאית אחרת שווה רק מה שכתוב בה. מתי כל אחת משלמת בפינוי בינוי, ומה בודקים לפני שחותמים.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

const CHECKED = "נבדק 25.12.2026";
const LAW = {
  name: "חוק המכר (דירות) (הבטחת השקעות של רוכשי דירות), תשל״ה-1974, נבו",
  href: "https://www.nevo.co.il/law_html/law00/70330.htm",
  date: CHECKED,
};
const FORM = {
  name: "נוסח הערבות שבתקנות, נבו",
  href: "https://www.nevo.co.il/lawattachments/60772fc78c9593c4c0ac7bee/95d957e1-c698-4148-8313-a06bb401a0f0.doc",
  date: CHECKED,
};
const COMMISSIONER = {
  name: "הבהרות ממונה חוק המכר, משרד הבינוי והשיכון",
  href: "https://www.gov.il/BlobFolder/policy/memune_chok_hamecher_24072017/he/documents_chok_hamecher_hagana_al_rochshey_dirot_havharot.pdf",
  date: "24.7.2017",
};
const GUIDE = {
  name: "מדריך להסכם פינוי בינוי, הרשות הממשלתית להתחדשות עירונית",
  href: "https://www.gov.il/BlobFolder/reports/madrich-leheskem-pinuy-binuy/he/hithadshut_ironit_documents_madrich_heskem_pinuy_binuy.pdf",
  date: CHECKED,
};
const SAMPLE = {
  name: "הסכם פינוי בינוי לדוגמה, הרשות הממשלתית להתחדשות עירונית",
  href: "https://www.gov.il/BlobFolder/generalpage/heskem-pinuy-binuy-ledugma/he/hithadshut_ironit_documents_heskem_pinuy_binuy_ledugma.docx",
  date: CHECKED,
};
const POSITION = {
  name: "נייר עמדה של ממונה חוק המכר והרשות הממשלתית להתחדשות עירונית",
  href: "https://www.gov.il/BlobFolder/policy/neyar-emda-23042020/he/documents_chok_hamecher_neyar_emda_23042020.pdf",
  date: "23.4.2020",
};

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל המהותי בין שתי הערבויות?",
    a: "ערבות חוק מכר ניתנת לפי חוק המכר (דירות) (הבטחת השקעות של רוכשי דירות), והנוסח שלה קבוע בתקנות. היא נועדה למקרה שהיזם לא יכול להעביר לכם את הדירה, למשל בגלל צו פירוק. ערבות בנקאית אחרת מגינה על התחייבות אחת של היזם, כמו שכר הדירה, ורק לפי מה שכתוב בה. לכן בראשונה בודקים שהנוסח לא שונה, ובשנייה קוראים כל מילה.",
  },
  {
    q: "מתי כל ערבות חלה?",
    a: "ממונה חוק המכר הבהיר שבפרויקט של הריסה ובנייה מחדש, שבו בעלי הדירות מוכרים ליזם את כל הזכויות, חוק המכר חל גם עליהם. ערבות או פוליסה לפי החוק נקבעות לפי שווי הדירה החדשה. ערבות לשכר הדירה לא באה מהחוק הזה. היא קיימת רק אם כתבתם אותה בהסכם, ולכן צריך לדרוש אותה לפני החתימה.",
  },
  {
    q: "האם ערבות חוק מכר מספיקה לבדה?",
    a: "לא. היא מגינה על שווי הדירה החדשה, ולא על שכר הדירה בזמן הבנייה. המדריך של הרשות הממשלתית להתחדשות עירונית מונה לצידה ערבות שכירות, ערבות רישום, וערבות מיסים במקרה שאין פטור ממיסים. כל אחת מכסה סיכון אחר. בקשו מעורך הדין שלכם טבלה קצרה: איזו ערבות תקבלו, על איזה סכום, מתי ועד מתי.",
  },
  {
    q: "מי מנפיק את הערבויות?",
    a: "החוק מאפשר ערבות מבנק, ערבות מגוף אחר שיש לו רישיון מתאים ועומד בדרישות של הרשות שמפקחת עליו, או פוליסת ביטוח של מבטח שאושר לכך. בפינוי בינוי מי שמנפיק הוא בדרך כלל הגוף שמממן את הפרויקט, כך כתוב במדריך של הרשות הממשלתית. בקשו את שם המנפיק כבר בשלב ההצעות, ובדקו מולו ישירות שהערבות אכן הוצאה.",
  },
  {
    q: "מי משלם על הערבויות?",
    a: "לפי סעיף 3א לחוק המכר (הבטחת השקעות), ההוצאות על הבטחת הכספים חלות על המוכר, כלומר על היזם, אבל אפשר לקבוע אחרת בחוזה. ההסכם לדוגמה של הרשות הממשלתית מטיל על היזם את כל ההוצאות של הוצאת הערבויות. ודאו שכך כתוב גם אצלכם, במשפט אחד ברור, ושאין בנספחים סעיף שמחזיר חלק מהעלות אליכם. אם מצאתם סעיף כזה, העבירו אותו לעורך הדין.",
  },
  {
    q: "מה ההבדל במימוש?",
    a: "בערבות חוק מכר הבנק משלם בתוך 60 ימים מהדרישה הראשונה בכתב, אבל רק אם צירפתם את המסמכים. בדרך כלל זה פסק דין או החלטה שמראים שהתקיימה אחת העילות. אם אי אפשר בכלל למסור את הדירה, מספיק שהבנק הודיע בכתב שהשתכנע בכך. ערבות לשכר דירה אפשר לנסח כך שהבנק ישלם מיד עם הדרישה, בלי הליך משפטי.",
  },
  {
    q: "מה אם הערבות אינה אוטונומית?",
    a: "ערבות אוטונומית היא ערבות שהבנק משלם כשמציגים אותה, בלי הליך משפטי. אם הערבות לשכר הדירה לא כזאת, אתם עלולים לשלם לבעל הבית מהכיס בזמן שאתם מוכיחים את המקרה. המדריך של הרשות הממשלתית ממליץ לדרוש לשכר הדירה ערבות אוטונומית. בערבות חוק מכר המצב שונה: תנאי המימוש שלה כתובים בנוסח שבתקנות.",
  },
  {
    q: "מה לבדוק בערבויות לפני חתימה?",
    a: "שש בדיקות: מי מנפיק, איזה סוג ערבות, על איזה סכום ומי קבע אותו, אילו מסמכים צריך כדי לקבל את הכסף, עד מתי הערבות בתוקף, ומתי היא נמסרת לעורך הדין שלכם. אם אחת התשובות חסרה, בקשו אותה בכתב לפני שחותמים. את הנוסח עצמו צריך לקרוא עורך דין מקרקעין שמייצג רק את הדיירים.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="ערבות בנקאית מול ערבות חוק מכר: ההבדל ולמה זה קריטי"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "ערבות בנקאית מול חוק מכר", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · ערבויות"
        title="ערבות בנקאית מול ערבות חוק מכר: ההבדל ולמה זה קריטי"
        subtitle="מה כל ערבות מבטיחה, מתי הבנק משלם, ומה בודקים לפני שחותמים על הסכם פינוי בינוי."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "ערבויות: ההבדל", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/eravut-bankait-vs-chok-mehor">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                ערבות חוק מכר מגינה על שווי הדירה החדשה, והנוסח שלה קבוע בתקנות. ערבות בנקאית רגילה מגינה על התחייבות אחת של היזם, למשל שכר הדירה, ורק לפי מה שכתוב בה. בפינוי בינוי צריך את שתיהן, כי כל אחת עונה על שאלה אחרת: מה קורה אם אין דירה, ומה קורה אם שכר הדירה לא מגיע. כאן תמצאו השוואה, הסבר על תנאי המימוש ורשימת בדיקה. התמונה המלאה, עם כל סוגי הערבויות, נמצאת בעמוד{" "}
                <TextLink href="/pinui-binui/eravut">ערבויות בפינוי בינוי</TextLink>.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="hevdel-mehoti" title="ההבדל המהותי">
              <p>
                לפי <TextLink href={LAW.href}>חוק המכר (הבטחת השקעות)</TextLink>, יזם לא יכול לקבל מקונה יותר מ-7% ממחיר הדירה בלי להבטיח את הכסף. ערבות בנקאית היא אחת הדרכים לעשות זאת. היא נועדה למקרה שהיזם לא יכול להעביר לכם את הדירה בגלל עיקול, הקפאת הליכים, פירוק או כינוס נכסים, או כשאי אפשר בכלל למסור אותה.
              </p>
              <p>
                ערבות בנקאית רגילה היא מסמך שבו הבנק מתחייב לשלם סכום מסוים אם קרה מה שכתוב בו. אין לה נוסח אחד. שתי ערבויות על אותו סכום יכולות להיות שונות לגמרי: אחת משלמת מיד עם הדרישה, ואחרת רק אחרי הליך ארוך.
              </p>
              <p>
                מכאן יוצאת הבדיקה. בערבות חוק מכר משווים את המסמך לנוסח שבתקנות ומחפשים מה שונה. בערבות רגילה קוראים את התנאים אחד אחד, כי אין נוסח ברירת מחדל שישלים את מה שחסר.
              </p>
              <SourceNote sources={[LAW, FORM]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="hashvaa" title="השוואה מפורטת">
              <p>
                הטבלה משווה את שתי הערבויות ב-7 נקודות. בעמודה של ערבות חוק מכר כתוב מה שמופיע בחוק ובתקנות. בעמודה השנייה כתוב מה לבקש, כי שם הכול תלוי בהסכם.
              </p>
            </ContentSection>

            <div className="mt-8 max-w-5xl">
              <ComparisonTable
                caption="ערבות חוק מכר לעומת ערבות בנקאית רגילה"
                columns={[
                  { key: "chok", header: "ערבות חוק מכר" },
                  { key: "rgila", header: "ערבות בנקאית רגילה" },
                ]}
                rows={[
                  {
                    label: "מאיפה היא באה",
                    cells: {
                      chok: "חוק המכר (הבטחת השקעות) והנוסח שבתקנות",
                      rgila: "ההסכם שלכם עם היזם",
                    },
                  },
                  {
                    label: "על מה היא מגינה",
                    cells: {
                      chok: "שווי הדירה החדשה",
                      rgila: "התחייבות אחת, למשל שכר הדירה",
                    },
                  },
                  {
                    label: "מי יכול לתת אותה",
                    cells: {
                      chok: "בנק, או גוף אחר עם רישיון מתאים. אפשר גם פוליסת ביטוח",
                      rgila: "מי שהוסכם עליו. כתבו את שמו בהסכם",
                    },
                  },
                  {
                    label: "מתי משלמים",
                    cells: {
                      chok: "כשהתקיימה עילה שבנוסח, ובדרך כלל עם פסק דין או החלטה",
                      rgila: "לפי הנוסח. לשכר דירה מבקשים תשלום מיד עם הדרישה",
                    },
                  },
                  {
                    label: "תוך כמה זמן",
                    cells: {
                      chok: "60 ימים מהדרישה הראשונה בכתב",
                      rgila: "לפי הנוסח. בהסכם לדוגמה, עד 7 ימים",
                    },
                  },
                  {
                    label: "עד מתי",
                    cells: {
                      chok: "עד סוף הבנייה והמסירה, וגם רישום או הערת אזהרה לטובתכם",
                      rgila: "לפי הנוסח. לשכר דירה דורשים עד המסירה",
                    },
                  },
                  {
                    label: "העברה לאדם אחר",
                    cells: {
                      chok: "רק בהסכמת הבנק מראש ובכתב",
                      rgila: "לפי הנוסח",
                    },
                  },
                ]}
                footnote="לפי חוק המכר (הבטחת השקעות), נוסח הערבות שבתקנות וההסכם לדוגמה של הרשות הממשלתית להתחדשות עירונית. בקרקע של רשות מקרקעי ישראל יש תנאי סיום אחר."
              />
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="metay-chok" title="מתי ערבות חוק מכר חלה">
              <p>
                התשובה תלויה בסוג הפרויקט, ובשאלה אם אתם מוכרים ליזם את כל הזכויות בדירה הישנה:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">קניית דירה חדשה מיזם.</strong> מעל 7% ממחיר הדירה היזם חייב להבטיח את הכסף באחת הדרכים שבחוק: ערבות, פוליסת ביטוח, משכנתה ראשונה לטובתכם, הערת אזהרה או העברת הבעלות.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">פינוי בינוי.</strong> <TextLink href={COMMISSIONER.href}>ממונה חוק המכר הבהיר</TextLink> שהחוק חל גם על בעלי הדירות הקיימות, כשהם מוכרים ליזם את כל הזכויות והבניין נהרס ונבנה מחדש. ערבות או פוליסה נקבעות לפי שווי הדירה החדשה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הריסה ובנייה של בניין יחיד.</strong> אותה הבהרה מדברת על כל פרויקט של הריסה ובנייה מחדש, ומזכירה גם את תמ״א 38/2, שפקעה בינתיים. חלופת שקד לא מוזכרת בה בשמה. שאלו את עורך הדין איך הדברים חלים עליכם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">חיזוק בלי הריסה.</strong> בפרויקטים של תמ״א 38/1 קיבלו לפעמים ערבות ביצוע. <TextLink href={POSITION.href}>נייר עמדה משנת 2020</TextLink> מדגיש שזאת לא ערבות חוק מכר, אלא ערבות לכך שהעבודות ייעשו לפי החוזה.
                </li>
              </ul>
              <p>
                שימו לב לפרט אחד: החוק מאפשר ליזם לבחור בין כמה בטוחות. לכן לא מספיק לכתוב בהסכם ״בטוחה לפי חוק המכר״. כתבו במפורש שתקבלו ערבות או פוליסת ביטוח על שווי הדירה החדשה.
              </p>
              <SourceNote sources={[LAW, COMMISSIONER, POSITION]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="metay-rgila" title="מתי ערבות בנקאית רגילה נדרשת">
              <p>
                ערבות חוק מכר לא מכסה הכול. <TextLink href={GUIDE.href}>המדריך של הרשות הממשלתית להתחדשות עירונית</TextLink> מונה לצידה עוד שלוש ערבויות:
              </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">ערבות שכירות.</strong> מבטיחה שהיזם ישלם את שכר הדירה גם אם הבנייה מתארכת או שהוא נקלע לקשיים. היא נשארת בתוקף עד שהדירה החדשה נמסרת לכם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ערבות מיסים.</strong> רלוונטית כשהמתחם לא הוכרז ואין פטור ממיסים. היא מבטיחה שהמס על העסקה ישולם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ערבות רישום.</strong> מבטיחה שהיזם ירשום את הבית המשותף החדש ואת הזכויות שלכם בטאבו. היא מופקדת אצל עורך הדין שלכם במסירה, כשמחזירים ליזם את שתי הערבויות הראשונות.
                </li>
              </ul>
              <p>
                פיצוי על איחור לא מופיע ברשימה הזאת. אם סיכמתם עם היזם על פיצוי, שאלו גם מה מבטיח שהוא ישולם, ובקשו לכתוב את זה בהסכם.
              </p>
              <SourceNote sources={[GUIDE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="autonomi" title="ערבות אוטונומית: למה זה קריטי">
              <p>
                ערבות אוטונומית היא ערבות שהבנק משלם כשמציגים אותה, בלי הליך משפטי. המדריך של הרשות הממשלתית ממליץ לדרוש ערבות כזאת לשכר הדירה. הסיבה פשוטה: בעל הדירה ששכרתם לא יחכה עד שתסיימו להתווכח עם היזם. בהסכם לדוגמה של הרשות הבנק צריך לשלם בתוך 7 ימים מהדרישה.
              </p>
              <p>
                בערבות חוק מכר זה עובד אחרת. לפי <TextLink href={FORM.href}>הנוסח שבתקנות</TextLink>, הבנק משלם בתוך 60 ימים מהדרישה הראשונה בכתב, ולדרישה מצרפים פסק דין או החלטה שמראים שהתקיימה אחת העילות. צו פירוק, למשל, הוא עילה. ביטול של החוזה לבדו לא מספיק.
              </p>
              <p>
                יש חריג אחד לטובתכם: כשאי אפשר בכלל למסור את הדירה, והבנק הודיע לכם בכתב שהשתכנע בכך, לא צריך פסק דין. ועוד דבר שכדאי לדעת מראש: מי שמקבל את הכסף מוותר על הזכויות שלו בדירה. לכן מימוש הערבות הוא צעד שעושים רק עם עורך דין.
              </p>
              <SourceNote sources={[FORM, GUIDE, SAMPLE]} />
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="cheklist" title="רשימת בדיקה לפני חתימה">
              <p>
                שמונה דברים לבדוק בכל ערבות לפני שחותמים על ההסכם:
              </p>
              <ol className="mt-4 space-y-3 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">סוג הערבות.</strong> חוק מכר, שכירות, מיסים או רישום. ליד כל אחת כתבו מה היא מכסה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי מנפיק.</strong> שם מלא של הבנק או חברת הביטוח. כשהערבות מגיעה, פנו למנפיק ובקשו אישור שהוא הוציא אותה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הנוסח.</strong> בערבות חוק מכר משווים לנוסח שבתקנות. בערבות לשכר דירה מחפשים תשלום מיד עם הדרישה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הסכום.</strong> בערבות חוק מכר, שווי הדירה החדשה לפי שמאי. בערבות לשכר דירה, כמה חודשים היא מכסה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">הצמדה.</strong> לאיזה מדד הסכום צמוד ומאיזה תאריך. בלי תשובה ברורה הסכום נשחק לאורך השנים.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">תוקף.</strong> עד המסירה, ולא עד תאריך קבוע שיכול לעבור לפני שהבניין מוכן.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מועד המסירה לידיכם.</strong> ערבות חוק המכר וערבות השכירות צריכות להיות אצל עורך הדין שלכם לפני שמפנים את הדירה.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">ירושה ומכירה.</strong> מה קורה לערבות אם בעל הדירה נפטר או מוכר. בערבות חוק מכר ההעברה דורשת הסכמה של הבנק.
                </li>
              </ol>
              <p>
                את הבדיקה של היזם עצמו, ולא רק של הערבות, תמצאו בעמוד <TextLink href="/pinui-binui/yazam">איך בוחרים יזם פינוי בינוי</TextLink>. את הנוסח המשפטי צריך לקרוא עורך דין מקרקעין שמייצג רק את הדיירים.
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{ label: LAW.name, url: LAW.href }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              ההצעה כוללת ערבויות? בדקו את הנוסח לפני חתימה.
            </h2>
            <RevenueNote className="mb-6"
              lead="אנחנו עוברים איתכם על הערבויות ומראים מה כתוב בהן ומה חסר."
            />
          </div>
          <InlineLeadForm
            title="ערבויות בפינוי בינוי: בואו נדבר"
            subtitle="השאירו שם וטלפון. נעבור על נוסח הערבויות בהסכם שלכם."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/eravut-hevdel"
        targets={["pinui-binui-eravut", "pinui-binui", "pinui-binui-temurot"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על סוגי ערבויות"
        tone="soft"
        includeSchema
      />
    </>
  );
}
