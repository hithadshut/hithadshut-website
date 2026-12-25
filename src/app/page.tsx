import type { Metadata } from "next";
import Link from "next/link";
import AudienceCards from "@/components/AudienceCards";
import BuildingCheckStart from "@/components/BuildingCheckStart";
import CityPicker from "@/components/CityPicker";
import CTAButton from "@/components/CTAButton";
import FAQ from "@/components/FAQ";
import InlineLeadForm from "@/components/InlineLeadForm";
import JsonLd from "@/components/JsonLd";
import { DISCLOSURE_HREF } from "@/components/RevenueNote";
import Section from "@/components/Section";
import SourceNote from "@/components/SourceNote";
import TextLink from "@/components/TextLink";
import VisualFigure from "@/components/VisualFigure";
import TrackTable from "@/components/TrackTable";
import { localBusinessJsonLd } from "@/lib/schema";
import { renewalCityPath } from "@/content/renewal-cities";
import { site } from "@/lib/site";
import { SOURCES } from "@/lib/sources";
import { dateHe, fmt, siteCityName } from "@/lib/urban-renewal";
import { asOf, cities, sourceUrl, totals } from "@/lib/urban-renewal-stats";
import { VISUALS } from "@/lib/visuals";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.description,
  openGraph: {
    type: "website", locale: "he_IL", siteName: site.name, url: site.url, title: site.homeTitle, description: site.description,
    images: [{ url: VISUALS.home.src, width: 1200, height: 675, alt: VISUALS.home.alt }],
  },
  twitter: { card: "summary_large_image", title: site.homeTitle, description: site.description, images: [VISUALS.home.src] },
};

const faqs = [
  {
    q: "איך יודעים אם הבניין שלי מתאים לפינוי בינוי?",
    a: "מתחילים מספירת דירות: פינוי בינוי דורש מתחם של 24 דירות קיימות לפחות. אחר כך בודקים אם יש תוכנית שחלה על הרחוב ומה מחירי הדירות באזור. בניין בודד, מ-4 דירות, הולך לחלופת שקד. השאירו כתובת ומספר דירות ונגיד לכם באיזה מסלול מדובר.",
  },
  {
    q: "כמה דיירים צריכים להסכים?",
    a: "כדי לתבוע בעל דירה שמסרב לפינוי בינוי צריך בעלים של שני שלישים מהדירות במתחם, של 60% מהדירות בכל בניין, ויותר ממחצית הרכוש המשותף בכל בניין. בחלופת שקד, בהריסה ובנייה מחדש, צריך בעלים של שני שלישים מהדירות ושני שלישים מהרכוש המשותף.",
  },
  {
    q: "כמה עולה השירות שלכם לבעלי דירות?",
    a: "השיחה הראשונה ללא עלות. אם הנציגות בוחרת יזם שהגיע דרכנו, היזם משלם לנו ובעלי הדירות לא משלמים לנו על זה. אם אנחנו מתווכים במכירה של דירה או נכס, העמלה נקבעת בהסכם כתוב לפני שמתחילים.",
  },
  {
    q: "אתם קונים דירות בעצמכם?",
    a: "לפעמים. אז אנחנו הצד השני בעסקה, ונגיד את זה בתחילת השיחה. לפני שמוכרים לנו כדאי שעורך דין ושמאי מטעמכם יבדקו את המחיר. כשאנחנו לא הקונים אנחנו יכולים לתווך במכירה לקונה אחר.",
  },
  {
    q: "כמה זמן לוקח פרויקט?",
    a: "פינוי בינוי לוקח 7 עד 12 שנים מההתארגנות עד המפתח, לפי הערכת שוק. מתוך זה, אישור התוכנית לוקח 18 עד 36 חודשים והבנייה 24 עד 60 חודשים. בשכירות גרים רק בתקופת הבנייה, והיזם משלם אותה לפי ההסכם.",
  },
  {
    q: "כבר חתמנו עם יזם ושום דבר לא זז. מה עושים?",
    a: "בודקים את המועדים בהסכם ואת החוק. בפינוי בינוי רוב בעלי הדירות בבניין יכולים להחליט על ביטול, אם היזם לא חתם עם מחצית מהם בתוך שנתיים או עם שלוש חמישיות בתוך ארבע שנים. במתחם של 120 דירות ומעלה מתווספת שנה. לפני צעד כזה קחו עורך דין מקרקעין.",
  },
];

const steps = [
  { title: "אתם נותנים כתובת", text: "ואת מספר הדירות בבניין. אם יש כבר הצעה מיזם, שולחים גם אותה." },
  { title: "אנחנו בודקים", text: "איזה מסלול חל על הבניין, אם הוא בתוך מתחם רשום ובאיזה שלב התוכנית." },
  { title: "אתם מקבלים תשובה", text: "מה אפשר לעשות היום, מה חסר, ומי ישלם לנו אם נתקדם. בכתב." },
  { title: "אתם מחליטים", text: "להתארגן, להשוות הצעות, למכור או לחכות. עם עורך דין ושמאי משלכם." },
];

