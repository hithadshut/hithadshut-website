import PageHero from "./PageHero";
import Section, { Prose } from "./Section";
import FAQ from "./FAQ";
import InlineLeadForm from "./InlineLeadForm";
import MamadPartnerCTA from "./MamadPartnerCTA";
import JsonLd from "./JsonLd";
import SchemaArticle from "./schema/article";
import SchemaBreadcrumb from "./schema/breadcrumb";
import Reveal from "./Reveal";
import ServiceIcon from "./ServiceIcon";
import ServiceProjectShowcase from "./ServiceProjectShowcase";
import { serviceJsonLd, type FaqItem } from "@/lib/schema";
import { pageKind } from "@/lib/page-kind";
import { getServiceDates } from "@/lib/seo/service-dates";
import type { ReactNode } from "react";

type Step = { title: string; text: string };
type Benefit = { title: string; text: string };
type Subtype = { title: string; text: string };
type Crumb = { name: string; href: string };

type Props = {
  path: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  crumbs: Crumb[];
  serviceName: string;
  serviceDescription: string;
  intro: ReactNode;
  includes: string[];
  subtypes?: Subtype[];
  subtypesTitle?: string;
  steps: Step[];
  benefits: Benefit[];
  timeline?: string;
  pricing?: string;
  faqs: FaqItem[];
  defaultService: string;
  /**
   * 40-60 word direct answer to the page's primary search intent.
   * Rendered as a "בקצרה" Quick Answer card below the hero.
   * Optimized for AI-engine extraction and Google AI Overviews.
   */
  quickAnswer?: ReactNode;
  /**
   * Optional override for Article schema dates. By default the layout
   * pulls real dates from `src/lib/seo/service-dates.ts` (sourced from
   * `git log`). Pass these props only when the path-based lookup is
   * unavailable (e.g. preview routes).
   */
  datePublished?: string;
  dateModified?: string;
  children?: ReactNode;
};

