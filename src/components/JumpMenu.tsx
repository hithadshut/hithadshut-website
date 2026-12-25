/** Short row of links to the sections people look for first. Phones have no side column. */
export default function JumpMenu({ items }: { items: { id: string; label: string }[] }) {
  return (
    <nav aria-label="קפיצה לנושא" className="flex flex-wrap gap-2 pt-2 lg:hidden">
      {items.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          className="inline-flex min-h-12 items-center rounded-xl border-2 border-[var(--color-primary)] px-4 text-base font-bold text-[var(--color-primary)] hover:bg-[var(--color-soft-2)]"
        >
          {i.label}
        </a>
      ))}
    </nav>
  );
}
