import type { ReactNode } from "react";
import TextLink from "@/components/TextLink";

export const DISCLOSURE_HREF = "/about#eich-anachnu-marvichim";

type Props = {
  /** Replaces the first sentence when the page is about something more specific than an offer. */
  lead?: ReactNode;
  /** Sale pages: we may be the buyer or the broker, so the note says that instead. */
  seller?: boolean;
  className?: string;
};

/** Who pays us, next to every place where we ask for a lead on urban-renewal pages. */
export default function RevenueNote({ lead, seller = false, className = "" }: Props) {
  return (
    <p
      className={`max-w-[720px] border-s-4 border-[var(--color-accent)] ps-4 text-[17px] leading-8 text-[var(--color-ink)] ${className}`}
    >
      {seller ? (
        <>
          אם אנחנו קונים את הנכס, אנחנו הצד השני בעסקה, וכדאי שעורך דין ושמאי מטעמכם יבדקו את
          המחיר. אם הוא נמכר דרכנו לקונה אחר, עמלת התיווך נקבעת בהסכם כתוב לפני שמתחילים.{" "}
        </>
      ) : (
        <>
          {lead ?? "אנחנו עוברים איתכם על ההצעה ומראים מה כתוב בה ומה חסר."} אם תבחרו יזם שהגיע
          דרכנו, הוא משלם לנו עמלה. לפני חתימה, קחו עורך דין ושמאי משלכם.{" "}
        </>
      )}
      <TextLink href={DISCLOSURE_HREF}>איך אנחנו מרוויחים</TextLink>
    </p>
  );
}
