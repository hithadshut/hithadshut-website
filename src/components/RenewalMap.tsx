import Link from "next/link";
import { renewalCityPath } from "@/content/renewal-cities";
import { siteCityName } from "@/lib/urban-renewal";
import {
  PANEL_WIDTH, UNIT_RADIUS, countryPanel, eilatBox, metroFrame, metroPanel, type MapDot,
} from "@/lib/renewal-map";

/** Share of the compounds with an approved plan: light, gold, navy. */
const FILL = ["#FFFFFF", "#C8A97E", "#14304F"] as const;
const SHARE_TEXT = ["עד שליש מהמתחמים אושרו", "בין שליש לשני שלישים", "יותר משני שלישים"] as const;
const INK = "#0A1628";

const LABELLED = 20;
/** Where the name sits when it does not fit inside the circle. Default: under it. */
const SIDE: Record<string, "left" | "right"> = {
  "חיפה": "left", "נתניה": "left", "חדרה": "left", "באר שבע": "right", "פתח תקוה": "right",
  "תל אביב יפו": "left", "בת ים": "left", "הרצליה": "left",
};

const nameOf = (d: MapDot) => {
  const n = d.compounds === 1 ? "מתחם אחד" : `${d.compounds} מתחמים`;
  const ok = d.approved === 0 ? "אף אחד לא מאושר" : d.approved === 1 ? "אחד מאושר" : `${d.approved} מאושרים`;
  return `${siteCityName(d.city)}: ${n}, ${ok}`;
};

function Label({ d, size }: { d: MapDot; size: number }) {
  const name = siteCityName(d.city);
  const inside = d.r * 13 > name.length * 3.5 * size;
  const side = SIDE[d.city];
  const at = inside
    ? { x: d.x, y: d.y + 4.5, a: "middle" }
    : side === "left" ? { x: d.x - d.r - 5, y: d.y + 4.5, a: "end" }
    : side === "right" ? { x: d.x + d.r + 5, y: d.y + 4.5, a: "start" }
    : { x: d.x, y: d.y + d.r + size + 1, a: "middle" };
  return (
    <text
      x={at.x} y={at.y} textAnchor={at.a as "middle"} fontSize={size} fontWeight="800"
      fill={inside && d.share === 2 ? "#FFFFFF" : INK}
      stroke={inside ? "none" : "#F7F8FA"} strokeWidth={inside ? 0 : 3} paintOrder="stroke"
      className="pointer-events-none"
    >
      {name}
    </text>
  );
}

function Dots({ dots, interactive }: { dots: MapDot[]; interactive: boolean }) {
  // Large first, so that a small circle is never under a large one.
  const order = [...dots].sort((a, b) => b.compounds - a.compounds);
  return (
    <>
      {order.map((d) => {
        const circle = (
          <circle cx={d.x} cy={d.y} r={d.r} fill={FILL[d.share]} stroke={INK} strokeWidth="1.25" className="group-hover:stroke-[3] group-focus-visible:stroke-[4]" />
        );
        if (!interactive) return <g key={d.city}>{circle}</g>;
        return (
          <a
            key={d.city}
            href={renewalCityPath(d.city) ?? `/hithadshut-ironit/mapa?ir=${encodeURIComponent(d.city)}`}
            data-map-city={d.city}
            aria-label={nameOf(d)}
            className="group outline-none"
          >
            <title>{nameOf(d)}</title>
            <circle cx={d.x} cy={d.y} r={Math.max(d.r, 12.5)} fill="transparent" />
            {circle}
          </a>
        );
      })}
      <g aria-hidden>
        {order.filter((d) => d.compounds >= (interactive ? LABELLED : 40) || d.city === "באר שבע").map((d) => <Label key={d.city} d={d} size={interactive ? 13 : 18} />)}
      </g>
    </>
  );
}

