import type { ReactNode } from "react";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import CTAButton from "./CTAButton";
import StreetScene, { type SceneOptions } from "./StreetScene";
import { sceneFor, type SceneName } from "@/lib/page-scene";
import { primaryAction, type PageAction } from "@/lib/primary-action";
import { site } from "@/lib/site";

/** A number or a short fact from the page, with its label. */
export type HeroFact = { value: string; label: string };

type Props = {
  /** Not shown any more: the breadcrumbs already say it. Kept so that callers compile. */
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
   * What stands beside the text from 1024px, and under it on a phone. By default
   * the illustration of `sceneFor(path)`. Pass a node for a drawing that carries
   * information of its own. `false` leaves the text alone.
   */
  visual?: ReactNode | false;
  /** Height of the new buildings and the two labels of the default illustration. */
  scene?: SceneOptions;
};

export default function PageHero({ title, subtitle, crumbs, facts, action, visual, scene: options }: Props) {
  const path = crumbs[crumbs.length - 1]?.href ?? "/";
  const primary = action === undefined ? primaryAction(path) : action;
  const scene = visual === undefined ? sceneFor(path) : null;
  return (
    <HeroShell scene={scene} options={options} side={visual || undefined}>
      <Breadcrumbs items={crumbs} />
      <HeroText title={title} subtitle={subtitle} />
      {primary && (
        <div className="mt-5 flex flex-wrap gap-3 md:mt-7">
          <CTAButton href={primary.href} size="lg" className="w-full sm:w-auto">
            {primary.label}
          </CTAButton>
          <CTAButton href={`tel:${site.phoneDial}`} size="lg" variant="outline" className="w-full sm:w-auto">
            חייגו {site.phone}
          </CTAButton>
        </div>
      )}
      {facts && <Facts facts={facts} />}
    </HeroShell>
  );
}

/** The sky, the text and the street. Shared with the homepage and the city pages. */
export function HeroShell({ scene, options, side, children }: { scene: SceneName | null; options?: SceneOptions; side?: ReactNode; children: ReactNode }) {
  const ground = scene === "house" ? "hero-house" : scene ? "hero-street" : "";
  return (
    <section className={`hero ${ground}`} data-ga-section="hero">
      <div className={`${scene || side ? "hero-in" : "relative"} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}>
        <div className={`hero-text pt-3 md:pt-6 ${scene || side ? "pb-6" : "pb-10 md:pb-14"}`}>{children}</div>
        {scene && <div className="hero-scene"><StreetScene name={scene} {...options} /></div>}
        {!scene && side && <div className="hero-side">{side}</div>}
      </div>
    </section>
  );
}

export function HeroText({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <>
      <h1 className="mt-2 max-w-4xl text-[1.75rem] font-black leading-tight md:mt-4 md:text-[2.75rem] md:leading-[1.14]">{title}</h1>
      {subtitle && <p className="mt-3 max-w-[640px] text-base leading-7 text-[var(--color-ink)] md:mt-5 md:text-xl md:leading-9">{subtitle}</p>}
    </>
  );
}

function Facts({ facts }: { facts: HeroFact[] }) {
  return (
    <dl className="mt-7 grid gap-x-6 gap-y-3 border-t border-[var(--color-primary)]/25 pt-5 sm:grid-cols-3">
      {facts.map((f) => (
        <div key={f.label} className="flex flex-col-reverse justify-end max-sm:flex-row-reverse max-sm:items-baseline max-sm:justify-end max-sm:gap-3">
          <dt className="text-base leading-6 text-[var(--color-ink)]">{f.label}</dt>
          <dd className="text-xl font-black text-[var(--color-primary)] max-sm:shrink-0 md:text-2xl">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
