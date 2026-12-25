import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import TextLink from "@/components/TextLink";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { localBusinessJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";

const PATH = "/contact";
const TITLE = "צור קשר: בדיקת בניין, מכירת נכס או ממ״ד";
const DESCRIPTION =
  `יש לכם דירה בבניין ישן, נכס למכירה או הצעה מיזם? השאירו שם וטלפון, או חייגו ${site.phone}. השיחה הראשונה ללא עלות, ונגיד מראש מי משלם לנו.`;

export const metadata: Metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const steps = [
  { title: "מתקשרים אליכם", text: "בשעות הפעילות: א׳ עד ה׳ 08:00 עד 19:00, ו׳ 08:00 עד 13:00." },
  { title: "שואלים שלוש שאלות", text: "כתובת, מספר הדירות, ואם כבר חתמתם על משהו." },
  { title: "אומרים מה מצאנו", text: "באיזה מסלול הבניין, ומי ישלם לנו אם נתקדם. לפני חתימה, עם עורך דין ושמאי משלכם." },
];

export default function Page() {
  return (
    <>
      <PageHero
        action={false}
        title="צור קשר: בדיקת בניין, מכירת נכס או ממ״ד"
        subtitle="התקשרו, שלחו הודעה בוואטסאפ או השאירו שם וטלפון. השיחה הראשונה ללא עלות."
        crumbs={[{ name: "צור קשר", href: PATH }]}
      />

      <JsonLd data={localBusinessJsonLd()} />

      <Section>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <div className="rounded-2xl bg-white border border-[var(--color-border)] shadow-[var(--shadow-card)] p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4">השאירו פרטים</h2>
              <ContactForm />
            </div>
          </div>
          <aside className="space-y-6">
            <div className="rounded-2xl bg-[var(--color-primary)] text-white p-6">
              <h2 className="text-xl font-bold mb-3">פרטי יצירת קשר</h2>
              <ul className="space-y-3 text-white/90">
                <li>
                  <div className="text-sm text-white/75">טלפון</div>
                  <a href={`tel:${site.phoneDial}`} className="text-lg font-bold hover:text-[var(--color-accent)]">
                    {site.phone}
                  </a>
                </li>
                <li>
                  <div className="text-sm text-white/75">וואטסאפ</div>
                  <a href={site.whatsappUrl} target="_blank" rel="noopener" className="text-lg font-bold hover:text-[var(--color-accent)]">
                    שליחת הודעה
                  </a>
                </li>
                <li>
                  <div className="text-sm text-white/75">אימייל</div>
                  <a href={`mailto:${site.email}`} className="text-lg font-bold hover:text-[var(--color-accent)]" dir="ltr">
                    {site.email}
                  </a>
                </li>
                <li>
                  <div className="text-sm text-white/75">אזור שירות</div>
                  <div>{site.serviceArea}</div>
                </li>
                <li>
                  <div className="text-sm text-white/75">שעות פעילות</div>
                  <div>{site.hours}</div>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl bg-white border border-[var(--color-border)] p-6">
              <h2 className="text-xl font-bold mb-2">מה אפשר לשאול בשיחה?</h2>
              <ul className="text-sm text-[var(--color-muted)] space-y-1 list-disc ps-5">
                <li>הבניין שלי מתאים לפינוי בינוי או לחלופת שקד?</li>
                <li>יזם שלח הסכם. מה חסר בו?</li>
                <li>כדאי למכור את הדירה עכשיו או לחכות?</li>
                <li>יש לי בניין או קרקע. אתם קונים או מתווכים?</li>
                <li>אני צריך ממ״ד. למי פונים?</li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="soft">
        <h2 className="text-2xl font-black text-[var(--color-primary)] md:text-3xl">מה קורה אחרי שמשאירים פרטים</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-[var(--color-accent)] pt-4">
              <span aria-hidden className="text-3xl font-black text-[var(--color-accent-text)]">{i + 1}</span>
              <h3 className="mt-1 text-xl font-extrabold text-[var(--color-primary)]">{s.title}</h3>
              <p className="mt-2 text-base leading-8 text-[var(--color-ink)]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[720px] text-base leading-8 text-[var(--color-ink)]">
          רוצים תשובה ראשונה עוד לפני השיחה?{" "}
          <TextLink href="/hithadshut-ironit/bdikat-binyan">4 שאלות על הבניין</TextLink> מראות איזה מסלול
          לבדוק, בלי להשאיר פרטים. הגעתם בגלל ממ״ד? את העבודה מבצעת ע.ד.ר.כ בנייה, עסק אחות,
          וכל הפתרונות מרוכזים בעמוד <TextLink href="/memad">ממ״ד: סוגים, מחירים ואישורים</TextLink>.
        </p>
      </Section>
    </>
  );
}
