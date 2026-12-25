import Link from "next/link";
import ContentSection from "./ContentSection";
import { site } from "@/lib/site";

type Props = {
  /** Compact renders a shorter version for the three /mechira/* pillars; full renders on the /mechira hub. */
  variant?: "full" | "compact";
  id?: string;
};

const link =
  "font-bold text-[var(--color-primary)] underline underline-offset-4 hover:text-[var(--color-accent-dark)]";

/**
 * Who is on the other side of the deal: direct purchase or brokerage, told in
 * advance per deal (owner decision 2026-12-25, text V1 on /about).
 */
export default function AboutBuyer({ variant = "full", id = "al-haroche" }: Props) {
  const compact = variant === "compact";
  return (
    <ContentSection
      id={id}
      title={compact ? "מי הצד השני בעסקה" : "מי קונה, ומי משלם לנו"}
      level={compact ? 3 : undefined}
    >
      <p>
        {site.legalName} עובדת בשתי דרכים. ברכישה ישירה אנחנו הקונים, אין עמלה, ואנחנו הצד השני
        בעסקה. בתיווך הנכס נמכר דרכנו לקונה אחר, והעמלה נקבעת בהסכם כתוב לפני שמתחילים. בכל פנייה
        נגיד מראש ובכתב איזו דרך חלה עליכם.
      </p>
      <p>
        בשני המקרים כדאי שעורך דין ושמאי מטעמכם יבדקו את המחיר. הפירוט המלא:{" "}
        <Link href="/about#eich-anachnu-marvichim" className={link}>
          איך אנחנו מרוויחים
        </Link>
        {compact && (
          <>
            , וכל המסלולים בעמוד{" "}
            <Link href="/mechira" className={link}>
              מכירת בניין, נחלה או קרקע
            </Link>
          </>
        )}
        .
      </p>
    </ContentSection>
  );
}

export { AboutBuyer };