const guides = [
  { href: "/pinui-binui", title: "פינוי בינוי: התהליך והסיכונים", text: "11 שלבים, ומה כותבים בהסכם מול כל סיכון." },
  { href: "/hithadshut-ironit", title: "התחדשות עירונית: כל המסלולים", text: "איזה מסלול מתאים לבניין לפי מספר הדירות ושנת ההיתר." },
  { href: "/pinui-binui/temurot", title: "כמה מטרים מקבלים", text: "טווחים לפי אזור, ומה קורה למי שיש לו שתי דירות." },
  { href: "/pinui-binui/sarvan", title: "דייר סרבן", text: "מתי סירוב נחשב סביר, ומה בית המשפט יכול לעשות." },
  { href: "/pinui-binui/kshishim", title: "זכויות מגיל 70", text: "ההצעה הנוספת שהיזם חייב לתת, ומה משתנה בגיל 75." },
  { href: "/tama-38", title: "אחרי תמ״א 38", text: "מי ממשיך עם היתר, ומה עושים עם הסכם שנתקע." },
];

const h2 = "text-2xl font-black leading-tight text-[var(--color-primary)] md:text-4xl";
const lead = "mt-3 max-w-[720px] text-base leading-8 text-[var(--color-ink)] md:text-lg";

export default function Home() {
  return (
    <>
      {/* LocalBusiness on the home page only. Organization and WebSite are in
          layout.tsx; area pages emit their own LocalBusiness per city. */}
      <JsonLd data={localBusinessJsonLd()} />

      <section className="bg-hero text-white" data-ga-section="hero">
        {/* On mobile the check comes right after the opening text. From lg it fills the left side. */}
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-6 px-4 pb-10 pt-8 sm:px-6 md:pb-20 md:pt-16 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[auto_1fr] lg:px-8">
          <div>
            <h1 className="text-[1.75rem] font-black leading-tight md:text-5xl md:leading-[1.15]">
              {site.headline}
            </h1>
            <p className="mt-4 max-w-[640px] text-base leading-7 text-white/90 md:mt-6 md:text-xl md:leading-9">
              הבניין ישן, יזם כבר דפק בדלת, או שאתם שוקלים למכור? נבדוק באיזה מסלול הבניין יכול
              להתקדם, מה מקובל לקבל, ומה כדאי לברר לפני שחותמים.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <BuildingCheckStart />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <div className="flex flex-wrap gap-3 md:mt-3">
              <CTAButton href="#lead" size="lg" variant="outline-light" className="w-full sm:w-auto">
                השאירו פרטים
              </CTAButton>
              <CTAButton href={`tel:${site.phoneDial}`} size="lg" variant="outline-light" className="w-full sm:w-auto">
                חייגו {site.phone}
              </CTAButton>
            </div>
            <p className="mt-6 max-w-[640px] text-base leading-7 text-white/85">
              אם תבחרו יזם שהגיע דרכנו, הוא משלם לנו עמלה.{" "}
              <Link href={DISCLOSURE_HREF} className="font-bold text-[var(--color-accent)] underline underline-offset-4">
                איך אנחנו מרוויחים
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Section tone="soft">
        <h2 className={`${h2} mb-6 md:mb-8`}>במה מדובר אצלכם?</h2>
        <AudienceCards />
      </Section>

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 className={h2}>הבניין שלכם כבר בתוך מתחם?</h2>
            <p className={lead}>
              במאגר משרד הבינוי והשיכון רשומים {fmt(totals.compounds)} מתחמים ב-{totals.cities}{" "}
              יישובים. ל-{fmt(totals.approved)} מהם כבר יש תוכנית מאושרת. בחרו עיר ותראו את השלב ואת
              מספר הדירות בכל אחד.
            </p>
            <div className="mt-6">
              <CityPicker />
            </div>
            <SourceNote
              className="mt-4"
              sources={[{ name: "משרד הבינוי והשיכון, data.gov.il", href: sourceUrl, date: `נתונים מיום ${dateHe(asOf)}` }]}
            />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[var(--color-primary)]">הערים עם הכי הרבה מתחמים</h3>
            <ol className="mt-4 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {cities.slice(0, 6).map((c) => (
                <li key={c.city} className="py-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-lg">
                      {renewalCityPath(c.city) ? <TextLink href={renewalCityPath(c.city)!}>{siteCityName(c.city)}</TextLink> : siteCityName(c.city)}
                    </span>
                    <span className="text-base text-[var(--color-ink)]">
                      <strong className="tabular-nums">{c.compounds}</strong> מתחמים, {c.approved} מאושרים
                    </span>
                  </div>
                  <div aria-hidden className="mt-2 h-2 rounded-full bg-[var(--color-soft-2)]">
                    <div
                      className="h-2 rounded-full bg-[var(--color-accent)]"
                      style={{ width: `${(c.compounds / cities[0].compounds) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-base">
              <TextLink href="/hithadshut-ironit/mapa">כל הערים ומפת המתחמים</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="mb-10 items-center gap-12 lg:grid lg:grid-cols-2">
          <div>
        <h2 className={h2}>איזה מסלול פתוח לבניין שלכם</h2>
        <p className={`${lead} mb-8`}>
          מספר הדירות קובע. מ-24 דירות בכמה בניינים בודקים פינוי בינוי, ומ-4 דירות בבניין אחד בודקים
          חלופת שקד. תמ״א 38 כבר לא פתוחה לבקשות חדשות.
        </p>
          </div>
          <VisualFigure visual={VISUALS.home} />
        </div>
        <TrackTable caption="המסלולים זה מול זה" />
        <SourceNote className="mt-4" sources={[SOURCES.pinuiLawText, SOURCES.strengtheningLaw]} />
      </Section>

      <Section>
        <div className="grid items-center gap-8 rounded-2xl border-2 border-[var(--color-accent)] p-6 md:grid-cols-[1.6fr_1fr] md:p-10">
          <div>
            <h2 className={h2}>קיבלתם הצעה מיזם? בדקו אותה מול המקובל</h2>
            <p className={lead}>
              במרכז הארץ מקובלת תוספת של כ-25 מ״ר לדירה, בטווח של 15 עד 35 מ״ר, לפי הערכת שוק. המחשבון
              משווה את ההצעה שלכם לטווח באזור ומראה מה חסר בה: חניה, מחסן, ערבויות וזכויות מגיל 70.
            </p>
          </div>
          <CTAButton href="/pinui-binui/machshvon-temurot" variant="secondary" size="lg">
            למחשבון התמורות
          </CTAButton>
        </div>
      </Section>

      <Section tone="soft">
        <h2 className={`${h2} mb-8`}>איך זה עובד</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-4 border-[var(--color-primary)] pt-4">
              <span aria-hidden className="text-3xl font-black text-[var(--color-accent-text)]">{i + 1}</span>
              <h3 className="mt-1 text-xl font-extrabold text-[var(--color-primary)]">{s.title}</h3>
              <p className="mt-2 text-base leading-7 text-[var(--color-ink)]">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="dark">
        <h2 className="text-2xl font-black leading-tight md:text-4xl">איך אנחנו מרוויחים</h2>
        <p className="mt-3 max-w-[720px] text-base leading-8 text-white/90 md:text-lg">
          בארבע דרכים. בכל פנייה נגיד לכם מראש, ובכתב, איזו מהן חלה עליכם.
        </p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["עמלה מהיזם", "כשנציגות בוחרת יזם שהגיע דרכנו."],
            ["עמלת תיווך", "כשדירה או נכס נמכרים דרכנו, לפי הסכם כתוב."],
            ["רכישה ישירה", "לפעמים אנחנו הקונים, והצד השני בעסקה."],
            ["ביצוע", "לפעמים אנחנו היזם או הקבלן."],
          ].map(([t, d]) => (
            <div key={t}>
              <dt className="text-xl font-extrabold text-[var(--color-accent)]">{t}</dt>
              <dd className="mt-2 text-base leading-7 text-white/90">{d}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[720px] text-base leading-8 text-white/90">
          לכן נציגות צריכה עורך דין ושמאי משלה, שלא קשורים אלינו ולא ליזם.{" "}
          <Link href={DISCLOSURE_HREF} className="font-bold text-[var(--color-accent)] underline underline-offset-4">
            הגילוי המלא
          </Link>
        </p>
      </Section>

      <div className="border-b border-[var(--color-border)] bg-[var(--color-soft-2)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <h2 className="text-xl font-black text-[var(--color-primary)] md:text-2xl">צריכים ממ״ד?</h2>
            <p className="mt-1 max-w-[720px] text-base leading-7 text-[var(--color-ink)]">
              סוגים, מחירים ואישורים במדריך אחד. את הבנייה מבצעת ע.ד.ר.כ בנייה, עסק אחות של התחדשות.
            </p>
          </div>
          <CTAButton href="/memad" variant="outline">
            למדריך הממ״ד
          </CTAButton>
        </div>
      </div>

      <Section>
        <h2 className={`${h2} mb-8`}>מדריכים לפני שחותמים</h2>
        <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.href} className="border-t border-[var(--color-border)]">
              <Link href={g.href} className="group block py-5">
                <h3 className="text-xl font-extrabold text-[var(--color-primary)] underline-offset-4 group-hover:underline">
                  {g.title}
                </h3>
                <p className="mt-1 text-base leading-7 text-[var(--color-ink)]">{g.text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-base">
          <TextLink href="/madrichim">כל המדריכים</TextLink>
        </p>
      </Section>

      <FAQ items={faqs} title="שאלות ששואלים אותנו" tone="soft" includeSchema />

      <InlineLeadForm
        title="בדקו את הבניין שלכם"
        subtitle="שם וטלפון. נשאל על הכתובת ועל מספר הדירות, ונגיד באיזה מסלול מדובר."
        defaultService="homepage"
        tone="dark"
      />
    </>
  );
}
