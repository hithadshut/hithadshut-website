import type { ReactNode } from "react";

export type ComparisonColumn = {
  /** Column key, used to look up the cell value on each row. */
  key: string;
  /** Visible column header. */
  header: string;
  /** Marks the recommended/highlighted column. */
  highlight?: boolean;
};

export type ComparisonRow = {
  /** Row label (rendered as a row-header cell, RTL-aware). */
  label: string;
  /** Cell values keyed by column. */
  cells: Record<string, ReactNode>;
};

type ComparisonTableProps = {
  /** Optional caption, read together with the table. */
  caption?: string;
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  /** Optional note under the table (e.g. "מחירים אינם כוללים מע״מ"). */
  footnote?: ReactNode;
  className?: string;
};

/**
 * Standard comparison table. From 768px it is a table. Below that every row
 * becomes a card with the column name next to each value, so nothing scrolls
 * sideways. The markup is one real <table> in both cases.
 */
export default function ComparisonTable({
  caption,
  columns,
  rows,
  footnote,
  className = "",
}: ComparisonTableProps) {
  return (
    <div className={`w-full ${className}`}>
      <table className="block w-full border-collapse text-base md:table md:bg-white md:shadow-[var(--shadow-card)]">
        {caption && (
          <caption className="mb-3 block text-start text-base font-bold text-[var(--color-primary)] md:table-caption">
            {caption}
          </caption>
        )}
        <thead className="hidden md:table-header-group">
          <tr className="bg-[var(--color-primary)] text-white">
            <th scope="col" className="px-4 py-3 text-start">
              <span className="sr-only">קטגוריה</span>
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-4 py-3 text-start align-bottom font-extrabold leading-snug ${
                  col.highlight ? "text-[var(--color-accent)]" : ""
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block space-y-4 md:table-row-group">
          {rows.map((row) => (
            <tr
              key={row.label}
              className="block overflow-hidden rounded-xl border border-[var(--color-border)] bg-white md:table-row md:rounded-none md:border-0"
            >
              <th
                scope="row"
                className="block bg-[var(--color-soft-2)] px-4 py-3 text-start font-extrabold leading-snug text-[var(--color-primary)] md:table-cell md:border-b md:border-[var(--color-border)] md:bg-[var(--color-soft)] md:align-top"
              >
                {row.label}
              </th>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`block border-t border-[var(--color-border)] px-4 py-3 leading-7 text-[var(--color-ink)] md:table-cell md:border-b md:border-t-0 md:align-top ${
                    col.highlight ? "md:bg-[var(--color-accent)]/10" : ""
                  }`}
                >
                  <span className="block text-sm font-bold text-[var(--color-muted)] md:hidden">
                    {col.header}
                  </span>
                  {row.cells[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {footnote && (
        <p className="mt-3 max-w-[720px] text-sm leading-7 text-[var(--color-muted)]">{footnote}</p>
      )}
    </div>
  );
}

export { ComparisonTable };
