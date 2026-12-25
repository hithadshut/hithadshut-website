import type { ReactNode } from "react";

type Item = { title?: string; body: ReactNode };

/** List of points with an optional bold opener. Ordered for steps. */
export default function Bullets({ items, ordered = false }: { items: Item[]; ordered?: boolean }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`max-w-[720px] space-y-3 pr-6 marker:text-[var(--color-accent-text)] ${
        ordered ? "list-decimal marker:font-bold" : "list-disc"
      }`}
    >
      {items.map((it, i) => (
        <li key={i}>
          {it.title && <strong className="text-[var(--color-primary)]">{it.title} </strong>}
          {it.body}
        </li>
      ))}
    </Tag>
  );
}