function Panels({ interactive }: { interactive: boolean }) {
  // Coordinates run left to right, so the drawing itself is ltr. Names are Hebrew only.
  const svg = "block h-auto w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft)]";
  return (
    <>
      <div>
        <p className="mb-2 text-base font-bold text-[var(--color-primary)]">כל הארץ</p>
        <svg viewBox={`0 0 ${PANEL_WIDTH} ${countryPanel.height}`} direction="ltr" className={svg} role={interactive ? "group" : undefined} aria-label={interactive ? "כל הארץ, בלי אזור המרכז" : undefined} aria-hidden={interactive ? undefined : true}>
          <g aria-hidden>
            <rect x={metroFrame.x} y={metroFrame.y} width={metroFrame.w} height={metroFrame.h} rx="6" fill="#FFFFFF" stroke="#7A5E2E" strokeWidth="1.5" strokeDasharray="5 4" />
            {["אזור", "המרכז"].map((line, i) => (
              <text
                key={line}
                x={interactive ? metroFrame.x + metroFrame.w / 2 : metroFrame.x - 6}
                y={metroFrame.y + metroFrame.h / 2 + (interactive ? 16 * i - 3 : 21 * i - 5)}
                textAnchor={interactive ? "middle" : "end"} fontSize={interactive ? 13 : 18} fontWeight="800" fill={INK}
              >
                {line}
              </text>
            ))}
            <rect x={eilatBox.x} y={eilatBox.y} width={eilatBox.w} height={eilatBox.h} rx="6" fill="#FFFFFF" stroke="#7A5E2E" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x={eilatBox.x + 66} y={eilatBox.y + 36} textAnchor="middle" fontSize={interactive ? 13 : 18} fontWeight="800" fill={INK}>אילת</text>
          </g>
          <Dots dots={countryPanel.dots} interactive={interactive} />
        </svg>
      </div>
      <div className={interactive ? undefined : "hidden sm:block"}>
        <p className="mb-2 text-base font-bold text-[var(--color-primary)]">אזור המרכז, בהגדלה</p>
        <svg viewBox={`0 0 ${PANEL_WIDTH} ${metroPanel.height}`} direction="ltr" className={svg} role={interactive ? "group" : undefined} aria-label={interactive ? "אזור המרכז, בהגדלה" : undefined} aria-hidden={interactive ? undefined : true}>
          <Dots dots={metroPanel.dots} interactive={interactive} />
        </svg>
        {interactive && <Legend />}
      </div>
    </>
  );
}

function Legend() {
  return (
    <div className="mt-5 text-base leading-7 text-[var(--color-ink)]">
      <p className="font-bold text-[var(--color-primary)]">כמה מהמתחמים בעיר כבר אושרו</p>
      <ul className="mt-2 space-y-1">
        {SHARE_TEXT.map((t, i) => (
          <li key={t} className="flex items-center gap-3">
            <span aria-hidden className="h-5 w-5 shrink-0 rounded-full border-2 border-[var(--color-primary)]" style={{ background: FILL[i] }} />
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-4 font-bold text-[var(--color-primary)]">כמה מתחמים בעיר</p>
      <ul className="mt-2 flex items-end gap-6">
        {[5, 50, 200].map((n) => {
          const size = Math.ceil(UNIT_RADIUS * Math.sqrt(n) * 2) + 3;
          return (
            <li key={n} className="flex flex-col items-center gap-1">
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
                <circle cx={size / 2} cy={size / 2} r={size / 2 - 1.5} fill="none" stroke={INK} strokeWidth="1.5" />
              </svg>
              {n}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const CAPTION = "גודל העיגול לפי מספר המתחמים. הצבע לפי החלק שכבר אושר. לחצו על עיר כדי לראות את הרשימה שלה.";

/**
 * Map of the 79 places in the government list, drawn from their official
 * coordinates. No borders, no map tiles, no requests to other sites.
 * `compact` is a picture that leads to the full map.
 */
export default function RenewalMap({ compact = false }: { compact?: boolean }) {
  if (compact)
    return (
      <Link href="/hithadshut-ironit/mapa" className="group block max-w-2xl">
        <span className="sr-only">למפת המתחמים המלאה, לפי עיר</span>
        <span aria-hidden className="grid max-w-[260px] items-start gap-4 sm:max-w-none sm:grid-cols-2"><Panels interactive={false} /></span>
        <span className="mt-3 inline-flex min-h-12 items-center text-base font-bold text-[var(--color-primary)] underline underline-offset-4 group-hover:text-[var(--color-accent-text)]">
          פתחו את המפה ובחרו עיר
        </span>
      </Link>
    );
  return (
    <figure>
      <div className="grid items-start gap-8 md:grid-cols-2"><Panels interactive /></div>
      <figcaption className="mt-5 max-w-[720px] text-base leading-8 text-[var(--color-ink)]">{CAPTION}</figcaption>
    </figure>
  );
}
