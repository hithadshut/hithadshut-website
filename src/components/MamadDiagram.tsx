export const MAMAD_PARTS = [
  ["קירות ותקרה מבטון מזוין", "25 ס״מ ברוב הארץ, ועד 40 ס״מ באזורי קו קדמי."],
  ["חלון הדף", "כנף פלדה שנסגרת מבחוץ לחלון הרגיל."],
  ["דלת הדף", "אטומה, ומיצרן שפיקוד העורף אישר."],
  ["מערכת אוורור וסינון", "מאפשרת להישאר בחדר כשהוא אטום."],
  ["שטח פנימי של 9 מ״ר", "ונפח של 22.5 מ״ק, לפחות."],
] as const;

function Dot({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="17" fill="#C9A66B" stroke="#ffffff" strokeWidth="3" />
      <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="900" fill="#0A1628">
        {n}
      </text>
    </g>
  );
}

/** Floor plan of a mamad with its five required parts, numbered. */
export function MamadPlan() {
  return (
    <svg viewBox="0 0 480 400" role="img" aria-labelledby="mamad-plan" className="w-full">
      <title id="mamad-plan">
        תוכנית של ממ״ד מלמעלה: קירות בטון עבים, חלון הדף בקיר החיצוני, דלת הדף לתוך הבית ומערכת סינון בפינה
      </title>
      <rect width="480" height="400" rx="16" fill="#EEF1F5" />
      {/* walls */}
      <rect x="70" y="60" width="340" height="280" fill="#14304F" />
      <rect x="104" y="94" width="272" height="212" fill="#ffffff" />
      {/* window in the outer (top) wall */}
      <rect x="190" y="60" width="100" height="34" fill="#ffffff" />
      <rect x="190" y="60" width="100" height="10" fill="#7A5E2E" />
      <rect x="190" y="80" width="100" height="5" fill="#8FB3D9" />
      {/* door in the bottom wall, open into the house */}
      <rect x="286" y="306" width="66" height="34" fill="#ffffff" />
      <path d="M352 340 V384" stroke="#7A5E2E" strokeWidth="9" strokeLinecap="round" />
      <path d="M286 340 A66 66 0 0 0 344 384" fill="none" stroke="#7A5E2E" strokeWidth="2" strokeDasharray="5 5" />
      {/* filter unit */}
      <rect x="112" y="102" width="46" height="34" rx="4" fill="#6B7280" />
      <path d="M120 112 H150 M120 119 H150 M120 126 H150" stroke="#ffffff" strokeWidth="2" />
      {/* bed, to show it is a normal room */}
      <rect x="116" y="196" width="66" height="100" rx="6" fill="none" stroke="#6B7280" strokeWidth="2" />
      <rect x="124" y="204" width="50" height="22" rx="4" fill="none" stroke="#6B7280" strokeWidth="2" />
      <Dot x={87} y={200} n={1} />
      <Dot x={240} y={44} n={2} />
      <Dot x={386} y={366} n={3} />
      <Dot x={178} y={140} n={4} />
      <Dot x={264} y={214} n={5} />
    </svg>
  );
}

/** The plan, with the list of parts beside it. */
export default function MamadDiagram() {
  return (
    <figure className="grid items-center gap-8 md:grid-cols-2">
      <MamadPlan />
      <figcaption>
        <ol className="space-y-4">
          {MAMAD_PARTS.map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span
                aria-hidden
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-lg font-black text-[var(--color-primary)]"
              >
                {i + 1}
              </span>
              <span className="text-base leading-7 text-[var(--color-ink)]">
                <strong className="block text-lg text-[var(--color-primary)]">{t}</strong>
                {d}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm leading-7 text-[var(--color-muted)]">תרשים להמחשה, לא תוכנית לביצוע.</p>
      </figcaption>
    </figure>
  );
}
