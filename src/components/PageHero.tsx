import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import CTAButton from "./CTAButton";
import { MamadPlan } from "./MamadDiagram";
import { HomesVisual } from "./WindowGrid";
import { national } from "@/content/renewal-cities";
import { pageKind } from "@/lib/page-kind";
import { primaryAction, type PageAction } from "@/lib/primary-action";
import { site } from "@/lib/site";

/** A number or a short fact from the page, with its label. */
export type HeroFact = { value: string; label: string };

type Props = {
  eyebrow?: string;
  title: string;
  /** One sentence that answers the page's main question. */
  subtitle?: string;
  crumbs: Crumb[];
  /** Three facts that also appear in the body of the page. */
  facts?: HeroFact[];
  /**
   * Primary button. By default it follows the page, see `primaryAction`.
   * `false` hides both buttons (legal pages, and /contact, where the form is the page).
   */
  action?: PageAction | false;
  /**
   * What stands on the left from 1024px, and after the facts on a phone. Use
   * inline SVG, so that the H1 stays the largest paint. Without it the facts
   * stand there. `false` leaves the text alone.
   */
  visual?: ReactNode | false;
};

/** Pages without facts of their own show the main fact of their subject. */
function defaultVisual(path: string): ReactNode {
  switch (pageKind(path)) {
    case "urban":
      return <HomesVisual title="מתחמי פינוי בינוי בכל הארץ" {...national.homes} />;
    case "mamad":
      return (
        <figure className="mx-auto max-w-sm">
          <MamadPlan />
          <figcaption className="mt-3 text-base leading-7 text-white/90">
            חמשת החלקים של ממ״ד: 1 קירות בטון, 2 חלון הדף, 3 דלת הדף, 4 סינון אוויר, 5 שטח של 9 מ״ר לפחות.
          </figcaption>
        </figure>
      );
    default:
      return null;
  }
}

export default function PageHero({ eyebrow, title, subtitle, crumbs, facts, action, visual }: Props) {
  const path = crumbs[crumbs.length - 1]?.href ?? "/";
  const primary = action === undefined ? primaryAction(path) : action;
  const side = visual === false ? null : (visual ?? (facts ? null : defaultVisual(path)));
  const factsBeside = !side && facts;
  return (
    <section className="bg-hero relative overflow-hidden text-white" data-ga-section="hero">
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-3 sm:px-6 md:pb-14 md:pt-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <div className={side || factsBeside ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-14" : undefined}>
          <div>
            {eyebrow && (
              <p className="mt-4 hidden text-base font-bold text-[var(--color-accent)] md:block">{eyebrow}</p>
            )}
            <h1 className="mt-2 max-w-4xl text-[1.75rem] font-black leading-tight md:text-5xl md:leading-[1.15]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-3 max-w-[720px] text-base leading-7 text-white/90 md:mt-5 md:text-xl md:leading-9">
                {subtitle}
              </p>
            )}
            {primary && (
              <div className="mt-5 flex flex-wrap gap-3 md:mt-8">
                <CTAButton href={primary.href} size="lg" className="w-full sm:w-auto">
                  {primary.label}
                </CTAButton>
                <CTAButton href={`tel:${site.phoneDial}`} size="lg" variant="outline-light" className="w-full sm:w-auto">
                  חייגו {site.phone}
                </CTAButton>
              </div>
            )}
            {facts && side && <Facts facts={facts} />}
          </div>
          {side && <div className="mt-8 lg:mt-0">{side}</div>}
          {factsBeside && <Facts facts={facts} beside />}
        </div>
      </div>
    </section>
  );
}

function Facts({ facts, beside = false }: { facts: HeroFact[]; beside?: boolean }) {
  return (
    <dl
      className={`mt-7 grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-3 ${
        beside ? "lg:mt-0 lg:grid-cols-1 lg:gap-0 lg:rounded-2xl lg:border lg:bg-white/5 lg:px-7 lg:py-2" : "md:mt-9"
      }`}
    >
      {facts.map((f) => (
        <div
          key={f.label}
          className={`flex flex-col-reverse justify-end ${beside ? "lg:border-t lg:border-white/20 lg:py-5 lg:first:border-t-0" : ""}`}
        >
          <dt className="text-base leading-6 text-white/85">{f.label}</dt>
          <dd className={`text-xl font-black text-[var(--color-accent)] ${beside ? "md:text-2xl lg:text-3xl" : "md:text-2xl"}`}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
