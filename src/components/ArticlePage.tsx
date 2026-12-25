import type { ReactNode } from "react";
import PageHero, { type HeroFact } from "@/components/PageHero";
import Section from "@/components/Section";
import ContentSection from "@/components/ContentSection";
import FAQ from "@/components/FAQ";
import InlineLeadForm from "@/components/InlineLeadForm";
import RelatedLinks from "@/components/RelatedLinks";
import RevenueNote from "@/components/RevenueNote";
import SchemaArticle from "@/components/schema/article";
import TrustBlock from "@/components/TrustBlock";
import Byline from "@/components/Byline";
import type { LinkTarget } from "@/lib/anchors";
import type { FaqItem } from "@/lib/schema";

export type ArticleSection = {
  id: string;
  title: string;
  body: ReactNode;
  /** Full-width block under the text: a table, a timeline, a tool. */
  wide?: ReactNode;
};

type Props = {
  path: string;
  description: string;
  h1: string;
  eyebrow?: string;
  /** One sentence that answers the query, under the H1. */
  answer: string;
  /** Three facts that also appear in the body of the page. */
  facts?: HeroFact[];
  crumbs: { name: string; href: string }[];
  published: string;
  modified: string;
  intro: ReactNode;
  sections: ArticleSection[];
  source: { label: string; url: string };
  /** Disclosure and form. Mamad pages leave it out and pass `closing` instead. */
  cta?: { title: string; formTitle: string; formSubtitle: string; note?: ReactNode; audience?: string };
  /** Full-width call to action in place of the form. */
  closing?: ReactNode;
  heroAction?: { href: string; label: string };
  related: LinkTarget[];
  faqs: FaqItem[];
  faqTitle: string;
};

/**
 * The page blueprint of seo-content.md for urban-renewal articles: hero,
 * answer, sections, sources and dates, disclosure with form, related, FAQ.
 */
export default function ArticlePage(p: Props) {
  const iso = (d: string) => `${d}T00:00:00+03:00`;
  return (
    <>
      <SchemaArticle
        headline={p.h1}
        description={p.description}
        canonical={p.path}
        datePublished={iso(p.published)}
        dateModified={iso(p.modified)}
      />

      <PageHero
        eyebrow={p.eyebrow ?? "התחדשות עירונית"}
        title={p.h1}
        subtitle={p.answer}
        crumbs={p.crumbs}
        facts={p.facts}
        action={p.heroAction}
      />

      <Section tone="white">
        <div className="max-w-[720px] space-y-4 text-base leading-8 text-[var(--color-ink)]">
          <Byline author="hithadshut-team" dateModified={p.modified} />
          {p.intro}
        </div>
      </Section>

      {p.sections.map((s, i) => (
        <Section key={s.id} tone={i % 2 === 0 ? "soft" : "white"}>
          <ContentSection id={s.id} title={s.title}>
            {s.body}
          </ContentSection>
          {s.wide && <div className="mt-8 max-w-5xl">{s.wide}</div>}
        </Section>
      ))}

      {p.closing}

      <Section tone={p.sections.length % 2 === 0 || p.closing ? "soft" : "white"}>
        {p.cta && (
          <>
            <h2 className="max-w-[720px] text-2xl md:text-3xl font-black text-[var(--color-primary)] mb-4">
              {p.cta.title}
            </h2>
            <RevenueNote lead={p.cta.note} className="mb-8" />
            <InlineLeadForm
              title={p.cta.formTitle}
              subtitle={p.cta.formSubtitle}
              defaultService={p.cta.audience ?? "urban-renewal"}
            />
          </>
        )}
        <TrustBlock publishedDate={p.published} modifiedDate={p.modified} source={p.source} />
      </Section>

      <RelatedLinks seed={p.path} targets={p.related} tone="white" />

      <FAQ items={p.faqs} title={p.faqTitle} tone="soft" includeSchema />
    </>
  );
}
