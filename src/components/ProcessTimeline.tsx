import type { ReactNode } from "react";

export type TimelineStep = {
  title: string;
  /** How long the stage takes, e.g. "כ-3 עד 6 חודשים". */
  time?: string;
  text: ReactNode;
};

/** Numbered stages of a process, one column, readable without interaction. */
export default function ProcessTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="relative max-w-[720px] space-y-8 border-s-2 border-[var(--color-border)] ps-8">
      {steps.map((s, i) => (
        <li key={s.title} className="relative">
          <span
            aria-hidden
            className="absolute -start-[50px] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-base font-black text-white"
          >
            {i + 1}
          </span>
          <h3 className="text-xl font-extrabold leading-snug text-[var(--color-primary)]">{s.title}</h3>
          {s.time && <p className="mt-1 text-base font-bold text-[var(--color-accent-text)]">{s.time}</p>}
          <div className="mt-2 text-[17px] leading-8 text-[var(--color-ink)]">{s.text}</div>
        </li>
      ))}
    </ol>
  );
}
