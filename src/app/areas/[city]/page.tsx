import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import MamadPartnerCTA from "@/components/MamadPartnerCTA";
import FAQ from "@/components/FAQ";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import RelatedLinks from "@/components/RelatedLinks";
import { buildMetadata } from "@/lib/metadata";
import {
  faqJsonLd,
  serviceJsonLd,
} from "@/lib/schema";
import { areas, getArea, inArea } from "@/content/areas";
import { renewalCity } from "@/content/renewal-cities";
import { AREA_NEIGHBOURS } from "@/content/area-neighbours";
import { isGeoPairIndexable } from "@/content/indexable-geo";
import { serviceMatrix } from "@/content/services";
import { VISUALS } from "@/lib/visuals";
import TextLink from "@/components/TextLink";
import WithRail from "@/components/WithRail";

type Params = Promise<{ city: string }>;

export async function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { city } = await params;
  const area = getArea(city);
  if (!area) return {};
  const meta = buildMetadata({
    title: `בניית ממ״ד ב${area.name}: מחיר, אישורים וזמנים`,
    description: `ממ״ד, שיפור מיגון וממ״ד יביל ${inArea(area.name)}: מה אפשר לבנות בבית קיים, טווחי מחירים, אישור פיקוד העורף ומה בודקים בוועדה המקומית.`,
    path: `/areas/${area.slug}`,
    ogImage: VISUALS.memad.src,
  });
  // Cities flagged with noindexReason fail the doorway-pages quality bar
  // and stay out of Google's index until their content is upgraded. The
  // page still renders and is internally linked.
  if (area.noindexReason) {
    meta.robots = { index: false, follow: true };
  }
  return meta;
}

const baseFaqs = (cityName: string, isFrontLine = false) => [
  {
    q: `כמה עולה לבנות ממ״ד ${inArea(cityName)}?`,
    a: isFrontLine
      ? `ממ״ד 9 מ״ר ${inArea(cityName)}: 180,000-230,000 ₪ + מע״מ. ממ״ד 12 מ״ר: 230,000-270,000 ₪ + מע״מ. ${cityName} מסווגת כאזור בדרישות פקע״ר מחמירות יותר, מה שמוסיף 15%-25% לעלות הבסיסית לעומת ערי פנים הארץ, בעיקר בשל עובי קירות גדול יותר ודרישות מוגברות לדלת ולחלון הדף.`
      : `ממ״ד 9 מ״ר בבית פרטי ${inArea(cityName)}: טווח כללי של 160,000-200,000 ₪ + מע״מ. ממ״ד 12 מ״ר: 200,000-220,000 ₪ + מע״מ. ההצעה הסופית מותאמת לנכס ולדרישות פקע״ר באזור.`,
  },
  {
    q: `כמה זמן לוקח לבנות ממ״ד ${inArea(cityName)}?`,
    a: `אישור פיקוד העורף: לרוב עד 14 ימי עבודה מהגשה מלאה. ביצוע: 6-10 שבועות לממ״ד סטנדרטי. אם נדרש היתר בנייה, הזמן מתארך לפי קצב הוועדה המקומית ${inArea(cityName)}.`,
  },
  {
    q: `אילו אישורים נדרשים לבניית ממ״ד ${inArea(cityName)}?`,
    a: `אישור פיקוד העורף (חובה), ורישוי מהוועדה המקומית ${inArea(cityName)}. הוראת השעה שפטרה תוספת ממ״ד מהיתר נקבעה עד 26.10.2026, ולפני שמתחילים בודקים בוועדה אם היא הוארכה.`,
  },
  {
    q: "מי בודק ומי בונה את הממ״ד?",
    a: "ע.ד.ר.כ בנייה, עסק אחות של התחדשות. היא מבצעת את בדיקת ההיתכנות ואת הבנייה. לפני שחותמים עם כל קבלן, גם איתה, בקשו מספר רישום בפנקס הקבלנים, ביטוח בתוקף ומפרט כנספח לחוזה.",
  },
  {
    q: `האם יש הבדל בעובי קירות הממ״ד ${inArea(cityName)} לעומת אזורים אחרים?`,
    a: isFrontLine
      ? `כן. ${cityName} מסווגת באזור קו קדמי, ופקע״ר מחייב עובי קירות גדול יותר מ-25 ס״מ הסטנדרטי. גם רכיבי הדלת והחלון נבדקים לעמידות גבוהה יותר, וזמני ההתרעה הקצרים מחייבים שהמרחב המוגן יהיה במרחק שניות מחדרי השינה.`
      : `הדרישות נקבעות לפי הנחיות פקע״ר לאזור. באזורי קו קדמי או חזית דרומית או צפונית ייתכן שיידרש עובי קירות גדול יותר מ-25 ס״מ הסטנדרטי. מתכנן הממ״ד בודק את הדרישה ל${cityName} לפני ההגשה.`,
  },
];

