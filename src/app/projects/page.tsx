import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Section from "@/components/Section";
import InlineLeadForm from "@/components/InlineLeadForm";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd } from "@/lib/schema";
import { site } from "@/lib/site";
import { ADRK_BUTTON_TEXT, ADRK_BUTTON_URL } from "@/lib/adrk";
import { ADRK_ORGANIZATION, PHOTO_CREDIT, projects } from "@/content/projects";

const PATH = "/projects";
const TITLE = "עבודות בנייה וממ״ד של ע.ד.ר.כ בנייה";
const DESCRIPTION =
  "תמונות מעבודות של ע.ד.ר.כ בנייה, עסק אחות של התחדשות: יסוד וקירות של ממ״ד, יציקת תקרה, שלד של וילה ומבנה מוכן בחצר. לבדיקת היתכנות פונים לע.ד.ר.כ.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
});

export default function ProjectsPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}${PATH}#projectlist`,
    itemListElement: projects.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        about: p.serviceType,
        contentLocation: { "@type": "Place", name: p.location },
        ...(p.hasRealImage && {
          image: {
            "@type": "ImageObject",
            url: `${site.url}${p.image}`,
            width: p.width,
            height: p.height,
          },
        }),
        creator: ADRK_ORGANIZATION,
      },
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="פרויקטים"
        title="עבודות של ע.ד.ר.כ בנייה"
        subtitle="תמונות מהשטח של ע.ד.ר.כ בנייה, עסק אחות של התחדשות: שלד, יציקות וממ״דים."
        action={{ href: ADRK_BUTTON_URL, label: ADRK_BUTTON_TEXT }}
        crumbs={[{ name: "פרויקטים", href: PATH }]}
      />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "בית", url: "/" },
            { name: "פרויקטים", url: PATH },
          ]),
          itemList,
        ]}
      />

      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <div className="h-1 w-16 gold-line mb-5" />
            <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
              חמש עבודות, בשלבים שונים
            </h2>
            <p className="mt-4 text-[var(--color-muted)] leading-relaxed">
              התמונות צולמו ב-2026 באתרים של ע.ד.ר.כ בנייה באזור המרכז: יסוד וקירות של ממ״ד, תקרה של
              תוספת בנייה, שלד של וילה ומבנה מוכן בחצר. הכתובת והשם של הבעלים לא מופיעים, כדי לשמור
              על הפרטיות שלהם.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <article className="card-premium overflow-hidden h-full flex flex-col">
                <div className="relative aspect-[4/3] bg-[var(--color-soft)] overflow-hidden">
                  {p.hasRealImage ? (
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/10">
                      <svg
                        viewBox="0 0 24 24"
                        width="42"
                        height="42"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        className="text-[var(--color-primary)]/40 mb-3"
                        aria-hidden
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="9" cy="9" r="2" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      <div className="text-xs font-extrabold text-[var(--color-accent-text)]">
                        תיעוד פרויקט
                      </div>
                      <div className="mt-2 text-sm font-bold text-[var(--color-primary)]">
                        תמונה מתעדכנת בקרוב
                      </div>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--color-accent-text)] mb-2">
                    <span>{p.serviceType}</span>
                    <span aria-hidden>·</span>
                    <span>{p.location}</span>
                    <span aria-hidden>·</span>
                    <span>{p.capturedAt}</span>
                  </div>
                  <h3 className="font-black text-lg text-[var(--color-primary)] leading-tight mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">
                    {p.description}
                  </p>
                  <p className="mt-3 text-sm font-bold text-[var(--color-primary)]">{PHOTO_CREDIT}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 max-w-3xl">
            <p className="text-sm text-[var(--color-muted)] leading-relaxed">
              על בדיקת היתכנות ובנייה של ממ״ד מדברים ישירות עם ע.ד.ר.כ בנייה. על סוגי הממ״ד ועל
              האישורים קוראים{" "}
              <Link href="/memad" className="font-bold text-[var(--color-primary)] hover:underline">
                במדריך הממ״ד
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Section>

      <InlineLeadForm
        title="יש לכם שאלה על הנכס?"
        subtitle="השאירו שם וטלפון. אם מדובר בממ״ד או בבנייה, נעביר אתכם לע.ד.ר.כ בנייה."
        defaultService="mamad"
      />
    </>
  );
}
