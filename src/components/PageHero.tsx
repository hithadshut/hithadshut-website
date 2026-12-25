import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import CTAButton from "./CTAButton";
import { ADRK_BUTTON_TEXT, ADRK_BUTTON_URL } from "@/lib/adrk";
import { CHECK_PATH } from "@/lib/building-check";
import { opensBuildingCheck, pageKind } from "@/lib/page-kind";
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
   * Primary button. By default it follows the page: the building check for
   * urban renewal, the form on the page (`#lead`) for sellers and developers, ADRK for
   * mamad, /contact elsewhere. `false` hides both buttons
   * (legal pages, and /contact, where the form is the page).
   */
  action?: { href: string; label: string } | false;
};

function defaultAction(path: string) {
  switch (pageKind(path)) {
    case "urban":
      return opensBuildingCheck(path)
        ? { href: CHECK_PATH, label: "בדקו את הבניין שלכם" }
        : { href: "#lead", label: "השאירו פרטים" };
    case "mamad":
      return { href: ADRK_BUTTON_URL, label: ADRK_BUTTON_TEXT };
    default:
      return { href: "/contact", label: "השאירו פרטים" };
  }
}

export default function PageHero({ eyebrow, title, subtitle, crumbs, facts, action }: Props) {
  const primary =
    action === undefined ? defaultAction(crumbs[crumbs.length - 1]?.href ?? "/") : action;
  return (
    <section className="bg-hero relative overflow-hidden text-white" data-ga-section="hero">
      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-3 sm:px-6 md:pb-14 md:pt-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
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
        {facts && (
          <dl className="mt-7 grid max-w-4xl gap-4 border-t border-white/20 pt-6 sm:grid-cols-3 md:mt-10">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="text-base leading-6 text-white/85">{f.label}</dt>
                <dd className="text-xl font-black text-[var(--color-accent)] md:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
