import BeforeAfter from "@/components/BeforeAfter";
import type { SceneName } from "@/lib/page-scene";
import { SCENE_HEIGHT, SCENE_WIDTH, house, streetAfter, streetBuilding, streetToday } from "@/lib/street-scene";

const TEXT: Record<SceneName, string> = {
  street: "איור של אותו רחוב: היום שלושה בניינים ישנים על עמודים, ואחרי פינוי בינוי שלושה בניינים חדשים וגבוהים יותר",
  building: "איור של מתחם בזמן הבנייה: שלדים של בניינים חדשים, עגורן, ובניין ישן אחד שעוד עומד",
  today: "איור של רחוב עם שלושה בניינים ישנים על עמודים",
  after: "איור של רחוב אחרי פינוי בינוי, עם שלושה בניינים חדשים",
  house: "איור של בית פרטי: היום בלי ממ״ד, ואחרי הבנייה עם חדר בטון צמוד לבית",
};

/** The markup comes from our own pure functions, never from input. */
function Svg({ markup, title }: { markup: string; title?: string }) {
  return (
    <svg
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`} width={SCENE_WIDTH} height={SCENE_HEIGHT} className="block h-auto w-full"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}

export type SceneOptions = {
  /** Planned homes for each home today. Sets the height of the new buildings. */
  ratio?: number;
  /** Replace "היום" and "אחרי", for example with the number of homes in a city. */
  labels?: [today: string, after: string];
};
type Props = SceneOptions & { name: SceneName };

/** The illustration at the top of a page. `data-scene` is read by scripts/site-gate.mjs. */
export default function StreetScene({ name, ratio, labels }: Props) {
  return (
    <div data-scene={name}>
      {name === "street" || name === "house" ? (
        <BeforeAfter
          before={<Svg markup={name === "house" ? house(false) : streetToday()} />}
          after={<Svg markup={name === "house" ? house(true) : streetAfter(ratio)} />}
          beforeLabel={labels?.[0] ?? "היום"}
          afterLabel={labels?.[1] ?? (name === "house" ? "עם ממ״ד" : "אחרי")}
          description={TEXT[name]}
        />
      ) : (
        <Svg markup={name === "building" ? streetBuilding() : name === "today" ? streetToday() : streetAfter(ratio)} title={TEXT[name]} />
      )}
    </div>
  );
}
