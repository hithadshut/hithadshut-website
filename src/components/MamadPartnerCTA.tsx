import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import { ADRK_BUTTON_TEXT, ADRK_BUTTON_URL } from "@/lib/adrk";
import { site } from "@/lib/site";

type Props = {
  title?: string;
  text?: string;
  /** Card without the section around it, for use inside a section or a tool. */
  compact?: boolean;
};

const CHECKS = [
  ["מיקום", "איפה אפשר להוסיף חדר בלי לפגוע בקווי הבניין ובמבנה הקיים."],
  ["מסלול רישוי", "מה הוועדה המקומית דורשת היום, ומה מגישים לפיקוד העורף."],
  ["מחיר", "כמה זה יעלה בבית שלכם, לפי השטח, הגישה ועובי הקירות."],
] as const;

/**
 * The call to action of every mamad page. It leads to ADRK, the sister
 * business that checks and builds, and says so next to the button. The click
 * is measured by ClickTracker (`adrk_click`).
 */
export default function MamadPartnerCTA({
  title = "רוצים לדעת מה אפשר לבנות אצלכם?",
  text = "בדיקת היתכנות היא הצעד הראשון. היא עונה על שלוש שאלות לפני שמשלמים על תכנון.",
  compact = false,
}: Props) {
  const buttons = (
    <>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <CTAButton href={ADRK_BUTTON_URL} size="lg" className="w-full sm:w-auto">
          {ADRK_BUTTON_TEXT}
        </CTAButton>
        <CTAButton
          href={`tel:${site.phoneDial}`}
          size="lg"
          variant={compact ? "outline" : "outline-light"}
          className="w-full sm:w-auto"
        >
          חייגו {site.phone}
        </CTAButton>
      </div>
      <p className={`mt-4 text-base leading-7 ${compact ? "text-[var(--color-ink)]" : "text-white/90"}`}>
        ע.ד.ר.כ בנייה היא עסק אחות של התחדשות. היא בודקת ובונה את הממ״ד, והכפתור מעביר לאתר שלה.
      </p>
    </>
  );

  if (compact) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft-2)] p-6">
        <p className="mb-4 text-xl font-extrabold text-[var(--color-primary)]">{title}</p>
        {buttons}
      </div>
    );
  }

  return (
    <section id="lead" className="bg-dark-section text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.2fr_1fr] md:py-20 lg:px-8">
        <Reveal variant="right">
          <h2 className="text-3xl font-black leading-tight text-white md:text-4xl">{title}</h2>
          <p className="mb-8 mt-4 max-w-[720px] text-lg leading-8 text-white/90">{text}</p>
          {buttons}
        </Reveal>
        <Reveal variant="left">
          <dl className="divide-y divide-white/15 border-y border-white/15">
            {CHECKS.map(([t, d]) => (
              <div key={t} className="py-5">
                <dt className="text-lg font-extrabold text-[var(--color-accent)]">{t}</dt>
                <dd className="mt-1 text-base leading-7 text-white/90">{d}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
