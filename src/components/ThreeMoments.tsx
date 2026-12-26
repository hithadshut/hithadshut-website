import { SCENE_HEIGHT, SCENE_WIDTH, streetAfter, streetBuilding, streetToday } from "@/lib/street-scene";

const MOMENTS = [
  { title: "גרים בבית", stages: "שלבים 1 עד 8", text: "מתארגנים, בוחרים יזם, מחכים לתוכנית ולהיתר. עוד לא מוסרים מפתח.", draw: streetToday },
  { title: "גרים בשכירות", stages: "שלבים 9 ו-10", text: "מפנים, הורסים ובונים. היזם משלם את שכר הדירה לפי ההסכם.", draw: streetBuilding },
  { title: "חוזרים לדירה חדשה", stages: "שלב 11", text: "בודקים את הדירה, מקבלים מפתח ומוודאים רישום בטאבו.", draw: () => streetAfter() },
];

/** The same street at three moments: where the owners live in each part of the process. */
export default function ThreeMoments() {
  return (
    <ol className="grid gap-6 sm:grid-cols-3">
      {MOMENTS.map((m) => (
        <li key={m.title} className="grid grid-cols-[42%_1fr] items-start gap-x-4 sm:block">
          <svg
            viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`} width={SCENE_WIDTH} height={SCENE_HEIGHT} aria-hidden className="block h-auto w-full rounded-xl bg-[#DCE9F2] sm:rounded-b-none"
            dangerouslySetInnerHTML={{ __html: m.draw() }}
          />
          <div>
          <h3 className="text-lg sm:mt-3 sm:text-xl font-extrabold text-[var(--color-primary)]">{m.title}</h3>
          <p className="text-base font-bold text-[var(--color-accent-text)]">{m.stages}</p>
          <p className="mt-1 text-base leading-7 text-[var(--color-ink)]">{m.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
