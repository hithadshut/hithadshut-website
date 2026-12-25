import TextLink from "@/components/TextLink";

type Source = {
  name: string;
  href: string;
  /** When we read it, or the date the source gives. Free Hebrew text, e.g. "נבדק 25.12.2026". */
  date?: string;
};

/** Sources for the facts above it: name, link and date. */
export default function SourceNote({ sources, className = "" }: { sources: Source[]; className?: string }) {
  return (
    <p className={`max-w-[720px] text-[15px] leading-7 text-[var(--color-muted)] ${className}`}>
      {sources.length > 1 ? "מקורות: " : "מקור: "}
      {sources.map((s, i) => (
        <span key={s.href}>
          {i > 0 && ". "}
          <TextLink href={s.href}>{s.name}</TextLink>
          {s.date && `, ${s.date}`}
        </span>
      ))}
      .
    </p>
  );
}
