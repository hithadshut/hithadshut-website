import { SOURCES } from "@/lib/sources";

/** Approved wording (V6) for the temporary mamad permit exemption. */
export const EXEMPTION_TEXT =
  "הוראת השעה שפטרה תוספת ממ״ד מהיתר בנייה נקבעה עד 26.10.2026. לפני שמתחילים, בדקו בוועדה המקומית או באתר מינהל התכנון אם היא הוארכה ואיזה מסלול חל על הבית שלכם.";

export default function ExemptionNote({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`rounded-xl border-s-4 border-[var(--color-accent)] bg-soft px-5 py-4 text-[17px] leading-8 text-[var(--color-ink)] ${className}`}
    >
      {EXEMPTION_TEXT}{" "}
      <a
        href={SOURCES.mamadExemption.href}
        target="_blank"
        rel="noopener"
        className="font-bold text-[var(--color-primary)] underline underline-offset-4"
      >
        ההודעה באתר gov.il
      </a>
    </aside>
  );
}
