type Bar = {
  label: string;
  min: number;
  max: number;
  note?: string;
};

const fmt = (n: number) => n.toLocaleString("en-US");

/** Price ranges on one shared scale. The numbers are text, the bar only repeats them. */
export default function PriceBars({ bars, scaleMax }: { bars: Bar[]; scaleMax: number }) {
  const pct = (n: number) => `${(n / scaleMax) * 100}%`;
  return (
    <ul className="space-y-7">
      {bars.map((b) => (
        <li key={b.label}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <span className="text-lg font-extrabold text-[var(--color-primary)]">{b.label}</span>
            <span className="text-lg font-black tabular-nums text-[var(--color-accent-text)]">
              {fmt(b.min)} עד {fmt(b.max)} ₪
            </span>
          </div>
          <div aria-hidden className="relative mt-2 h-3 rounded-full bg-[var(--color-border)]">
            <div
              className="absolute inset-y-0 rounded-full bg-[var(--color-accent)]"
              style={{ insetInlineStart: pct(b.min), width: pct(b.max - b.min) }}
            />
          </div>
          {b.note && <p className="mt-2 text-base leading-7 text-[var(--color-ink)]">{b.note}</p>}
        </li>
      ))}
    </ul>
  );
}
