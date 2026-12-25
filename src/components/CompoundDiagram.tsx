/**
 * Schematic drawing of a compound before and after pinui-binui. It is a
 * diagram, not a project of ours, and the caption says so.
 */
function Building({ x, w, floors, fill }: { x: number; w: number; floors: number; fill: string }) {
  const h = floors * 14 + 8;
  const y = 190 - h;
  const cols = Math.floor((w - 8) / 14);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={fill} />
      {Array.from({ length: floors }, (_, f) =>
        Array.from({ length: cols }, (_, c) => (
          <rect key={`${f}-${c}`} x={x + 7 + c * 14} y={y + 7 + f * 14} width="7" height="7" rx="1" fill="#ffffff" opacity="0.85" />
        )),
      )}
    </g>
  );
}

export default function CompoundDiagram() {
  return (
    <figure className="max-w-[720px]">
      <svg viewBox="0 0 640 236" role="img" aria-labelledby="compound-title" className="w-full">
        <title id="compound-title">
          תרשים: מתחם של שלושה בניינים נמוכים לפני הפרויקט, ומתחם של בניינים גבוהים עם שטח פתוח אחריו
        </title>
        {/* RTL: before on the right, after on the left */}
        <g>
          <rect x="350" y="190" width="280" height="4" fill="#0A1628" />
          <Building x={362} w={74} floors={4} fill="#6B7280" />
          <Building x={453} w={74} floors={4} fill="#6B7280" />
          <Building x={544} w={74} floors={4} fill="#6B7280" />
          <text x="490" y="222" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0A1628">לפני</text>
        </g>
        <path d="M335 110 H306 M316 100 L306 110 L316 120" fill="none" stroke="#7A5E2E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <g>
          <rect x="10" y="190" width="280" height="4" fill="#0A1628" />
          <Building x={24} w={60} floors={12} fill="#14304F" />
          <Building x={98} w={60} floors={9} fill="#14304F" />
          <Building x={216} w={60} floors={11} fill="#14304F" />
          <circle cx="178" cy="172" r="11" fill="#166534" />
          <rect x="176" y="180" width="4" height="11" fill="#7A5E2E" />
          <circle cx="200" cy="176" r="8" fill="#166534" />
          <rect x="198" y="182" width="4" height="9" fill="#7A5E2E" />
          <text x="150" y="222" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0A1628">אחרי</text>
        </g>
      </svg>
      <figcaption className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
        תרשים להמחשה, לא פרויקט שלנו. כל הבניינים במתחם נהרסים, ובמקומם נבנים בניינים גבוהים יותר.
        חלק מהדירות החדשות חוזרות לבעלים הקיימים, והשאר נמכרות ומממנות את הבנייה.
      </figcaption>
    </figure>
  );
}