/** Pages that earn clicks keep their full text. */
const FULL_TEXT = ["nahariya", "rishon-lezion"];

export default async function AreaPage({ params }: { params: Params }) {
  const { city } = await params;
  const area = getArea(city);
  if (!area) notFound();

  const renewal = renewalCity(area.slug);
  const areaUrl = `/areas/${area.slug}`;
  const neighbours = AREA_NEIGHBOURS[area.slug].map((slug) => ({
    ...getArea(slug)!,
    pairs: serviceMatrix.filter((s) => isGeoPairIndexable(slug, s.slug)),
  }));
  const faqs = baseFaqs(area.name, area.isFrontLine);

  const service = serviceJsonLd({
    name: `בניית ממ״ד ${inArea(area.name)}`,
    description: `שירותי בניית ממ״ד, שיפור מיגון וממ״ד יביל ${inArea(area.name)}: מחירים, אישורים וזמנים.`,
    url: areaUrl,
    serviceType: "בניית ממ״ד",
  });

  return (
    <>
      <PageHero
        eyebrow={`אזור שירות · ${area.district}`}
        title={`בניית ממ״ד ב${area.name}: מחיר, אישורים וזמנים`}
        subtitle={`מה אפשר לבנות בבית קיים ${inArea(area.name)}, כמה זה עולה ומי מאשר.`}
        crumbs={[
          { name: "אזורי שירות", href: "/areas" },
          { name: area.name, href: areaUrl },
        ]}
      />

      <JsonLd data={[service, faqJsonLd(faqs)]} />

      <WithRail path={`/areas/${area.slug}`}>
        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="h-1 w-16 gold-line mb-5" />
              <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight mb-5">
                מה מיוחד בבנייה {inArea(area.name)}
              </h2>
              <p className="text-[var(--color-muted)] leading-relaxed">
                {area.localNote ??
                  `${inArea(area.name)} יש שלושה פתרונות לבית בלי ממ״ד: ממ״ד תקני, ממ״ד יביל ושיפור מיגון.`}{" "}
                מה מתאים אצלכם תלוי בסוג הבית ובדרישות של פיקוד העורף ל{area.district}.
              </p>
              <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
                מתחילים בממ״ד תקני, כי הוא נותן הגנה מלאה. אם אי אפשר לבנות אותו, בודקים ממ״ד יביל
                ואחריו שיפור מיגון. את בדיקת ההיתכנות והבנייה מבצעת ע.ד.ר.כ בנייה, עסק אחות של התחדשות.
              </p>
              {renewal && (
                <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
                  גרים בבניין משותף ישן? לפני שמשקיעים בממ״ד בדקו אם הבניין נמצא באחד מ-{renewal.f.n}{" "}
                  המתחמים שרשומים בעיר. הרשימה המלאה בעמוד{" "}
                  <Link href={`/pinui-binui/${area.slug}`} className="font-bold text-[var(--color-primary)] underline underline-offset-4">
                    פינוי בינוי {inArea(area.name)}
                  </Link>
                  .
                </p>
              )}
            </div>
          </Reveal>

          {area.neighborhoods && area.neighborhoods.length > 0 && (
            <Reveal>
              <div className="mt-10">
                <h3 className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-4">
                  שכונות {inArea(area.name)}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {area.neighborhoods.map((n) => (
                    <li
                      key={n}
                      className="px-3.5 py-1.5 text-sm rounded-full bg-[var(--color-soft)] border border-[var(--color-border)] text-[var(--color-ink)] font-semibold"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm text-[var(--color-muted)]">
                  רשימה חלקית.
                </p>
              </div>
            </Reveal>
          )}

          {(area.localCommittee || (area.localPlans && area.localPlans.length > 0)) && (
            <Reveal>
              <div className="mt-10 grid sm:grid-cols-2 gap-5">
                {area.localCommittee && (
                  <div className="card-premium p-5">
                    <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-2">
                      ועדה מקומית
                    </div>
                    <div className="font-bold text-[var(--color-primary)]">
                      {area.localCommittee}
                    </div>
                    <p className="mt-1 text-sm text-[var(--color-muted)] leading-snug">
                      כאן בודקים איזה מסלול רישוי חל על הבית.
                    </p>
                  </div>
                )}
                {area.localPlans && area.localPlans.length > 0 && (
                  <div className="card-premium p-5">
                    <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-2">
                      תכניות החלות
                    </div>
                    <ul className="font-bold text-[var(--color-primary)] space-y-0.5">
                      {area.localPlans.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <p className="mt-1 text-sm text-[var(--color-muted)] leading-snug">
                      משפיעות על מסלול הרישוי וזכויות הבנייה.
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          )}
        </Section>

        {area.extendedNotes && area.extendedNotes.length > 0 && (
          <Section tone="white">
            <Reveal>
              <div className="max-w-3xl">
                <div className="h-1 w-16 gold-line mb-5" />
                <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight mb-5">
                  מה כדאי לדעת על בנייה ומיגון {inArea(area.name)}
                </h2>
                <div className="space-y-4 text-[var(--color-muted)] leading-relaxed">
                  {area.extendedNotes.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          </Section>
        )}

        <Section tone="soft">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <div className="h-1 w-16 gold-line mb-5" />
              <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
                הפתרונות {inArea(area.name)}
              </h2>
              <p className="mt-3 text-[var(--color-muted)]">
                שלושה פתרונות, וההבדל ביניהם הוא ברמת ההגנה, במחיר ובאישור.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {serviceMatrix.map((s) => (
              <Link
                key={s.slug}
                href={isGeoPairIndexable(area.slug, s.slug) ? `/areas/${area.slug}/${s.slug}` : `/services/${s.slug}`}
                className="card-premium p-6 h-full block hover:shadow-[var(--shadow-deep)] transition"
              >
                <div className="text-[var(--color-accent-text)] font-extrabold text-xs mb-2">
                  {area.name}
                </div>
                <h3 className="font-black text-lg text-[var(--color-primary)] mb-2">
                  {s.name} {inArea(area.name)}
                </h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.blurb}</p>
                <div className="mt-4 text-sm font-bold text-[var(--color-primary)]">
                  פרטים ומחירים ←
                </div>
              </Link>
            ))}
          </div>
        </Section>

        {FULL_TEXT.includes(area.slug) && (
          <Section tone="white">
            <Reveal>
              <div className="max-w-3xl mb-10">
                <div className="h-1 w-16 gold-line mb-5" />
                <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
                  התהליך {inArea(area.name)}: ארבעה שלבים
                </h2>
              </div>
            </Reveal>
            <ol className="grid md:grid-cols-2 gap-5">
              {[
                {
                  t: "בדיקת היתכנות",
                  d: `מהנדס בודק איפה אפשר לבנות בבית שלכם ${inArea(area.name)} ומה המבנה נושא.`,
                },
                {
                  t: "תכנון ואישורים",
                  d: "אדריכל וקונסטרוקטור מכינים תוכניות ומגישים לפיקוד העורף ולוועדה המקומית.",
                },
                {
                  t: "חוזה וביצוע",
                  d: "חוזה עם מפרט ולוח זמנים, ואחריו יסוד, יציקה, דלת, חלון, סינון וגמר.",
                },
                {
                  t: "בדיקות ומסירה",
                  d: "בדיקת אטימות, הודעה על סיום העבודה ותיק עם כל האישורים.",
                },
              ].map((s, i) => (
                <Reveal key={s.t} delay={i * 60}>
                  <li className="card-premium p-6 h-full flex gap-5">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[var(--color-primary)] text-[var(--color-accent)] flex items-center justify-center text-xl font-black">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-black text-lg text-[var(--color-primary)] mb-1">{s.t}</h3>
                      <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </Section>
        )}

        <Section tone="white">
          <Reveal>
            <div className="max-w-3xl">
              <div className="h-1 w-16 gold-line mb-5" />
              <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight mb-5">
                עוד על בניית ממ״ד: מדריכים מקצועיים
              </h2>
              <p className="text-[var(--color-muted)] leading-relaxed">
                לפני שמבקשים הצעות מחיר {inArea(area.name)}, קראו על עלויות, תהליך ומסלולי רישוי. כל
                המדריכים מרוכזים בעמוד{" "}
                <Link href="/memad" className="font-bold text-[var(--color-primary)] underline underline-offset-4">
                  ממ״ד: סוגים, מחירים ואישורים
                </Link>
                .
              </p>
              <ul className="mt-5 grid sm:grid-cols-2 gap-3 text-sm">
                <li>
                  <Link href="/guides/mamad-cost" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← כמה עולה ממ״ד
                  </Link>
                </li>
                <li>
                  <Link href="/guides/mamad-process" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← איך בונים ממ״ד, שלב אחר שלב
                  </Link>
                </li>
                <li>
                  <Link href="/guides/home-front-command-approval" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← אישורי פיקוד העורף
                  </Link>
                </li>
                <li>
                  <Link href="/guides/choosing-mamad-contractor" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← איך בוחרים קבלן ממ״ד
                  </Link>
                </li>
                <li>
                  <Link href="/compare/mamad-vs-miggun-vs-migunit" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← ממ״ד מול מיגון מול מיגונית: השוואה
                  </Link>
                </li>
                <li>
                  <Link href="/areas" className="font-bold text-[var(--color-primary)] hover:text-[var(--color-accent-text)]">
                    ← כל אזורי השירות
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </Section>
        <Section tone="soft">
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">ממ״ד בערים סמוכות</h2>
            <p className="mt-3 text-[17px] leading-8 text-[var(--color-ink)]">
              מתוך הערים שיש להן עמוד באתר, אלה ארבע מהקרובות אליכם. הוועדה המקומית והבניינים שונים מעיר לעיר, ולכן גם התשובה.
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {neighbours.map((n) => (
                <li key={n.slug} className="rounded-2xl border border-[var(--color-border)] bg-white px-5 py-4 text-[17px] leading-8">
                  <TextLink href={`/areas/${n.slug}`}>{`ממ״ד ${inArea(n.name)}`}</TextLink>
                  {n.pairs.map((s) => (
                    <span key={s.slug} className="block">
                      <TextLink href={`/areas/${n.slug}/${s.slug}`}>{`${s.name} ${inArea(n.name)}`}</TextLink>
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </WithRail>

      <MamadPartnerCTA
        title={`רוצים ממ״ד ${inArea(area.name)}?`}
        text={`מתחילים בבדיקה מה אפשר לבנות בבית שלכם ומה הוועדה המקומית ${inArea(area.name)} דורשת.`}
      />

      <RelatedLinks
        seed={`areas/${area.slug}`}
        targets={["building-mamad", "mamad-cost", "compare-main", "contact"]}
      />

      <FAQ items={faqs} eyebrow="שאלות ותשובות" title={`שאלות נפוצות: ${area.name}`} tone="soft" includeSchema={false} />
    </>
  );
}
