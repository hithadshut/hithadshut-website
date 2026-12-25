import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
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
    </>
  );
}
