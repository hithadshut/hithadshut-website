import { buildingShape, homesBuildings, SIGNATURES, type GridBuilding } from "@/lib/window-grid";

type Props = {
  title: string;
  buildings: GridBuilding[];
  /** What a gold window and a plain window stand for. */
  legend: [lit: string, plain?: string];
  note?: string;
  /** Read out by a screen reader in place of the drawing. */
  description: string;
};

/** Buildings where every window is one home, or a stated number of homes. Drawn for the dark hero. */
export default function WindowGrid({ title, buildings, legend, note, description }: Props) {
  const base = buildings.map((b) => buildingShape(b, 10));
  const wide = base.reduce((t, b) => t + b.width, 0) / 10;
  const tall = Math.max(...base.map((b) => b.height)) / 10;
  const cell = Math.min(24, (380 - (buildings.length - 1) * 20) / wide, 230 / tall);
  return (
    <figure className="rounded-2xl border border-white/20 bg-white/5 p-5 sm:p-6">
      <p className="text-lg font-extrabold leading-snug text-white">{title}</p>
      <p className="sr-only">{description}</p>
      <div aria-hidden className="mt-5 flex items-end justify-around gap-5">
        {buildings.map((b) => {
          const s = buildingShape(b, cell);
          return (
            <div key={b.label} className="flex min-w-0 flex-col items-center text-center">
              <svg viewBox={`0 0 ${s.width} ${s.height}`} width={s.width} height={s.height} className="h-auto max-w-full">
                <rect width={s.width} height={s.height} rx={cell * 0.2} fill="#1F3A5F" />
                <path fill="#C8A97E" d={s.cells.filter((c) => c.lit).map((c) => `M${c.x} ${c.y}h${s.size}v${s.size}h-${s.size}z`).join("")} />
                <path fill="#FFFFFF" d={s.cells.filter((c) => !c.lit).map((c) => `M${c.x} ${c.y}h${s.size}v${s.size}h-${s.size}z`).join("")} />
              </svg>
              <strong className="mt-3 text-xl font-black leading-tight text-[var(--color-accent)]">{b.value}</strong>
              <span className="text-base leading-6 text-white/90">{b.label}</span>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-5 border-t border-white/20 pt-4 text-base leading-7 text-white/90">
        <span className="flex flex-wrap gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-2"><i aria-hidden className="h-4 w-4 shrink-0 bg-[var(--color-accent)]" />{legend[0]}</span>
          {legend[1] && <span className="inline-flex items-center gap-2"><i aria-hidden className="h-4 w-4 shrink-0 bg-white" />{legend[1]}</span>}
        </span>
        {note && <span className="mt-1 block">{note}</span>}
      </figcaption>
    </figure>
  );
}

/** Homes today against homes planned, over the compounds that list both numbers. */
export function HomesVisual({ title, today, planned, compounds }: { title: string; today: number; planned: number; compounds: number }) {
  const { per, buildings } = homesBuildings(today, planned);
  return (
    <WindowGrid
      title={title}
      buildings={buildings}
      legend={["דירות קיימות", "דירות שנוספות"]}
      note={`כל חלון הוא כ-${per.toLocaleString("en-US")} דירות, ב-${compounds} המתחמים שבהם רשומים שני המספרים.`}
      description={`${buildings[0].value} דירות היום, ו-${buildings[1].value} דירות לפי התוכניות.`}
    />
  );
}

export function SignaturesVisual() {
  return (
    <WindowGrid
      title="דוגמה: 60 דירות בשלושה בניינים"
      buildings={SIGNATURES}
      legend={["בעלים שהסכימו", "עוד לא הסכימו"]}
      note="בכל המתחם 40 מתוך 60, ובכל בניין 12 לפחות מתוך 20."
      description="בעלים של 40 מתוך 60 הדירות הסכימו: 14 בבניין א׳, 14 בבניין ב׳ ו-12 בבניין ג׳."
    />
  );
}

/** One compound along the 11 stages. The new building follows the median ratio in the dataset. */
export function StagesVisual({ ratio }: { ratio: string }) {
  const after = Math.round(24 * Number(ratio));
  return (
    <WindowGrid
      title="מתחם אחד לאורך 11 השלבים"
      buildings={[
        { windows: 24, lit: 24, cols: 4, value: "1 עד 8", label: "לפני הפינוי" },
        { windows: 24, lit: 0, cols: 4, value: "9 ו-10", label: "פינוי ובנייה" },
        { windows: after, lit: 24, cols: 7, value: "11", label: "מסירה" },
      ]}
      legend={["הדירות שלכם", "דירה ריקה, או דירה שהיזם מוכר"]}
      note={`להמחשה: 24 דירות היום, ו-${after} אחרי, לפי היחס במתחם האמצעי במאגר הממשלתי.`}
      description={`לפני הפינוי, שלבים 1 עד 8, גרים ב-24 דירות. בשלבים 9 ו-10 הבניין מתפנה ונבנה מחדש. בשלב 11 יש ${after} דירות, ו-24 מהן של הבעלים הקיימים.`}
    />
  );
}

export function ShakedVisual() {
  return (
    <WindowGrid
      title="כמה מותר לבנות בחלופת שקד"
      buildings={[
        { windows: 8, lit: 8, cols: 2, value: "100%", label: "השטח היום" },
        { windows: 32, lit: 8, cols: 4, value: "עד 400%", label: "בהריסה ובנייה" },
      ]}
      legend={["השטח הקיים", "השטח שאפשר להוסיף"]}
      note="התקרה בחוק. התוכנית של הוועדה המקומית יכולה לתת פחות."
      description="שטח הבנייה מעל הקרקע יכול להגיע עד 400% מהשטח הקיים, כלומר פי ארבעה."
    />
  );
}

export function CheckVisual() {
  return (
    <WindowGrid
      title="מספר הדירות מכוון למסלול"
      buildings={[
        { windows: 3, lit: 3, cols: 1, value: "עד 3", label: "דירות" },
        { windows: 8, lit: 8, cols: 2, value: "4 עד 23", label: "חלופת שקד" },
        { windows: 24, lit: 24, cols: 4, value: "24 ומעלה", label: "פינוי בינוי" },
      ]}
      legend={["כל חלון הוא דירה"]}
      note="גם שנת ההיתר והבניינים שלידכם משפיעים על התשובה."
      description="מ-4 עד 23 דירות בודקים חלופת שקד. מ-24 דירות בודקים פינוי בינוי. עד 3 דירות בודקים אם אפשר להצטרף לשכנים."
    />
  );
}
