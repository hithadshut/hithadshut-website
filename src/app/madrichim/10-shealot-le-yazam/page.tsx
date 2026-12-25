import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import FAQ from "@/components/FAQ";
import RevenueNote from "@/components/RevenueNote";
import InlineLeadForm from "@/components/InlineLeadForm";
import RelatedLinks from "@/components/RelatedLinks";
import SchemaArticle from "@/components/schema/article";
import SchemaBreadcrumb from "@/components/schema/breadcrumb";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import Reveal from "@/components/Reveal";
import { buildMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import WithRail from "@/components/WithRail";
import TextLink from "@/components/TextLink";

const PATH = "/madrichim/10-shealot-le-yazam";
const TITLE = "10 שאלות שכל דייר חייב לשאול יזם פינוי בינוי";
const DESCRIPTION =
  "10 שאלות לשאול יזם פינוי בינוי לפני חתימה: ניסיון, ליווי בנקאי, ערבויות, מועדים, איחור וזכויות מגיל 70. מה לבקש בכתב, ומתי כדאי לעצור ולבדוק.";
const PUBLISHED_DATE = "2026-05-04";
const MODIFIED_DATE = "2026-12-25";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

const faqs = [
  {
    q: "מה ההבדל בין שאלות בסיסיות לשאלות מעמיקות ליזם?",
    a: "שאלה בסיסית מבקשת נתון: איזו דירה אקבל, מתי המסירה, מי הבנק. שאלה מעמיקה בודקת מה קורה כשמשהו משתבש: מי משלם שכר דירה אם המסירה מתאחרת, מה הערבות מכסה אם היזם נעצר, ומה קורה אם העירייה מאשרת פחות דירות. צריך את שני הסוגים. לפי הערכת שוק התהליך לוקח 7 עד 12 שנים, ולכן כדאי לסכם מראש גם את המצבים הפחות נעימים.",
  },
  {
    q: "מה לעשות אם היזם מסרב לענות?",
    a: "כתבו לו את השאלה שוב, ובקשו תשובה עד תאריך מסוים. לפעמים חסר מסמך, ולפעמים השאלה לא הייתה ברורה. אם גם אז אין תשובה, רשמו ליד השאלה ״לא נענה״ והעבירו את הרשימה לעורך הדין של הדיירים. אל תחתמו כל עוד שאלה על ערבות, על מימון או על מועדים נשארה פתוחה, ובקשו הצעה גם מיזם נוסף.",
  },
  {
    q: "כמה זמן לוקח לקבל תשובות מספיקות?",
    a: "אין זמן קבוע, ולכן קבעו אתם מועד. שלחו את עשר השאלות לכל היזמים באותו יום, וכתבו עד מתי אתם מבקשים תשובה. השאירו לעורך הדין ולשמאי שלכם זמן לקרוא את המסמכים לפני הפגישה הבאה. אם היזם צריך עוד זמן לשאלה מסוימת, בקשו שיכתוב מתי התשובה תגיע. עד שהתשובות החשובות אצלכם בכתב, לא חותמים.",
  },
  {
    q: "האם השאלות חלות גם על חלופת שקד?",
    a: "רובן כן. ניסיון, מימון, ערבויות, מועדים ואיחור חשובים גם בבניין בודד. ההבדל הוא במה שמאשרים: פינוי בינוי דורש מתחם של 24 דירות קיימות לפחות, ובחלופת שקד הוועדה המקומית מאשרת תוכנית למגרש אחד. לכן בבניין בודד הוסיפו שאלה: מה המדיניות של העירייה לבניין כמו שלנו. תמ״א 38 פקעה, ואי אפשר להגיש בה בקשות חדשות.",
  },
  {
    q: "האם כדאי לכתוב את השאלות לפני הפגישה?",
    a: "כן. דף כתוב שומר על הסדר בפגישה, ומאפשר להשוות בין יזמים שורה מול שורה. שלחו אותו כמה ימים מראש, כדי שהיזם יביא מסמכים ולא רק הסברים. בפגישה אדם אחד שואל ואדם אחר רושם. אחר כך שלחו ליזם את מה שרשמתם, ובקשו שיאשר או יתקן בכתב. כך נשאר לכם מסמך שאפשר להעביר לעורך הדין.",
  },
  {
    q: "מי צריך להיות נוכח בפגישה עם היזם?",
    a: "נציגות הדיירים, בדרך כלל 3 עד 5 אנשים, ורצוי גם עורך הדין שמייצג רק את הדיירים. כשמדברים על תמורה ועל רווח, כדאי לצרף את השמאי שלכם. אם היזם מבקש לפגוש דייר אחד לבד, בקשו סיכום כתוב שנשלח לכולם. הנציגות אוספת מידע וממליצה. כל בעל דירה מחליט וחותם בעצמו, אלא אם נתן לה ייפוי כוח.",
  },
  {
    q: "היזם ענה על כל השאלות. אפשר לחתום?",
    a: "עוד לא. קודם בודקים שהתשובות נכונות: מצב החברה ברשות התאגידים, בניין שכבר נמסר ושיחה עם דיירים שגרים בו. אחר כך מוודאים שכל תשובה חשובה מופיעה בהסכם עצמו. כדאי להשוות שלוש הצעות לפחות, על אותו דף דרישות. לפני החתימה מומלץ להתייעץ עם עו״ד מקרקעין שמייצג רק את הדיירים, ועם שמאי שבודק את התמורה.",
  },
  {
    q: "מה לעשות אם היזם לוחץ לחתום מהר?",
    a: "לא לחתום באותו יום. בקשו את ההסכם המלא עם הנספחים, ואת הסיבה למועד בכתב. אם אומרים לכם ששאר השכנים כבר חתמו, בקשו טבלת חתימות לפי בניין ולפי דירה. אין חוק שמחייב לחתום. גם כשיש רוב שמאפשר לתבוע מי שמסרב, בית המשפט הוא שבודק אם הסירוב סביר. זמן לקריאה עם עורך דין הוא בקשה רגילה.",
  },
];

export default function Page() {
  return (
    <>
      <SchemaArticle
        headline="10 שאלות שכל דייר חייב לשאול יזם פינוי בינוי"
        description={DESCRIPTION}
        canonical={PATH}
        datePublished={`${PUBLISHED_DATE}T00:00:00+03:00`}
        dateModified={`${MODIFIED_DATE}T00:00:00+03:00`}
        lastReviewedDate={`${MODIFIED_DATE}T00:00:00+03:00`}
      />
      <SchemaBreadcrumb
        items={[
          { name: "מדריכים", url: "/madrichim" },
          { name: "10 שאלות ליזם", url: PATH },
        ]}
      />

      <PageHero
        eyebrow="מדריך · בחירת יזם"
        title="10 שאלות שכל דייר חייב לשאול יזם פינוי בינוי"
        subtitle="מה לשאול לפני החתימה, איזה מסמך לבקש עם כל תשובה, ומתי כדאי לעצור ולבדוק."
        crumbs={[
          { name: "מדריכים", href: "/madrichim" },
          { name: "10 שאלות ליזם", href: PATH },
        ]}
      />

      <WithRail path="/madrichim/10-shealot-le-yazam">
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-5">
                <Byline author="hithadshut-team" dateModified={MODIFIED_DATE} />
              </div>
              <p className="text-base text-[var(--color-ink)] leading-8">
                לפני שחותמים עם יזם פינוי בינוי בודקים שלושה דברים: מה הוא כבר מסר, מי מממן אותו ואיזו
                ערבות הוא נותן. עשר השאלות כאן מתאימות לפגישה הראשונה, ובכל אחת כתוב מה לבקש ומה
                מצדיק בדיקה נוספת. שלחו אותן מראש ובקשו תשובות בכתב. אם אתם כבר משווים בין כמה יזמים,
                יש רשימה של 12 שאלות וטבלת השוואה במדריך על{" "}
                <Link
                  href="/pinui-binui/yazam"
                  className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                >
                  איך בוחרים יזם פינוי בינוי
                </Link>
                . רוב השאלות מתאימות גם לבניין בודד בחלופת שקד.
              </p>
            </div>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="shealot-1-3" title="שאלות 1 עד 3: ניסיון והוכחות">
              <ol className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">כמה פרויקטי פינוי בינוי השלמתם בעבר?</strong>
                  <p className="mt-2 leading-7">
                    בקשו כתובות של בניינים שכבר גרים בהם, ופרטי קשר של נציגות מאחד מהם. פרויקט בתכנון הוא לא ניסיון במסירה. אם היזם מדבר על &ldquo;ניסיון בבנייה&rdquo;, שאלו מה מזה היה פינוי בינוי, עם דיירים שיצאו מהבית וחזרו לדירה חדשה. דברו עם שני דיירים שגרו שם לפני ההריסה, ושאלו מתי הובטח המפתח ומתי הוא הגיע.
                  </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מי המוסדות הפיננסיים שמלווים את הפרויקטים שלכם?</strong>
                  <p className="mt-2 leading-7">
                    בקשו שם של בנק או של חברת ביטוח, ומכתב עדכני ממנו, על הפרויקט שלכם או על פרויקט דומה. &ldquo;יש לנו מימון&rdquo; היא לא תשובה. שאלו גם מה הגוף המלווה דורש לפני שהוא נותן ליווי, ומה קורה להסכם אם הליווי לא מתקבל. לפי הערכת שוק התהליך נמשך 7 עד 12 שנים, ולכן בקשו מכתב מעודכן גם בהמשך הדרך.
                  </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">האם החברה שלכם רשומה כדין?</strong>
                  <p className="mt-2 leading-7">
                    בקשו את מספר החברה ואת שמות בעלי המניות, וחפשו אותה ב
                    <a
                      href="https://ica.justice.gov.il/GenericCorporarionInfo/SearchCorporation?unit=8"
                      target="_blank"
                      rel="noopener nofollow"
                      className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                    >
                      אתר רשות התאגידים
                    </a>
                    . בדקו שהיא פעילה, מתי הוקמה והאם יש עליה שעבודים. ודאו שזו אותה חברה שחותמת על ההסכם. אם היא הוקמה רק בשביל הפרויקט שלכם, דרשו ערבות מחברת האם.
                  </p>
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="shealot-4-6" title="שאלות 4 עד 6: ערבויות ומימון">
              <ol start={4} className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">אילו ערבויות תספקו, ואיזה בנק או חברת ביטוח מנפיקים אותן?</strong>
                  <p className="mt-2 leading-7">
                    בקשו שתי ערבויות: אחת על שווי הדירה החדשה, לפי סכום ששמאי קבע, ואחת לשכר הדירה. הערבות על הדירה צריכה להיות אצל עורך הדין שלכם לפני הפינוי, ולהישאר בתוקף עד שהדירה נמסרה לכם, וגם נרשמה על שמכם או שנרשמה לטובתכם הערת אזהרה. בקשו לראות את הנוסח כבר עכשיו. ערבות אישית של בעלי החברה לא מחליפה ערבות של בנק או של חברת ביטוח. החוק מונה היעדר ערבויות מתאימות בין הסיבות הסבירות לסרב. הסוגים מוסברים במדריך על{" "}
                    <Link
                      href="/pinui-binui/eravut"
                      className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                    >
                      ערבויות בפינוי בינוי
                    </Link>
                    .
                  </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה הרווח הצפוי שלכם מהפרויקט?</strong>
                  <p className="mt-2 leading-7">
                    בקשו את הדוח הכלכלי, והעבירו אותו לשמאי של הדיירים. אם הרווח נמוך מדי, הבנק לא ייתן ליווי והפרויקט ייעצר אחרי שכבר חתמתם. אם הוא גבוה מאוד, יש ממה לשפר את התמורה. אל תשפטו לפי אחוז אחד. שאלו את השמאי על אילו מחירי מכירה ועל איזו עלות בנייה החישוב נשען.
                  </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה התוכנית שלכם אם הפרויקט נתקע?</strong>
                  <p className="mt-2 leading-7">
                    בקשו תשובה לשלושה מצבים: התוכנית לא מאושרת, העבודות נעצרות אחרי ההריסה, או שיזם אחר רוצה להיכנס במקום היזם שבחרתם. בכל מצב שאלו מי משלם את שכר הדירה, מה הערבות מכסה ומי מחליט. דרשו שהעברה של ההסכם ליזם אחר תהיה רק בהסכמת הדיירים בכתב, ועם אותן ערבויות. &ldquo;לנו זה לא יקרה&rdquo; היא לא תשובה. בקשו לראות את הסעיף בהסכם.
                  </p>
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="shealot-7-8" title="שאלות 7 ו-8: תהליך וביצוע">
              <ol start={7} className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">מה לוח הזמנים המפורט עד מסירת הדירה?</strong>
                  <p className="mt-2 leading-7">
                    בקשו ארבעה מועדים: הגשת התוכנית, היתר, פינוי ומסירה. ליד כל מועד צריך להיות כתוב מה קורה אם הוא עובר, למשל זכות לבטל. לפי הערכת שוק, התהליך לוקח 7 עד 12 שנים מההתארגנות עד המפתח, ואישור התוכנית לבדו 18 עד 36 חודשים. אם היזם מבטיח הרבה פחות, שאלו אם כבר יש תוכנית מאושרת למתחם, ובקשו לראות אותה.
                  </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה קורה אם יש איחור במסירה?</strong>
                  <p className="mt-2 leading-7">
                    בקשו שני דברים בהסכם: שכר דירה שממשיך עד המפתח, ופיצוי קבוע לכל חודש איחור, בלי צורך להוכיח נזק. שאלו גם אם הערבות לשכר הדירה מכסה את תקופת האיחור. אם התשובה היא &ldquo;תלוי בנסיבות&rdquo;, בקשו פירוט: אילו נסיבות, ולכמה זמן הן דוחות את המועד.
                  </p>
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="soft">
          <Reveal>
            <ContentSection id="shealot-9-10" title="שאלות 9 ו-10: הדירה שלכם וזכויות לפי גיל">
              <ol start={9} className="mt-4 space-y-4 list-decimal pr-6 marker:font-bold marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">איזו דירת תמורה אקבל בדיוק?</strong>
                  <p className="mt-2 leading-7">
                    בקשו קומה, כיוונים, שטח במ״ר ושיטת מדידה. אם התכנון עוד לא הסתיים ואי אפשר לסמן דירה, בקשו בכתב את השיטה שלפיה יחלקו את הדירות, ושטח שלא יורדים ממנו. &ldquo;דירה במתחם&rdquo; או &ldquo;דירה דומה&rdquo; לא מספיקות. במרכז הארץ מקובלת תוספת של 15 עד 35 מ״ר, לפי הערכת שוק. זו לא זכות בחוק, ולכן קובע מה שכתוב בהסכם.{" "}
              אם היזם מציע במקומה דירה שכבר קיימת, קראו על <TextLink href="/madrichim/dirot-temura-vs-dirot-mukdamot">ההבדל בין דירת תמורה לדירה מוקדמת</TextLink>.
            </p>
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">מה הזכויות לדיירים מבוגרים?</strong>
                  <p className="mt-2 leading-7">
                    מי שמלאו לו 70 ביום שנחתמה העסקה הראשונה בבניין, וגר בדירה שנתיים לפחות, זכאי להצעה לחלופה נוספת אחת לפחות מלבד דירת התמורה. למי שמלאו לו 75 באותו יום היזם חייב להציע בחירה בין בית הורים, דירה חלופית וכסף לרכישת דירה. בקשו נספח עם השם שלכם, עם השווי של כל חלופה, ועם מה שקורה אם בעל הדירה נפטר לפני המסירה. פירוט נמצא במדריך על{" "}
                    <Link
                      href="/pinui-binui/kshishim"
                      className="font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-text)]"
                    >
                      זכויות קשישים בפינוי בינוי
                    </Link>
                    .
                  </p>
                </li>
              </ol>
            </ContentSection>
          </Reveal>
        </Section>

        <Section tone="white">
          <Reveal>
            <ContentSection id="degalim-adumim" title="דגלים אדומים בתשובות">
              <p>
                חמש תשובות שמצדיקות לעצור ולברר. הן לא מוכיחות שהיזם בעייתי, אבל כדאי לסגור אותן לפני
                החתימה:
            </p>
              <ul className="mt-4 space-y-3 list-disc pr-6 marker:text-[var(--color-accent-text)]">
                <li>
                  <strong className="text-[var(--color-primary)]">תשובות כלליות מדי.</strong> &ldquo;אנחנו דואגים להכול&rdquo; או &ldquo;יהיה בסדר&rdquo;. בקשו מספר, תאריך או מסמך.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">לחץ על זמן.</strong> &ldquo;צריך לחתום השבוע, אחרת ההצעה תפוג&rdquo;. בקשו את הסיבה למועד בכתב, ואל תחתמו לפני שעורך הדין של הדיירים קרא את ההסכם.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">סירוב לענות בכתב.</strong> תשובה בעל פה לא נכנסת להסכם. סכמו את הפגישה במייל ובקשו מהיזם לאשר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">איומים.</strong> &ldquo;יתבעו אתכם אם לא תחתמו&rdquo;. בלי הרוב שבחוק אין תביעה, וגם כשיש רוב, בית המשפט בודק אם הסירוב סביר.
                </li>
                <li>
                  <strong className="text-[var(--color-primary)]">תשובות סותרות.</strong> בפגישה נאמר דבר אחד, ובנוסח כתוב דבר אחר. בקשו שכל שינוי בין הגרסאות יסומן, ושעורך הדין שלכם יאשר אותו.
                </li>
              </ul>
              <p>
                להכנה מעמיקה יותר לפגישה יש{" "}
                <TextLink href="/madrichim/sheelot-shalemot-leyazam-pinui-binui">רשימה מורחבת של שאלות ליזם</TextLink>.
              </p>
              <p>
                הסבר כללי על התהליך ועל הזכויות של בעלי הדירות יש בעמוד{" "}
                <a
                  href={SOURCES.pinuiKolzchut.href}
                  target="_blank"
                  rel="noopener nofollow"
                  className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)] underline"
                >
                  פינוי-בינוי באתר כל-זכות
                </a>
                .
              </p>
            </ContentSection>
          </Reveal>
        </Section>
      </WithRail>

      <TrustBlock
        publishedDate={PUBLISHED_DATE}
        modifiedDate={MODIFIED_DATE}
        source={{
          label: "פינוי-בינוי, כל-זכות",
          url: SOURCES.pinuiKolzchut.href,
        }}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-3">
              קיבלתם הצעה מיזם? שאלו את 10 השאלות לפני חתימה.
            </h2>
            <RevenueNote className="mb-6" />
          </div>
          <InlineLeadForm
            title="בחירת יזם: בואו נדבר"
            subtitle="השאירו שם וטלפון. נעבור איתכם על ההצעה ונסביר מה כתוב בה."
            defaultService="urban-renewal"
          />
        </Reveal>
      </Section>

      <RelatedLinks
        seed="madrichim/10-shealot"
        targets={["pinui-binui-yazam", "pinui-binui", "pinui-binui-eravut"]}
      />

      <FAQ
        items={faqs}
        eyebrow="שאלות ותשובות"
        title="שאלות נפוצות על שאלות ליזם פינוי בינוי"
        tone="soft"
        includeSchema
      />
    </>
  );
}