export default function ServicePageLayout({
  path,
  eyebrow,
  title,
  subtitle,
  crumbs,
  serviceName,
  serviceDescription,
  intro,
  includes,
  subtypes,
  subtypesTitle = "סוגים ותצורות",
  steps,
  benefits,
  timeline,
  pricing,
  faqs,
  defaultService,
  quickAnswer,
  datePublished,
  dateModified,
  children,
}: Props) {
  const resolvedDates = getServiceDates(path);
  const finalDatePublished =
    datePublished ?? resolvedDates?.datePublished ?? "2026-04-15";
  const finalDateModified =
    dateModified ?? resolvedDates?.dateModified ?? "2026-05-13";

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} crumbs={crumbs} />

      <JsonLd
        data={serviceJsonLd({
          name: serviceName,
          description: serviceDescription,
          url: path,
          serviceType: serviceName,
        })}
      />
      <SchemaArticle
        headline={title}
        description={serviceDescription}
        canonical={path}
        datePublished={finalDatePublished}
        dateModified={finalDateModified}
      />
      <SchemaBreadcrumb items={crumbs.map(c => ({ name: c.name, url: c.href }))} />

      {quickAnswer && (
        <Section tone="soft">
          <div className="max-w-4xl mx-auto">
            <div
              className="relative rounded-2xl bg-white border border-[var(--color-border)] shadow-[var(--shadow-card)] p-6 md:p-8"
              style={{ borderInlineStartWidth: 6, borderInlineStartColor: "var(--color-accent)" }}
            >
              <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
                בקצרה
              </div>
              <h2 className="text-xl md:text-2xl font-black text-[var(--color-primary)] mb-3">
                התשובה בקצרה
              </h2>
              <div className="text-base text-[var(--color-ink)] leading-relaxed">
                {quickAnswer}
              </div>
            </div>
          </div>
        </Section>
      )}

      {/* Intro + trust badges */}
      <Section tone="white">
        <div className="grid lg:grid-cols-3 gap-10">
          <Reveal variant="right" className="lg:col-span-2">
            <div className="h-1 w-16 gold-line mb-5" />
            <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight mb-5">
              {pageKind(path) === "mamad" ? "מה כוללת העבודה" : "מה כולל השירות שלנו"}
            </h2>
            <Prose>{intro}</Prose>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {includes.map((it, i) => (
                <li key={i} className="flex items-start gap-3 text-[var(--color-ink)]">
                  <span className="mt-0.5 inline-flex w-6 h-6 rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent-text)] items-center justify-center text-xs font-black shrink-0">✓</span>
                  <span className="leading-relaxed">{it}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="left">
            <div className="card-premium p-6 md:p-7">
              <div className="text-xs font-extrabold text-[var(--color-accent-text)] mb-3">
                לפני שחותמים עם קבלן
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[var(--color-primary)]/5 text-[var(--color-primary)] items-center justify-center shrink-0">
                    <ServiceIcon name="certificate" size={22} />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--color-primary)]">רישום וביטוח</div>
                    <div className="text-sm text-[var(--color-muted)]">בקשו מספר רישום בפנקס הקבלנים, סיווג מתאים וביטוח בתוקף.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[var(--color-primary)]/5 text-[var(--color-primary)] items-center justify-center shrink-0">
                    <ServiceIcon name="shield" size={22} />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--color-primary)]">אישור פיקוד העורף</div>
                    <div className="text-sm text-[var(--color-muted)]">בממ״ד לא מתחילים לבנות לפני שהאישור ביד.</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex w-10 h-10 rounded-xl bg-[var(--color-primary)]/5 text-[var(--color-primary)] items-center justify-center shrink-0">
                    <ServiceIcon name="key" size={22} />
                  </span>
                  <div>
                    <div className="font-bold text-[var(--color-primary)]">אחריות בכתב</div>
                    <div className="text-sm text-[var(--color-muted)]">החוזה צריך לפרט על מה האחריות ולכמה זמן.</div>
                  </div>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Subtypes */}
      {subtypes && subtypes.length > 0 && (
        <Section tone="soft">
          <Reveal>
            <div className="max-w-3xl mb-10">
              <div className="h-1 w-16 gold-line mb-5" />
              <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
                {subtypesTitle}
              </h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {subtypes.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div className="card-premium p-7 h-full">
                  <div className="text-[var(--color-accent-text)] font-extrabold text-sm mb-2">
                    0{i + 1}
                  </div>
                  <h3 className="font-black text-lg text-[var(--color-primary)] mb-3">{s.title}</h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Process steps */}
      <Section tone="white">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <div className="h-1 w-16 gold-line mb-5" />
            <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
              שלבי התהליך
            </h2>
            <p className="mt-3 text-[var(--color-muted)]">
              אלה השלבים לפי הסדר. עוברים הלאה רק אחרי שהשלב הקודם הסתיים.
            </p>
          </div>
        </Reveal>
        <ol className="grid md:grid-cols-2 gap-5">
          {steps.map((s, i) => (
            <Reveal key={i} delay={i * 60}>
              <li className="card-premium p-6 h-full flex gap-5">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-[var(--color-primary)] text-[var(--color-accent)] flex items-center justify-center text-xl font-black">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-black text-lg text-[var(--color-primary)] mb-1">{s.title}</h3>
                  <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Benefits / value */}
      <Section tone="soft">
        <Reveal>
          <div className="max-w-3xl mb-10">
            <div className="h-1 w-16 gold-line mb-5" />
            <h2 className="text-2xl md:text-4xl font-black text-[var(--color-primary)] leading-tight">
              {pageKind(path) === "mamad" ? "מה לדרוש בכתב לפני שחותמים" : "מה מקבלים מאיתנו"}
            </h2>
          </div>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 80}>
              <div className="card-premium p-6 h-full">
                <h3 className="font-black text-[var(--color-primary)] mb-2">{b.title}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Timeline & Pricing banner */}
      {(timeline || pricing) && (
        <Section tone="dark">
          <div className="grid md:grid-cols-2 gap-10">
            {timeline && (
              <Reveal variant="right">
                <div className="text-xs font-extrabold text-[var(--color-accent)] mb-3">
                  לו״ז משוער
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-3">זמני ביצוע</h3>
                <p className="text-white/80 leading-relaxed">{timeline}</p>
                <p className="mt-4 text-xs text-white/50">
                  * טווחים כלליים בלבד. לוח זמנים סופי נקבע בחוזה לפי הפרויקט.
                </p>
              </Reveal>
            )}
            {pricing && (
              <Reveal variant="left">
                <div className="text-xs font-extrabold text-[var(--color-accent)] mb-3">
                  עלויות
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-3">טווחי מחיר</h3>
                <p className="text-white/80 leading-relaxed">{pricing}</p>
                <p className="mt-4 text-xs text-white/50">
                  * טווחים אינדיקטיביים. הצעת מחיר סופית מותאמת לבית ולדרישות. כל המחירים אינם כוללים מע״מ.
                </p>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* Real-project showcase - auto-renders for the service slug if a
          tagged project has hasRealImage:true. No-op until the JPGs are
          saved and the flag flipped in src/content/projects.ts. */}
      <ServiceProjectShowcase serviceSlug={path.replace("/services/", "")} />

      {children}

      {pageKind(path) === "mamad" ? (
        <MamadPartnerCTA />
      ) : (
        <InlineLeadForm
          title="מתעניינים בפרויקט? בואו נדבר."
          subtitle="השאירו שם וטלפון. נחזור אליכם לשיחה ראשונה ללא עלות."
          defaultService={defaultService}
        />
      )}

      <FAQ items={faqs} eyebrow="שאלות ותשובות" title="שאלות נפוצות" tone="soft" />
    </>
  );
}
